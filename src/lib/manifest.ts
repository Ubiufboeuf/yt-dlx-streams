import { XMLParser } from 'fast-xml-parser'
import type { Manifest } from '../types/manifestTypes'

const arrayElements = new Set([
  'Period',
  'AdaptationSet',
  'Representation',
  'Role',
  'AudioChannelConfiguration',
  'S'
])

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '',
  attributesGroupName: 'attributes',
  parseAttributeValue: false,
  parseTagValue: false,
  isArray: (name) => arrayElements.has(name)
})

export function readManifest (xml: string) {
  const document: Manifest = parser.parse(xml)
  const mpd = document.MPD

  if (!mpd || mpd.attributes?.type !== 'static') {
    throw new Error('Se esperaba un MPD estático')
  }

  return { document, mpd }
}

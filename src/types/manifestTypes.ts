export interface Manifest {
  MPD?: MPD
}

export interface MPD {
  attributes: {
    xmlns?: string
    type: 'static' | 'dynamic'
    minBufferTime?: string
    mediaPresentationDuration?: string
    maxSegmentDuration?: string
    profiles?: string
  }
  ProgramInformation?: ProgramInformation
  Period: Period[]
}

export interface ProgramInformation {
  attributes?: {
    moreInformationURL?: string
  }
  Title?: string
}

export interface Period {
  attributes?: {
    id?: string
    duration?: string
  }
  AdaptationSet?: AdaptationSet[]
}

export interface AdaptationSet {
  attributes?: {
    id?: string
    segmentAlignment?: string
    mimeType?: string
    startWithSAP?: string
    maxWidth?: string
    maxHeight?: string
    maxFrameRate?: string
    par?: string
  }
  Role?: Role[]
  SegmentTemplate?: SegmentTemplate
  Representation?: Representation[]
}

export interface Representation {
  attributes: {
    id: string
    codecs?: string
    bandwidth?: string
    audioSamplingRate?: string
    width?: string
    height?: string
    frameRate?: string
    sar?: string
  }
  AudioChannelConfiguration?: AudioChannelConfiguration[]
  SegmentTemplate?: SegmentTemplate
}

export interface SegmentTemplate {
  attributes?: {
    media?: string
    initialization?: string
    timescale?: string
    startNumber?: string
  }
  SegmentTimeline?: SegmentTimeline
}

export interface SegmentTimeline {
  S: Segment[]
}

export interface Segment {
  attributes: {
    t?: string
    d: string
    r?: string
  }
}

export interface Role {
  attributes: {
    schemeIdUri: string
    value?: string
  }
}

export interface AudioChannelConfiguration {
  attributes: {
    schemeIdUri: string
    value?: string
  }
}

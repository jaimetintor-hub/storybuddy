// Project format definitions

export const formats = {
  theatre: {
    label: 'Theatre',
    subformats: {
      'ten-minute': { label: '10-Minute Play', characters: '1-2', locations: '1', structure: 'Single irreversible choice' },
      'one-act': { label: 'One-Act', characters: '2-4', locations: '1-2', structure: 'One continuous action' },
      'full-length': { label: 'Full-Length', characters: '5-12', locations: 'Multiple', structure: 'Two or three acts' },
      'musical': { label: 'Musical', characters: '5-15', locations: 'Multiple', structure: 'Song moments flagged' }
    }
  },
  television: {
    label: 'Television',
    subformats: {
      'half-hour': { label: 'Half-Hour Pilot', characters: '3-6 main', locations: '2-4 standing', structure: 'Teaser + 2 acts, A/B stories' },
      'hour-long': { label: 'Hour-Long Pilot', characters: '5-10 main', locations: '3-6 standing', structure: 'Teaser + 4-5 acts, A/B/C stories' },
      'limited': { label: 'Limited Series', characters: '5-10 main', locations: 'Variable', structure: 'Serialized arc' }
    }
  },
  screenplay: {
    label: 'Screenplay (Film)',
    subformats: {
      'feature': { label: 'Feature', characters: '1-3 leads', locations: 'Variable', structure: 'Three acts' },
      'short': { label: 'Short Film', characters: '1-2', locations: '1-2', structure: 'Single movement' }
    }
  }
};

export const getFormatLabel = (format) => formats[format]?.label || format;
export const getSubformatLabel = (format, subformat) => formats[format]?.subformats[subformat]?.label || subformat;
export const getFormatInfo = (format, subformat) => formats[format]?.subformats[subformat] || {};

// Rows for the "What sets Whistle apart?" comparison table.
// Each cell is either { type: 'text', value } or { type: 'check' } / { type: 'cross' }.
// `detail` is the copy revealed when a row is expanded (Task C interaction).
export const comparisonRows = [
  {
    id: 'cases',
    feature: 'Easy to complex cases',
    whistle: { type: 'text', value: 'Yes, mild to complex' },
    others: { type: 'text', value: 'No, only mild to moderate' },
    detail:
      'Whistle handles mild to complex orthodontic cases, while many other brands only treat mild to moderate misalignment.',
  },
  {
    id: 'pricing',
    feature: 'Clear-cut Pricing',
    whistle: { type: 'check' },
    others: { type: 'cross' },
    detail:
      'Whistle Aligners has transparent pricing and does not include any hidden costs. All expenses, including consultations and scans, are incorporated into a single fee, offering patients a hassle-free and clear financial experience.',
  },
  {
    id: 'change',
    feature: 'Aligner Change',
    whistle: { type: 'text', value: 'Every 10 days' },
    others: { type: 'text', value: 'Every 2 weeks' },
    detail:
      'Whistle aligners are changed every 10 days for faster progress, compared to the standard two-week cycle elsewhere.',
  },
  {
    id: 'partnership',
    feature: 'Clinical Partnership',
    whistle: { type: 'check' },
    others: { type: 'cross' },
    detail:
      'Treatment is led by experienced orthodontists across 450+ Clove Dental clinics nationwide.',
  },
  {
    id: 'movement',
    feature: 'Movement Between Cities',
    whistle: { type: 'check' },
    others: { type: 'cross' },
    detail:
      'Relocating? Continue your treatment seamlessly at any partner clinic across cities.',
  },
  {
    id: 'scaling',
    feature: 'Complimentary Teeth Scaling',
    whistle: { type: 'check' },
    others: { type: 'cross' },
    detail: 'Every plan includes a complimentary teeth scaling session for a healthier start.',
  },
]

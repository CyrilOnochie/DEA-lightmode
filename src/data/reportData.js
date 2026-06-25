// src/data/reportData.js
// Compiled persona journey data for the final report screen.
// Each persona's full record across all four steps — every flag, every step outcome.
// Step outcomes: 'clean' | 'friction' | 'hard-stop' | 'workaround' | 'not-reached'

export const REPORT = {
  platform: 'GOV.UK',
  task: 'Apply for Universal Credit',
  totalSteps: 4,
  personas: [
    {
      key: 'jack',
      name: 'Jack',
      age: 47,
      persona: 'Low digital literacy, Salford',
      context: 'Warehouse operative since 18. Never needed government services online before now.',
      image: '/assets/jack.png',
      stepOutcomes: [
        { step: 1, status: 'hard-stop' },
        { step: 2, status: 'not-reached' },
        { step: 3, status: 'not-reached' },
        { step: 4, status: 'not-reached' },
      ],
      flags: [
        { step: 1, severity: 'hard', label: 'No email address', detail: "Jack can't create an account. The first screen asks for an email address he doesn't have." },
        { step: 1, severity: 'workaround', label: 'Phone and Jobcentre route exists — but isn\'t promoted', detail: 'The digital-by-default structure means Jack must already know to ask for the offline route. GOV.UK leads with the online journey.' },
      ],
      population: {
        stat: '13 million UK adults — around 1 in 4 — have very low digital confidence',
        source: 'Lloyds Bank UK Consumer Digital Index, 2023',
      },
      recruitment: {
        summary: 'Jack represents people with lifelong low digital engagement — not unwillingness, but no prior need. Standard recruitment ads won\'t reach them.',
        contacts: [
          { org: 'Good Things Foundation — Online Centres Network', detail: 'UK-wide network of digital inclusion hubs. Specifically serves people with very low digital capability.' },
          { org: 'Local Jobcentre Plus', detail: 'Staff already work with people needing offline support. A direct referral route for recruitment.' },
        ],
      },
    },
    {
      key: 'sam',
      name: 'Sam',
      age: 72,
      persona: 'Older Salford resident',
      context: 'Has a basic smartphone for calls and texts. Prefers face-to-face. Not confident online.',
      image: '/assets/sam.png',
      stepOutcomes: [
        { step: 1, status: 'clean' },
        { step: 2, status: 'hard-stop' },
        { step: 3, status: 'friction' },
        { step: 4, status: 'clean' },
      ],
      flags: [
        { step: 2, severity: 'hard', label: 'Cannot complete online identity verification', detail: 'Neither the app scan nor the security questions route is accessible to Sam. She doesn\'t know how to do either.' },
        { step: 2, severity: 'workaround', label: 'Post Office route exists — but requires finding it first', detail: 'Designed for people like Sam, but discovering it requires navigating the online journey far enough to spot the option.' },
        { step: 3, severity: 'soft', label: 'Long multi-section form exceeds her online confidence', detail: 'The to-do list requires sustained navigation across housing, income, and personal sections on a smartphone.' },
        { step: 3, severity: 'soft', label: '30-minute session timeout may reset her progress', detail: 'She may not know to save before pausing. An unsaved session restarts from the beginning.' },
      ],
      population: {
        stat: '2.5 million people aged 65 and over who are online still can\'t confidently complete everyday digital tasks',
        source: 'Age UK, Offline and Overlooked, 2024',
      },
      recruitment: {
        summary: 'Sam\'s profile is well-documented by Age UK Salford. An existing relationship with their local team means direct, trusted recruitment is possible.',
        contacts: [
          { org: 'Age UK Salford — Vanda Groves', detail: 'Direct contact established. Age UK Salford supports older residents in exactly Sam\'s situation.' },
          { org: 'Age Friendly Salford network', detail: 'Source for Sam\'s original profile. Runs regular community sessions with older Salford residents.' },
        ],
      },
    },
    {
      key: 'tosin',
      name: 'Tosin',
      age: 34,
      persona: 'Migrant woman, Salford',
      context: 'Uses her phone for calls and WhatsApp. Gets informal support through a local community group.',
      image: '/assets/tosin.png',
      stepOutcomes: [
        { step: 1, status: 'friction' },
        { step: 2, status: 'friction' },
        { step: 3, status: 'friction' },
        { step: 4, status: 'friction' },
      ],
      flags: [
        { step: 1, severity: 'soft', label: 'Unfamiliar account-creation language', detail: 'GOV.UK One Login consent screens use institutional framing that has confused Tosin on previous attempts at government websites.' },
        { step: 2, severity: 'soft', label: 'Identity check doesn\'t fit her situation', detail: 'Needs NFC phone and UK credit history — she has neither. The app route sometimes accepts non-UK biometric passports, but this isn\'t clearly signposted.' },
        { step: 2, severity: 'workaround', label: 'Post Office and app alternatives exist but require navigation', detail: 'Both routes are available in principle. Both require Tosin to understand they apply to her situation.' },
        { step: 3, severity: 'soft', label: 'Formal English throughout every section', detail: 'Housing, income, and circumstance sections all use administrative terminology beyond her comfortable reading level.' },
        { step: 4, severity: 'soft', label: 'Legal declaration is the densest text in the process', detail: 'The submission declaration is formal legal English — the hardest language point in the entire application.' },
        { step: 4, severity: 'workaround', label: 'Work coach at Jobcentre could help — if she gets there', detail: 'The interview offers a face-to-face clarification opportunity, but only after successful online submission.' },
      ],
      population: {
        stat: 'At least 880,000 people in England and Wales don\'t speak English well — likely an undercount for institutional language barriers like Tosin\'s',
        source: 'Census 2021, ONS',
      },
      recruitment: {
        summary: 'Afrocats/Mahtsen already has an established relationship with this community. Community-centre recruitment is more likely to succeed than online ads or formal referrals.',
        contacts: [
          { org: 'Afrocats / Mahtsen, Salford', detail: 'Primary research already conducted here. Edel Fernandez Vanaclocha is a direct contact. Tosin\'s profile was built from observations at this centre.' },
          { org: 'Citizens Advice SNPT', detail: 'Published dedicated research on digital exclusion and migrant Universal Credit claimants.' },
        ],
      },
    },
    {
      key: 'jane',
      name: 'Jane',
      age: 28,
      persona: 'Person with a learning disability',
      context: 'Lives independently with support. Comfortable with familiar apps, but unfamiliar processes are hard.',
      image: '/assets/jane.png',
      stepOutcomes: [
        { step: 1, status: 'clean' },
        { step: 2, status: 'friction' },
        { step: 3, status: 'hard-stop' },
        { step: 4, status: 'friction' },
      ],
      flags: [
        { step: 2, severity: 'soft', label: 'Error recovery is unclear if the identity check fails', detail: 'The guided check may work first time. But if it doesn\'t, no plain-language recovery path is offered.' },
        { step: 3, severity: 'soft', label: 'No plain-language version of the to-do list', detail: 'DWP administrative language throughout. No simplified alternative at any point in the form.' },
        { step: 3, severity: 'hard', label: 'Session timeout creates a new barrier on every return', detail: 'Pausing requires re-authentication from scratch. Each attempt to return is a new obstacle for Jane.' },
        { step: 4, severity: 'soft', label: 'Claimant commitment must be signed within a week or claim closes', detail: 'The formal legal conditions must be understood and accepted under a time constraint — no plain-language version provided.' },
        { step: 4, severity: 'workaround', label: 'Support worker can attend the interview — but shouldn\'t have to', detail: 'This workaround exists and helps. But needing a support worker for a standard civic task is itself a design failure, not a solution.' },
      ],
      population: {
        stat: 'Approximately 1.5 million people in the UK have a learning disability',
        source: 'Mencap, 2024 (derived from Public Health England 2016 prevalence rates)',
      },
      recruitment: {
        summary: 'Mencap\'s local groups and learning disability partnership boards are the most direct route. Jane\'s profile requires recruitment that includes support workers as part of the session design.',
        contacts: [
          { org: 'Mencap — local groups and partnership boards', detail: 'Mencap runs community groups across the UK. Usability sessions should be co-designed with Mencap to ensure the right support is in place.' },
          { org: 'AbilityNet — Tech and Disability network', detail: 'Published research on digital barriers for people with learning disabilities. Also runs accessible technology training.' },
        ],
      },
    },
  ],
}

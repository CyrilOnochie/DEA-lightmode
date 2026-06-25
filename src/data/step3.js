// src/data/step3.js
// Step 3 — Complete your to-do list (GOV.UK Universal Credit)
// The to-do list covers personal info, housing, income, savings, and
// caring/health circumstances. The full list must be completed before
// submitting. Sessions time out after 30 minutes of inactivity.
// Source: Citizens Advice, Universal Credit application guide, 2024
//
// Jack is NOT present — he was diverted to the phone/Jobcentre route
// at step 1 and does not reach the online to-do list.
// Sam reaches here having pushed through steps 1 and 2 with difficulty.

export const STEP3 = {
  stepNumber: 3,
  totalSteps: 4,
  title: 'Complete your to-do list',
  platform: 'GOV.UK',
  task: 'Apply for Universal Credit',
  requirements: [
    {
      id: 'niNumber',
      icon: 'nicard',
      caption: 'Your National Insurance number',
    },
    {
      id: 'bankDetails',
      icon: 'bank',
      caption: 'Bank or building society account details',
    },
    {
      id: 'housingDetails',
      icon: 'housing',
      caption: 'Tenancy details and monthly rent amount',
    },
  ],
  flags: [
    {
      personaKey: 'sam',
      items: [
        {
          severity: 'soft',
          cardLabel: 'A long, multi-section form with no in-person option',
          plainText:
            "Sam has made it this far but the to-do list is the longest part of the process — multiple sections covering housing, income and personal circumstances. Navigating this independently on a smartphone is likely to exhaust her confidence.",
          stat: '2.5 million people aged 65 and over who are online still can\'t confidently complete tasks like this without help',
          source: 'Age UK, Offline and Overlooked, 2024',
        },
        {
          severity: 'soft',
          cardLabel: 'Session times out after 30 minutes',
          plainText:
            "If Sam pauses to check a document or takes a break, she may be logged out. The account remembers saved details — but only if she pressed save first. She may not know this.",
          stat: 'Sessions automatically close after 30 minutes of inactivity',
          source: 'Citizens Advice, How to apply for Universal Credit, 2024',
        },
      ],
    },
    {
      personaKey: 'tosin',
      items: [
        {
          severity: 'soft',
          cardLabel: 'Formal English throughout every section',
          plainText:
            "The housing section asks for 'tenancy agreement details' and 'landlord particulars'. The income section uses formal financial terminology. Each section goes further into bureaucratic language than the account-creation screen she struggled with at step 1.",
          stat: 'At least 880,000 people in England and Wales say they don\'t speak English well',
          source: 'Census 2021, ONS — likely an undercount for situations like Tosin\'s',
        },
      ],
    },
    {
      personaKey: 'jane',
      items: [
        {
          severity: 'soft',
          cardLabel: 'No plain-language version of the form',
          plainText:
            "The to-do list uses DWP administrative language throughout — terms like 'claimant commitment', 'capital', 'self-employment earnings'. There is no simplified version or reading-age alternative offered at any point.",
          stat: 'GOV.UK content targets reading age 9. DWP form language consistently exceeds this',
          source: 'GOV.UK Design System Content Guidelines + AbilityNet Tech and Disability Report, 2023',
        },
        {
          severity: 'hard',
          cardLabel: 'A 30-minute timeout creates a new barrier on every return',
          plainText:
            "If Jane pauses, gets confused, or needs to check with her support worker, the session ends. Returning means completing multi-factor authentication from scratch. Each attempt is a fresh start.",
          stat: 'Over half of disabled claimants who did register online needed assistance doing so',
          source: 'House of Commons Work and Pensions Committee, 2019',
        },
      ],
    },
  ],
}

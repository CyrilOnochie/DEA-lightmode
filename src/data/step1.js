// src/data/step1.js
// Step 1 — Create an account (GOV.UK One Login)
// Corrected: Sam removed (nothing here applies to her — her barrier is step 2).
// Tosin's flag rewritten to describe the actual account-creation screen,
// not GP registration or outdated "Government Gateway" terminology.
// Jack gains a "workaround" card.

export const STEP1 = {
  stepNumber: 1,
  totalSteps: 2, // will become 4 as steps 3-4 are added
  title: 'Create an account',
  platform: 'GOV.UK',
  task: 'Apply for Universal Credit',
  requirements: [
    {
      id: 'email',
      icon: 'email',
      caption: 'An email address',
    },
    {
      id: 'mobile',
      icon: 'mobile',
      caption: 'A UK mobile number, to get a security code by text',
    },
  ],
  flags: [
    {
      personaKey: 'jack',
      items: [
        {
          severity: 'hard',
          cardLabel: 'No email address',
          plainText:
            "Jack doesn't have an email address. The very first screen asks for one, and he can't move past it.",
          stat: '13 million UK adults — around 1 in 4 — have very low digital confidence',
          source: 'Lloyds Bank UK Consumer Digital Index, 2023',
        },
        {
          severity: 'workaround',
          cardLabel: 'A phone and in-person route exists',
          plainText:
            "GOV.UK does let people apply by phone or at a Jobcentre if they can't use a computer. But the guidance leads with 'apply online' \u2014 Jack would need to already know this option exists and ask for it.",
          stat: '22% of people who completed the online claim still needed someone else\u2019s help to do it',
          source: 'DWP claimant data, reported by HuffPost UK, 2019',
        },
      ],
    },
    {
      personaKey: 'tosin',
      items: [
        {
          severity: 'soft',
          cardLabel: 'Unfamiliar account-creation language',
          plainText:
            "Setting up a GOV.UK One Login involves consent screens and explanations about one account working across government services \u2014 the kind of institutional framing that's confused Tosin on previous attempts at government websites.",
          stat: 'At least 880,000 people in England and Wales say they don\u2019t speak English well',
          source: 'Census 2021, ONS \u2014 likely an undercount for situations like Tosin\u2019s',
        },
      ],
    },
  ],
}

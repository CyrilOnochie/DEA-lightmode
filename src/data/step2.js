// src/data/step2.js
// Step 2 — Verify your identity (GOV.UK One Login)
// Three real routes: app (NFC scan + selfie), security questions
// (needs UK bank account/credit history), or Post Office in-person.
// Jack does not appear here — already diverted to the phone/Jobcentre
// route at step 1.

export const STEP2 = {
  stepNumber: 2,
  totalSteps: 2,
  title: 'Verify your identity',
  platform: 'GOV.UK',
  task: 'Apply for Universal Credit',
  requirements: [
    {
      id: 'photoid',
      icon: 'passport',
      caption: 'A passport, driving licence, or similar photo ID',
    },
    {
      id: 'facescan',
      icon: 'facescan',
      caption: 'A smartphone that can scan your ID and take a selfie video',
    },
  ],
  flags: [
    {
      personaKey: 'sam',
      items: [
        {
          severity: 'hard',
          cardLabel: "Online identity check isn't something she can do",
          plainText:
            "The fastest route needs a phone that can scan a document. The backup route means answering questions about her finances online. Neither feels possible to Sam \u2014 she doesn't know how to do either.",
          stat: '2.5 million people aged 65 and over who are online still can\u2019t confidently complete everyday digital tasks like this',
          source: 'Age UK, Offline and Overlooked, 2024',
        },
        {
          severity: 'workaround',
          cardLabel: 'An in-person option exists, designed for people like Sam',
          plainText:
            "GOV.UK partnered with the Post Office specifically for people without a suitable smartphone, or who aren't confident using a digital ID check \u2014 which describes Sam well. But she'd need to get this far in the online journey, and notice this option, to find out it exists.",
          stat: 'The UK\u2019s own Work and Pensions Committee found that assisted-digital support for claimants is \u201cinsufficient\u201d',
          source: 'House of Commons Work and Pensions Committee, 2019',
        },
      ],
    },
    {
      personaKey: 'tosin',
      items: [
        {
          severity: 'soft',
          cardLabel: "Online identity check doesn't fit her situation",
          plainText:
            "The fastest route needs a phone that can scan a passport's chip. The backup route needs a UK bank account and credit history. Tosin's phone is a basic one for calls and WhatsApp, and she doesn't have UK credit history yet.",
          stat: 'A dedicated Citizens Advice report on digital exclusion in Universal Credit specifically discusses claimants who are migrants',
          source: 'Citizens Advice, Disconnected: How Digital Exclusion Blocks Access to Universal Credit',
        },
        {
          severity: 'workaround',
          cardLabel: 'Other routes exist, but each adds a step',
          plainText:
            "A passport can sometimes be scanned by the app without needing UK credit history, or checked in person at a Post Office. Both are real options for Tosin \u2014 but both mean an extra trip, or a part of the process nobody has told her is relevant to her situation.",
          stat: 'GOV.UK\u2019s own identity service accepts some non-UK biometric passports through the app route',
          source: 'GOV.UK One Login identity verification documentation, 2024',
        },
      ],
    },
    {
      personaKey: 'jane',
      items: [
        {
          severity: 'soft',
          cardLabel: "If this doesn't work first time, the message may not help",
          plainText:
            "The app-based check is designed to be quick and guided, and might work fine for Jane first time. But if it doesn't \u2014 a blurry photo, bad lighting \u2014 the error message may not clearly explain what to do next.",
          stat: 'Error messages on government platforms are commonly abstract, with no plain-language recovery guidance',
          source: 'Mencap, Digital Inclusion and People with a Learning Disability, 2020',
        },
      ],
    },
  ],
}

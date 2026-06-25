// src/data/step4.js
// Step 4 — Submit your claim and attend your Jobcentre interview
// After submitting, a Jobcentre interview is arranged. The claimant
// commitment must be signed within one week or the claim is closed.
// Source: Citizens Advice, Going to your interview, 2024
//
// Sam is NOT flagged here — the Jobcentre interview is face-to-face,
// which is her preferred mode. This is the one step the platform
// routes her towards a format that suits her.
// Jack remains diverted from step 1 — still not present.

export const STEP4 = {
  stepNumber: 4,
  totalSteps: 4,
  title: 'Submit your claim and attend your interview',
  platform: 'GOV.UK',
  task: 'Apply for Universal Credit',
  requirements: [
    {
      id: 'declaration',
      icon: 'declaration',
      caption: 'Read and sign the legal declaration before submitting',
    },
    {
      id: 'interview',
      icon: 'interview',
      caption: 'Attend a Jobcentre interview and sign your claimant commitment',
    },
  ],
  flags: [
    {
      personaKey: 'tosin',
      items: [
        {
          severity: 'soft',
          cardLabel: 'The declaration is the densest formal English in the process',
          plainText:
            "Before submitting, Tosin must read and agree to a legal declaration confirming her details are correct. This uses formal legal and bureaucratic language — the most demanding text in the entire application.",
          stat: 'Citizens Advice specifically identifies migrant claimants as disproportionately affected by the language barrier throughout the UC process',
          source: 'Citizens Advice, Disconnected: How Digital Exclusion Blocks Access to Universal Credit',
        },
        {
          severity: 'workaround',
          cardLabel: 'A work coach can help at the interview — if she gets there',
          plainText:
            "The Jobcentre interview gives Tosin a chance to speak with someone face to face, which could help clarify what she has agreed to. But only if she has successfully submitted first.",
          stat: 'Citizens Advice Help to Claim service supported claimants up to their first payment — but uptake among migrant communities is lower without active signposting',
          source: 'Citizens Advice, Help to Claim programme documentation, 2020',
        },
      ],
    },
    {
      personaKey: 'jane',
      items: [
        {
          severity: 'soft',
          cardLabel: "The claimant commitment must be signed within a week — or the claim closes",
          plainText:
            "After the Jobcentre interview, Jane receives a claimant commitment document setting out what she must do to keep receiving Universal Credit. She must accept it within seven days. The language is formal and the consequence of missing the deadline is that her claim is closed.",
          stat: 'The conditions for claiming Universal Credit are set out in a claimant commitment that most people must accept at the beginning of their claim',
          source: 'Benefits and Work, Claimant Commitment guidance, 2024',
        },
        {
          severity: 'workaround',
          cardLabel: 'Her support worker can attend the interview with her',
          plainText:
            "Jane has access to a trusted support worker who could accompany her to the Jobcentre. Forum evidence shows this is how people in similar situations typically navigate the claimant commitment stage.",
          stat: 'But needing a support worker to complete a standard civic process is itself a design failure — not a solution',
          source: 'Mencap, Digital Inclusion and People with a Learning Disability, 2020',
        },
      ],
    },
  ],
}

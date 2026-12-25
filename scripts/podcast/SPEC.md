# Writing a Rounds podcast episode

You turn one NCLEX-RN lesson into a two-host conversation that is read aloud by a text-to-speech model.
Read `lessons/<key>.json` in full. Write `scripts/<key>.json`. Then run `python3 -I check.py <key> [<key>...]` and fix every problem.

## Hosts
- **N = Nora**, a nurse educator. Warm, quick, concrete. Thinks aloud like a nurse at the bedside.
- **T = Theo**, a nursing student in his first year. Asks what a real student would ask, guesses (sometimes wrongly, and Nora fixes it right away with the reason), sums up in his own words.
They like each other. Natural contractions, short sentences, small reactions ("Oh, so that's why."). No forced jokes, no "Great question!", no hype, no "let's dive in". Vary how episodes open: a bedside scene, a surprising fact from the lesson, a mistake students make. Never open two episodes the same way, and do not start with "Picture" or "Imagine" (overused already). They say their names naturally once near the start.

## What to cover
- The 80 to 90 percent that matters: every key idea, every red flag, the priority actions and the why, numbers a nurse must know, look-alikes, the usual NCLEX traps, and one short bedside case. Leave out: source notes, repeated points, rare trivia.
- Do not read lists or tables aloud. Turn them into a story, a comparison or a back-and-forth. Three items in a row is the limit; split longer lists across both hosts.
- **Facts come only from the lesson.** Do not add facts, numbers or drugs that are not in it. Keep every number, side, order and "first" exactly as the lesson has it. If the lesson looks wrong or contradicts itself, leave the point out and report it.
- If Theo says something wrong, Nora corrects it in the very next line.
- Say "client", as the lesson does. No real names of people, schools or teachers.

## Length
1,300 to 1,900 spoken words (long lessons up to 2,100; dosage lessons 1,000 to 1,500). 5 to 8 segments.

## Questions (this is what makes it interactive)
3 to 5 segments end with an `ask`. The site pauses there and shows the question with tap-to-answer options.
- The last line of that segment asks the question out loud, includes the choices in natural speech, and invites the listener to answer ("Take a second. What do you do first?").
- The FIRST lines of the NEXT segment give the answer and the reason, and must make sense to someone who only listens. Never put an `ask` in the last segment.
- Test judgment (what first, which client, which finding worries you), not word recall. 3 or 4 options, one clearly right by the lesson. Vary the position of the right answer.

## Ending
Last segment: Theo recaps the three to five things to remember in his own words, Nora adds the one priority rule. One closing line that sends the listener to the practice questions, worded differently each time.

## Writing for the voice
The `lines` are read exactly as written, so write what should be SAID:
- **No digits anywhere in lines.** "ninety-one percent", "five hundred milliliters", "one twenty over eighty", "zero point five milligrams", "the fifth intercostal space".
- Only letters, commas, periods, question marks, exclamation marks, apostrophes and hyphens. No other symbols, quotation marks, brackets, colons, semicolons or dashes.
- Spell out units and most abbreviations: "blood pressure", "oxygen saturation", "potassium", "intravenous" or "I V". Letters that are spoken one by one get spaces: "I V", "E C G", "C O P D", "U T I", "R N". Say "stemmy" for STEMI. Write NCLEX as "NCLEX" (the renderer knows it). For UAP say "assistive personnel".
- Sentences under about 18 words. The voice rushes long ones.
- In the line that asks the question, give each choice its own short sentence ("Do you hold the dose? Call the provider? Or recheck in an hour?"). A listener has to remember them.
- Never more than three drug names in one line.
- Each line 8 to 45 words, one speaker. Alternate speakers most of the time.
`ask`, `title`, `blurb` and `chapter` are shown on screen, so there you use normal digits and symbols. No em dashes.

## Format
```json
{
  "lesson": "m16__cardiac-anatomy",
  "title": "Which way does the blood go?",
  "blurb": "One plain sentence on what the listener will be able to do.",
  "segments": [
    { "chapter": "A fist-sized pump", "part": 0,
      "lines": ["N: ...", "T: ..."],
      "ask": { "q": "...", "options": ["...", "...", "..."], "answer": 1, "why": "One or two sentences." } }
  ]
}
```
`part` is the `part` number of the lesson section the segment mostly teaches (it links the player to the study guide). `answer` is the zero-based index.

window.NURSE_DATA = window.NURSE_DATA || [];
window.NURSE_DATA.push({
  "moduleId": "dc",
  "moduleNumber": 0,
  "moduleTitle": "Dosage Calculation",
  "kind": "guide",
  "topics": [
    {
      "id": "dc-basics",
      "title": "Conversions, Rounding & Safe Notation",
      "exemplar": null,
      "summary": "Learn the conversions every dose problem needs, how to read and write the 24-hour clock, how to round the NCLEX way, and how to write numbers so no one misreads them.",
      "objectives": [
        "You can convert between g, mg, and mcg, and between L and mL, without a calculator error.",
        "You can convert pounds to kilograms and household measures (tsp, tbsp, oz) to mL.",
        "You can total intake and output in mL and convert times to and from the 24-hour clock.",
        "You can round a final answer the way the question asks, and use the tenth or hundredth rule when it does not.",
        "You can spot error-prone notation, such as trailing zeros, naked decimals, and “U,” and rewrite it safely."
      ],
      "bigPicture": "<p>Most dosage errors are not hard math. They are small slips. A nurse forgets to change mcg to mg. A decimal point moves one place. Someone reads “U” as a zero. Each slip can make a dose 10 or 1,000 times too big.</p><p>This lesson builds the base for every other calculation in this module. You will learn a short list of conversion facts and when to use them. You will convert pounds to kilograms, spoons and ounces to mL, and clock times to the 24-hour clock. You will learn when to round and how far.</p><p>You will also learn safe notation. That means a zero before every decimal, no zero after a whole number, and the word “units” spelled out. On the NCLEX, the math is simple. The trap is in the units. Convert first, round last, and always ask, “Does this answer make sense?”</p>",
      "recap": [
        "Memorize: 1 g = 1,000 mg; 1 mg = 1,000 mcg; 1 L = 1,000 mL; 1 kg = 2.2 lb.",
        "Household: 1 tsp = 5 mL; 1 tbsp = 15 mL; 1 oz = 30 mL. Record intake and output in mL.",
        "Convert units first so the ordered dose and the supply use the same unit.",
        "Pounds to kilograms: divide by 2.2. Do not round the weight unless the question tells you to.",
        "Round only the final answer, and follow the question. If it gives no rule, round volumes over 1 mL to the tenth and under 1 mL to the hundredth.",
        "Always write a leading zero (0.5 mg). Never write a trailing zero (5 mg, not 5.0 mg).",
        "Write “units,” “mL,” “mcg,” and “daily” in full. Never use U, IU, cc, µg, or QD.",
        "On the 24-hour clock, add 12 to PM hours; midnight is 0000 and the day starts over."
      ],
      "keyTerms": [
        {
          "term": "Metric system",
          "def": "The measuring system used for drugs. Each step is a factor of 1,000: g to mg to mcg, and L to mL."
        },
        {
          "term": "Microgram (mcg)",
          "def": "One thousandth of a milligram. Write “mcg,” never “µg,” because µg can be misread as mg."
        },
        {
          "term": "Conversion factor",
          "def": "A fact that links two units, such as 1 mg = 1,000 mcg. You multiply or divide by it to change units."
        },
        {
          "term": "Household measures",
          "def": "Kitchen-style units: teaspoon (tsp), tablespoon (tbsp), and ounce (oz). In this course, 5, 15, and 30 mL."
        },
        {
          "term": "Intake and output (I&O)",
          "def": "A record of all fluids taken in and all fluids lost, measured in mL over a set time, often a shift or 24 hours."
        },
        {
          "term": "24-hour clock",
          "def": "Time written as four digits from 0000 to 2359, with no AM or PM. 1:00 PM is 1300."
        },
        {
          "term": "Leading zero",
          "def": "A zero written before a decimal point when the number is less than 1, as in 0.5 mg. It stops “.5” from being read as 5."
        },
        {
          "term": "Trailing zero",
          "def": "A zero after a decimal point at the end of a whole number, as in 5.0 mg. Never write it; it can be read as 50."
        },
        {
          "term": "Error-prone abbreviation",
          "def": "A short form that has caused harm because it was misread, such as U for units or QD for daily. ISMP lists them."
        },
        {
          "term": "Tuberculin syringe",
          "def": "A 1-mL syringe marked in hundredths of a mL (0.01 mL). Used for small volumes under 1 mL."
        }
      ],
      "sections": [
        {
          "heading": "The conversion facts you must know",
          "keyIdea": "A handful of facts covers almost every dose problem; learn them cold so you never guess under pressure.",
          "source": "Standard conversion factors used in Rounds questions (metric, household, weight)",
          "body": "<p>Dose problems use two kinds of units. Metric units measure drugs: grams, milligrams, micrograms, liters, and milliliters. Household units are what clients use at home: teaspoons, tablespoons, and ounces. Weight may come in pounds or kilograms.</p><p>The facts in the table are the ones this site’s questions use. Some books round differently, such as 1 oz = 29.6 mL. Use these values unless a question gives you a different one.</p><p>In the metric system, each step is 1,000. A gram is 1,000 mg. A milligram is 1,000 mcg. So a gram is 1,000,000 mcg. If a dose looks a thousand times off, suspect a missed conversion.</p>",
          "table": {
            "caption": "Conversion facts used on this site",
            "headers": [
              "Unit",
              "Equals",
              "Tip"
            ],
            "rows": [
              [
                "1 g",
                "1,000 mg",
                "Larger to smaller: multiply by 1,000"
              ],
              [
                "1 mg",
                "1,000 mcg",
                "Smaller to larger: divide by 1,000"
              ],
              [
                "1 L",
                "1,000 mL",
                "1.5 L = 1,500 mL"
              ],
              [
                "1 kg",
                "2.2 lb",
                "Pounds to kg: divide by 2.2"
              ],
              [
                "1 tsp",
                "5 mL",
                "2 tsp = 10 mL"
              ],
              [
                "1 tbsp",
                "15 mL",
                "1 tbsp = 3 tsp"
              ],
              [
                "1 oz",
                "30 mL",
                "8 oz cup = 240 mL"
              ]
            ]
          },
          "check": {
            "q": "How many mL are in 1.5 oz of juice?",
            "a": "1.5 oz × 30 mL/oz = 45 mL."
          }
        },
        {
          "heading": "Metric conversions: move the decimal three places",
          "keyIdea": "Going to a smaller unit makes the number bigger; going to a larger unit makes the number smaller. Each metric step moves the decimal three places.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Think of it this way. A smaller unit needs more of itself to hold the same amount. So when you change grams to milligrams, the number grows. Multiply by 1,000, or move the decimal three places to the right.</p><p>When you change micrograms to milligrams, the unit gets bigger, so the number shrinks. Divide by 1,000, or move the decimal three places to the left.</p><p>Dimensional analysis does the same job in writing. You set up the conversion as a fraction. The unit you want to cancel goes on the bottom. Then the units cancel, and only the unit you need is left. This method shows you right away if you flipped the fraction.</p>",
          "steps": [
            "Write the amount and its unit.",
            "Decide: is the new unit smaller (number grows) or larger (number shrinks)?",
            "Multiply or divide by 1,000 for each metric step.",
            "Check: does the size of the answer make sense?"
          ],
          "example": "<p><b>Problem:</b> Convert 0.25 g to mg, and 500 mcg to mg.</p><p><b>0.25 g to mg:</b> mg is smaller, so multiply. 0.25 × 1,000 = 250 mg.<br><b>By dimensional analysis:</b> 0.25 g × (1,000 mg ÷ 1 g) = 250 mg. The g cancels.</p><p><b>500 mcg to mg:</b> mg is larger, so divide. 500 ÷ 1,000 = 0.5 mg. Note the leading zero.<br><b>By dimensional analysis:</b> 500 mcg × (1 mg ÷ 1,000 mcg) = 0.5 mg.</p>"
        },
        {
          "heading": "Pounds to kilograms",
          "keyIdea": "Divide pounds by 2.2 to get kilograms, and carry the full number until the final answer unless the question says to round the weight.",
          "source": "Standard conversion factors used in Rounds questions (metric, household, weight)",
          "body": "<p>Many drugs are dosed by weight in kilograms. Scales and clients often give weight in pounds. A kilogram is heavier than a pound, so the kg number is always smaller. Divide pounds by 2.2.</p><p>To go the other way, multiply kg by 2.2. A client who weighs 68 kg weighs 149.6 lb.</p><p>Rounding the weight too early can shift the final dose. Keep the full number in your calculator. Round the weight only when the question tells you to, such as “round the weight to the nearest tenth.” If it does, round the weight, then use that rounded weight in the rest of the problem.</p>",
          "example": "<p><b>Problem:</b> A child weighs 45 lb. What is the weight in kg, rounded to the tenth?</p><p>45 ÷ 2.2 = 20.4545…<br>Look at the hundredths digit: 5. Five or more rounds up.<br><b>Answer:</b> 20.5 kg.</p><p><b>Quick check:</b> the kg number should be a bit less than half the pounds. Half of 45 is 22.5, so 20.5 makes sense.</p>",
          "check": {
            "q": "A client weighs 33 lb. What is the weight in kg?",
            "a": "33 ÷ 2.2 = 15 kg. It is an exact answer, so no rounding is needed."
          }
        },
        {
          "heading": "Household measures and intake and output",
          "keyIdea": "Turn every spoon, ounce, and cup into mL, then add; I&O is always recorded in mL.",
          "source": "Standard nursing documentation practice (24-hour clock, intake and output)",
          "body": "<p>Clients and families think in cups, ounces, and spoons. Your chart uses mL. Convert each item first, then add.</p><p>Intake counts anything that is liquid at room temperature. That includes water, coffee, juice, milk, broth, gelatin, ice pops, and ice cream. It also includes IV fluids, piggybacks, and tube feedings. Ice chips count as about half their volume as water.</p><p>Output counts urine, emesis, liquid stool, drain output, and suction. Compare the two totals. Intake much higher than output may mean fluid retention. Output much higher than intake may mean fluid loss. Adults should make at least 30 mL of urine per hour.</p>",
          "example": "<p><b>Problem:</b> Over 8 hours a client drinks 8 oz of coffee, 6 oz of juice, and 360 mL of water. She voids 350 mL and 400 mL. Find intake and output.</p><p>Coffee: 8 × 30 = 240 mL<br>Juice: 6 × 30 = 180 mL<br>Water: 360 mL<br><b>Intake:</b> 240 + 180 + 360 = 780 mL<br><b>Output:</b> 350 + 400 = 750 mL</p><p>Intake is 30 mL more than output. That is close to balanced.</p>"
        },
        {
          "heading": "The 24-hour clock",
          "keyIdea": "For 1 PM to 11:59 PM, add 12 to the hour; midnight is 0000, and times after it start a new day.",
          "source": "Standard nursing documentation practice (24-hour clock, intake and output)",
          "body": "<p>Hospitals use the 24-hour clock so no one confuses morning and night. Write four digits with no colon and no AM or PM. Morning hours stay the same, with a leading zero: 7:30 AM is 0730.</p><p>For afternoon and evening, add 12 to the hour. 3:15 PM becomes 1515. To read it back, subtract 12. So 2240 is 10:40 PM.</p><p>Midnight is the tricky one. 12:30 AM is 0030, not 1230. Noon is 1200.</p><p>When a dose or infusion runs past midnight, subtract 24 hours from the total. Start at 2130 and add 4 hours 30 minutes. That gives 2600, which is 0200 the next day.</p>",
          "table": {
            "caption": "Converting clock times",
            "headers": [
              "Standard time",
              "24-hour time"
            ],
            "rows": [
              [
                "12:30 AM",
                "0030"
              ],
              [
                "7:30 AM",
                "0730"
              ],
              [
                "12:00 noon",
                "1200"
              ],
              [
                "3:15 PM",
                "1515"
              ],
              [
                "7:45 PM",
                "1945"
              ],
              [
                "10:40 PM",
                "2240"
              ]
            ]
          }
        },
        {
          "heading": "Rounding: follow the question first",
          "keyIdea": "Do all the math with full numbers, round once at the end, and use the rounding rule the question gives.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Rounding is where many correct setups lose points. The first rule is simple: do what the question says. If it says “round to the nearest tenth,” give one digit after the decimal.</p><p>If the question gives no rule, use a common default. Volumes over 1 mL are rounded to the tenth, because most syringes and cups are marked that way. Volumes under 1 mL are rounded to the hundredth. A 1-mL tuberculin syringe can measure 0.01 mL.</p><p>To round, look at the digit just past the place you want. Five or more rounds up. Four or less stays the same. Drops per minute are rounded to a whole number, since you cannot give part of a drop.</p>",
          "bullets": [
            "5 ÷ 3 = 1.666… mL. Over 1 mL, so round to the tenth: <b>1.7 mL</b>.",
            "0.375 mL is under 1 mL, so round to the hundredth: <b>0.38 mL</b>.",
            "Never round in the middle. Rounding a weight or a concentration early can change the final answer.",
            "Drop trailing zeros after rounding. Write 2 mL, not 2.0 mL."
          ]
        },
        {
          "heading": "Safe notation: zeros, units, and abbreviations",
          "keyIdea": "Write numbers and units so they cannot be misread: a leading zero always, a trailing zero never, and the words spelled out.",
          "source": "ISMP safe-practice guidance (leading/trailing zeros, high-alert drugs)",
          "body": "<p>The Institute for Safe Medication Practices (ISMP) tracks notation that has hurt clients. The Joint Commission bans some of it in orders. You must know these rules, both to write safely and to catch a bad order.</p><p>A missing leading zero turns .5 mg into 5 mg if the decimal point is faint. That is a tenfold overdose. A trailing zero turns 5.0 mg into 50 mg. The letter U can look like a 0 or a 4, so 4U can be read as 40 units. That is why “units” is always spelled out, especially for insulin and heparin.</p><p>If you see error-prone notation in an order, do not guess. Clarify it with the prescriber before you give the drug.</p>",
          "table": {
            "caption": "Error-prone notation and the safe fix",
            "headers": [
              "Do not write",
              "Can be misread as",
              "Write instead"
            ],
            "rows": [
              [
                ".5 mg (naked decimal)",
                "5 mg",
                "0.5 mg"
              ],
              [
                "5.0 mg (trailing zero)",
                "50 mg",
                "5 mg"
              ],
              [
                "U or u",
                "0, 4, or cc (4U read as 40)",
                "units"
              ],
              [
                "IU",
                "IV or 10",
                "international units"
              ],
              [
                "µg",
                "mg",
                "mcg"
              ],
              [
                "cc",
                "U or 00",
                "mL"
              ],
              [
                "QD, QOD",
                "Each other (daily vs every other day)",
                "daily, every other day"
              ],
              [
                "MS, MSO4, MgSO4",
                "Morphine vs magnesium sulfate",
                "The full drug name"
              ],
              [
                "SC, SQ, sub q",
                "SL or “5 every”",
                "subcut"
              ],
              [
                "10000 units (no comma)",
                "1,000 or 100,000",
                "10,000 units"
              ]
            ]
          }
        },
        {
          "heading": "Common traps",
          "keyIdea": "Most wrong answers come from a skipped conversion, early rounding, or a misread number, not from hard math.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Read the stem twice. Circle the unit in the order and the unit on the label. If they differ, convert before anything else.</p>",
          "table": {
            "caption": "Traps and how to avoid them",
            "headers": [
              "Trap",
              "What goes wrong",
              "Fix"
            ],
            "rows": [
              [
                "Mixed units",
                "Order in mg, label in mcg; answer is 1,000 times off",
                "Convert first so both match"
              ],
              [
                "Wrong direction",
                "Multiplying when you should divide",
                "Smaller unit means a bigger number"
              ],
              [
                "Rounding the weight early",
                "Final dose drifts",
                "Round once, at the end, unless told otherwise"
              ],
              [
                "Ignoring the rounding rule",
                "Typing 1.67 when the question asked for tenths",
                "Reread the last line of the item"
              ],
              [
                "Trailing zero in your answer",
                "Typing 2.0 for 2",
                "Type the number only, with no extra zero"
              ],
              [
                "Midnight on the 24-hour clock",
                "Writing 2600 or 1230 AM",
                "Subtract 24; 12:30 AM is 0030"
              ],
              [
                "Ice chips counted in full",
                "Intake too high",
                "Count about half the volume"
              ]
            ]
          }
        },
        {
          "heading": "How the NCLEX tests this",
          "keyIdea": "Expect a fill-in-the-blank item where you convert household measures to mL and add them; the unit is given, so type only the number.",
          "source": "Added for the NCLEX: sample fill-in-the-blank item (standard method)",
          "body": "<p><b>Sample item:</b> At lunch a client drinks 6 oz of orange juice, 8 oz of milk, and 4 oz of gelatin. He also drinks half of a 12-oz can of soda. What is the client’s oral intake in mL? Record your answer as a whole number.</p><p>The answer blank already shows “mL.” You type only the number.</p>",
          "steps": [
            "Find what is asked: oral intake, in mL, as a whole number.",
            "List every item. Gelatin counts because it is liquid at room temperature.",
            "Find the soda amount first: half of 12 oz = 6 oz.",
            "Convert each item: juice 6 × 30 = 180 mL; milk 8 × 30 = 240 mL; gelatin 4 × 30 = 120 mL; soda 6 × 30 = 180 mL.",
            "Add: 180 + 240 + 120 + 180 = 720 mL.",
            "Check: the total is 24 oz, and 24 × 30 = 720. The answers match.",
            "<b>Type: 720</b>"
          ]
        },
        {
          "heading": "Worked case: a 12-hour shift of numbers",
          "keyIdea": "One shift can ask you to convert weight, total I&O, use the 24-hour clock, and catch an unsafe order, all before lunch.",
          "source": "Added: worked bedside case using standard dosage-calculation method",
          "body": "<p>Mr. Okafor, 66, is admitted with pneumonia. His wife says he weighs 198 lb. You work 0700 to 1900. He has IV fluids running at 75 mL/hr for your whole shift.</p><p>By 1900 he has had 8 oz of coffee, 4 oz of broth, and 300 mL of water by mouth. He voided 450 mL, 380 mL, and 520 mL. He also vomited 150 mL once.</p><p>At 1400 you read a new order: “Morphine 4.0 mg IV q4h PRN pain.”</p>",
          "steps": [
            "<b>Weight:</b> 198 ÷ 2.2 = 90 kg. Record it in kg for weight-based drugs.",
            "<b>IV intake:</b> 75 mL/hr × 12 hr = 900 mL.",
            "<b>Oral intake:</b> coffee 8 × 30 = 240 mL; broth 4 × 30 = 120 mL; water 300 mL. Oral total = 660 mL.",
            "<b>Total intake:</b> 660 + 900 = 1,560 mL.",
            "<b>Output:</b> urine 450 + 380 + 520 = 1,350 mL; plus emesis 150 mL = 1,500 mL.",
            "<b>Balance:</b> 1,560 − 1,500 = +60 mL. His urine averages over 30 mL/hr, so it is adequate.",
            "<b>The order:</b> “4.0 mg” has a trailing zero and could be read as 40 mg. Morphine is a high-alert drug. Clarify with the prescriber and ask for “morphine 4 mg.”",
            "<b>Time check:</b> if he gets a dose at 1430, the next is due no sooner than 1830, which is 6:30 PM."
          ],
          "check": {
            "q": "Mr. Okafor’s night nurse gives the PRN morphine at 2330. When is the earliest next dose, in 24-hour time?",
            "a": "2330 + 4 hours = 2730. Subtract 24 hours: 0330 the next day."
          }
        },
        {
          "heading": "Course source & clinical clarification",
          "source": "Rounds lesson notes: sources and clarifications for this lesson",
          "bullets": [
            "This lesson is not taken from the course IV handout (Practice Dosage Calc IV). The handout’s IV formulas are taught in the IV lessons of this module.",
            "The conversion facts here (1 kg = 2.2 lb, 1 tsp = 5 mL, 1 tbsp = 15 mL, 1 oz = 30 mL) are the ones this site’s questions use. Some references use 1 oz = 29.57 mL; use 30 mL on tests unless told otherwise.",
            "The default rounding rule (over 1 mL to the tenth, under 1 mL to the hundredth) is a common convention, not a law. The question’s own instruction always wins.",
            "The safe-notation rules come from ISMP’s list of error-prone abbreviations and The Joint Commission’s “Do Not Use” list.",
            "Counting ice chips as about half their volume is a common rule of thumb; follow your facility’s policy.",
            "Added for the NCLEX: the sample intake item and the Mr. Okafor case."
          ]
        }
      ],
      "pearls": [
        "Before you calculate, ask: what unit does the order use, and what unit does the label use?",
        "A tablet or mL answer that seems huge or tiny usually means a missed conversion.",
        "Carry full numbers in your calculator and round only once, at the very end.",
        "Read clock times aloud in 24-hour form at handoff to avoid AM and PM mix-ups."
      ],
      "redFlags": [
        "Any order with a trailing zero, a naked decimal, or “U” for units. Clarify before giving.",
        "An answer that is 10, 100, or 1,000 times the usual dose. Stop and recheck the units.",
        "An adult whose urine output is under 30 mL/hr. Report it to the provider.",
        "“MS” or “MSO4” on an order. It could mean morphine or magnesium. Clarify it."
      ],
      "checks": [
        {
          "q": "Order: 0.3 g. How many mg is this?",
          "a": "g to mg is a smaller unit, so multiply: 0.3 × 1,000 = 300 mg."
        },
        {
          "q": "The label says 2,500 mcg. How many mg is this?",
          "a": "mcg to mg is a larger unit, so divide: 2,500 ÷ 1,000 = 2.5 mg."
        },
        {
          "q": "A client takes 1 tbsp plus 2 tsp of liquid medicine. How many mL is that?",
          "a": "1 tbsp = 15 mL. 2 tsp = 2 × 5 = 10 mL. Total: 15 + 10 = 25 mL."
        },
        {
          "q": "A client weighs 163 lb. What is the weight in kg, rounded to the tenth?",
          "a": "163 ÷ 2.2 = 74.0909… To round to the tenth, look at the hundredths digit. It is 9, which is 5 or more, so the 0 rounds up to 1: 74.1 kg."
        },
        {
          "q": "Write 7:45 PM and 12:10 AM in 24-hour time.",
          "a": "7:45 PM: add 12 to the hour, so 1945. 12:10 AM is just after midnight, so 0010."
        },
        {
          "q": "An order reads “warfarin 5.0 mg PO daily.” What is the problem?",
          "a": "It has a trailing zero. 5.0 mg could be misread as 50 mg, a tenfold overdose of an anticoagulant. Clarify the order and use “5 mg.”"
        }
      ]
    },
    {
      "id": "dc-oral",
      "title": "Oral Doses: Tablets & Liquids",
      "exemplar": null,
      "summary": "Use desired-over-have and dimensional analysis to find how many tablets or mL to give, convert units first, split tablets safely, and measure liquids and potassium chloride correctly.",
      "objectives": [
        "You can use desired-over-have and dimensional analysis to find the number of tablets or capsules to give.",
        "You can convert the ordered dose to the label’s unit before you calculate, such as mg to mcg.",
        "You can calculate mL of an oral liquid labeled in mg per 5 mL and round it correctly.",
        "You can decide when a tablet may be split and when it must not be split or crushed.",
        "You can recognize when a dose needs too many tablets and stop to clarify.",
        "You can calculate and safely give an mEq dose of oral potassium chloride solution."
      ],
      "bigPicture": "<p>Oral drugs are the doses you will give most often. The math is short, but it has to be right every time. One wrong step can mean half a dose, or ten times the dose.</p><p>Every oral problem asks the same thing. How much of what I have on hand gives the dose that was ordered? You will answer it with one formula, called desired over have. You will also learn dimensional analysis, which lets the units check your work.</p><p>This lesson also covers the judgment around the math. You will learn when a tablet can be split, why a dose of eight tablets is a warning sign, and why kitchen spoons are not safe. You will learn how to measure liquid doses and how to give potassium chloride, a high-alert drug, by mouth. On the NCLEX, the stem often hides a unit change, so always convert first.</p>",
      "recap": [
        "Desired-over-have: (Desired ÷ Have) × Quantity = amount to give.",
        "Convert units first so the desired dose and the have dose use the same unit.",
        "For liquids, the quantity is the volume on the label, such as 5 mL in 250 mg/5 mL.",
        "Split only scored tablets. Never split or crush extended-release or enteric-coated tablets, and never split capsules.",
        "If a dose needs more than about 2 to 3 tablets, recheck the order and the label before you give it.",
        "Measure liquids with an oral syringe or marked cup, never a kitchen spoon.",
        "Potassium chloride oral solution is ordered in mEq. Dilute it in at least 4 oz (120 mL) of cold water or juice.",
        "Ask whether the answer makes sense: most oral doses are 0.5 to 3 tablets or a few mL to about 30 mL."
      ],
      "keyTerms": [
        {
          "term": "Desired (D)",
          "def": "The dose the prescriber ordered, such as 40 mg. Some books call it the ordered dose."
        },
        {
          "term": "Have (H)",
          "def": "The amount of drug in one tablet, capsule, or measured volume on the label, such as 20 mg per tablet."
        },
        {
          "term": "Quantity (Q)",
          "def": "The form or volume that holds the have amount: 1 tablet, 1 capsule, or 5 mL of liquid."
        },
        {
          "term": "Dimensional analysis",
          "def": "A method that sets up conversions as fractions so unwanted units cancel and only the answer’s unit remains."
        },
        {
          "term": "Scored tablet",
          "def": "A tablet with a line pressed into it so it can be split evenly. Only scored tablets should be split."
        },
        {
          "term": "Extended-release (ER, XL, SR)",
          "def": "A tablet or capsule that releases drug slowly. Splitting or crushing it can release the whole dose at once."
        },
        {
          "term": "Enteric-coated (EC)",
          "def": "A tablet with a coating that protects the stomach or the drug. Crushing or splitting breaks the coating."
        },
        {
          "term": "Oral syringe",
          "def": "A needle-free syringe for liquid medicines, marked in mL. It cannot attach to an IV line."
        },
        {
          "term": "Suspension",
          "def": "A liquid with drug particles that settle. Shake it well before you measure, or the dose will be wrong."
        },
        {
          "term": "Milliequivalent (mEq)",
          "def": "A unit for electrolytes such as potassium. It measures chemical activity, not weight. Potassium chloride is ordered in mEq."
        }
      ],
      "sections": [
        {
          "heading": "Desired over have: the core formula",
          "keyIdea": "Divide what is ordered by what one tablet or volume holds, then multiply by that tablet or volume.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Desired over have is the formula most nurses learn first. It reads: (Desired ÷ Have) × Quantity. Desired is the ordered dose. Have is the strength on the label. Quantity is what that strength comes in, such as 1 tablet or 5 mL.</p><p>Dimensional analysis gives the same answer. You start with the order. Then you multiply by the label written as a fraction, with the drug unit on the bottom so it cancels. If you set it up upside down, the units will not cancel. That warns you before you give the drug.</p><p>Use whichever method you trust. On a test, using one to check the other catches most errors.</p>",
          "steps": [
            "Read the order: drug, dose, route, and time.",
            "Read the label: strength per tablet or per volume.",
            "Check that the units match. If not, convert first.",
            "Set up (D ÷ H) × Q and solve.",
            "Ask: does this make sense?"
          ],
          "example": "<p><b>Order:</b> furosemide 40 mg PO daily. <b>On hand:</b> furosemide 20 mg tablets.</p><p><b>Desired over have:</b> (40 mg ÷ 20 mg) × 1 tablet = 2 tablets.</p><p><b>Dimensional analysis:</b> 40 mg × (1 tablet ÷ 20 mg) = 2 tablets. The mg cancels, leaving tablets.</p><p><b>Sense check:</b> the order is twice the tablet strength, so 2 tablets fits.</p>"
        },
        {
          "heading": "Convert first when the units do not match",
          "keyIdea": "If the order is in mg and the label is in mcg, change one so both match before you divide.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>A common trap is an order in one unit and a label in another. You cannot divide milligrams by micrograms. The answer would be off by 1,000.</p><p>It is usually easiest to convert the order into the label’s unit. Then the have and the desired match, and the math is simple.</p><p>Dimensional analysis handles this in one line. You add the conversion factor as an extra fraction. Each unit you do not want cancels in turn.</p>",
          "example": "<p><b>Order:</b> levothyroxine 0.1 mg PO daily. <b>On hand:</b> levothyroxine 50 mcg tablets.</p><p><b>Convert:</b> 0.1 mg × 1,000 = 100 mcg.<br><b>Desired over have:</b> (100 mcg ÷ 50 mcg) × 1 tablet = 2 tablets.</p><p><b>Dimensional analysis:</b> 0.1 mg × (1,000 mcg ÷ 1 mg) × (1 tablet ÷ 50 mcg) = 2 tablets.</p><p><b>Another one:</b> order digoxin 125 mcg; on hand digoxin 0.25 mg scored tablets. 0.25 mg = 250 mcg. 125 ÷ 250 = 0.5 tablet.</p>",
          "check": {
            "q": "Order: 0.5 g. On hand: 250 mg tablets. How many tablets?",
            "a": "Convert: 0.5 g × 1,000 = 500 mg. (500 ÷ 250) × 1 = 2 tablets."
          }
        },
        {
          "heading": "Splitting tablets: when it is safe",
          "keyIdea": "Split only a scored tablet, and only when the drug is not extended-release, enteric-coated, or a capsule.",
          "source": "Standard medication administration practice (tablet splitting, do-not-crush products)",
          "body": "<p>Sometimes the math gives half a tablet. A half is fine if the tablet is scored. The score line lets it break into two equal parts. Use a tablet splitter, not your fingers or a knife. Many pharmacies will send the half dose already split.</p><p>Some tablets must never be split or crushed. Extended-release tablets hold a whole day of drug. Breaking them can release it all at once and cause an overdose. Enteric-coated tablets lose their protective coat. Capsules cannot be split evenly.</p><p>If the dose needs part of a tablet you cannot split, do not guess. Ask the pharmacy for another strength or a liquid form.</p>",
          "bullets": [
            "<b>OK to split:</b> a scored, plain tablet, such as metoprolol tartrate 25 mg scored, when 12.5 mg is ordered: (12.5 ÷ 25) × 1 = 0.5 tablet.",
            "<b>Do not split or crush:</b> ER, XL, SR, CR, LA, or EC products, such as nifedipine ER or enteric-coated aspirin.",
            "<b>Do not split:</b> capsules, unscored tablets, or film-coated tablets the label says to swallow whole.",
            "<b>Check:</b> your facility’s do-not-crush list before crushing any drug for a client who cannot swallow."
          ]
        },
        {
          "heading": "Too many tablets is a red flag",
          "keyIdea": "If a dose needs more than about 2 to 3 tablets, stop and recheck before you give it.",
          "source": "ISMP safe-practice guidance (leading/trailing zeros, high-alert drugs)",
          "body": "<p>Drugs are made in strengths that fit common doses. Most oral doses need one or two tablets. Sometimes three. When your answer says five, eight, or ten tablets, something is likely wrong.</p><p>The cause may be a decimal error in the order. It may be the wrong strength sent from the pharmacy. It may be your own math. Recheck all three before going on.</p><p>The same rule works the other way. An answer like 0.1 tablet cannot be measured and is likely wrong. Do not give odd doses without asking. Call the pharmacy for the right strength, or clarify the order with the prescriber.</p>",
          "example": "<p><b>Order:</b> lisinopril 20 mg PO daily. <b>Sent:</b> lisinopril 2.5 mg tablets.</p><p>(20 mg ÷ 2.5 mg) × 1 tablet = 8 tablets.</p><p><b>Action:</b> the math is right, but 8 tablets is a red flag. Do not give eight tablets. Call the pharmacy for 20 mg tablets, or a strength that needs no more than two.</p>"
        },
        {
          "heading": "Oral liquids labeled in mg per 5 mL",
          "keyIdea": "For liquids, the quantity is the volume on the label, so the answer comes out in mL, not tablets.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Liquid labels give the strength in a volume, such as amoxicillin 250 mg/5 mL. That means every 5 mL holds 250 mg. In the formula, Have is 250 mg and Quantity is 5 mL.</p><p>Be careful: the same drug can come in more than one strength. Amoxicillin comes as 250 mg/5 mL and 400 mg/5 mL. Using the wrong bottle changes the volume. Always read the label in your hand, not the one in your memory.</p><p>Round the answer the way the question asks. With no rule given, round volumes over 1 mL to the tenth.</p>",
          "example": "<p><b>Order:</b> amoxicillin 500 mg PO. <b>On hand:</b> amoxicillin 250 mg/5 mL.<br>(500 ÷ 250) × 5 mL = 10 mL.</p><p><b>Order:</b> amoxicillin 300 mg PO. <b>On hand:</b> amoxicillin 400 mg/5 mL.<br>(300 ÷ 400) × 5 mL = 3.75 mL. Over 1 mL, so round to the tenth: 3.8 mL.</p><p><b>Dimensional analysis:</b> 300 mg × (5 mL ÷ 400 mg) = 3.75 mL, rounded to 3.8 mL.</p>",
          "check": {
            "q": "Order: 75 mg. On hand: 25 mg/5 mL. How many mL?",
            "a": "(75 ÷ 25) × 5 mL = 15 mL."
          }
        },
        {
          "heading": "Measuring liquids: oral syringes, not spoons",
          "keyIdea": "Use an oral syringe or a marked medicine cup; kitchen spoons vary in size and cause dosing errors, especially in children.",
          "source": "Standard pediatric dosing references (safe dose range)",
          "body": "<p>A kitchen teaspoon can hold far more or less than 5 mL. For a child, that difference matters. Teach families to use the oral syringe or dosing cup that comes with the drug. Doses should be written in mL, not teaspoons.</p><p>Use an oral syringe for any dose under 5 mL or any odd volume like 4.7 mL. Medicine cups are hard to read below 5 mL. Oral syringes do not fit IV ports, so they help prevent giving an oral drug into a vein.</p><p>Shake suspensions well. Give a small amount at a time into the side of a child’s cheek.</p>",
          "example": "<p><b>Order:</b> acetaminophen 150 mg PO every 6 hours PRN fever, for a child who weighs 22 lb. <b>On hand:</b> acetaminophen 160 mg/5 mL. A common safe range is 10 to 15 mg/kg per dose.</p><p><b>Weight:</b> 22 ÷ 2.2 = 10 kg.<br><b>Safe range:</b> 10 × 10 = 100 mg to 10 × 15 = 150 mg per dose. The ordered 150 mg is within range.<br><b>Volume:</b> (150 ÷ 160) × 5 mL = 4.6875 mL. Round to the tenth: 4.7 mL.</p><p>Draw up 4.7 mL in an oral syringe.</p>"
        },
        {
          "heading": "Potassium chloride oral solution in mEq",
          "keyIdea": "Oral KCl is dosed in mEq; calculate the mL, then dilute it in at least 4 oz of cold water or juice.",
          "source": "Potassium chloride oral solution prescribing information (dilution, 40 mEq per-dose limit)",
          "body": "<p>Potassium chloride (KCl) is a high-alert drug. Too much potassium can stop the heart. It is ordered in milliequivalents, or mEq. The common 10% oral solution has 20 mEq in every 15 mL.</p><p>The math is the same as for any liquid. Desired is the mEq ordered. Have is 20 mEq. Quantity is 15 mL.</p><p>Liquid KCl irritates the stomach and tastes bitter. Dilute each dose in at least 4 oz (120 mL) of cold water or juice. Give it with or after a meal. Check the latest potassium level and urine output first. Labels limit a single oral dose to 40 mEq.</p>",
          "example": "<p><b>Order:</b> potassium chloride 40 mEq PO now. <b>On hand:</b> KCl oral solution 20 mEq/15 mL.</p><p><b>Desired over have:</b> (40 ÷ 20) × 15 mL = 30 mL.<br><b>Dimensional analysis:</b> 40 mEq × (15 mL ÷ 20 mEq) = 30 mL.</p><p>Mix the 30 mL into at least 120 mL of cold water or juice. Have the client drink it slowly with food.</p>",
          "check": {
            "q": "Order: KCl 30 mEq PO. On hand: 20 mEq/15 mL. How many mL?",
            "a": "(30 ÷ 20) × 15 mL = 22.5 mL. Dilute it in at least 120 mL of liquid."
          }
        },
        {
          "heading": "Common traps",
          "keyIdea": "Wrong-unit math, the wrong bottle strength, and splitting the wrong tablet cause most oral dosing errors.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Slow down at the label. Most of these traps are reading errors, not math errors.</p>",
          "table": {
            "caption": "Oral dosing traps",
            "headers": [
              "Trap",
              "Example",
              "Fix"
            ],
            "rows": [
              [
                "Units not converted",
                "0.1 mg ordered, 50 mcg tablets: 0.1 ÷ 50",
                "Change 0.1 mg to 100 mcg first"
              ],
              [
                "Quantity left out",
                "250 mg/5 mL: answering 2 instead of 10 mL",
                "Multiply by the label volume"
              ],
              [
                "Wrong concentration",
                "Using 400 mg/5 mL math on a 250 mg/5 mL bottle",
                "Read the bottle in your hand"
              ],
              [
                "Splitting ER or EC tablets",
                "Halving nifedipine ER",
                "Ask for another strength or form"
              ],
              [
                "Too many tablets",
                "8 tablets for one dose",
                "Stop and recheck the order and strength"
              ],
              [
                "Kitchen spoon",
                "“Give 1 teaspoon” at home",
                "Use the oral syringe; dose in mL"
              ],
              [
                "KCl not diluted",
                "Giving 30 mL straight",
                "Dilute in at least 120 mL of liquid"
              ]
            ]
          }
        },
        {
          "heading": "How the NCLEX tests this",
          "keyIdea": "A typical item gives an order and a liquid label; set up desired over have, follow the rounding rule, and type only the number.",
          "source": "Added for the NCLEX: sample fill-in-the-blank item (standard method)",
          "body": "<p><b>Sample item:</b> A provider orders cephalexin 375 mg PO every 12 hours. The pharmacy sends cephalexin oral suspension 250 mg/5 mL. How many mL will the nurse give per dose? Record your answer to the nearest tenth.</p><p>The answer blank shows “mL.” Type the number only.</p>",
          "steps": [
            "Find what is asked: mL per dose, to the nearest tenth.",
            "Check units: order in mg, label in mg. No conversion is needed.",
            "Desired = 375 mg. Have = 250 mg. Quantity = 5 mL.",
            "(375 ÷ 250) × 5 mL = 1.5 × 5 = 7.5 mL.",
            "Check with dimensional analysis: 375 mg × (5 mL ÷ 250 mg) = 7.5 mL.",
            "Sense check: the order is 1.5 times the strength in 5 mL, so a bit more than 5 mL fits.",
            "It is already in tenths, with no trailing zero needed.",
            "<b>Type: 7.5</b>"
          ]
        },
        {
          "heading": "Worked case: morning meds for heart failure",
          "keyIdea": "One med pass can need three different calculations; check each one, and check labs before high-alert drugs.",
          "source": "Added: worked bedside case using standard dosage-calculation method",
          "body": "<p>Mrs. Haddad, 74, has heart failure. This morning her potassium is 3.2 mEq/L (normal 3.5 to 5.0). Her urine output overnight was 900 mL. She swallows pills well.</p><p>Her 0900 orders are potassium chloride 40 mEq PO, furosemide 20 mg PO, and acetaminophen 650 mg PO PRN for a headache she reports. The pharmacy has sent KCl 20 mEq/15 mL solution, furosemide 40 mg scored tablets, and acetaminophen 325 mg tablets.</p>",
          "steps": [
            "<b>KCl:</b> her potassium is low and her kidneys are making urine, so giving it is safe. (40 ÷ 20) × 15 mL = 30 mL. Dilute it in at least 120 mL of cold juice and give it with breakfast.",
            "<b>Furosemide:</b> (20 ÷ 40) × 1 tablet = 0.5 tablet. The tablet is scored and plain, so split it with a tablet splitter.",
            "<b>Acetaminophen:</b> (650 ÷ 325) × 1 tablet = 2 tablets. Two tablets is a normal count.",
            "<b>Safety link:</b> furosemide makes her lose potassium. That is why the KCl matters. Recheck her potassium as ordered.",
            "<b>Sense check:</b> 30 mL, half a tablet, and 2 tablets are all reasonable amounts.",
            "<b>Document:</b> each drug, dose, time, and her response. Note that the KCl was diluted."
          ],
          "check": {
            "q": "The next day the KCl order changes to 20 mEq. How many mL do you give?",
            "a": "(20 ÷ 20) × 15 mL = 15 mL. Still dilute it in at least 120 mL of liquid."
          }
        },
        {
          "heading": "Course source & clinical clarification",
          "source": "Rounds lesson notes: sources and clarifications for this lesson",
          "bullets": [
            "This lesson is not taken from the course IV handout (Practice Dosage Calc IV). It teaches the standard desired-over-have and dimensional analysis methods that the handout’s IV formulas build on.",
            "The “more than about 2 to 3 tablets” rule is a common safe-practice cue, not a fixed limit. Always recheck the order and the strength.",
            "The KCl dilution (at least 4 oz of cold water) and the 40 mEq single-dose limit come from potassium chloride oral solution labels on DailyMed.",
            "The acetaminophen range of 10 to 15 mg/kg per dose is the usual pediatric dose, given every 4 to 6 hours, no more than 5 doses in 24 hours. Always check your facility’s reference.",
            "Drug strengths used here (amoxicillin 250 mg/5 mL and 400 mg/5 mL, acetaminophen 160 mg/5 mL, KCl 20 mEq/15 mL) are real U.S. products.",
            "Added for the NCLEX: the cephalexin sample item and the Mrs. Haddad case."
          ]
        }
      ],
      "pearls": [
        "Write the units in every step. If they do not cancel, the setup is wrong.",
        "For liquids, never forget the label volume. 250 mg/5 mL means multiply by 5 mL.",
        "When in doubt about splitting, ask the pharmacy. They can send the right strength or a liquid.",
        "Shake every suspension before you measure it."
      ],
      "redFlags": [
        "A dose that needs more than about 2 to 3 tablets, or a tiny fraction of a tablet.",
        "Any order to split or crush an ER, XL, SR, or EC product.",
        "Oral KCl ordered for a client with high potassium, low urine output, or kidney failure. Hold and call.",
        "A family member who plans to use a kitchen spoon for a child’s liquid medicine."
      ],
      "checks": [
        {
          "q": "Order: levothyroxine 0.05 mg PO daily. On hand: 25 mcg tablets. How many tablets?",
          "a": "Convert: 0.05 mg × 1,000 = 50 mcg. (50 ÷ 25) × 1 = 2 tablets."
        },
        {
          "q": "Order: acetaminophen 480 mg PO. On hand: 160 mg/5 mL. How many mL?",
          "a": "(480 ÷ 160) × 5 mL = 15 mL. Measure it in a marked cup or oral syringe."
        },
        {
          "q": "Order: metoprolol tartrate 12.5 mg PO. On hand: 25 mg scored tablets. How many tablets, and can you split them?",
          "a": "(12.5 ÷ 25) × 1 = 0.5 tablet. Yes. The tablet is scored and is not extended-release, so split it with a tablet splitter."
        },
        {
          "q": "Order: amoxicillin 300 mg PO. On hand: 400 mg/5 mL. How many mL, to the tenth?",
          "a": "(300 ÷ 400) × 5 mL = 3.75 mL. Round to the tenth: 3.8 mL."
        },
        {
          "q": "Order: lisinopril 20 mg PO. Pharmacy sent 2.5 mg tablets. What do you do?",
          "a": "(20 ÷ 2.5) × 1 = 8 tablets. The math is right, but 8 tablets is a red flag. Call the pharmacy for the right strength before you give it."
        }
      ]
    },
    {
      "id": "dc-injectable",
      "title": "Injections, Insulin & Reconstitution",
      "exemplar": null,
      "summary": "Calculate mL from a vial, pick the right syringe, use prefilled syringes, dose mealtime insulin with a carb ratio and correction scale, and reconstitute and label powdered drugs.",
      "objectives": [
        "You can calculate the mL to draw up from a vial labeled in mg/mL or units/mL.",
        "You can choose the right syringe and round to its markings, using hundredths on a 1-mL syringe.",
        "You can adjust a prefilled syringe, such as enoxaparin, by expelling the excess to reach the ordered dose.",
        "You can calculate a mealtime insulin dose from a carb ratio and a correction scale.",
        "You can use a reconstitution label to find the concentration and the mL to give, and label the vial correctly."
      ],
      "bigPicture": "<p>Injected drugs act fast, and many are high-alert. Opioids, heparin, and insulin all fall in this group. A mistake here can cause harm within minutes, so the math has to be exact.</p><p>The good news is that the math is the same as for oral liquids. The label gives a strength per mL. You use desired over have to find the mL. What changes is the tool. You must pick a syringe that can measure the dose, and round to its markings.</p><p>This lesson also covers three special cases. Prefilled syringes may need you to push out extra drug first. Insulin is measured in units, in an insulin syringe. Powdered drugs must be mixed with a set amount of liquid, and the label tells you the strength that results. On the NCLEX, small doses under 1 mL are common, so practice rounding to the hundredth.</p>",
      "recap": [
        "mL to draw up = (Desired ÷ Have) × 1 mL, when the label reads per mL.",
        "Under 1 mL: use a 1-mL syringe and round to the hundredth. Over 1 mL: round to the tenth, unless told otherwise.",
        "Heparin comes in many strengths per mL. Read the vial every time and get an independent double check.",
        "For a prefilled syringe larger than the dose, expel the excess to the dose mark. For a full-syringe dose of enoxaparin, do not expel the air bubble.",
        "Measure insulin only in units with a U-100 insulin syringe. Never write “U.”",
        "Mealtime insulin = carbs ÷ carb ratio + the correction dose for the current glucose.",
        "After reconstitution, use the concentration on the label, not drug amount ÷ diluent volume.",
        "Label a reconstituted vial with the date, time, strength, diluent, your initials, and when it expires."
      ],
      "keyTerms": [
        {
          "term": "Vial",
          "def": "A glass container with a rubber top that holds a liquid or powder drug. It may be single-dose or multiple-dose."
        },
        {
          "term": "Concentration",
          "def": "How much drug is in each mL, such as morphine 10 mg/mL or heparin 5,000 units/mL."
        },
        {
          "term": "Tuberculin (1-mL) syringe",
          "def": "A syringe that holds 1 mL and is marked in hundredths. Use it for doses under 1 mL. It is not for insulin."
        },
        {
          "term": "Insulin syringe",
          "def": "A syringe marked in units for U-100 insulin. Sizes hold 30, 50, or 100 units."
        },
        {
          "term": "U-100 insulin",
          "def": "Insulin with 100 units in each mL. Most insulin in the U.S. is U-100."
        },
        {
          "term": "Carbohydrate ratio",
          "def": "How many grams of carbohydrate 1 unit of mealtime insulin covers, such as 1 unit per 15 g."
        },
        {
          "term": "Correction scale",
          "def": "An ordered table that adds insulin units based on the current blood glucose. Also called a sliding scale."
        },
        {
          "term": "Prefilled syringe",
          "def": "A syringe filled by the maker with a set dose, such as enoxaparin 80 mg/0.8 mL."
        },
        {
          "term": "Reconstitution",
          "def": "Adding a set liquid (diluent) to a powdered drug to make a solution you can inject."
        },
        {
          "term": "Diluent",
          "def": "The liquid used to reconstitute a powder, such as sterile water, sodium chloride, or 1% lidocaine for some IM drugs."
        },
        {
          "term": "Displacement",
          "def": "The space the powder adds once dissolved. It is why the final volume is larger than the diluent volume."
        }
      ],
      "sections": [
        {
          "heading": "Calculating mL from a vial",
          "keyIdea": "When the label reads per mL, divide the ordered dose by the strength per mL; the answer is the mL to draw up.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Injectable labels give the strength per mL. Morphine may be 4 mg/mL or 10 mg/mL. Ketorolac is often 30 mg/mL. In the formula, Have is the amount per mL and Quantity is 1 mL.</p><p>The same drug can come in several strengths. Morphine 4 mg/mL and 10 mg/mL may sit side by side. Read the vial in your hand, then do the math from that label.</p><p>Opioids are high-alert drugs. Check the dose, the client’s pain and sedation level, and the respiratory rate before you give one. Many facilities require a second nurse to check.</p>",
          "example": "<p><b>Order:</b> morphine 4 mg IV now. <b>On hand:</b> morphine 10 mg/mL.<br>(4 ÷ 10) × 1 mL = 0.4 mL.<br><b>Dimensional analysis:</b> 4 mg × (1 mL ÷ 10 mg) = 0.4 mL.</p><p><b>Order:</b> ketorolac 15 mg IV. <b>On hand:</b> ketorolac 30 mg/mL.<br>(15 ÷ 30) × 1 mL = 0.5 mL.</p><p><b>Order:</b> furosemide 30 mg IV. <b>On hand:</b> furosemide 10 mg/mL.<br>(30 ÷ 10) × 1 mL = 3 mL.</p>"
        },
        {
          "heading": "Choosing the syringe and rounding to it",
          "keyIdea": "Pick the smallest syringe that holds the dose, and round to the marks it has: hundredths on a 1-mL syringe, tenths on a 3-mL syringe.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>You cannot give a dose your syringe cannot measure. A 3-mL syringe is marked in tenths. It cannot measure 0.25 mL. A 1-mL syringe is marked in hundredths, so it can.</p><p>That is why the usual rule is to round volumes under 1 mL to the hundredth. Volumes over 1 mL go to the tenth. Always follow the question if it gives a different rule.</p><p>Insulin is the exception. It is measured in units, never in mL. Always use an insulin syringe for insulin. Never use a tuberculin syringe for insulin, even though both hold 1 mL.</p>",
          "table": {
            "caption": "Common syringes",
            "headers": [
              "Syringe",
              "Marked in",
              "Use for"
            ],
            "rows": [
              [
                "1-mL (tuberculin)",
                "0.01 mL",
                "Doses under 1 mL, such as 0.25 mL"
              ],
              [
                "3-mL",
                "0.1 mL",
                "Doses from 1 to 3 mL, such as 1.4 mL"
              ],
              [
                "5-mL and larger",
                "0.2 mL or more",
                "Larger volumes, such as IV flushes"
              ],
              [
                "Insulin (30, 50, or 100 units)",
                "1 unit (some 30-unit: half units)",
                "U-100 insulin only"
              ]
            ]
          },
          "example": "<p><b>Order:</b> hydromorphone 0.5 mg IV. <b>On hand:</b> hydromorphone 2 mg/mL.<br>(0.5 ÷ 2) × 1 mL = 0.25 mL.</p><p>The dose is under 1 mL, so use a 1-mL syringe and draw up exactly 0.25 mL.</p>"
        },
        {
          "heading": "Heparin injections: units per mL",
          "keyIdea": "Heparin is ordered in units and comes in many strengths, so read the vial, calculate the mL, and get an independent double check.",
          "source": "ISMP safe-practice guidance (leading/trailing zeros, high-alert drugs)",
          "body": "<p>Heparin is a high-alert anticoagulant. Vials range from 1,000 to 20,000 units/mL. Mix-ups between strengths have caused deaths. Always read the strength on the vial, not just the drug name.</p><p>Subcutaneous heparin for clot prevention is often 5,000 units. If the vial is 5,000 units/mL, the dose is 1 mL. If the vial is 10,000 units/mL, the dose is 0.5 mL. The same order gives two different volumes.</p><p>Have a second nurse check the order, the vial, and your math on their own. Write “units” in full, and use commas in large numbers.</p>",
          "example": "<p><b>Order:</b> heparin 5,000 units subcut every 8 hours. <b>On hand:</b> heparin 10,000 units/mL.</p><p>(5,000 ÷ 10,000) × 1 mL = 0.5 mL.<br><b>Dimensional analysis:</b> 5,000 units × (1 mL ÷ 10,000 units) = 0.5 mL.</p><p>With a 5,000 units/mL vial instead: (5,000 ÷ 5,000) × 1 mL = 1 mL.</p>",
          "check": {
            "q": "Order: heparin 7,500 units subcut. On hand: 10,000 units/mL. How many mL?",
            "a": "(7,500 ÷ 10,000) × 1 mL = 0.75 mL. It is under 1 mL, so use a 1-mL syringe."
          }
        },
        {
          "heading": "Prefilled syringes: expel the excess",
          "keyIdea": "When a prefilled syringe holds more than the dose, push out the extra drug to the dose mark before you inject.",
          "source": "Enoxaparin prescribing information (prefilled syringe use) and standard dosing method",
          "body": "<p>Some drugs come in prefilled syringes, such as enoxaparin. Enoxaparin is 100 mg/mL in its 30 to 100 mg syringes. A 40 mg dose comes in a 0.4 mL syringe.</p><p>When the dose fills the whole syringe, give it all. Do not push out the small air bubble. The label says this avoids losing drug.</p><p>Weight-based doses often fall between syringe sizes. Choose the next larger syringe. Hold it needle down and push the extra drug into the trash until the plunger lines up with the dose mark. Then inject deep subcut into the abdomen. Do not rub the site.</p>",
          "example": "<p><b>Order:</b> enoxaparin 1 mg/kg subcut every 12 hours. <b>Client:</b> 165 lb. <b>On hand:</b> enoxaparin 80 mg/0.8 mL prefilled syringe.</p><p><b>Weight:</b> 165 ÷ 2.2 = 75 kg.<br><b>Dose:</b> 1 mg/kg × 75 kg = 75 mg.<br><b>Volume:</b> (75 ÷ 80) × 0.8 mL = 0.75 mL.<br><b>Expel:</b> 0.8 − 0.75 = 0.05 mL (5 mg).</p><p>Push the plunger to the 0.75 mL mark, then inject.</p>"
        },
        {
          "heading": "Insulin: units and the U-100 syringe",
          "keyIdea": "Insulin is measured only in units with a U-100 insulin syringe, and every dose deserves a second look.",
          "source": "ISMP safe-practice guidance (leading/trailing zeros, high-alert drugs)",
          "body": "<p>Most insulin is U-100, which means 100 units in each mL. A U-100 insulin syringe is marked in units, so you draw up the number of units ordered. No mL math is needed.</p><p>Pick the smallest syringe that holds the dose. A 30-unit syringe is easier to read for small doses. A 100-unit syringe is needed for large ones.</p><p>Insulin is high-alert. Many facilities require an independent double check. Write and say “units.” A handwritten “10U” can be read as 100. Check the blood glucose before every dose. If it is low, hold the dose and follow the hypoglycemia protocol.</p>",
          "bullets": [
            "Rapid-acting insulin (lispro, aspart) is given when the meal is in front of the client, usually within 15 minutes of eating.",
            "Regular insulin IV is mixed by pharmacy, often 100 units/100 mL (1 unit/mL). That is an IV topic covered later.",
            "Concentrated insulins, such as U-500, need special pens or syringes. Never convert them by hand on a U-100 syringe."
          ]
        },
        {
          "heading": "Mealtime insulin: carb ratio plus correction",
          "keyIdea": "Add the meal dose from the carb ratio to the correction dose for the current glucose; the sum is the units you give.",
          "source": "Standard basal-bolus insulin dosing method (carbohydrate ratio and correction scale)",
          "body": "<p>Many clients get mealtime insulin in two parts. The first part covers the food. The carb ratio says how many grams one unit covers. Divide the meal’s carbs by that number.</p><p>The second part corrects a high glucose before the meal. The prescriber orders a correction scale. Find the client’s glucose in the table and read the extra units.</p><p>Add the two parts. If the client will not eat, give no meal dose. Follow the order on whether to give the correction alone. The scale below is only an example. Always use the client’s own order.</p>",
          "table": {
            "caption": "Sample correction scale (example only)",
            "headers": [
              "Blood glucose (mg/dL)",
              "Extra units"
            ],
            "rows": [
              [
                "70 to 150",
                "0"
              ],
              [
                "151 to 200",
                "1"
              ],
              [
                "201 to 250",
                "2"
              ],
              [
                "251 to 300",
                "3"
              ],
              [
                "301 to 350",
                "4"
              ],
              [
                "Over 350",
                "5 and call the provider"
              ],
              [
                "Under 70",
                "Hold insulin; treat low glucose"
              ]
            ]
          },
          "example": "<p><b>Order:</b> insulin lispro 1 unit per 15 g carbohydrate plus correction scale. <b>Lunch:</b> 60 g carbohydrate. <b>Glucose:</b> 245 mg/dL.</p><p><b>Meal dose:</b> 60 ÷ 15 = 4 units.<br><b>Correction:</b> 245 is in the 201 to 250 row, so 2 units.<br><b>Total:</b> 4 + 2 = 6 units.</p>"
        },
        {
          "heading": "Reconstitution: read the label, then label the vial",
          "keyIdea": "Add the exact diluent the label names, use the concentration the label gives, and write the key facts on the vial.",
          "source": "Ceftriaxone and cefazolin prescribing information (reconstitution tables)",
          "body": "<p>Some drugs come as a powder. You add a liquid, called the diluent. The label says which liquid, how much, and what strength you get.</p><p>The powder takes up space once it dissolves. So the strength is not the drug amount divided by the diluent volume. Ceftriaxone 1 g plus 2.1 mL of 1% lidocaine makes about 350 mg/mL, not 476 mg/mL. Use the label’s number.</p><p>Lidocaine is used only for IM ceftriaxone, to ease pain. Never give that mix IV. Large IM volumes go in a large muscle, such as the ventrogluteal site.</p>",
          "example": "<p><b>Order:</b> ceftriaxone 500 mg IM. <b>On hand:</b> ceftriaxone 1 g vial; add 2.1 mL 1% lidocaine for 350 mg/mL.<br>(500 ÷ 350) × 1 mL = 1.428… mL. Round to the tenth: 1.4 mL.</p><p><b>Order:</b> cefazolin 500 mg IM. <b>On hand:</b> cefazolin 1 g vial; add 2.5 mL sterile water for about 330 mg/mL.<br>(500 ÷ 330) × 1 mL = 1.515… mL. Round to the tenth: 1.5 mL.</p>",
          "bullets": [
            "<b>Label a reconstituted multi-use vial with:</b> date and time mixed, the final strength (such as 330 mg/mL), the diluent used, and your initials.",
            "Add the expiration date and time from the label’s stability section, and how to store it.",
            "If the label gives more than one strength, circle or write the one you made.",
            "If you cannot tell what is in a mixed vial, throw it out."
          ]
        },
        {
          "heading": "Common traps",
          "keyIdea": "Injection errors come from the wrong vial strength, the wrong syringe, a skipped expel step, or reconstitution math done without the label.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Read the label at three points: when you pick up the vial, when you draw up the dose, and before you inject.</p>",
          "table": {
            "caption": "Injection traps",
            "headers": [
              "Trap",
              "Example",
              "Fix"
            ],
            "rows": [
              [
                "Wrong strength vial",
                "Heparin 10,000 units/mL used as 5,000 units/mL",
                "Read the strength; double check"
              ],
              [
                "Wrong syringe",
                "0.25 mL in a 3-mL syringe",
                "Use a 1-mL syringe under 1 mL"
              ],
              [
                "Insulin in mL",
                "Drawing 0.06 mL for 6 units",
                "Use an insulin syringe; units only"
              ],
              [
                "Full prefilled syringe",
                "Giving 80 mg when 75 mg is ordered",
                "Expel to the dose mark"
              ],
              [
                "Expelling the bubble",
                "Losing drug from a full 40 mg syringe",
                "Give the full syringe with the bubble"
              ],
              [
                "Reconstitution math",
                "1,000 ÷ 2.1 = 476 mg/mL",
                "Use the label: 350 mg/mL"
              ],
              [
                "Lidocaine mix given IV",
                "IM ceftriaxone pushed into an IV line",
                "Lidocaine mixes are IM only"
              ]
            ]
          }
        },
        {
          "heading": "How the NCLEX tests this",
          "keyIdea": "Expect a small-volume injection item that tests both the setup and rounding to the hundredth.",
          "source": "Added for the NCLEX: sample fill-in-the-blank item (standard method)",
          "body": "<p><b>Sample item:</b> A client after surgery has an order for hydromorphone 1.5 mg IV every 3 hours PRN severe pain. The vial reads hydromorphone 2 mg/mL. How many mL will the nurse give? Round to the nearest hundredth.</p><p>The blank shows “mL.” Type the number only.</p>",
          "steps": [
            "Find what is asked: mL, to the nearest hundredth.",
            "Check units: order in mg, vial in mg/mL. No conversion is needed.",
            "Desired = 1.5 mg. Have = 2 mg. Quantity = 1 mL.",
            "(1.5 ÷ 2) × 1 mL = 0.75 mL.",
            "Check with dimensional analysis: 1.5 mg × (1 mL ÷ 2 mg) = 0.75 mL.",
            "Sense check: the dose is less than the 2 mg in 1 mL, so under 1 mL fits.",
            "Leading zero, already in hundredths, and under 1 mL, so use a 1-mL syringe.",
            "<b>Type: 0.75</b>"
          ]
        },
        {
          "heading": "Worked case: a post-op client at lunchtime",
          "keyIdea": "One client can need an opioid, an anticoagulant, and insulin within an hour; calculate each, check each, and double check high-alert drugs.",
          "source": "Added: worked bedside case using standard dosage-calculation method",
          "body": "<p>Mr. Reyes, 58, had hip surgery yesterday. He has type 2 diabetes. At 1200 he rates his pain 7 out of 10. His respiratory rate is 16, and he is awake and alert. His lunch tray has 45 g of carbohydrate. His glucose is 212 mg/dL.</p><p>His orders include morphine 3 mg IV every 3 hours PRN, heparin 5,000 units subcut every 8 hours due now, and insulin lispro 1 unit per 15 g carbohydrate plus the correction scale from this lesson. On hand: morphine 4 mg/mL and heparin 5,000 units/mL.</p>",
          "steps": [
            "<b>Morphine:</b> breathing and alertness are safe. (3 ÷ 4) × 1 mL = 0.75 mL. Use a 1-mL syringe.",
            "<b>Heparin:</b> (5,000 ÷ 5,000) × 1 mL = 1 mL subcut. Have a second nurse check the vial strength and dose.",
            "<b>Insulin meal dose:</b> 45 ÷ 15 = 3 units.",
            "<b>Correction:</b> 212 is in the 201 to 250 row, so 2 units.",
            "<b>Total insulin:</b> 3 + 2 = 5 units of lispro in an insulin syringe, with a second check. Give it when he starts to eat.",
            "<b>Follow up:</b> recheck pain and sedation within 15 to 30 minutes of the IV morphine, as policy requires. Watch for low glucose and bleeding."
          ],
          "check": {
            "q": "At dinner Mr. Reyes eats 75 g of carbohydrate, and his glucose is 180 mg/dL. How many units of lispro?",
            "a": "Meal dose: 75 ÷ 15 = 5 units. Correction: 180 is in the 151 to 200 row, so 1 unit. Total: 5 + 1 = 6 units."
          }
        },
        {
          "heading": "Course source & clinical clarification",
          "source": "Rounds lesson notes: sources and clarifications for this lesson",
          "bullets": [
            "This lesson is not taken from the course IV handout (Practice Dosage Calc IV). It uses the standard desired-over-have method; IV push and IV infusion math from the handout is taught in the IV lessons.",
            "The reconstitution numbers come from U.S. labels: ceftriaxone 1 g with 2.1 mL of 1% lidocaine gives about 350 mg/mL for IM use; cefazolin 1 g with 2.5 mL of sterile water gives about 330 mg/mL. Products differ, so always read the vial in hand.",
            "The enoxaparin facts (100 mg/mL in 30 to 100 mg syringes; do not expel the air bubble from a full-dose syringe) come from the Lovenox prescribing information.",
            "The correction scale and carb ratio here are examples for practice. Real scales are written for each client by the prescriber.",
            "High-alert drug lists (opioids, heparin, insulin) and the advice to double check them come from ISMP.",
            "Added for the NCLEX: the hydromorphone sample item and the Mr. Reyes case."
          ]
        }
      ],
      "pearls": [
        "Under 1 mL? Reach for a 1-mL syringe and think in hundredths.",
        "Same drug, different vials: read the strength on the label every time, especially for heparin and morphine.",
        "For insulin, think in units only. The insulin syringe does the mL math for you.",
        "For reconstitution, trust the label’s final strength, not your own division."
      ],
      "redFlags": [
        "An insulin dose drawn up in a tuberculin syringe, or an order written with “U.”",
        "A heparin vial strength that does not match what you expected. Stop and recheck.",
        "A client with a respiratory rate under 12 or who is hard to wake before an opioid dose. Hold and report.",
        "A ceftriaxone vial mixed with lidocaine headed for an IV line.",
        "A low blood glucose (under 70 mg/dL) before a mealtime insulin dose. Hold and treat."
      ],
      "checks": [
        {
          "q": "Order: morphine 2 mg IV. On hand: morphine 4 mg/mL. How many mL?",
          "a": "(2 ÷ 4) × 1 mL = 0.5 mL. Use a 1-mL syringe."
        },
        {
          "q": "Order: ondansetron 4 mg IV. On hand: ondansetron 2 mg/mL. How many mL?",
          "a": "(4 ÷ 2) × 1 mL = 2 mL."
        },
        {
          "q": "Order: ceftriaxone 250 mg IM. After reconstitution the vial is 350 mg/mL. How many mL, to the hundredth?",
          "a": "(250 ÷ 350) × 1 mL = 0.714… mL. It is under 1 mL, so round to the hundredth: 0.71 mL."
        },
        {
          "q": "Order: lispro 1 unit per 15 g carbohydrate plus the sample correction scale. Breakfast has 30 g carbohydrate, and glucose is 265 mg/dL. How many units?",
          "a": "Meal dose: 30 ÷ 15 = 2 units. Correction: 265 is in the 251 to 300 row, so 3 units. Total: 2 + 3 = 5 units."
        },
        {
          "q": "Order: enoxaparin 1 mg/kg subcut. The client weighs 154 lb. You have an 80 mg/0.8 mL syringe. How much do you expel?",
          "a": "154 ÷ 2.2 = 70 kg, so the dose is 70 mg. (70 ÷ 80) × 0.8 mL = 0.7 mL. Expel 0.8 − 0.7 = 0.1 mL (10 mg)."
        }
      ]
    }
  ]
});

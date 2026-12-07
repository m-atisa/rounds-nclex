window.NURSE_DATA = window.NURSE_DATA || [];
window.NURSE_DATA.push({
  "moduleId": "dc",
  "moduleNumber": 0,
  "moduleTitle": "Dosage Calculation",
  "kind": "guide",
  "topics": [
    {
      "id": "dc-weight",
      "title": "Weight-Based & Pediatric Doses",
      "exemplar": null,
      "summary": "Turn a weight into a safe dose: convert pounds to kilograms, tell per-dose from per-day orders, check the safe range, and measure oral liquids, BSA doses, and mcg/kg doses.",
      "objectives": [
        "You can convert pounds to kilograms and round only when the question tells you to.",
        "You can tell a mg/kg per-dose order from a mg/kg/day order that must be divided.",
        "You can calculate a safe dose range, compare the order to it, and act when the order falls outside it.",
        "You can measure pediatric oral liquids such as amoxicillin, acetaminophen, and ibuprofen.",
        "You can find body surface area with the Mosteller formula and give mg/m² and mcg/kg doses."
      ],
      "bigPicture": "<p>Children are not small adults. Their doses are based on weight, and small math errors become big overdoses. A slip of one decimal place can give a child ten times the right dose.</p><p>This lesson teaches one habit: <b>weight first, dose second, volume last</b>. You convert pounds to kilograms. You multiply by the ordered mg/kg. You check that number against the safe range. Only then do you turn milligrams into milliliters.</p><p>You will practice per-dose and per-day orders, oral liquids, maximum daily doses, body surface area, and tiny mcg/kg doses such as fentanyl. You will also learn what to do when an order is outside the safe range. The answer is always the same: hold the dose and call the prescriber.</p>",
      "recap": [
        "Pounds ÷ 2.2 = kilograms. Round only if the question says to, and otherwise round only the final answer.",
        "A mg/kg/dose order is given each time. A mg/kg/day order is divided by the number of doses in 24 hours.",
        "Safe dose check: find the low and high limits for this weight, put the order on the same basis (per dose or per day), and compare.",
        "An order outside the safe range is held, and the nurse clarifies with the prescriber before giving any of it.",
        "Acetaminophen is 10–15 mg/kg per dose, no more than 5 doses in 24 hours, and no more than 75 mg/kg/day or 4,000 mg/day.",
        "Ibuprofen is 10 mg/kg per dose every 6–8 hours, up to 40 mg/kg/day, for children 6 months and older.",
        "Mosteller BSA (m²) = √(height in cm × weight in kg ÷ 3,600); multiply by the mg/m² order.",
        "Always use a leading zero (0.3 mL) and never a trailing zero (15 mcg, not 15.0 mcg)."
      ],
      "keyTerms": [
        {
          "term": "mg/kg/dose",
          "def": "An order for how many milligrams per kilogram to give each time. You multiply by weight and give that amount at every dose."
        },
        {
          "term": "mg/kg/day",
          "def": "An order for the total milligrams per kilogram in 24 hours. You multiply by weight, then divide by the number of doses per day."
        },
        {
          "term": "Divided doses",
          "def": "A daily total split into equal doses. Every 8 hours means 3 doses, every 6 hours means 4, and every 12 hours means 2."
        },
        {
          "term": "Safe dose range",
          "def": "The low and high dose limits for a drug, usually written per kg. The ordered dose should fall inside this range for the child’s weight."
        },
        {
          "term": "Maximum daily dose",
          "def": "The most drug allowed in 24 hours from all sources. Add every dose, including combination products, and compare."
        },
        {
          "term": "Body surface area (BSA)",
          "def": "The outer surface of the body in square meters (m²). It is used to dose chemotherapy and some other narrow-margin drugs."
        },
        {
          "term": "Mosteller formula",
          "def": "BSA (m²) = the square root of height in cm times weight in kg divided by 3,600."
        },
        {
          "term": "mg/m²",
          "def": "A dose written per square meter of body surface area. Multiply the BSA by the mg/m² order to get the dose."
        },
        {
          "term": "mcg/kg",
          "def": "A dose in micrograms per kilogram, used for potent drugs like fentanyl. One milligram equals 1,000 micrograms."
        },
        {
          "term": "Oral syringe",
          "def": "A marked syringe for giving liquid medicine by mouth. It measures small doses accurately, unlike a kitchen spoon."
        },
        {
          "term": "Tuberculin syringe",
          "def": "A 1-mL syringe marked in hundredths. Use it for doses under 1 mL, rounded to the hundredth."
        }
      ],
      "sections": [
        {
          "heading": "Pounds to kilograms, done right",
          "keyIdea": "Divide pounds by 2.2 to get kilograms, and round only when the question tells you to.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Doses are written per kilogram, but many scales and parents give weight in pounds. The conversion is simple: <b>1 kg = 2.2 lb</b>. So you divide pounds by 2.2. A child who weighs 44 lb weighs 20 kg.</p><p>Rounding is where students lose points. If the question says “round weight to the tenth,” do that and keep going. If it does not, keep the full number in your calculator. Round only the final answer. Rounding early can push the answer off by a tenth.</p><p>Use a sanity check. The kilogram number should always be a little less than half the pound number. If your kilograms are bigger than the pounds, you multiplied instead of divided.</p>",
          "example": "<p><b>Problem.</b> A child weighs 46 lb. What is the weight in kilograms?</p><p><b>Step 1.</b> Divide by 2.2: 46 ÷ 2.2 = 20.909... kg.</p><p><b>Step 2.</b> If the question says to round to the tenth, the weight is 20.9 kg. If not, keep 20.909... in the calculator.</p><p><b>Check.</b> Half of 46 is 23, and 20.9 is a little less. The answer makes sense.</p>",
          "check": {
            "q": "A toddler weighs 33 lb. What is the weight in kg?",
            "a": "Divide by 2.2: 33 ÷ 2.2 = 15 kg."
          }
        },
        {
          "heading": "Per dose versus per day",
          "keyIdea": "A per-dose order is given each time; a per-day order is the 24-hour total, which you divide by the number of doses.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Read the units in the order very slowly. <b>mg/kg/dose</b> (or just “mg/kg”) means you give that amount every time. <b>mg/kg/day</b> means that amount covers the whole day. You must split it into the ordered number of doses.</p><p>To divide, count the doses in 24 hours. Divide 24 by the hours between doses. Every 8 hours gives 3 doses. Every 6 hours gives 4. Every 12 hours gives 2. Every 4 hours gives 6.</p><p>Then turn the dose into a volume with desired-over-have. Desired ÷ Have × Quantity. The “have” is the strength on the bottle, such as 400 mg per 5 mL.</p>",
          "table": {
            "caption": "Doses in 24 hours",
            "headers": [
              "Frequency",
              "Doses per day",
              "Divide the daily total by"
            ],
            "rows": [
              [
                "Every 4 hours (q4h)",
                "6",
                "6"
              ],
              [
                "Every 6 hours (q6h)",
                "4",
                "4"
              ],
              [
                "Every 8 hours (q8h)",
                "3",
                "3"
              ],
              [
                "Every 12 hours (q12h)",
                "2",
                "2"
              ]
            ]
          },
          "example": "<p><b>Problem.</b> Amoxicillin 40 mg/kg/day PO divided every 8 hours is ordered for a 15-kg child. The bottle reads 400 mg/5 mL. How many mL per dose?</p><p><b>Step 1.</b> Daily total: 40 mg × 15 kg = 600 mg per day.</p><p><b>Step 2.</b> Every 8 hours is 3 doses. So 600 mg ÷ 3 = 200 mg per dose.</p><p><b>Step 3.</b> Desired over have: 200 mg ÷ 400 mg × 5 mL = 2.5 mL.</p><p><b>Dimensional analysis.</b> mL = 5 mL/400 mg × 200 mg = 2.5 mL. Same answer.</p><p><b>Answer.</b> Give 2.5 mL every 8 hours. If the bottle were 250 mg/5 mL, you would give 200 ÷ 250 × 5 = 4 mL.</p>"
        },
        {
          "heading": "Safe dose range checks",
          "keyIdea": "Find the safe low and high doses for this weight, compare the order on the same basis, and hold any order outside the range.",
          "source": "Standard pediatric dosing references (safe dose range)",
          "body": "<p>Before you give a pediatric dose, check that it is safe. Drug references list a range, such as 20–40 mg/kg/day. Multiply both ends by the weight. That gives the safe range for this child.</p><p>Next, put the order on the same basis as the range. If the range is per day and the order is per dose, multiply the dose by the doses per day. Then compare.</p><p>If the order is inside the range, it is safe to give. If it is above the range, it could cause harm. If it is below, it may not treat the infection. In both cases, <b>hold the dose and call the prescriber</b>. Do not fix the dose yourself. Document the call and the new order.</p>",
          "steps": [
            "Convert the weight to kg.",
            "Multiply the low and high mg/kg limits by the weight.",
            "Convert the order to the same basis (per dose or per day).",
            "Compare: inside the range is safe; outside means hold and clarify."
          ],
          "example": "<p><b>Problem.</b> A 15-kg child has an order for amoxicillin 250 mg PO every 8 hours. The safe range is 20–40 mg/kg/day. Is the order safe?</p><p><b>Step 1.</b> Safe range: 20 × 15 = 300 mg/day, and 40 × 15 = 600 mg/day.</p><p><b>Step 2.</b> Ordered per day: 250 mg × 3 doses = 750 mg/day.</p><p><b>Step 3.</b> Compare: 750 mg is above the 600 mg maximum.</p><p><b>Action.</b> Hold the dose. Call the prescriber, state the weight and the safe range, and ask for clarification.</p>"
        },
        {
          "heading": "Fever and pain liquids: acetaminophen, ibuprofen",
          "keyIdea": "Acetaminophen is 10–15 mg/kg per dose; ibuprofen is 10 mg/kg per dose for children 6 months and older.",
          "source": "Standard pediatric dosing references (safe dose range)",
          "body": "<p><b>Acetaminophen</b> is dosed at 10–15 mg/kg every 4–6 hours as needed. Give no more than 5 doses in 24 hours. The common liquid is <b>160 mg/5 mL</b>.</p><p><b>Ibuprofen</b> is dosed at 10 mg/kg every 6–8 hours as needed, up to 40 mg/kg/day. Do not give it to infants under 6 months unless a prescriber orders it. The common children’s liquid is <b>100 mg/5 mL</b>. Give it with food, and avoid it if the child is dehydrated.</p><p>Measure with an <b>oral syringe</b>, not a kitchen spoon. Teach parents that 1 teaspoon is 5 mL and 1 tablespoon is 15 mL. Mixing these up triples the dose.</p>",
          "example": "<p><b>Problem 1.</b> Acetaminophen 15 mg/kg PO is ordered for a 10-kg infant. You have 160 mg/5 mL. How many mL? Round to the tenth.</p><p><b>Steps.</b> Dose: 15 × 10 = 150 mg. Volume: 150 ÷ 160 × 5 = 4.6875 mL. Rounded, give 4.7 mL.</p><p><b>Problem 2.</b> Ibuprofen 10 mg/kg PO is ordered for a 15-kg child. You have 100 mg/5 mL. How many mL?</p><p><b>Steps.</b> Dose: 10 × 15 = 150 mg. Volume: 150 ÷ 100 × 5 = 7.5 mL.</p>"
        },
        {
          "heading": "Maximum daily doses",
          "keyIdea": "Add every dose given in 24 hours, from every product, and compare the total with the maximum daily dose.",
          "source": "Standard pediatric dosing references (safe dose range)",
          "body": "<p>A single dose can be safe while the day’s total is not. That is why many drugs have a <b>maximum daily dose</b>. For acetaminophen in children, the limit is 75 mg/kg/day. It must never pass 4,000 mg/day. For ibuprofen, the limit is 40 mg/kg/day.</p><p>Watch for hidden doses. Many cold and flu products also contain acetaminophen. A parent may give a home dose and then ask you for another. Ask what was given, how much, and when.</p><p>If the next dose would push the total over the limit, do not give it. Report it to the prescriber and offer comfort measures in the meantime.</p>",
          "example": "<p><b>Problem.</b> A 15-kg child gets acetaminophen 225 mg every 4 hours as needed. What is the most the child can get in 24 hours?</p><p><b>Step 1.</b> Weight limit: 75 mg × 15 kg = 1,125 mg/day.</p><p><b>Step 2.</b> Dose limit: 5 doses × 225 mg = 1,125 mg.</p><p><b>Answer.</b> Five doses reach the limit exactly. A sixth dose in 24 hours would be an overdose, even though every-4-hour timing would allow it.</p>",
          "check": {
            "q": "A 15-kg child may have ibuprofen 150 mg every 6 hours. Is four doses a day within the limit?",
            "a": "Max: 40 × 15 = 600 mg/day. Four doses: 4 × 150 = 600 mg. Yes, it is at the limit. No extra doses that day."
          }
        },
        {
          "heading": "Body surface area and mg/m² doses",
          "keyIdea": "Find BSA with the Mosteller formula, then multiply by the mg/m² order and check the maximum single dose.",
          "source": "Standard pediatric dosing references (Mosteller BSA formula; vincristine labeling)",
          "body": "<p>Some drugs with a narrow safety margin, like chemotherapy, are dosed by <b>body surface area (BSA)</b>. BSA uses both height and weight. It is written in square meters (m²).</p><p>The <b>Mosteller formula</b> is BSA = √(height in cm × weight in kg ÷ 3,600). Multiply height by weight. Divide by 3,600. Then take the square root. BSA is usually rounded to the hundredth.</p><p>Next, multiply BSA by the mg/m² order. Then check the drug’s maximum. Vincristine, for example, is often 1.5 mg/m² IV, with a top single dose of 2 mg. It is a high-alert drug and is <b>for IV use only</b>. Chemotherapy doses need an independent double check by two qualified nurses.</p>",
          "example": "<p><b>Problem.</b> A child is 110 cm tall and weighs 20 kg. Vincristine 1.5 mg/m² IV is ordered. Find the BSA and the dose.</p><p><b>Step 1.</b> Multiply: 110 × 20 = 2,200.</p><p><b>Step 2.</b> Divide: 2,200 ÷ 3,600 = 0.6111.</p><p><b>Step 3.</b> Square root: √0.6111 = 0.78 m².</p><p><b>Step 4.</b> Dose: 0.78 × 1.5 = 1.17 mg. This is below the 2-mg cap, so the order is within the limit.</p><p><b>Adult check.</b> A 170-cm, 70-kg adult has a BSA of √(170 × 70 ÷ 3,600) = 1.82 m².</p>"
        },
        {
          "heading": "Tiny doses: micrograms per kilogram",
          "keyIdea": "For mcg/kg drugs like fentanyl, keep everything in micrograms and use a 1-mL syringe for volumes under 1 mL.",
          "source": "ISMP safe-practice guidance (leading/trailing zeros, high-alert drugs)",
          "body": "<p>Potent drugs are ordered in <b>micrograms per kilogram</b>. Fentanyl is a good example. A common IV dose is about 1 mcg/kg. The vial is usually 50 mcg/mL.</p><p>Keep your units the same. If the order is in mcg and the vial is in mcg, you do not need to convert. If the vial is in mg, multiply by 1,000 first. Mixing up mg and mcg is a 1,000-fold error.</p><p>Fentanyl is an opioid and a high-alert drug. Get an independent double check. Have naloxone and suction nearby. Watch the breathing rate, oxygen saturation, and sedation level after the dose. Volumes under 1 mL go in a tuberculin syringe, rounded to the hundredth.</p>",
          "example": "<p><b>Problem.</b> Fentanyl 1 mcg/kg IV is ordered for a 15-kg child. The vial is 50 mcg/mL. How many mL?</p><p><b>Step 1.</b> Dose: 1 mcg × 15 kg = 15 mcg.</p><p><b>Step 2.</b> Volume: 15 ÷ 50 × 1 mL = 0.3 mL.</p><p><b>Answer.</b> Draw up 0.3 mL in a 1-mL syringe. Write 0.3 mL, with a leading zero.</p><p><b>Adult check.</b> For an 80-kg adult, 80 mcg ÷ 50 mcg/mL = 1.6 mL.</p>"
        },
        {
          "heading": "Common traps in weight-based dosing",
          "keyIdea": "Most errors come from skipped conversions, per-day orders given as per-dose, and misplaced decimals.",
          "source": "ISMP safe-practice guidance (leading/trailing zeros, high-alert drugs)",
          "body": "<p>These traps show up on exams and at the bedside. Each one has a simple guard. Slow down at each step and label every number with its unit.</p>",
          "bullets": [
            "<b>Using pounds as kilograms.</b> A 44-lb child is 20 kg, not 44 kg. Using pounds more than doubles the dose.",
            "<b>Giving a per-day dose all at once.</b> If the order says mg/kg/day, divide by the number of doses.",
            "<b>Rounding too early.</b> Keep the full number until the end unless the question says otherwise.",
            "<b>Wrong concentration.</b> Amoxicillin comes as 250 mg/5 mL and 400 mg/5 mL. The same dose needs a different volume.",
            "<b>Trailing zeros.</b> Write 5 mg, not 5.0 mg. A missed decimal can turn 5.0 into 50.",
            "<b>Naked decimals.</b> Write 0.3 mL, not .3 mL. A missed dot can turn .3 into 3.",
            "<b>Fixing an unsafe order yourself.</b> Hold it and call the prescriber. Do not change the dose."
          ]
        },
        {
          "heading": "How the NCLEX tests this",
          "keyIdea": "Expect a fill-in-the-blank item that gives pounds, a mg/kg order, and a liquid strength, with a rounding rule.",
          "source": "NCLEX-style fill-in-the-blank calculation item (standard method)",
          "body": "<p>The NCLEX often asks you to type a number with no answer choices. The item gives weight in pounds, a mg/kg order, and a bottle strength. It tells you how to round. Read the rounding rule before you start.</p><p>Type only the number. The units are printed next to the blank. Do not add extra zeros.</p>",
          "example": "<p><b>Item.</b> A child weighs 46 lb. The order is acetaminophen 15 mg/kg PO every 6 hours as needed for fever. The bottle reads 160 mg/5 mL. How many mL will the nurse give? Round to the nearest tenth. ____ mL</p><p><b>Step 1.</b> Weight: 46 ÷ 2.2 = 20.909... kg. Do not round yet.</p><p><b>Step 2.</b> Dose: 15 × 20.909 = 313.6 mg.</p><p><b>Step 3.</b> Safety: 313.6 mg is 15 mg/kg, the top of the 10–15 mg/kg range. It is safe.</p><p><b>Step 4.</b> Volume: 313.6 ÷ 160 × 5 = 9.80 mL.</p><p><b>Step 5.</b> Round to the tenth: 9.8.</p><p><b>Typed answer.</b> 9.8</p>"
        },
        {
          "heading": "Worked case: a toddler with three orders",
          "keyIdea": "Check each pediatric order against weight-based limits before you measure, and hold the one that does not fit.",
          "source": "Worked bedside case (standard dosage-calculation method)",
          "body": "<p>Mia is 2 years old and weighs 26.4 lb. She is admitted with a lower respiratory infection and a fever of 39.2 °C. She has three oral orders.</p><p>Amoxicillin is ordered at 40 mg/kg/day divided every 8 hours, from 400 mg/5 mL. Acetaminophen is 15 mg/kg every 6 hours as needed, from 160 mg/5 mL. Ibuprofen is 10 mg/kg every 6–8 hours as needed, from 100 mg/5 mL.</p><p>Later that night, a new order reads: acetaminophen 240 mg every 4 hours. Work through each order the same way. Weight, dose, safety check, then volume.</p>",
          "steps": [
            "Weight: 26.4 ÷ 2.2 = 12 kg.",
            "Amoxicillin: 40 × 12 = 480 mg/day; 480 ÷ 3 = 160 mg per dose; 160 ÷ 400 × 5 = 2 mL. The safe range is 20–40 mg/kg/day, or 240–480 mg/day, so the order is safe.",
            "Acetaminophen: 15 × 12 = 180 mg; 180 ÷ 160 × 5 = 5.625, so give 5.6 mL. Four doses a day is 720 mg, under the 900-mg limit (75 × 12).",
            "Ibuprofen: 10 × 12 = 120 mg; 120 ÷ 100 × 5 = 6 mL.",
            "New order: 240 mg ÷ 12 kg = 20 mg/kg per dose. That is above 15 mg/kg. Six doses a day would also be 1,440 mg, over the 900-mg limit. Hold it and call the prescriber."
          ],
          "check": {
            "q": "Mia’s mother says she gave Mia a children’s cold syrup that has acetaminophen 2 hours ago. What do you do before the next acetaminophen dose?",
            "a": "Find out how many mg she got, add it to the 24-hour total, and keep the total under 900 mg (75 × 12). Space doses at least 4 hours apart. Tell the prescriber."
          }
        },
        {
          "heading": "Course source & clinical clarification",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 1–17) — IV flow-rate problems only; pediatric content from standard references",
          "bullets": [
            "The course handout, Practice Dosage Calc IV, covers IV flow rates (gtt/min, mL/hr, infusion time, and completion time). It does not cover weight-based or pediatric oral doses.",
            "Everything in this lesson is standard practice. That includes lb-to-kg conversion, per-dose versus per-day orders, safe dose range checks, BSA, and mcg/kg dosing. It is taught with the site’s conventions (1 kg = 2.2 lb, 1 tsp = 5 mL).",
            "Dose ranges here are common pediatric references. They include acetaminophen 10–15 mg/kg (max 75 mg/kg/day and 4,000 mg/day) and ibuprofen 10 mg/kg (max 40 mg/kg/day). Amoxicillin is 20–40 mg/kg/day divided every 8 hours. Facility references may differ; always follow your drug reference.",
            "Amoxicillin for ear infections is often dosed higher (80–90 mg/kg/day). Exam items give you the range to use, so use the range the item gives."
          ]
        }
      ],
      "pearls": [
        "Weight first, dose second, volume last. Say it to yourself every time.",
        "Kilograms are always a little less than half of the pounds.",
        "Per-day orders get divided; per-dose orders do not.",
        "Use an oral syringe for liquids and a 1-mL syringe for anything under 1 mL.",
        "If the dose looks large for a small child, stop and recheck before you draw it up."
      ],
      "redFlags": [
        "An ordered dose above the safe range, or a 24-hour total above the maximum daily dose.",
        "A volume that is 10 times larger or smaller than expected, which suggests a decimal error.",
        "Signs of opioid overdose after fentanyl: slow breathing, falling oxygen saturation, or hard-to-wake sedation.",
        "A parent who has already given an acetaminophen product at home.",
        "Ibuprofen in an infant under 6 months or a child who is dehydrated, unless the prescriber has confirmed it."
      ],
      "checks": [
        {
          "q": "A child weighs 55 lb. Ibuprofen 10 mg/kg PO is ordered. You have 100 mg/5 mL. How many mL?",
          "a": "Weight: 55 ÷ 2.2 = 25 kg. Dose: 10 × 25 = 250 mg. Volume: 250 ÷ 100 × 5 = 12.5 mL."
        },
        {
          "q": "An 18-kg child has amoxicillin 300 mg PO every 8 hours ordered. The safe range is 20–40 mg/kg/day. Is it safe?",
          "a": "Range: 20 × 18 = 360 mg/day to 40 × 18 = 720 mg/day. Ordered: 300 × 3 = 900 mg/day. That is above 720 mg, so hold the dose and call the prescriber."
        },
        {
          "q": "A child is 150 cm tall and weighs 40 kg. What is the BSA by Mosteller?",
          "a": "150 × 40 = 6,000; 6,000 ÷ 3,600 = 1.667; √1.667 = 1.29 m²."
        },
        {
          "q": "Fentanyl 1 mcg/kg IV is ordered for a 22-kg child. The vial is 50 mcg/mL. How many mL? Round to the hundredth.",
          "a": "Dose: 1 × 22 = 22 mcg. Volume: 22 ÷ 50 = 0.44 mL. Use a 1-mL syringe."
        },
        {
          "q": "A 20-kg child has acetaminophen 300 mg every 4 hours ordered around the clock. Is the daily total safe?",
          "a": "Max: 75 × 20 = 1,500 mg/day. Ordered: 6 doses × 300 mg = 1,800 mg/day. That is too much, and 6 doses also passes the 5-dose limit. Hold and clarify."
        }
      ]
    },
    {
      "id": "dc-iv-dose",
      "title": "Dose-Based IV Infusions",
      "exemplar": null,
      "summary": "Set a pump for drips ordered in units/hr, mg/hr, g/hr, mcg/min, or milliunits/min: find the concentration, convert to an hourly dose, divide, and reverse the math to check.",
      "objectives": [
        "You can find the concentration of any IV bag in units/mL, mg/mL, mcg/mL, or milliunits/mL.",
        "You can turn an hourly or per-minute dose into a pump rate in mL/hr.",
        "You can work backward from mL/hr to the dose the client is receiving.",
        "You can set up heparin, insulin, nitroglycerin, norepinephrine, magnesium, oxytocin, amiodarone, and nicardipine drips.",
        "You can explain why these drips are high-alert and how an independent double check works."
      ],
      "bigPicture": "<p>Many IV drugs are not ordered as “100 mL/hr.” They are ordered as a dose: 1,000 units/hr of heparin, 5 mcg/min of nitroglycerin, or 2 g/hr of magnesium. The pump only understands mL/hr. Your job is to translate.</p><p>Every problem uses the same two steps. First, find the <b>concentration</b>: how much drug is in each mL. Second, divide the <b>hourly dose</b> by that concentration. If the order is per minute, multiply by 60 first.</p><p>You will also learn to run the math in reverse. When you take report, you read the pump and confirm the dose matches the order. Most of these drugs are high-alert. A wrong rate can cause bleeding, low blood sugar, low blood pressure, or a stopped heart.</p>",
      "recap": [
        "Concentration = amount of drug ÷ mL in the bag. Find it first, in the same unit as the order.",
        "mL/hr = dose per hour ÷ concentration per mL.",
        "Per-minute orders (mcg/min, mg/min, milliunits/min) are multiplied by 60 to get a per-hour dose first.",
        "Reverse check: dose per hour = mL/hr × concentration; divide by 60 for a per-minute dose.",
        "The same dose runs at different rates in different bags: heparin 1,000 units/hr is 10 mL/hr at 100 units/mL but 20 mL/hr at 50 units/mL.",
        "Electronic pumps are programmed in mL/hr, never gtt/min.",
        "Heparin, insulin, opioids, potassium chloride, magnesium, oxytocin, and vasoactive drips are high-alert and need an independent double check.",
        "Never give IV potassium chloride by IV push; the usual peripheral maximum is 10 mEq/hr."
      ],
      "keyTerms": [
        {
          "term": "Concentration",
          "def": "The amount of drug in each mL of the IV bag, found by dividing the drug amount by the bag volume."
        },
        {
          "term": "Dose-based infusion",
          "def": "A drip ordered as a dose over time, such as units/hr or mcg/min, rather than as a plain volume per hour."
        },
        {
          "term": "Titration",
          "def": "Raising or lowering a drip in set steps to reach a goal, such as a blood pressure or pain target, within the ordered limits."
        },
        {
          "term": "Milliunit",
          "def": "One thousandth of a unit. Oxytocin is ordered in milliunits/min; 1 unit = 1,000 milliunits."
        },
        {
          "term": "Loading dose",
          "def": "A larger first dose given over a short time to reach a working drug level fast, before the maintenance rate starts."
        },
        {
          "term": "Maintenance rate",
          "def": "The steady hourly dose that keeps the drug level in range after any loading dose."
        },
        {
          "term": "Reverse calculation",
          "def": "Working from the pump rate in mL/hr back to the dose the client is getting, to confirm it matches the order."
        },
        {
          "term": "High-alert medication",
          "def": "A drug with a high risk of serious harm when used in error. ISMP lists heparin, insulin, opioids, and IV potassium among them."
        },
        {
          "term": "Independent double check",
          "def": "A second qualified nurse checks the order, drug, concentration, math, and pump settings on their own, without being told the answer first."
        },
        {
          "term": "Smart pump drug library",
          "def": "Pump software with set concentrations and dose limits for each drug. It warns when a rate is outside safe limits."
        }
      ],
      "sections": [
        {
          "heading": "Concentration first, then the rate",
          "keyIdea": "Divide the drug in the bag by its volume to get the concentration, then divide the hourly dose by that concentration.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Every dose-based drip uses one idea. The pump pushes mL. The order asks for drug. The <b>concentration</b> connects them. It tells you how much drug is in 1 mL.</p><p>To find it, divide the drug amount by the bag volume. A bag of heparin 25,000 units in 250 mL has 100 units/mL. Make sure the unit matches the order. If the order is in mcg and the bag is labeled in mg, multiply the mg by 1,000.</p><p>Then use desired-over-have for one hour. Desired is the hourly dose. Have is the concentration. Quantity is 1 mL. So <b>mL/hr = dose per hour ÷ concentration</b>.</p><p>If the order is per minute, multiply by 60 first. A dose of 5 mcg/min is 300 mcg per hour.</p>",
          "steps": [
            "Find the concentration: drug amount ÷ mL, in the unit of the order.",
            "Make the dose hourly: per-minute doses × 60.",
            "Divide: hourly dose ÷ concentration = mL/hr.",
            "Round as the question says, then reverse the math to check."
          ]
        },
        {
          "heading": "Units per hour: heparin and insulin",
          "keyIdea": "The same heparin dose runs at different rates in different bags, so always read the bag before you set the pump.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p><b>Heparin</b> comes premixed in more than one strength. Two common bags are 25,000 units in 250 mL and 25,000 units in 500 mL. The first is 100 units/mL. The second is 50 units/mL. The same order runs twice as fast in the weaker bag.</p><p><b>Regular insulin</b> drips are usually 100 units in 100 mL of normal saline. That is 1 unit/mL. So units/hr equals mL/hr. Only regular insulin is given IV. Check blood glucose often, usually every hour, and know the potassium level before you start.</p><p>Both drugs are high-alert. Get an independent double check when you start the drip, change the rate, or hang a new bag.</p>",
          "table": {
            "caption": "Same order, different bags",
            "headers": [
              "Order",
              "Bag",
              "Concentration",
              "Pump rate"
            ],
            "rows": [
              [
                "Heparin 1,000 units/hr",
                "25,000 units/250 mL",
                "100 units/mL",
                "1,000 ÷ 100 = 10 mL/hr"
              ],
              [
                "Heparin 1,000 units/hr",
                "25,000 units/500 mL",
                "50 units/mL",
                "1,000 ÷ 50 = 20 mL/hr"
              ],
              [
                "Heparin 1,200 units/hr",
                "25,000 units/500 mL",
                "50 units/mL",
                "1,200 ÷ 50 = 24 mL/hr"
              ],
              [
                "Regular insulin 7 units/hr",
                "100 units/100 mL",
                "1 unit/mL",
                "7 ÷ 1 = 7 mL/hr"
              ]
            ]
          },
          "check": {
            "q": "Heparin 1,200 units/hr is ordered. The bag is 25,000 units in 250 mL. What is the rate?",
            "a": "Concentration: 25,000 ÷ 250 = 100 units/mL. Rate: 1,200 ÷ 100 = 12 mL/hr."
          }
        },
        {
          "heading": "Micrograms per minute: nitroglycerin, norepinephrine",
          "keyIdea": "Change the bag to mcg/mL and the order to mcg per hour, then divide.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Vasoactive drips are often ordered in <b>mcg/min</b>. Two conversions come first. Change the bag from mg to mcg by multiplying by 1,000. Change the dose from per minute to per hour by multiplying by 60.</p><p><b>Nitroglycerin</b> 50 mg in 250 mL is 50,000 mcg ÷ 250 mL = 200 mcg/mL. It often starts at 5 mcg/min and goes up in small steps. Check blood pressure before each change.</p><p><b>Norepinephrine</b> 4 mg in 250 mL is 4,000 mcg ÷ 250 mL = 16 mcg/mL. It raises blood pressure. Give it through a central line when you can. Watch a peripheral site closely, because leaking can damage tissue.</p>",
          "example": "<p><b>Problem 1.</b> Nitroglycerin 5 mcg/min. Bag: 50 mg/250 mL.</p><p><b>Steps.</b> Concentration is 200 mcg/mL. Hourly dose: 5 × 60 = 300 mcg/hr. Rate: 300 ÷ 200 = 1.5 mL/hr.</p><p><b>Problem 2.</b> Norepinephrine 8 mcg/min. Bag: 4 mg/250 mL.</p><p><b>Steps.</b> Concentration is 16 mcg/mL. Hourly dose: 8 × 60 = 480 mcg/hr. Rate: 480 ÷ 16 = 30 mL/hr.</p><p><b>Dimensional analysis.</b> mL/hr = 8 mcg/min × 60 min/hr × 1 mL/16 mcg = 30 mL/hr.</p>"
        },
        {
          "heading": "Labor and delivery drips: magnesium, oxytocin",
          "keyIdea": "Magnesium is dosed in grams per hour and oxytocin in milliunits per minute; both are high-alert in obstetrics.",
          "source": "Standard dosage-calculation method; perinatal safety guidance (separate magnesium loading bag)",
          "body": "<p><b>Magnesium sulfate</b> prevents seizures in severe preeclampsia. A common bag is 20 g in 500 mL. That is 20 ÷ 500 = 0.04 g/mL (40 mg/mL). A maintenance dose of 2 g/hr runs at 2 ÷ 0.04 = 50 mL/hr.</p><p>The loading dose, often 4–6 g, runs over 15–20 minutes. Safety toolkits advise a <b>separate premixed loading bag</b>, so the whole maintenance bag cannot run in by mistake. A 4 g/100 mL bag over 20 minutes runs at 100 ÷ 20 × 60 = 300 mL/hr.</p><p><b>Oxytocin</b> 30 units in 500 mL is 30,000 milliunits ÷ 500 mL = 60 milliunits/mL. A dose of 2 milliunits/min is 120 milliunits/hr. So 120 ÷ 60 = 2 mL/hr. With this bag, mL/hr always equals milliunits/min.</p><p>Both drugs need a pump, a double check, and close watch. For magnesium, check reflexes, breathing, and urine output. For oxytocin, watch contractions and the fetal heart rate.</p>"
        },
        {
          "heading": "Two-step drips: amiodarone and nicardipine",
          "keyIdea": "Some drips change dose on a schedule or by titration, so recalculate the rate at every step.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p><b>Amiodarone</b> for an irregular rhythm often starts with a 150-mg bolus over 10 minutes. Then it runs at 1 mg/min for 6 hours and 0.5 mg/min for 18 hours. A bag of 900 mg in 500 mL is 900 ÷ 500 = 1.8 mg/mL.</p><p>For 1 mg/min, the hourly dose is 60 mg. So 60 ÷ 1.8 = 33.3 mL/hr. For 0.5 mg/min, the hourly dose is 30 mg. So 30 ÷ 1.8 = 16.7 mL/hr. Set a reminder for the rate change.</p><p><b>Nicardipine</b> lowers blood pressure. A bag of 25 mg in 250 mL is 0.1 mg/mL. It usually starts at 5 mg/hr, which is 5 ÷ 0.1 = 50 mL/hr. It goes up by 2.5 mg/hr every 5–15 minutes, to a maximum of 15 mg/hr (150 mL/hr).</p><p>Each step up adds 25 mL/hr of fluid. Watch for fluid overload in clients with heart failure.</p>",
          "example": "<p><b>Problem.</b> Nicardipine is titrated from 5 mg/hr to 7.5 mg/hr. The bag is 25 mg/250 mL. What is the new rate?</p><p><b>Steps.</b> Concentration: 25 ÷ 250 = 0.1 mg/mL. Rate: 7.5 ÷ 0.1 = 75 mL/hr.</p>"
        },
        {
          "heading": "Reverse it: from mL/hr back to the dose",
          "keyIdea": "Multiply the pump rate by the concentration to get the hourly dose, then divide by 60 for a per-minute dose.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>At handoff, you inherit drips that are already running. Never assume the rate is right. Read the bag, read the pump, and work backward to the dose.</p><p>The reverse formula is <b>dose per hour = mL/hr × concentration</b>. For a per-minute order, divide that by 60. Then compare the result with the current order.</p><p>If the dose does not match, stop and find out why. Common causes include a new bag with a different strength, a titration that was not charted, or a wrong pump entry.</p>",
          "example": "<p><b>Heparin.</b> The pump reads 18 mL/hr. The bag is 100 units/mL. Dose: 18 × 100 = 1,800 units/hr.</p><p><b>Nitroglycerin.</b> The pump reads 12 mL/hr. The bag is 200 mcg/mL. Hourly: 12 × 200 = 2,400 mcg/hr. Per minute: 2,400 ÷ 60 = 40 mcg/min.</p><p><b>Norepinephrine.</b> The pump reads 45 mL/hr. The bag is 16 mcg/mL. Hourly: 45 × 16 = 720 mcg/hr. Per minute: 720 ÷ 60 = 12 mcg/min.</p>"
        },
        {
          "heading": "High-alert drips and the double check",
          "keyIdea": "For high-alert infusions, a second nurse checks the order, bag, math, and pump on their own before the drip runs.",
          "source": "ISMP safe-practice guidance (leading/trailing zeros, high-alert drugs)",
          "body": "<p>The ISMP lists heparin, insulin, opioids, IV potassium, magnesium, oxytocin, and vasoactive drugs as <b>high-alert</b>. Errors with them cause serious harm.</p><p>An <b>independent double check</b> means the second nurse does the work alone. They read the order, check the bag, do the math, and look at the pump. Then you compare answers. Saying “Can you look at this? It’s 10 mL/hr” is not independent.</p><p>Use the smart pump drug library. Pick the right drug and concentration. Do not bypass a dose alert without a good reason.</p><p>Trace each line from the bag to the client. Label the tubing near the port. <b>Never give potassium chloride by IV push.</b> It must be diluted and pumped, usually no faster than 10 mEq/hr in a peripheral vein.</p>",
          "bullets": [
            "Check: right client, drug, bag strength, dose, rate, and line.",
            "Recheck the rate after every titration and every new bag.",
            "Write doses with a leading zero (0.5 mg/min) and no trailing zero (2 g, not 2.0 g)."
          ]
        },
        {
          "heading": "Common traps with dose-based drips",
          "keyIdea": "Most errors come from skipped unit conversions, wrong bag strength, and per-minute doses left unconverted.",
          "source": "ISMP safe-practice guidance (leading/trailing zeros, high-alert drugs)",
          "body": "<p>Watch for these errors on exams and at the bedside. Each one gives a rate that looks normal but is wrong.</p>",
          "bullets": [
            "<b>Forgetting × 60.</b> A per-minute order must be made hourly. Skipping it gives a rate 60 times too low.",
            "<b>Forgetting × 1,000.</b> The bag is in mg but the order is in mcg. Convert the bag first.",
            "<b>Assuming the heparin bag.</b> 100 units/mL and 50 units/mL bags look alike. Read the label every time.",
            "<b>Running the loading dose from the maintenance bag.</b> Use a separate loading bag for magnesium when one is available.",
            "<b>Programming gtt/min into a pump.</b> Pumps use mL/hr only.",
            "<b>Not rounding as told.</b> Use the question’s rule; on a pump, the tenth is common.",
            "<b>Trusting the pump at handoff.</b> Do the reverse calculation every time."
          ]
        },
        {
          "heading": "How the NCLEX tests this",
          "keyIdea": "Expect a fill-in-the-blank item with a per-minute order, a bag in mg, and a request for mL/hr.",
          "source": "NCLEX-style fill-in-the-blank calculation item (standard method)",
          "body": "<p>A common item gives an order in mcg/min and a bag labeled in mg. You must convert twice: mg to mcg and minutes to hours. The answer is typed as a number in mL/hr.</p>",
          "example": "<p><b>Item.</b> A client with chest pain has nitroglycerin 20 mcg/min IV ordered. The bag reads 50 mg in 250 mL D5W. At what rate will the nurse set the pump? Round to the nearest tenth if needed. ____ mL/hr</p><p><b>Step 1.</b> Bag in mcg: 50 mg × 1,000 = 50,000 mcg.</p><p><b>Step 2.</b> Concentration: 50,000 ÷ 250 = 200 mcg/mL.</p><p><b>Step 3.</b> Hourly dose: 20 × 60 = 1,200 mcg/hr.</p><p><b>Step 4.</b> Rate: 1,200 ÷ 200 = 6 mL/hr.</p><p><b>Step 5.</b> Reverse check: 6 × 200 ÷ 60 = 20 mcg/min. It matches.</p><p><b>Typed answer.</b> 6</p>"
        },
        {
          "heading": "Worked case: magnesium for severe preeclampsia",
          "keyIdea": "Run the loading dose, switch to the maintenance rate, predict when the bag ends, and recheck the dose by reverse math.",
          "source": "Worked bedside case (standard dosage-calculation method)",
          "body": "<p>Ana is 34 weeks pregnant with severe preeclampsia. Her blood pressure is 164/112. The orders are magnesium sulfate 4 g IV over 20 minutes, then 2 g/hr.</p><p>Pharmacy sends a loading bag of 4 g in 100 mL and a maintenance bag of 20 g in 500 mL. You start the loading dose at 1400. Two nurses check each bag and pump setting.</p><p>At 2200, her urine output falls to 20 mL/hr. The provider lowers the dose to 1 g/hr.</p>",
          "steps": [
            "Loading rate: 100 mL ÷ 20 min × 60 = 300 mL/hr. It ends at 1420. (From the 20 g/500 mL bag, 4 g would also be 4 ÷ 0.04 = 100 mL. A separate bag means one wrong entry cannot run in all 500 mL.)",
            "Maintenance concentration: 20 g ÷ 500 mL = 0.04 g/mL.",
            "Maintenance rate: 2 g/hr ÷ 0.04 g/mL = 50 mL/hr, started at 1420.",
            "Bag time: 500 mL ÷ 50 mL/hr = 10 hours. Starting at 1420, the bag would end at 0020 the next day.",
            "New dose at 2200: 1 g/hr ÷ 0.04 = 25 mL/hr. Reverse check: 25 × 0.04 = 1 g/hr.",
            "Monitor: reflexes, breathing rate, and urine output; keep calcium gluconate nearby for toxicity."
          ],
          "check": {
            "q": "At 2200, how much of the maintenance bag is left?",
            "a": "From 1420 to 2200 is 7 hours 40 minutes, or 7.667 hours. Used: 7.667 × 50 = 383 mL. Left: 500 − 383 = 117 mL."
          }
        },
        {
          "heading": "Course source & clinical clarification",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 7–9, 13–14, 17) for mL/hr and infusion time; drug drips from standard practice",
          "bullets": [
            "From the course handout: the formula mL/hr = total volume ÷ total hours, and infusion time = volume ÷ mL/hr with a 24-hour completion time (problems 7–9, 13–14, 17). This lesson uses them for the magnesium bag time.",
            "Standard practice, not in the handout: concentration, per-minute to per-hour conversion, units/hr and mcg/min drips, and the reverse calculation.",
            "Drug doses shown are typical starting points from drug labels and common protocols. Examples include nitroglycerin starting at 5 mcg/min, amiodarone 1 mg/min then 0.5 mg/min, nicardipine 5–15 mg/hr, and magnesium 4–6 g load then 1–2 g/hr. Always follow your facility protocol and the order.",
            "Handout problem 10 asks what rate to set on an electronic pump and gives the answer in gtt/min. At the bedside, pumps are always set in mL/hr. Use gtt/min only for gravity tubing."
          ]
        }
      ],
      "pearls": [
        "Concentration first. Every dose-based drip problem starts there.",
        "Per minute? Times 60. Bag in mg but order in mcg? Times 1,000.",
        "With insulin 1 unit/mL, units/hr equals mL/hr; with oxytocin 30 units/500 mL, milliunits/min equals mL/hr.",
        "Reverse the math at every handoff and after every rate change.",
        "Read the bag strength every time you hang a new bag."
      ],
      "redFlags": [
        "A pump rate that does not match the dose when you do the reverse math.",
        "Bleeding, blood in the urine, or black stools on a heparin drip.",
        "Blood glucose below 70 mg/dL on an insulin drip.",
        "Lost reflexes, breathing under 12/min, or urine under 30 mL/hr on magnesium.",
        "Contractions closer than every 2 minutes or a falling fetal heart rate on oxytocin."
      ],
      "checks": [
        {
          "q": "Heparin 1,400 units/hr is ordered. The bag is 25,000 units in 500 mL. What is the rate?",
          "a": "Concentration: 25,000 ÷ 500 = 50 units/mL. Rate: 1,400 ÷ 50 = 28 mL/hr."
        },
        {
          "q": "Norepinephrine 6 mcg/min is ordered. The bag is 4 mg in 250 mL. What is the rate? Round to the tenth.",
          "a": "Concentration: 4,000 ÷ 250 = 16 mcg/mL. Hourly: 6 × 60 = 360 mcg/hr. Rate: 360 ÷ 16 = 22.5 mL/hr."
        },
        {
          "q": "Oxytocin 30 units in 500 mL is running at 6 mL/hr. What dose is the client getting in milliunits/min?",
          "a": "Concentration: 30,000 ÷ 500 = 60 milliunits/mL. Hourly: 6 × 60 = 360 milliunits/hr. Per minute: 360 ÷ 60 = 6 milliunits/min."
        },
        {
          "q": "Amiodarone is changed to 0.5 mg/min. The bag is 900 mg in 500 mL. What is the rate? Round to the tenth.",
          "a": "Concentration: 900 ÷ 500 = 1.8 mg/mL. Hourly: 0.5 × 60 = 30 mg/hr. Rate: 30 ÷ 1.8 = 16.7 mL/hr."
        },
        {
          "q": "Magnesium sulfate 1.5 g/hr is ordered from a bag of 20 g in 500 mL. What is the rate? Round to the tenth.",
          "a": "Concentration: 20 ÷ 500 = 0.04 g/mL. Rate: 1.5 ÷ 0.04 = 37.5 mL/hr."
        },
        {
          "q": "A nicardipine drip (25 mg/250 mL) runs at 25 mL/hr. What dose is the client getting?",
          "a": "Concentration: 0.1 mg/mL. Dose: 25 × 0.1 = 2.5 mg/hr. This is below the usual 5 mg/hr start, so check the order."
        }
      ]
    },
    {
      "id": "dc-iv-weight",
      "title": "Weight-Based IV Infusions",
      "exemplar": null,
      "summary": "Set drips ordered in mcg/kg/min or units/kg/hr, run a weight-based heparin protocol, reverse a pump rate to mcg/kg/min, and size pediatric boluses and maintenance fluids.",
      "objectives": [
        "You can convert a mcg/kg/min order to mL/hr using weight, 60 minutes, and the concentration in mcg/mL.",
        "You can set up dopamine, dobutamine, norepinephrine, propofol, esmolol, and milrinone drips.",
        "You can calculate a weight-based heparin bolus and infusion and adjust them with a nomogram.",
        "You can work backward from mL/hr to mcg/kg/min to check a running drip.",
        "You can calculate a pediatric 20 mL/kg bolus and a 4-2-1 maintenance rate."
      ],
      "bigPicture": "<p>In the ICU, many drips are ordered per kilogram. Dopamine at 5 mcg/kg/min means a bigger client gets more drug. The pump still only knows mL/hr. So you add one more factor to the math: the weight.</p><p>The core formula is <b>mL/hr = dose × kg × 60 ÷ concentration</b>. Dose is in mcg/kg/min. Concentration is in mcg/mL. The 60 turns minutes into hours. For units/kg/hr orders, such as heparin and insulin, skip the 60.</p><p>You will also run a weight-based heparin protocol, check a running drip by reverse math, and size fluids for children. These drugs are high-alert. Each rate needs an independent double check, and each change needs fresh math.</p>",
      "recap": [
        "mL/hr = mcg/kg/min × kg × 60 ÷ concentration in mcg/mL.",
        "For units/kg/hr orders: mL/hr = units/kg/hr × kg ÷ units/mL (no × 60).",
        "Convert the bag to mcg/mL first: mg × 1,000 ÷ mL. Dopamine 400 mg/250 mL = 1,600 mcg/mL.",
        "Reverse: mcg/kg/min = mL/hr × mcg/mL ÷ 60 ÷ kg.",
        "Weight-based heparin: bolus 80 units/kg, then 18 units/kg/hr, adjusted by the aPTT or anti-Xa nomogram.",
        "DKA insulin often starts at 0.1 units/kg/hr; with 1 unit/mL, units/hr equals mL/hr.",
        "Pediatric fluid bolus: 20 mL/kg of isotonic fluid (10 mL/kg if heart disease or a newborn), then reassess.",
        "4-2-1 rule: 4 mL/kg/hr for the first 10 kg, 2 mL/kg/hr for the next 10 kg, and 1 mL/kg/hr for each kg above 20."
      ],
      "keyTerms": [
        {
          "term": "mcg/kg/min",
          "def": "A dose in micrograms per kilogram of body weight per minute. Common for vasoactive, sedation, and inotrope drips."
        },
        {
          "term": "units/kg/hr",
          "def": "A dose in units per kilogram per hour, used for weight-based heparin and insulin. It is already hourly."
        },
        {
          "term": "Vasopressor",
          "def": "A drug that tightens blood vessels to raise blood pressure, such as norepinephrine or higher-dose dopamine."
        },
        {
          "term": "Inotrope",
          "def": "A drug that makes the heart squeeze harder, such as dobutamine or milrinone."
        },
        {
          "term": "Heparin nomogram",
          "def": "A protocol table that tells the nurse how to change the heparin rate, rebolus, or hold, based on the aPTT or anti-Xa result."
        },
        {
          "term": "aPTT",
          "def": "Activated partial thromboplastin time. A clotting test used to adjust heparin; many protocols target about 1.5–2.5 times the control value."
        },
        {
          "term": "Anti-Xa level",
          "def": "A blood test that measures heparin activity directly. Many hospitals use it instead of the aPTT."
        },
        {
          "term": "Extravasation",
          "def": "Leakage of an irritating drug, such as norepinephrine or dopamine, from the vein into tissue. It can cause tissue death."
        },
        {
          "term": "Fluid bolus",
          "def": "A set volume of isotonic fluid given quickly, such as 20 mL/kg, to treat shock or dehydration."
        },
        {
          "term": "4-2-1 rule",
          "def": "A way to estimate hourly maintenance IV fluid for children by weight: 4, then 2, then 1 mL/kg/hr."
        }
      ],
      "sections": [
        {
          "heading": "The weight-based formula",
          "keyIdea": "Multiply the dose by weight and 60 to get mcg per hour, then divide by the concentration in mcg/mL.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>A weight-based order has three parts: a dose, a weight, and a time unit. To reach mL/hr, you must deal with all three.</p><p>First, get the weight in kg. Divide pounds by 2.2. Next, get the concentration in mcg/mL. Multiply the mg in the bag by 1,000, then divide by the mL. Then multiply the dose by the weight and by 60. That gives mcg per hour. Last, divide by the concentration.</p><p>Dimensional analysis lines up the same steps as fractions, and units cancel. If any unit is left over besides mL/hr, a step is missing.</p>",
          "example": "<p><b>Problem.</b> Dopamine 5 mcg/kg/min is ordered for an 80-kg client. The bag is 400 mg in 250 mL. What is the rate?</p><p><b>Step 1.</b> Concentration: 400 × 1,000 = 400,000 mcg; 400,000 ÷ 250 = 1,600 mcg/mL.</p><p><b>Step 2.</b> Dose per hour: 5 × 80 × 60 = 24,000 mcg/hr.</p><p><b>Step 3.</b> Rate: 24,000 ÷ 1,600 = 15 mL/hr.</p><p><b>Dimensional analysis.</b> 5 mcg/kg/min × 80 kg × 60 min/hr × 1 mL/1,600 mcg = 15 mL/hr.</p>"
        },
        {
          "heading": "Vasoactive drips: dopamine, dobutamine, norepinephrine",
          "keyIdea": "Each drug has a standard bag strength; learn it, and read whether the order is per kg or not.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Dopamine and dobutamine are almost always ordered in mcg/kg/min. Norepinephrine may be ordered in mcg/min or in mcg/kg/min, depending on the hospital. Read the units in the order. A per-kg order on a 75-kg client is 75 times larger than a plain per-minute order with the same number.</p><p>These drugs change blood pressure and heart rate within minutes. Check blood pressure often, as often as every 5–15 minutes while titrating. Give vasopressors through a central line when possible. Check a peripheral site often for swelling, coolness, or pale skin. Stop the drip and follow the extravasation protocol if it leaks.</p>",
          "table": {
            "caption": "Sample weight-based rates",
            "headers": [
              "Drug and bag",
              "Concentration",
              "Order and weight",
              "Rate"
            ],
            "rows": [
              [
                "Dopamine 400 mg/250 mL",
                "1,600 mcg/mL",
                "5 mcg/kg/min, 80 kg",
                "5 × 80 × 60 ÷ 1,600 = 15 mL/hr"
              ],
              [
                "Dobutamine 250 mg/250 mL",
                "1,000 mcg/mL",
                "5 mcg/kg/min, 70 kg",
                "5 × 70 × 60 ÷ 1,000 = 21 mL/hr"
              ],
              [
                "Norepinephrine 4 mg/250 mL",
                "16 mcg/mL",
                "0.1 mcg/kg/min, 75 kg",
                "0.1 × 75 × 60 ÷ 16 = 28.1 mL/hr"
              ]
            ]
          },
          "check": {
            "q": "Dobutamine 250 mg/250 mL is ordered at 7.5 mcg/kg/min for a 64-kg client. What is the rate?",
            "a": "Concentration: 1,000 mcg/mL. Dose per hour: 7.5 × 64 × 60 = 28,800 mcg. Rate: 28,800 ÷ 1,000 = 28.8 mL/hr."
          }
        },
        {
          "heading": "Sedation and heart drips: propofol, esmolol, milrinone",
          "keyIdea": "Bags labeled in mg/mL must become mcg/mL before you use the weight-based formula.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p><b>Propofol</b> comes as 10 mg/mL, which is 10,000 mcg/mL. ICU sedation often runs at 5–50 mcg/kg/min. It is a fat emulsion, so change the bottle and tubing on time and watch the triglyceride level.</p><p><b>Esmolol</b> 2,500 mg in 250 mL is 10 mg/mL, or 10,000 mcg/mL. It often starts with a 500 mcg/kg load over 1 minute, then 50 mcg/kg/min. Check heart rate and blood pressure closely.</p><p><b>Milrinone</b> 20 mg in 100 mL is 200 mcg/mL. Doses are tiny, such as 0.375 mcg/kg/min. Small decimals are easy to misplace, so write each step. Watch for low blood pressure and rhythm changes, and know the kidney function, because the dose may need lowering.</p>",
          "table": {
            "caption": "Worked rates",
            "headers": [
              "Order",
              "Weight",
              "Math",
              "Rate"
            ],
            "rows": [
              [
                "Propofol 20 mcg/kg/min (10,000 mcg/mL)",
                "70 kg",
                "20 × 70 × 60 ÷ 10,000",
                "8.4 mL/hr"
              ],
              [
                "Esmolol 50 mcg/kg/min (10,000 mcg/mL)",
                "80 kg",
                "50 × 80 × 60 ÷ 10,000",
                "24 mL/hr"
              ],
              [
                "Esmolol load 500 mcg/kg (10,000 mcg/mL)",
                "80 kg",
                "500 × 80 = 40,000 mcg ÷ 10,000",
                "4 mL over 1 minute"
              ],
              [
                "Milrinone 0.375 mcg/kg/min (200 mcg/mL)",
                "70 kg",
                "0.375 × 70 × 60 ÷ 200 = 7.875",
                "7.9 mL/hr"
              ]
            ]
          }
        },
        {
          "heading": "Weight-based heparin protocol",
          "keyIdea": "Give 80 units/kg as a bolus, start 18 units/kg/hr, then follow the nomogram after each aPTT or anti-Xa result.",
          "source": "Standard weight-based heparin nomogram (Raschke, 1993); follow the facility protocol",
          "body": "<p>Many hospitals treat clots with a <b>weight-based heparin protocol</b>. A common start is a bolus of 80 units/kg and a drip of 18 units/kg/hr. Because the order is already per hour, there is no × 60.</p><p>The bolus comes from a vial, often 1,000 units/mL. The drip often comes as 25,000 units in 250 mL, or 100 units/mL. Draw labs about 6 hours after each change. Then use the nomogram to adjust.</p><p>Every hospital’s table differs. Some use anti-Xa levels instead of the aPTT. The table below is a sample, not a rule. Get a double check for every bolus and rate change.</p>",
          "table": {
            "caption": "Sample aPTT nomogram (follow your own protocol)",
            "headers": [
              "aPTT (seconds)",
              "Bolus",
              "Drip change"
            ],
            "rows": [
              [
                "Under 35",
                "80 units/kg",
                "Increase by 4 units/kg/hr"
              ],
              [
                "35–45",
                "40 units/kg",
                "Increase by 2 units/kg/hr"
              ],
              [
                "46–70 (goal)",
                "None",
                "No change"
              ],
              [
                "71–90",
                "None",
                "Decrease by 2 units/kg/hr"
              ],
              [
                "Over 90",
                "None",
                "Hold 1 hour, then decrease by 3 units/kg/hr"
              ]
            ]
          },
          "example": "<p><b>Problem.</b> A client weighs 154 lb. Start the heparin protocol. Bolus vial: 1,000 units/mL. Drip: 25,000 units/250 mL.</p><p><b>Step 1.</b> Weight: 154 ÷ 2.2 = 70 kg.</p><p><b>Step 2.</b> Bolus: 80 × 70 = 5,600 units; 5,600 ÷ 1,000 = 5.6 mL.</p><p><b>Step 3.</b> Drip: 18 × 70 = 1,260 units/hr; 1,260 ÷ 100 = 12.6 mL/hr.</p>"
        },
        {
          "heading": "Insulin by weight: 0.1 units/kg/hr",
          "keyIdea": "For DKA, insulin often starts at 0.1 units/kg/hr; with a 1 unit/mL bag, the units/hr number is the mL/hr rate.",
          "source": "Standard DKA practice (ADA 2024 hyperglycemic crises consensus: 0.1 units/kg/hr)",
          "body": "<p>In diabetic ketoacidosis (DKA), an insulin drip often starts at <b>0.1 units/kg/hr</b>. The usual bag is regular insulin 100 units in 100 mL, or 1 unit/mL.</p><p>Multiply 0.1 by the weight. That is the units per hour, and also the mL per hour. An 82-kg client gets 8.2 units/hr at 8.2 mL/hr.</p><p>Safety matters more than speed. Check potassium before you start. Protocols hold insulin if potassium is below 3.5 mEq/L until it is replaced. Check glucose every hour. When glucose falls below about 250 mg/dL, protocols add dextrose and may lower the rate.</p>",
          "check": {
            "q": "A 95-kg client in DKA has insulin 0.1 units/kg/hr ordered. The bag is 100 units/100 mL. What is the rate?",
            "a": "Dose: 0.1 × 95 = 9.5 units/hr. Concentration: 1 unit/mL. Rate: 9.5 mL/hr."
          }
        },
        {
          "heading": "Reverse it: mL/hr back to mcg/kg/min",
          "keyIdea": "Multiply the rate by the concentration, divide by 60, then divide by the weight.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>At handoff, check each weight-based drip by working backward. The reverse formula is <b>mcg/kg/min = mL/hr × mcg/mL ÷ 60 ÷ kg</b>.</p><p>Use the same weight the order used. Many units use the admission weight, so a new daily weight does not change the dose unless the order says so. If your answer does not match the order, stop and find out why before you titrate.</p>",
          "example": "<p><b>Problem.</b> Dopamine 400 mg/250 mL runs at 22 mL/hr. The client weighs 88 kg. What is the dose?</p><p><b>Step 1.</b> Hourly: 22 × 1,600 = 35,200 mcg/hr.</p><p><b>Step 2.</b> Per minute: 35,200 ÷ 60 = 586.7 mcg/min.</p><p><b>Step 3.</b> Per kg: 586.7 ÷ 88 = 6.7 mcg/kg/min.</p><p><b>Check.</b> Forward: 6.67 × 88 × 60 ÷ 1,600 = 22 mL/hr. It matches.</p>"
        },
        {
          "heading": "Children: fluid bolus and 4-2-1 maintenance",
          "keyIdea": "A shock bolus is usually 20 mL/kg with reassessment after each one; hourly maintenance fluid follows the 4-2-1 rule.",
          "source": "Standard pediatric references (PALS fluid bolus; Holliday-Segar 4-2-1 rule)",
          "body": "<p>A child in shock often gets a <b>fluid bolus of 20 mL/kg</b> of normal saline or lactated Ringer’s. Use 10 mL/kg for newborns and children with heart problems. Reassess after each bolus. Listen for crackles and feel for a growing liver, which suggest fluid overload.</p><p>For hourly <b>maintenance fluid</b>, use the 4-2-1 rule. Give 4 mL/kg/hr for the first 10 kg. Give 2 mL/kg/hr for the next 10 kg. Give 1 mL/kg/hr for each kg above 20.</p><p>Do not just multiply the whole weight by 4. Break the weight into parts first.</p>",
          "example": "<p><b>Bolus.</b> A 15-kg child gets 20 mL/kg: 20 × 15 = 300 mL. Over 20 minutes on a pump, the rate is 300 ÷ 20 × 60 = 900 mL/hr.</p><p><b>Maintenance, 8 kg.</b> 4 × 8 = 32 mL/hr.</p><p><b>Maintenance, 18 kg.</b> First 10 kg: 4 × 10 = 40. Next 8 kg: 2 × 8 = 16. Total: 56 mL/hr.</p><p><b>Maintenance, 25 kg.</b> First 10 kg: 40. Next 10 kg: 20. Last 5 kg: 5. Total: 65 mL/hr.</p>"
        },
        {
          "heading": "Common traps with weight-based drips",
          "keyIdea": "The usual errors are a missing × 60, pounds used as kilograms, and a bag left in mg instead of mcg.",
          "source": "ISMP safe-practice guidance (leading/trailing zeros, high-alert drugs)",
          "body": "<p>These errors give rates that look normal but are far off. Label each number with its unit, and the trap shows itself.</p>",
          "bullets": [
            "<b>Pounds as kilograms.</b> Using 176 instead of 80 more than doubles the rate.",
            "<b>Missing × 60.</b> mcg/kg/min needs × 60. Leaving it out gives a rate 60 times too low.",
            "<b>Adding × 60 to units/kg/hr.</b> Heparin and insulin orders are already hourly.",
            "<b>Bag in mg.</b> Convert to mcg/mL before you divide.",
            "<b>Per-kg order read as per-minute only.</b> Norepinephrine 0.1 mcg/kg/min is not 0.1 mcg/min.",
            "<b>Whole weight times 4.</b> The 4-2-1 rule splits the weight into bands.",
            "<b>Skipping the reverse check.</b> Always confirm the running dose at handoff."
          ]
        },
        {
          "heading": "How the NCLEX tests this",
          "keyIdea": "Expect a weight in pounds, a mcg/kg/min order, a bag in mg, and a request for mL/hr rounded to the tenth.",
          "source": "NCLEX-style fill-in-the-blank calculation item (standard method)",
          "body": "<p>The item usually stacks every conversion into one blank: pounds to kg, mg to mcg, and minutes to hours. Work in order and do not round until the end.</p>",
          "example": "<p><b>Item.</b> A client who weighs 172 lb has dopamine 5 mcg/kg/min IV ordered. The bag is 400 mg in 250 mL D5W. At what rate will the nurse set the pump? Round to the nearest tenth. ____ mL/hr</p><p><b>Step 1.</b> Weight: 172 ÷ 2.2 = 78.18 kg. Keep it in the calculator.</p><p><b>Step 2.</b> Concentration: 400,000 mcg ÷ 250 mL = 1,600 mcg/mL.</p><p><b>Step 3.</b> Dose per hour: 5 × 78.18 × 60 = 23,454.5 mcg/hr.</p><p><b>Step 4.</b> Rate: 23,454.5 ÷ 1,600 = 14.66 mL/hr.</p><p><b>Step 5.</b> Round to the tenth: 14.7.</p><p><b>Typed answer.</b> 14.7</p>"
        },
        {
          "heading": "Worked case: heparin for a pulmonary embolism",
          "keyIdea": "Start the bolus and drip by weight, then use each lab result and the nomogram to rebolus, change, or hold.",
          "source": "Worked bedside case (standard dosage-calculation method)",
          "body": "<p>Mr. Diaz weighs 198 lb and has a new pulmonary embolism. The order is the weight-based heparin protocol: 80 units/kg bolus, then 18 units/kg/hr. The aPTT goal is 46–70 seconds. You have a 1,000 units/mL vial and a bag of 25,000 units in 250 mL.</p><p>Six hours after the start, his aPTT is 40 seconds. Six hours after that change, it is 95 seconds. Use the sample nomogram in this lesson. A second nurse checks every step.</p>",
          "steps": [
            "Weight: 198 ÷ 2.2 = 90 kg.",
            "Bolus: 80 × 90 = 7,200 units; 7,200 ÷ 1,000 = 7.2 mL IV push.",
            "Drip: 18 × 90 = 1,620 units/hr; 1,620 ÷ 100 = 16.2 mL/hr.",
            "aPTT 40 (35–45 row): rebolus 40 × 90 = 3,600 units (3.6 mL). New dose: 18 + 2 = 20 units/kg/hr; 20 × 90 = 1,800 units/hr = 18 mL/hr.",
            "aPTT 95 (over 90 row): stop the drip for 1 hour. Restart at 20 − 3 = 17 units/kg/hr; 17 × 90 = 1,530 units/hr = 15.3 mL/hr.",
            "Check for bleeding: gums, urine, stool, and IV sites. Know that protamine reverses heparin."
          ],
          "check": {
            "q": "After the restart, the pump reads 15.3 mL/hr. Confirm the dose in units/kg/hr.",
            "a": "15.3 × 100 = 1,530 units/hr; 1,530 ÷ 90 = 17 units/kg/hr. It matches."
          }
        },
        {
          "heading": "Course source & clinical clarification",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 1–17) for the base mL/hr formula; weight-based drips from standard practice",
          "bullets": [
            "From the course handout: the base formula mL/hr = total volume ÷ total hours, and the rule that pumps run in mL/hr. The handout has no weight-based problems.",
            "Standard practice, not in the handout: mcg/kg/min and units/kg/hr math, the heparin nomogram, DKA insulin dosing, and pediatric fluids.",
            "The heparin table is a sample based on the Raschke weight-based nomogram (80 units/kg, 18 units/kg/hr). Real protocols differ in targets, caps, and anti-Xa use. Always follow your facility protocol.",
            "The 0.1 units/kg/hr insulin start follows the 2024 ADA-led hyperglycemic crises consensus. The 20 mL/kg bolus follows PALS, which allows 10 or 20 mL/kg with reassessment after each. Bolus timing varies by protocol."
          ]
        }
      ],
      "pearls": [
        "Per kg per minute? Multiply by weight and by 60. Per kg per hour? Multiply by weight only.",
        "Know the standard bags: dopamine 1,600 mcg/mL, dobutamine 1,000 mcg/mL, norepinephrine 16 mcg/mL, propofol 10,000 mcg/mL.",
        "Use the dosing weight named in the order or protocol.",
        "Reverse the math at every handoff and after every titration.",
        "In children, reassess after every bolus before giving another."
      ],
      "redFlags": [
        "A rate that changes by more than the titration step, or a rate that is far from the reverse-calculated dose.",
        "Swelling, coolness, or blanching at a vasopressor IV site.",
        "Bleeding on heparin or an aPTT far above the goal.",
        "Potassium below 3.5 mEq/L before an insulin drip starts, or glucose below 70 mg/dL during it.",
        "Crackles, a growing liver, or worse breathing after a pediatric fluid bolus."
      ],
      "checks": [
        {
          "q": "Norepinephrine 4 mg/250 mL runs at 21 mL/hr for a 70-kg client. What is the dose in mcg/kg/min?",
          "a": "21 × 16 = 336 mcg/hr; 336 ÷ 60 = 5.6 mcg/min; 5.6 ÷ 70 = 0.08 mcg/kg/min."
        },
        {
          "q": "Heparin protocol for a 70-kg client: 18 units/kg/hr from 25,000 units/250 mL. What is the rate?",
          "a": "18 × 70 = 1,260 units/hr. Concentration: 100 units/mL. Rate: 1,260 ÷ 100 = 12.6 mL/hr."
        },
        {
          "q": "A 32-kg child needs maintenance fluids by the 4-2-1 rule. What is the hourly rate?",
          "a": "First 10 kg: 40 mL. Next 10 kg: 20 mL. Last 12 kg: 12 mL. Total: 72 mL/hr."
        },
        {
          "q": "A 12-kg child is ordered a 20 mL/kg bolus. How much fluid?",
          "a": "20 × 12 = 240 mL. Reassess after the bolus before giving more."
        },
        {
          "q": "Propofol 10 mg/mL is ordered at 30 mcg/kg/min for an 80-kg client. What is the rate?",
          "a": "Concentration: 10,000 mcg/mL. Dose per hour: 30 × 80 × 60 = 144,000 mcg. Rate: 144,000 ÷ 10,000 = 14.4 mL/hr."
        }
      ]
    }
  ]
});

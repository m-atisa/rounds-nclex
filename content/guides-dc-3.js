window.NURSE_DATA = window.NURSE_DATA || [];
window.NURSE_DATA.push({
  "moduleId": "dc",
  "moduleNumber": 0,
  "moduleTitle": "Dosage Calculation",
  "kind": "guide",
  "topics": [
    {
      "id": "dc-iv-pump",
      "title": "IV Flow Rates on a Pump (mL/hr)",
      "exemplar": null,
      "summary": "Set an electronic infusion pump in mL/hr for continuous fluids, short piggybacks, potassium riders, TPN, and blood, and safely recalculate an IV that is behind schedule.",
      "objectives": [
        "You can calculate mL/hr by dividing the total volume by the total hours.",
        "You can set a piggyback that runs less than an hour using mL ÷ minutes × 60.",
        "You can check a potassium chloride rider against the 10 mEq/hr peripheral limit before you start it.",
        "You can recalculate an IV that is behind schedule and decide when to call the prescriber.",
        "You can set rates for TPN and a blood transfusion and name the safety rules for each."
      ],
      "bigPicture": "<p>Most IV fluids and IV drugs in the hospital run on an electronic pump. A pump does not count drops. It moves a set number of milliliters each hour. So every pump question ends in <b>mL/hr</b>.</p><p>The math is short. Divide the volume by the time in hours. If the time is in minutes, divide by the minutes and multiply by 60. The hard part is applying it safely. You must know which drugs cannot be sped up, which rates are too fast, and what to do when a bag is behind.</p><p>This lesson uses your course handout formulas and several of its problems. It also fixes one wording problem in the handout: a pump is programmed in mL/hr, never in gtt/min. You will practice continuous fluids, piggybacks, potassium riders, TPN, and blood. Each one ends with a number you would really type into a pump.</p>",
      "recap": [
        "Pumps are programmed in mL/hr, never in gtt/min.",
        "Continuous fluids: mL/hr = total volume (mL) ÷ total time (hours).",
        "Piggybacks under an hour: mL/hr = mL ÷ minutes × 60. Set the VTBI to the bag volume.",
        "IV potassium chloride is high-alert: always on a pump, never IV push, and usually no more than 10 mEq/hr through a peripheral IV.",
        "Behind schedule: new rate = remaining volume ÷ remaining hours. Assess the client first and follow policy on how much the rate may change.",
        "Never speed up TPN, heparin, insulin, or other drug infusions to catch up.",
        "Blood: start slowly and stay with the client for the first 15 minutes, use NS only, and finish within 4 hours.",
        "Round the way the question says. Pumps often accept tenths, but many questions ask for a whole number."
      ],
      "keyTerms": [
        {
          "term": "Electronic infusion pump",
          "def": "A device that pushes fluid at a set rate in mL/hr. It is more exact than gravity and alarms for occlusion, air, or a finished bag."
        },
        {
          "term": "mL/hr",
          "def": "Milliliters per hour. The unit every infusion pump uses for its rate."
        },
        {
          "term": "VTBI (volume to be infused)",
          "def": "The total volume you tell the pump to deliver. For a piggyback, it is the volume in the bag."
        },
        {
          "term": "IV piggyback (IVPB)",
          "def": "A small bag of IV medication, often 50 to 250 mL, hung as a secondary line and run over minutes to an hour or two."
        },
        {
          "term": "Primary infusion",
          "def": "The main continuous IV fluid. The piggyback is connected to it as a secondary infusion."
        },
        {
          "term": "Potassium chloride rider",
          "def": "A small premixed bag of KCl, such as 10 mEq in 100 mL, given over a set time to replace potassium."
        },
        {
          "term": "mEq/hr",
          "def": "Milliequivalents per hour. How fast an electrolyte such as potassium enters the blood. Peripheral KCl is usually limited to 10 mEq/hr."
        },
        {
          "term": "Total parenteral nutrition (TPN)",
          "def": "IV nutrition with dextrose, amino acids, and often lipids. It runs at a steady rate on a pump and is never sped up to catch up."
        },
        {
          "term": "Behind schedule",
          "def": "Less volume has infused than planned by this time. The rate may need to be recalculated within policy limits."
        },
        {
          "term": "Packed red blood cells (PRBCs)",
          "def": "A unit of blood with most plasma removed, usually about 300 to 350 mL. It must finish within 4 hours."
        },
        {
          "term": "High-alert medication",
          "def": "A drug that can cause serious harm if given wrong, such as KCl, heparin, insulin, and opioids. It needs an independent double check."
        }
      ],
      "sections": [
        {
          "heading": "The pump formula: volume divided by hours",
          "keyIdea": "For any continuous IV on a pump, divide the total milliliters by the total hours to get mL/hr.",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 3, 5, 8 and 14)",
          "body": "<p>Your handout gives one formula for pumps: <b>mL/hr = total volume ÷ infusion time in hours</b>. The answer is the number you type into the pump. You do not need the drop factor at all. A pump ignores drops.</p><p>Read the order for two things: how many milliliters and how many hours. If the order gives two bags in a row, add the volumes first. If the order already gives a rate in mL/hr, there is nothing to calculate. Just program that rate.</p><p>Many pumps accept tenths, such as 41.7 mL/hr. Still, follow the rounding the question asks for.</p>",
          "table": {
            "caption": "Handout orders set on a pump",
            "headers": [
              "Order",
              "Math",
              "Pump rate"
            ],
            "rows": [
              [
                "D5LR 1,500 mL over 12 h (problem 3)",
                "1,500 ÷ 12",
                "125 mL/hr"
              ],
              [
                "NS 1,000 mL then D5W 2,000 mL over 24 h (problem 5)",
                "3,000 ÷ 24",
                "125 mL/hr"
              ],
              [
                "D5W 1,000 mL over 24 h (problem 2)",
                "1,000 ÷ 24 = 41.67",
                "41.7 mL/hr (or 42 if told to round to whole)"
              ],
              [
                "D5W 1,000 mL at 125 mL/h (problem 14)",
                "Rate is given",
                "125 mL/hr"
              ]
            ]
          },
          "example": "<p><b>Order:</b> NS 1,000 mL followed by D5W 2,000 mL IV over 24 hours.</p><p><b>Step 1.</b> Add the volumes: 1,000 + 2,000 = 3,000 mL.</p><p><b>Step 2.</b> Divide by the hours: 3,000 mL ÷ 24 h = 125 mL/hr.</p><p><b>Answer:</b> Set the pump at 125 mL/hr.</p>",
          "check": {
            "q": "Order: D5W 1,000 mL IV over 8 hours. What rate do you set on the pump?",
            "a": "1,000 mL ÷ 8 h = 125 mL/hr."
          }
        },
        {
          "heading": "Piggybacks that run less than an hour",
          "keyIdea": "When the time is in minutes, divide mL by minutes and multiply by 60 to get mL/hr.",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 10, 11, 12 and 16)",
          "body": "<p>Many IV antibiotics come as a <b>piggyback</b> (IVPB). The bag is small and runs over 15 to 60 minutes. The pump still needs mL/hr. So convert minutes to hours with one extra step: <b>mL/hr = mL ÷ minutes × 60</b>.</p><p>Why × 60? Dividing mL by minutes tells you mL per minute. An hour has 60 minutes, so multiply by 60 to get mL per hour.</p><p>Your handout asks for these in gtt/min. That fits gravity tubing. On a pump, use mL/hr. Also set the <b>VTBI</b> to the bag volume so the pump stops when the dose is in.</p>",
          "table": {
            "caption": "Handout piggybacks, set on a pump",
            "headers": [
              "Order",
              "Math",
              "Pump rate"
            ],
            "rows": [
              [
                "Cefazolin 1 g in 100 mL over 30 min (problem 10)",
                "100 ÷ 30 × 60",
                "200 mL/hr"
              ],
              [
                "Cefotetan 500 mg in 50 mL NS over 20 min (problem 11)",
                "50 ÷ 20 × 60",
                "150 mL/hr"
              ],
              [
                "Piperacillin-tazobactam (Zosyn) 3.375 g in 100 mL over 30 min (problem 12)",
                "100 ÷ 30 × 60",
                "200 mL/hr"
              ],
              [
                "Ampicillin 500 mg in 100 mL NS over 45 min (problem 16)",
                "100 ÷ 45 × 60 = 133.33",
                "133 mL/hr (whole number)"
              ]
            ]
          },
          "example": "<p><b>Order:</b> Ampicillin 500 mg in 100 mL NS IVPB over 45 minutes.</p><p><b>Step 1.</b> mL per minute: 100 ÷ 45 = 2.222 mL/min.</p><p><b>Step 2.</b> Times 60: 2.222 × 60 = 133.33 mL/hr.</p><p><b>Step 3.</b> Round as told. To the whole number, set 133 mL/hr. VTBI = 100 mL.</p>"
        },
        {
          "heading": "Same answer with dimensional analysis",
          "keyIdea": "Dimensional analysis lines up units as fractions so the unwanted units cancel and only mL/hr is left.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Some students like one line of math better than a formula. Dimensional analysis does that. Start with what you have, a volume over a time. Then multiply by a fraction that turns minutes into hours.</p><p>Write it so the unit you want to remove appears once on top and once on the bottom. Those units cancel. If the leftover unit is not mL/hr, the setup is wrong. That makes this method a built-in check.</p><p>It also helps with odd times, such as 90 minutes. You never have to guess whether 90 minutes is 1.5 or 1.9 hours.</p>",
          "example": "<p><b>Order:</b> Levofloxacin 750 mg in 150 mL IV over 90 minutes.</p><p><b>Setup:</b> (150 mL ÷ 90 min) × (60 min ÷ 1 hr).</p><p><b>Cancel:</b> \"min\" is on the bottom of the first fraction and the top of the second. It cancels, leaving mL/hr.</p><p><b>Math:</b> 150 × 60 = 9,000. Then 9,000 ÷ 90 = 100.</p><p><b>Answer:</b> 100 mL/hr. Check: 150 mL ÷ 1.5 h = 100 mL/hr.</p>"
        },
        {
          "heading": "Potassium chloride riders: check mEq per hour",
          "keyIdea": "Before running KCl, check both the mL/hr and the mEq/hr; peripheral potassium usually must not exceed 10 mEq/hr.",
          "source": "ISMP safe-practice guidance (leading/trailing zeros, high-alert drugs); standard IV potassium administration policy",
          "body": "<p>IV <b>potassium chloride (KCl)</b> is a high-alert drug. Too much too fast can stop the heart. So there are firm rules.</p><p>For a KCl rider, do two calculations. First, the pump rate: mL ÷ hours. Second, the dose rate: <b>mEq ÷ hours = mEq/hr</b>. Compare the dose rate with policy. Through a peripheral IV, the usual limit is <b>10 mEq/hr</b>. Faster rates usually need a central line and a cardiac monitor, per policy.</p><p>Before you hang it, check the latest potassium level and the client's urine output. Potassium leaves the body through the kidneys.</p>",
          "bullets": [
            "Never give KCl by IV push or as an undiluted bolus.",
            "Always use a pump. Never run KCl by gravity.",
            "Get an independent double check of the drug, dose, and pump rate.",
            "Watch the IV site. KCl can burn and cause phlebitis.",
            "Hold and call if urine output is low or the order is faster than policy allows."
          ],
          "example": "<p><b>Order:</b> KCl 10 mEq in 100 mL IV over 1 hour, peripheral IV.</p><p><b>Pump rate:</b> 100 mL ÷ 1 h = 100 mL/hr.</p><p><b>Dose rate:</b> 10 mEq ÷ 1 h = 10 mEq/hr. This is within the usual 10 mEq/hr limit.</p><p><b>Unsafe version:</b> The same bag over 30 minutes is 100 ÷ 30 × 60 = 200 mL/hr. That is 10 mEq ÷ 0.5 h = 20 mEq/hr. Do not start it. Clarify with the prescriber.</p>"
        },
        {
          "heading": "Recalculating an IV that is behind",
          "keyIdea": "New rate equals remaining volume divided by remaining hours, but only after you assess the client and check the policy limit.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis); facility IV policy",
          "body": "<p>An IV can fall behind when the line kinks, the client bends an arm, or the pump is paused. If the order is a total volume over a total time, you may need a new rate. The formula is the same idea as before: <b>new mL/hr = volume left ÷ hours left</b>.</p><p>Then find the percent change: (new rate − old rate) ÷ old rate × 100. Many policies and textbooks allow up to about 25%. Bigger changes need a call to the prescriber. Your facility's rule wins.</p><p>Assess the client before you speed up any IV. Listen to the lungs and look for edema. Older adults and clients with heart or kidney failure overload easily.</p>",
          "steps": [
            "Find the volume left in the bag and the hours left in the order.",
            "Divide: volume left ÷ hours left = new mL/hr.",
            "Find the percent change from the old rate.",
            "Assess lungs, edema, vital signs, and intake and output.",
            "If within policy and the client is stable, reset the pump. If not, call the prescriber.",
            "Document the reason, the new rate, and the assessment."
          ],
          "example": "<p><b>Order:</b> LR 1,000 mL over 8 hours (125 mL/hr). After 4 hours, 600 mL is left. It should be 500 mL.</p><p><b>New rate:</b> 600 mL ÷ 4 h = 150 mL/hr.</p><p><b>Change:</b> (150 − 125) ÷ 125 × 100 = 20%. This is within a 25% policy.</p><p><b>Compare:</b> If 500 mL were left with only 2 hours to go, 500 ÷ 2 = 250 mL/hr. That is a 100% increase. Call the prescriber instead.</p>"
        },
        {
          "heading": "TPN and other infusions you never catch up",
          "keyIdea": "TPN runs at a steady mL/hr over the ordered time, and you never speed it up to make up for lost time.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis); standard TPN safety practice",
          "body": "<p><b>TPN</b> is high in dextrose. A sudden fast rate can cause high blood sugar. A sudden stop can cause low blood sugar. So TPN runs on a pump at a steady rate, often over 24 hours.</p><p>The math is the same pump formula. If TPN falls behind, do not increase the rate to catch up. Run it at the ordered rate and tell the prescriber. If a new bag is late, follow policy. Many units hang 10% dextrose until the TPN arrives.</p><p>The same no-catch-up rule applies to heparin, insulin, and other drug drips. Their rate is a dose, not a fluid goal.</p>",
          "example": "<p><b>Order:</b> TPN 1,920 mL IV over 24 hours.</p><p><b>Math:</b> 1,920 mL ÷ 24 h = 80 mL/hr.</p><p><b>Safety:</b> Check blood glucose per policy. Use a dedicated line and the filter ordered. If the bag is 2 hours behind, keep 80 mL/hr and report it.</p>"
        },
        {
          "heading": "Setting a blood transfusion rate",
          "keyIdea": "Start blood slowly for 15 minutes while you stay with the client, then run the rest so the unit finishes within 4 hours.",
          "source": "Standard transfusion practice (AABB-based facility policy)",
          "body": "<p>Most transfusion reactions start early. So you run the first 15 minutes slowly and stay at the bedside. Many policies use about 1 to 2 mL/min for that first 15 minutes. Check vital signs before you start, at 15 minutes, and per policy after that.</p><p>If the client is stable, raise the rate to finish the rest on time. Use the same idea as an IV that is behind: <b>volume left ÷ time left</b>. A unit must finish within <b>4 hours</b>. Use blood tubing with a filter, and hang only normal saline with blood.</p>",
          "example": "<p><b>Order:</b> 1 unit PRBCs, 300 mL, over 2 hours. Policy: run the first 15 minutes at 60 mL/hr.</p><p><b>Step 1.</b> First 15 min: 60 mL/hr × 0.25 h = 15 mL infused.</p><p><b>Step 2.</b> Volume left: 300 − 15 = 285 mL.</p><p><b>Step 3.</b> Time left: 2 h − 0.25 h = 1.75 h.</p><p><b>Step 4.</b> 285 mL ÷ 1.75 h = 162.86 mL/hr. Set 163 mL/hr if told to round to a whole number.</p><p><b>Simple version:</b> With no slow start, 300 mL ÷ 2 h = 150 mL/hr.</p>"
        },
        {
          "heading": "Common traps on pump questions",
          "keyIdea": "Most pump errors come from using minutes as hours, answering in gtt/min, or skipping the safety check.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Pump math is easy, so the errors come from setup and safety. Before you type a rate, ask yourself whether the number makes sense. A 100 mL piggyback over 30 minutes must run faster than 100 mL/hr. A liter over 8 hours should be near 125 mL/hr.</p>",
          "bullets": [
            "<b>Answering in gtt/min.</b> A pump is set in mL/hr. Drop factors are a distractor on pump questions.",
            "<b>Dividing by minutes and stopping.</b> 100 mL ÷ 30 min = 3.33 mL/min, not 3.33 mL/hr. Multiply by 60.",
            "<b>Writing 90 minutes as 1.9 hours.</b> 90 minutes is 1.5 hours.",
            "<b>Ignoring the second bag.</b> \"NS 1,000 mL followed by D5W 2,000 mL\" is 3,000 mL total.",
            "<b>Forgetting mEq/hr for KCl.</b> A correct mL/hr can still give a deadly mEq/hr.",
            "<b>Catching up a drug drip.</b> Never speed up TPN, heparin, or insulin to make up time.",
            "<b>Trailing zeros.</b> Write 125 mL/hr, not 125.0 mL/hr."
          ]
        },
        {
          "heading": "How the NCLEX tests this",
          "keyIdea": "Expect a fill-in-the-blank item that gives a volume and a time in minutes and asks for the pump rate in mL/hr.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>NCLEX pump items often add extra facts, such as the drug dose in grams or a drop factor. You only need the volume and the time. Read the rounding rule at the end of the item.</p><p><b>Sample item:</b> \"The nurse prepares vancomycin 750 mg in 250 mL NS to infuse over 90 minutes on an electronic pump. At what rate will the nurse set the pump? Record your answer to the nearest whole number. ____ mL/hr\"</p>",
          "steps": [
            "Pick out what matters: 250 mL over 90 minutes. The 750 mg is not needed for the rate.",
            "Convert minutes to hours: 90 ÷ 60 = 1.5 hours.",
            "Divide: 250 mL ÷ 1.5 h = 166.67 mL/hr.",
            "Check with the other formula: 250 ÷ 90 × 60 = 166.67 mL/hr.",
            "Round to the whole number: 166.67 becomes 167.",
            "Typed answer: <b>167</b>"
          ]
        },
        {
          "heading": "Worked case: a post-op client with three infusions",
          "keyIdea": "Real shifts mix continuous fluids, piggybacks, and potassium, so you calculate and safety-check each one separately.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis); ISMP safe-practice guidance (leading/trailing zeros, high-alert drugs)",
          "body": "<p>Mr. Torres, 68, is one day after bowel surgery. He has a 20-gauge IV in his forearm. His potassium is 3.2 mEq/L. His urine output has been 45 to 60 mL/hr. He has no history of heart failure.</p><p>His orders:</p>",
          "bullets": [
            "LR 1,000 mL IV over 8 hours.",
            "Piperacillin-tazobactam (Zosyn) 3.375 g in 100 mL NS IVPB over 30 minutes every 6 hours.",
            "KCl 20 mEq IV, given as two riders of 10 mEq in 100 mL, each over 1 hour."
          ],
          "example": "<p><b>Primary fluid:</b> 1,000 mL ÷ 8 h = 125 mL/hr.</p><p><b>Zosyn:</b> 100 mL ÷ 30 min × 60 = 200 mL/hr. VTBI = 100 mL.</p><p><b>KCl pump rate:</b> 100 mL ÷ 1 h = 100 mL/hr for each rider.</p><p><b>KCl dose rate:</b> 10 mEq ÷ 1 h = 10 mEq/hr. This is within the peripheral limit. Both riders take 2 hours in all.</p><p><b>Safety checks:</b> Urine output is above 30 mL/hr, so the kidneys can clear potassium. Get an independent double check for the KCl. Check the IV site for burning. Recheck potassium per order.</p><p><b>Judgment:</b> If the pharmacy sent KCl 20 mEq in 100 mL to run over 1 hour, that is 20 mEq/hr. Do not hang it peripherally. Call the prescriber.</p>"
        },
        {
          "heading": "Course source & clinical clarification",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 2, 3, 5, 8, 10–12, 14 and 16)",
          "body": "<p>The mL/hr formula and the piggyback problems come from your course IV handout. Its answer key is correct. Some wording was fixed for real practice.</p>",
          "bullets": [
            "<b>From the handout:</b> the formula mL/hr = total volume ÷ time in hours, and problems 2, 3, 5, 8, 10, 11, 12, 14, and 16, reworked here as pump rates.",
            "<b>Fixed wording:</b> Problem 10 asks what rate to set on an electronic pump in gtt/min. Pumps use mL/hr, so the pump answer is 200 mL/hr. The 67 gtt/min answer fits gravity tubing.",
            "<b>Fixed wording:</b> Ampicillin is diluted in NS. It breaks down faster in dextrose.",
            "<b>Fixed dose:</b> Problem 12 used Zosyn 1.3 g. A standard dose of 3.375 g is used here. The rate math is unchanged.",
            "<b>Standard practice, not in the handout:</b> KCl rules, the 25% recalculation guide, TPN catch-up rules, and blood transfusion timing. Always follow your facility's policy."
          ]
        }
      ],
      "pearls": [
        "Sanity check: 1 liter over 8 hours is 125 mL/hr. Use this to spot answers that are far off.",
        "Any piggyback over 30 minutes runs at twice its volume per hour. A 100 mL bag over 30 minutes is 200 mL/hr.",
        "For KCl, always calculate two rates: mL/hr for the pump and mEq/hr for safety.",
        "When behind, assess the client before you touch the pump."
      ],
      "redFlags": [
        "Any order for IV potassium by IV push, or faster than 10 mEq/hr through a peripheral IV.",
        "Crackles, new edema, or shortness of breath while you are increasing an IV rate.",
        "A TPN or heparin drip behind schedule. Do not catch up. Report it.",
        "Fever, chills, back pain, or hives during a transfusion. Stop the blood, keep the vein open with NS through new tubing, and call.",
        "A pump rate typed in gtt/min, or a decimal in the wrong place."
      ],
      "checks": [
        {
          "q": "Order: famotidine 20 mg in 50 mL NS IVPB over 15 minutes. What pump rate do you set?",
          "a": "50 mL ÷ 15 min × 60 = 200 mL/hr. VTBI is 50 mL."
        },
        {
          "q": "Order: TPN 2,400 mL over 24 hours. What is the pump rate?",
          "a": "2,400 mL ÷ 24 h = 100 mL/hr. Keep it steady and never speed it up to catch up."
        },
        {
          "q": "An order reads KCl 20 mEq in 100 mL IV over 1 hour, peripheral IV. Is it safe to hang?",
          "a": "No. 20 mEq ÷ 1 h = 20 mEq/hr, which is above the usual 10 mEq/hr peripheral limit. Hold it and clarify with the prescriber."
        },
        {
          "q": "NS 1,000 mL was ordered over 10 hours at 100 mL/hr. After 5 hours, 600 mL is left. What is the new rate and percent change?",
          "a": "600 mL ÷ 5 h = 120 mL/hr. Change = (120 − 100) ÷ 100 × 100 = 20%. Assess the client; if stable and within policy, reset to 120 mL/hr."
        },
        {
          "q": "A unit of PRBCs is 300 mL and is ordered over 2 hours, with no slow-start rate given. What is the pump rate?",
          "a": "300 mL ÷ 2 h = 150 mL/hr. Still start slowly per policy and stay with the client for the first 15 minutes."
        }
      ]
    },
    {
      "id": "dc-iv-gravity",
      "title": "IV Drip Rates by Gravity (gtt/min)",
      "exemplar": null,
      "summary": "Calculate and count drops per minute for gravity IVs, choose the right tubing, use the drop-factor shortcut, and convert drip rates back to mL/hr.",
      "objectives": [
        "You can calculate gtt/min with volume × drop factor ÷ minutes and round to a whole drop.",
        "You can name the common drop factors and choose macrodrip, microdrip, or blood tubing.",
        "You can use the drop-factor constant (60 ÷ drop factor) to work faster.",
        "You can set a rate at the bedside by counting drops for 15 seconds and multiplying by 4.",
        "You can convert a counted gtt/min back to mL/hr to see if an IV runs on time."
      ],
      "bigPicture": "<p>Not every IV runs on a pump. In some clinics, during a pump shortage, in home care, or when a pump fails, fluid runs by <b>gravity</b>. You set the rate with a roller clamp while you count drops in the drip chamber. So you need <b>drops per minute (gtt/min)</b>.</p><p>The size of a drop depends on the tubing. The package lists the <b>drop factor</b>, the number of drops that make 1 mL. Big drops mean fewer drops per mL. Small drops mean more.</p><p>Your course handout centers on one formula: total volume × drop factor ÷ total minutes. This lesson works through most of its problems. You will also learn a faster shortcut, how to count drops at the bedside, and how to check a running IV by turning drops back into mL/hr.</p>",
      "recap": [
        "gtt/min = total volume (mL) × drop factor (gtt/mL) ÷ total time (minutes).",
        "Always change hours to minutes first (hours × 60).",
        "Round gtt/min to the nearest whole number. You cannot count part of a drop.",
        "Macrodrip sets are 10, 15, or 20 gtt/mL. Microdrip is 60 gtt/mL. Blood tubing is usually 10 gtt/mL.",
        "On microdrip, gtt/min equals mL/hr.",
        "Shortcut: gtt/min = mL/hr ÷ (60 ÷ drop factor). The constants are 6, 4, 3, and 1.",
        "Count drops for 15 seconds and multiply by 4. To check volume, mL/hr = gtt/min × 60 ÷ drop factor.",
        "Pumps are set in mL/hr. Use gtt/min only for gravity tubing."
      ],
      "keyTerms": [
        {
          "term": "Gravity infusion",
          "def": "An IV that flows because the bag hangs above the client. A roller clamp controls the rate, with no pump."
        },
        {
          "term": "gtt",
          "def": "Abbreviation for drops (from the Latin guttae). gtt/min means drops per minute."
        },
        {
          "term": "Drop factor",
          "def": "The number of drops that equal 1 mL for a given tubing set. It is printed on the tubing package, in gtt/mL."
        },
        {
          "term": "Macrodrip tubing",
          "def": "Tubing with large drops: 10, 15, or 20 gtt/mL. Used for faster adult rates."
        },
        {
          "term": "Microdrip tubing",
          "def": "Tubing with small drops: 60 gtt/mL. Used for slow, precise rates, such as in children or for small volumes."
        },
        {
          "term": "Blood tubing",
          "def": "Tubing with a filter for blood products. Its drop factor is usually 10 gtt/mL."
        },
        {
          "term": "Drip chamber",
          "def": "The clear chamber under the bag where you watch and count drops."
        },
        {
          "term": "Roller clamp",
          "def": "The wheel on gravity tubing that you roll to speed up or slow down the drops."
        },
        {
          "term": "Drop-factor constant",
          "def": "60 divided by the drop factor. Divide mL/hr by this constant to get gtt/min."
        },
        {
          "term": "Flow rate",
          "def": "How fast an IV runs. On gravity tubing it is in gtt/min. On a pump it is in mL/hr."
        }
      ],
      "sections": [
        {
          "heading": "The drop-rate formula",
          "keyIdea": "Multiply the volume by the drop factor, then divide by the total minutes, and round to a whole drop.",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 1–6)",
          "body": "<p>Your handout gives the gravity formula: <b>gtt/min = total volume (mL) × drop factor (gtt/mL) ÷ total time (minutes)</b>.</p><p>Here is why it works. Volume × drop factor tells you the total number of drops in the bag. Dividing by the minutes spreads those drops over the time.</p><p>Two rules come with it. First, the time must be in minutes. If an order says hours, multiply by 60. Second, round to the nearest whole number. Nobody can count 16.67 drops.</p>",
          "example": "<p><b>Handout problem 1:</b> Ampicillin 500 mg in 100 mL NS IV over 1 hour. Drop factor 10 gtt/mL.</p><p><b>Step 1.</b> Time in minutes: 1 h × 60 = 60 min.</p><p><b>Step 2.</b> Total drops: 100 mL × 10 gtt/mL = 1,000 gtt.</p><p><b>Step 3.</b> Divide: 1,000 ÷ 60 = 16.67 gtt/min.</p><p><b>Step 4.</b> Round: <b>17 gtt/min</b>.</p><p><b>Dimensional analysis:</b> (100 mL ÷ 60 min) × (10 gtt ÷ 1 mL) = 16.67, so 17 gtt/min.</p>"
        },
        {
          "heading": "Know your drop factors",
          "keyIdea": "Read the drop factor on the tubing package; it changes the answer even when the volume and time stay the same.",
          "source": "Standard IV administration practice (tubing drop factors)",
          "body": "<p>The same order gives a different drop rate on different tubing. A 15 gtt/mL set needs more drops than a 10 gtt/mL set to deliver the same volume. Always read the package or the question.</p><p>Choose the tubing by how fast and how exact the rate must be. Big drops are easier to count at fast rates. Small drops let you run tiny volumes precisely.</p>",
          "table": {
            "caption": "Common drop factors",
            "headers": [
              "Tubing",
              "Drop factor",
              "Typical use"
            ],
            "rows": [
              [
                "Macrodrip",
                "10 gtt/mL",
                "Fast adult fluids; same as most blood tubing"
              ],
              [
                "Macrodrip",
                "15 gtt/mL",
                "Routine adult fluids"
              ],
              [
                "Macrodrip",
                "20 gtt/mL",
                "Routine adult fluids and piggybacks"
              ],
              [
                "Microdrip",
                "60 gtt/mL",
                "Slow rates, children, small volumes, keep-vein-open"
              ],
              [
                "Blood tubing (with filter)",
                "Usually 10 gtt/mL",
                "Blood products"
              ]
            ]
          },
          "bullets": [
            "On microdrip, the constant is 1, so gtt/min equals mL/hr. NS 120 mL at 20 mL/hr is 20 gtt/min (handout problem 9).",
            "Many references suggest microdrip when the rate is under about 100 mL/hr. Follow your facility's guide.",
            "Choose macrodrip for fast rates. At 150 mL/hr, microdrip would be 150 drops a minute, too many to count.",
            "Children, older adults with heart failure, and high-risk drugs belong on a pump whenever one is available."
          ]
        },
        {
          "heading": "Long infusions: change hours to minutes",
          "keyIdea": "For orders over many hours, multiply the hours by 60 before you divide, or the answer will be 60 times too big.",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 2–5)",
          "body": "<p>Big bags over long times give big numbers on the bottom of the formula. That is fine. Just convert first. Twelve hours is 720 minutes. Twenty-four hours is 1,440 minutes.</p><p>If two bags run one after another over the same time, add them first. The handout's problem 5 does this.</p>",
          "table": {
            "caption": "Handout long infusions",
            "headers": [
              "Order",
              "Math",
              "Answer"
            ],
            "rows": [
              [
                "D5W 1,000 mL over 24 h, 60 gtt/mL (problem 2)",
                "1,000 × 60 ÷ 1,440 = 41.67",
                "42 gtt/min"
              ],
              [
                "D5LR 1,500 mL over 12 h, 20 gtt/mL (problem 3)",
                "1,500 × 20 ÷ 720 = 41.67",
                "42 gtt/min"
              ],
              [
                "NS 200 mL over 24 h, 60 gtt/mL (problem 4)",
                "200 × 60 ÷ 1,440 = 8.33",
                "8 gtt/min"
              ],
              [
                "NS 1,000 mL then D5W 2,000 mL over 24 h, 15 gtt/mL (problem 5)",
                "3,000 × 15 ÷ 1,440 = 31.25",
                "31 gtt/min"
              ]
            ]
          },
          "example": "<p><b>Handout problem 5:</b> NS 1,000 mL followed by D5W 2,000 mL over 24 hours. Drop factor 15 gtt/mL.</p><p><b>Step 1.</b> Total volume: 1,000 + 2,000 = 3,000 mL.</p><p><b>Step 2.</b> Minutes: 24 × 60 = 1,440 min.</p><p><b>Step 3.</b> 3,000 × 15 = 45,000 gtt. Then 45,000 ÷ 1,440 = 31.25.</p><p><b>Step 4.</b> Round: <b>31 gtt/min</b>.</p>"
        },
        {
          "heading": "When the order already gives mL/hr",
          "keyIdea": "If the rate is ordered in mL/hr, use 60 minutes as the time; the bag size does not matter.",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 6, 14 and 15)",
          "body": "<p>Some orders give a rate, not a time. \"NS 2.5 L at 125 mL/h\" means 125 mL every 60 minutes. So plug in 125 mL and 60 minutes. The 2.5 L tells you how long the bag lasts, not how fast it drips.</p><p>This is a common trap. Students put 2,500 mL into the formula and get a wild answer.</p>",
          "table": {
            "caption": "Handout rate-given orders",
            "headers": [
              "Order",
              "Math",
              "Answer"
            ],
            "rows": [
              [
                "NS 2.5 L at 125 mL/h, 20 gtt/mL (problem 6)",
                "125 × 20 ÷ 60 = 41.67",
                "42 gtt/min"
              ],
              [
                "D5W 1,000 mL at 125 mL/h, 10 gtt/mL (problem 14)",
                "125 × 10 ÷ 60 = 20.83",
                "21 gtt/min"
              ],
              [
                "LR 1,000 mL at 150 mL/h, 15 gtt/mL (problem 15)",
                "150 × 15 ÷ 60 = 37.5",
                "38 gtt/min"
              ]
            ]
          },
          "check": {
            "q": "Problem 14 also asks for the mL/hr. What is it?",
            "a": "125 mL/hr. It is given in the order, so no math is needed."
          }
        },
        {
          "heading": "The drop-factor constant shortcut",
          "keyIdea": "Divide 60 by the drop factor to get a constant, then divide the mL/hr by that constant to get gtt/min.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>When you know the mL/hr, there is a faster way. Divide 60 by the drop factor. That gives a <b>constant</b>. Then <b>gtt/min = mL/hr ÷ constant</b>.</p><p>It works because the formula mL/hr × drop factor ÷ 60 is the same as mL/hr ÷ (60 ÷ drop factor). The constant just does part of the math ahead of time.</p><p>Use the shortcut only when the rate is per hour. For a piggyback over 30 or 45 minutes, use the full formula.</p>",
          "table": {
            "caption": "Drop-factor constants",
            "headers": [
              "Drop factor",
              "Constant (60 ÷ drop factor)",
              "Example: 125 mL/hr"
            ],
            "rows": [
              [
                "10 gtt/mL",
                "6",
                "125 ÷ 6 = 20.83 → 21 gtt/min"
              ],
              [
                "15 gtt/mL",
                "4",
                "125 ÷ 4 = 31.25 → 31 gtt/min"
              ],
              [
                "20 gtt/mL",
                "3",
                "125 ÷ 3 = 41.67 → 42 gtt/min"
              ],
              [
                "60 gtt/mL",
                "1",
                "125 ÷ 1 = 125 gtt/min"
              ]
            ]
          },
          "check": {
            "q": "LR at 150 mL/hr with 15 gtt/mL tubing. Use the shortcut.",
            "a": "Constant = 60 ÷ 15 = 4. Then 150 ÷ 4 = 37.5, so 38 gtt/min. This matches handout problem 15."
          }
        },
        {
          "heading": "Piggybacks by gravity",
          "keyIdea": "For a piggyback, use the ordered minutes, not 60, and hang the secondary bag higher than the primary bag.",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 10–12 and 16)",
          "body": "<p>Your handout says to use the gtt/min formula for piggybacks. The only change is the time. A piggyback often runs for 20, 30, or 45 minutes. Put those minutes on the bottom.</p><p>By gravity, the secondary bag hangs higher than the primary bag. The higher bag flows first. When it empties, the primary starts again. Watch it so the line does not run dry.</p><p>Microdrip is a poor fit for fast piggybacks. Problem 12 works out to 200 gtt/min. That is more than 3 drops a second, which no one can count by hand. Run it on a pump instead.</p>",
          "table": {
            "caption": "Handout piggybacks by gravity",
            "headers": [
              "Order",
              "Math",
              "Answer"
            ],
            "rows": [
              [
                "Cefazolin 1 g in 100 mL over 30 min, 20 gtt/mL (problem 10)",
                "100 × 20 ÷ 30 = 66.67",
                "67 gtt/min (pump: 200 mL/hr)"
              ],
              [
                "Cefotetan 500 mg in 50 mL NS over 20 min, 10 gtt/mL (problem 11)",
                "50 × 10 ÷ 20",
                "25 gtt/min"
              ],
              [
                "Piperacillin-tazobactam (Zosyn) 3.375 g in 100 mL over 30 min, 60 gtt/mL (problem 12)",
                "100 × 60 ÷ 30",
                "200 gtt/min: too fast to count; use a pump at 200 mL/hr"
              ],
              [
                "Ampicillin 500 mg in 100 mL NS over 45 min, 20 gtt/mL (problem 16)",
                "100 × 20 ÷ 45 = 44.44",
                "44 gtt/min"
              ]
            ]
          },
          "example": "<p><b>Handout problem 16:</b> Ampicillin 500 mg in 100 mL NS over 45 minutes. Drop factor 20 gtt/mL.</p><p><b>Step 1.</b> Total drops: 100 × 20 = 2,000 gtt.</p><p><b>Step 2.</b> 2,000 ÷ 45 = 44.44 gtt/min.</p><p><b>Step 3.</b> Round: <b>44 gtt/min</b>.</p>"
        },
        {
          "heading": "Counting drops and checking a running IV",
          "keyIdea": "Count drops for 15 seconds and multiply by 4, then convert gtt/min back to mL/hr to see if the IV is on track.",
          "source": "Standard IV administration practice (bedside drop counting)",
          "body": "<p>To set a gravity IV, open the roller clamp and watch the drip chamber with a watch that shows seconds. Count the drops for 15 seconds. Multiply by 4 to get gtt/min. Adjust the clamp and count again until it matches.</p><p>To check a running IV, turn it around: <b>mL/hr = gtt/min × 60 ÷ drop factor</b>. Gravity rates drift when the client moves, the arm bends, or the bag gets low. Recheck often.</p>",
          "steps": [
            "Find the target gtt/min. Divide it by 4 for the 15-second target.",
            "Count drops for 15 seconds while you adjust the roller clamp.",
            "Multiply the count by 4 to confirm gtt/min.",
            "Recheck after the client moves, and at least every hour."
          ],
          "example": "<p><b>Target:</b> D5W at 125 mL/hr with 10 gtt/mL tubing is 21 gtt/min. In 15 seconds that is 21 ÷ 4 = 5.25, so about 5 drops.</p><p><b>You count:</b> 8 drops in 15 seconds. 8 × 4 = 32 gtt/min.</p><p><b>Convert:</b> 32 × 60 ÷ 10 = 192 mL/hr. The IV is running much too fast. Slow it, then assess the client for fluid overload.</p>"
        },
        {
          "heading": "Common traps with drip rates",
          "keyIdea": "Most gravity errors come from leaving time in hours, using the wrong drop factor, or plugging the bag size into a rate order.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Do a quick reasonableness check before you write an answer. Most adult macrodrip rates fall roughly between 10 and 60 gtt/min. A result like 2 or 500 means a setup error.</p>",
          "bullets": [
            "<b>Time left in hours.</b> Dividing by 8 instead of 480 makes the answer 60 times too big.",
            "<b>Bag size in a rate order.</b> \"2.5 L at 125 mL/h\" uses 125 mL and 60 minutes.",
            "<b>Wrong drop factor.</b> Read the tubing, not habit. Blood tubing is usually 10 gtt/mL.",
            "<b>Not rounding.</b> Answer 17 gtt/min, not 16.67.",
            "<b>gtt/min on a pump.</b> Pumps take mL/hr. A question about a pump wants mL/hr.",
            "<b>Using the shortcut on a piggyback.</b> The constant works only for per-hour rates."
          ]
        },
        {
          "heading": "How the NCLEX tests this",
          "keyIdea": "Expect a fill-in-the-blank item with a volume, hours, and a drop factor that asks for gtt/min as a whole number.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>NCLEX items often include a drug dose or a bag type that you do not need. Find the volume, the time, and the drop factor. Then check the rounding rule.</p><p><b>Sample item:</b> \"The prescriber orders 0.9% sodium chloride 1,000 mL IV over 6 hours. The tubing drop factor is 10 gtt/mL. How many drops per minute should the nurse set? Record your answer to the nearest whole number. ____ gtt/min\"</p>",
          "steps": [
            "Pick out the facts: 1,000 mL, 6 hours, 10 gtt/mL.",
            "Hours to minutes: 6 × 60 = 360 min.",
            "Total drops: 1,000 × 10 = 10,000 gtt.",
            "Divide: 10,000 ÷ 360 = 27.78 gtt/min.",
            "Check with the shortcut: 1,000 ÷ 6 = 166.67 mL/hr, then 166.67 ÷ 6 = 27.78.",
            "Round to the whole number. Typed answer: <b>28</b>"
          ]
        },
        {
          "heading": "Worked case: a gravity IV at a clinic",
          "keyIdea": "Set the drop rate, count to confirm, then recheck the volume later and recalculate if the IV falls behind.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis); facility IV policy",
          "body": "<p>Ms. Ade, 34, is at an urgent care clinic with vomiting and mild dehydration. Her lungs are clear and she has no heart or kidney disease. The clinic has no pumps. The order is NS 1,000 mL IV over 8 hours. The tubing reads 15 gtt/mL.</p><p>After 2 hours, you check the bag. Only 200 mL has gone in. Her elbow has been bent while she sleeps.</p>",
          "example": "<p><b>Step 1. Starting rate:</b> 1,000 × 15 ÷ 480 = 31.25, so 31 gtt/min.</p><p><b>Step 2. Count target:</b> 31 ÷ 4 = 7.75, so about 8 drops per 15 seconds.</p><p><b>Step 3. Where it should be:</b> 1,000 ÷ 8 = 125 mL/hr. After 2 hours, 250 mL should be in. Only 200 mL is in, so 800 mL is left.</p><p><b>Step 4. New rate:</b> 800 mL ÷ 6 h left = 133.33 mL/hr. In drops: 800 × 15 ÷ 360 = 33.33, so 33 gtt/min.</p><p><b>Step 5. Policy check:</b> (133.33 − 125) ÷ 125 × 100 = 6.7%. That is within a 25% limit.</p><p><b>Step 6. Act:</b> Straighten the arm and reassess her. Reset to 33 gtt/min and recount. Document the change.</p>"
        },
        {
          "heading": "Course source & clinical clarification",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 1–6, 9–12, 14–16)",
          "body": "<p>The gtt/min formula and most problems here come from your course IV handout. Its answer key is correct. A few details were fixed for real practice.</p>",
          "bullets": [
            "<b>From the handout:</b> the gtt/min formula, the note to use it for piggybacks, and problems 1–6, 9–12, and 14–16.",
            "<b>Fixed wording:</b> Ampicillin is shown diluted in NS, not D5W. It is less stable in dextrose.",
            "<b>Fixed wording:</b> Problem 10 asks for a pump rate in gtt/min. A pump uses mL/hr (200 mL/hr). The 67 gtt/min answer fits gravity tubing.",
            "<b>Fixed dose:</b> Problem 12 used Zosyn 1.3 g. A standard 3.375 g dose is shown. The math is the same. Its 200 gtt/min answer is not realistic to count, so use a pump.",
            "<b>Standard practice, not in the handout:</b> drop-factor constants, 15-second counting, converting gtt/min to mL/hr, tubing choice, and the recalculation example."
          ]
        }
      ],
      "pearls": [
        "Volume × drop factor gives total drops; dividing by minutes spreads them out.",
        "Know the constants cold: 10 → 6, 15 → 4, 20 → 3, 60 → 1.",
        "On microdrip, the gtt/min and mL/hr are the same number.",
        "Count for 15 seconds and multiply by 4. Recheck after the client moves."
      ],
      "redFlags": [
        "A counted rate far above the target. Slow it and assess for fluid overload: crackles, dyspnea, edema.",
        "A drip rate too fast to count, such as 200 gtt/min. Use a pump.",
        "High-alert drugs such as KCl, heparin, or insulin running by gravity. They belong on a pump.",
        "An IV that stopped dripping. Check for a kink, a closed clamp, or an infiltrated site before you open the clamp wider."
      ],
      "checks": [
        {
          "q": "Order: NS 1,200 mL over 10 hours. Drop factor 15 gtt/mL. How many gtt/min?",
          "a": "10 h × 60 = 600 min. 1,200 × 15 = 18,000 gtt. 18,000 ÷ 600 = 30 gtt/min."
        },
        {
          "q": "Order: D5W 500 mL over 5 hours with 20 gtt/mL tubing. What is the rate, and how many drops do you count in 15 seconds?",
          "a": "500 × 20 ÷ 300 = 33.33, so 33 gtt/min. In 15 seconds: 33 ÷ 4 = 8.25, so about 8 drops."
        },
        {
          "q": "A gravity IV with 15 gtt/mL tubing drips 30 gtt/min. How many mL/hr is it running?",
          "a": "30 × 60 ÷ 15 = 120 mL/hr."
        },
        {
          "q": "Metronidazole 500 mg in 100 mL over 60 minutes, drop factor 15 gtt/mL. How many gtt/min?",
          "a": "100 × 15 ÷ 60 = 25 gtt/min. Shortcut: 100 mL/hr ÷ 4 = 25."
        },
        {
          "q": "A child needs D5 ½NS at 75 mL/hr and only gravity tubing is available. Which set fits best, and what is the rate?",
          "a": "Microdrip (60 gtt/mL), since the rate is slow and must be precise. gtt/min = mL/hr, so 75 gtt/min. A pump is still safest for a child."
        }
      ]
    },
    {
      "id": "dc-iv-time",
      "title": "Infusion Time, Completion Time & Volume",
      "exemplar": null,
      "summary": "Find how long an IV will run, the clock time it will finish on the 24-hour clock, how much will infuse over a shift or day, and how much is left.",
      "objectives": [
        "You can find infusion time by dividing the volume by the mL/hr rate.",
        "You can change decimal hours into hours and minutes.",
        "You can find the completion time on the 24-hour clock, including past midnight.",
        "You can find total volume over a shift or 24 hours, and the volume infused and remaining.",
        "You can find infusion time when you only know the gtt/min and drop factor."
      ],
      "bigPicture": "<p>Rate questions ask how fast. Time questions ask how long and when. You need both at the bedside. You plan when to hang the next bag. You report how much went in at handoff. You record intake for the shift.</p><p>The core formula is simple: <b>time (hours) = volume ÷ rate</b>. The hard part is what comes after. Decimal hours must become real minutes, and 0.25 hours is 15 minutes, not 25. Then you add that time to a 24-hour clock, sometimes past midnight.</p><p>Your course handout has several time problems, and this lesson works through them. You will also learn to track volume over a shift, find what is left in a bag, and find time from a drip rate.</p>",
      "recap": [
        "Infusion time (hours) = total volume (mL) ÷ rate (mL/hr).",
        "Change the decimal part of the hours to minutes by multiplying by 60. 0.25 h = 15 min, not 25 min.",
        "Completion time = start time + infusion time. Add hours, then minutes; 60 minutes carry to 1 hour.",
        "If the total is 2400 or more, subtract 2400. The IV ends the next day.",
        "Total volume = rate (mL/hr) × hours. At 125 mL/hr, that is 3,000 mL in 24 hours.",
        "Volume infused = rate × time elapsed. Volume remaining = total − infused.",
        "From a drip rate: mL/hr = gtt/min × 60 ÷ drop factor, then time = volume ÷ mL/hr."
      ],
      "keyTerms": [
        {
          "term": "Infusion time",
          "def": "How long an IV takes to run, found by dividing the volume by the rate in mL/hr."
        },
        {
          "term": "Completion time",
          "def": "The clock time the IV will finish. It is the start time plus the infusion time."
        },
        {
          "term": "24-hour clock",
          "def": "Military time, from 0000 (midnight) to 2359. 1:30 p.m. is 1330 and 10:40 p.m. is 2240."
        },
        {
          "term": "Decimal hours",
          "def": "Time written as a decimal, such as 16.67 h. The decimal part is a fraction of an hour, not minutes."
        },
        {
          "term": "Volume infused",
          "def": "How much of the IV has gone in so far. Rate × hours elapsed, or read from the pump."
        },
        {
          "term": "Volume remaining",
          "def": "How much is left in the bag. Total volume minus the volume infused."
        },
        {
          "term": "Elapsed time",
          "def": "The time since the IV started, used to find the volume infused."
        },
        {
          "term": "Intake and output (I&O)",
          "def": "A record of all fluid in and out over a shift or 24 hours. IV volume is part of intake."
        },
        {
          "term": "Handoff",
          "def": "The report between nurses at shift change. It includes IV volume left and the expected finish time."
        }
      ],
      "sections": [
        {
          "heading": "Infusion time: volume divided by rate",
          "keyIdea": "To find how long an IV will run, divide the volume in mL by the rate in mL/hr; the answer is in hours.",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 9 and 13)",
          "body": "<p>The mL/hr formula from your handout can be flipped around. If mL/hr = volume ÷ hours, then <b>hours = volume ÷ mL/hr</b>.</p><p>Watch the units cancel. mL divided by mL/hr leaves hours. If you get mL or a strange unit, the setup is wrong.</p><p>Ignore the drop factor for this part. It changes the drops, not how long the bag lasts. In handout problem 9, NS 120 mL runs at 20 mL/hr. That is 120 ÷ 20 = 6 hours, whatever the tubing.</p>",
          "example": "<p><b>Handout problem 13:</b> LR 1,000 mL IV at 125 mL/hr. How long will this IV last?</p><p><b>Setup:</b> 1,000 mL ÷ 125 mL/hr.</p><p><b>Cancel:</b> mL cancels, leaving hours.</p><p><b>Answer:</b> 1,000 ÷ 125 = <b>8 hours</b>.</p>",
          "check": {
            "q": "NS 500 mL at 100 mL/hr. How long will it run?",
            "a": "500 ÷ 100 = 5 hours."
          }
        },
        {
          "heading": "Turning decimal hours into minutes",
          "keyIdea": "Multiply only the decimal part of the hours by 60 to get minutes; never read the decimal digits as minutes.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Infusion times often come out as decimals. A clock does not use decimals. So split the answer. Keep the whole number as hours. Multiply the decimal part by 60 to get minutes.</p><p>The big trap is reading 6.25 hours as 6 hours 25 minutes. It is really 6 hours 15 minutes, because 0.25 of an hour is a quarter of 60. Keep the full decimal on your calculator until the last step. Rounding 16.67 to 16.7 first gives 42 minutes instead of 40.</p>",
          "table": {
            "caption": "Common decimal hours",
            "headers": [
              "Decimal",
              "× 60",
              "Minutes"
            ],
            "rows": [
              [
                "0.25 h",
                "0.25 × 60",
                "15 min"
              ],
              [
                "0.5 h",
                "0.5 × 60",
                "30 min"
              ],
              [
                "0.75 h",
                "0.75 × 60",
                "45 min"
              ],
              [
                "0.333… h (one-third)",
                "0.333 × 60",
                "20 min"
              ],
              [
                "0.667… h (two-thirds)",
                "0.667 × 60",
                "40 min"
              ]
            ]
          },
          "example": "<p><b>Order:</b> D5W 500 mL at 80 mL/hr. How long will it run?</p><p><b>Step 1.</b> 500 ÷ 80 = 6.25 hours.</p><p><b>Step 2.</b> Whole hours: 6.</p><p><b>Step 3.</b> Minutes: 0.25 × 60 = 15.</p><p><b>Answer:</b> 6 hours 15 minutes.</p>"
        },
        {
          "heading": "Completion time on the 24-hour clock",
          "keyIdea": "Add the infusion hours to the start hour and the minutes to the start minutes, carrying every 60 minutes into an hour.",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 17)",
          "body": "<p>Hospitals use the 24-hour clock to avoid a.m. and p.m. mix-ups. Times run from 0000 at midnight to 2359. Afternoon times add 12. So 3:30 p.m. is 1530.</p><p>To find a completion time, add the infusion time to the start time. Add hours to hours and minutes to minutes. If the minutes reach 60 or more, subtract 60 and add 1 hour. Do not add the numbers as if they were plain decimals.</p>",
          "steps": [
            "Find the infusion time in hours and minutes.",
            "Add the hours to the start hour.",
            "Add the minutes to the start minutes. If 60 or more, subtract 60 and add 1 hour.",
            "If the hour is 24 or more, subtract 24. The IV ends the next day."
          ],
          "example": "<p><b>Handout problem 17:</b> D5W 1,000 mL IV at 60 mL/hr, starting at 0600. When will it finish?</p><p><b>Step 1.</b> 1,000 ÷ 60 = 16.667 hours.</p><p><b>Step 2.</b> 0.667 × 60 = 40 min. So 16 hours 40 minutes.</p><p><b>Step 3.</b> 06 + 16 = 22 hours. 00 + 40 = 40 minutes.</p><p><b>Answer:</b> <b>2240</b> (10:40 p.m.) the same day.</p>"
        },
        {
          "heading": "Crossing midnight",
          "keyIdea": "When the sum passes 2400, subtract 2400 and note that the IV finishes the next day.",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 7)",
          "body": "<p>Many IVs started in the afternoon or evening finish after midnight. The math is the same, with one more step. If the hours add up to 24 or more, subtract 24. Then say \"the next day\" or \"tomorrow\" in your handoff.</p><p>Write the hour with two digits. Seven-thirty in the morning is 0730, not 730.</p>",
          "example": "<p><b>Handout problem 7:</b> At 1530, the nurse starts D5W 2,000 mL IV at 125 mL/hr.</p><p><b>Infusion time:</b> 2,000 ÷ 125 = 16 hours.</p><p><b>Add:</b> 15 + 16 = 31 hours, 30 minutes. That is 3130.</p><p><b>Cross midnight:</b> 3130 − 2400 = <b>0730 the next morning</b>.</p><p><b>Minute carry example:</b> Start 2115. LR 1,000 mL at 75 mL/hr runs 13.333 hours = 13 hours 20 minutes. 21 + 13 = 34 hours. 15 + 20 = 35 minutes. 3435 − 2400 = 1035 the next day.</p>",
          "check": {
            "q": "NS 250 mL at 100 mL/hr starts at 1850. When does it finish?",
            "a": "250 ÷ 100 = 2.5 h = 2 h 30 min. 50 + 30 = 80 minutes, which is 1 hour 20 minutes. 18 + 2 + 1 = 21 hours. Finish: 2120."
          }
        },
        {
          "heading": "Total volume over a shift or a day",
          "keyIdea": "Multiply the hourly rate by the number of hours to find how much fluid the client gets over a shift or 24 hours.",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 8)",
          "body": "<p>You often need total volume, not time. You record it on the intake and output sheet. You also use it to check the order. A large daily volume can overload an older adult or a client with heart failure.</p><p>The formula: <b>total volume = mL/hr × hours</b>. A 12-hour shift is 12 hours. A day is 24 hours.</p><p>On a pump, the volume-infused screen gives the true amount. Use it for I&O. Clear it at the start of each shift, per policy.</p>",
          "table": {
            "caption": "Total volume examples",
            "headers": [
              "Rate",
              "Time",
              "Total"
            ],
            "rows": [
              [
                "125 mL/hr (handout problem 8)",
                "24 h",
                "125 × 24 = 3,000 mL"
              ],
              [
                "125 mL/hr",
                "12-h shift",
                "125 × 12 = 1,500 mL"
              ],
              [
                "80 mL/hr",
                "24 h",
                "80 × 24 = 1,920 mL"
              ]
            ]
          }
        },
        {
          "heading": "Volume infused and volume remaining",
          "keyIdea": "Volume infused equals rate times elapsed hours, and volume remaining equals the bag total minus what has gone in.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>At handoff, the next nurse needs to know how much is left and when it will end. Find the elapsed time first. Then multiply by the rate to get what has gone in. Subtract that from the bag total to get what is left.</p><p>Compare your number with the bag and the pump. If the bag holds more than your math says, the IV is behind. Find out why before you change anything.</p>",
          "steps": [
            "Elapsed time = now − start time, in hours.",
            "Volume infused = mL/hr × elapsed hours.",
            "Volume remaining = total − volume infused.",
            "Time remaining = volume remaining ÷ mL/hr."
          ],
          "example": "<p><b>Situation:</b> LR 1,000 mL was hung at 0700 at 125 mL/hr. It is now 1130.</p><p><b>Step 1.</b> Elapsed: 0700 to 1130 is 4 hours 30 minutes = 4.5 hours.</p><p><b>Step 2.</b> Infused: 125 × 4.5 = 562.5 mL.</p><p><b>Step 3.</b> Remaining: 1,000 − 562.5 = 437.5 mL.</p><p><b>Step 4.</b> Time left: 437.5 ÷ 125 = 3.5 h = 3 h 30 min. Finish at 1500.</p><p><b>Check:</b> 1,000 ÷ 125 = 8 h, and 0700 + 8 h = 1500. Both ways agree.</p>"
        },
        {
          "heading": "Finding time from a drip rate",
          "keyIdea": "Change gtt/min to mL/hr with gtt/min × 60 ÷ drop factor, then divide the volume by that rate.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Sometimes you only know the drip rate of a gravity IV. Turn it into mL/hr first: <b>mL/hr = gtt/min × 60 ÷ drop factor</b>. Then use the usual time formula.</p><p>Rounded drop rates make the time a little off. That is normal with gravity tubing. It is one more reason to check the bag often.</p>",
          "example": "<p><b>Situation:</b> D5W 500 mL is dripping at 25 gtt/min. The tubing is 15 gtt/mL.</p><p><b>Step 1.</b> mL/hr = 25 × 60 ÷ 15 = 100 mL/hr.</p><p><b>Step 2.</b> Time = 500 ÷ 100 = <b>5 hours</b>.</p><p><b>Rounding effect:</b> LR 1,000 mL at 21 gtt/min with 10 gtt/mL tubing runs 21 × 60 ÷ 10 = 126 mL/hr. Then 1,000 ÷ 126 = 7.937 h = 7 h 56 min, not exactly 8 hours.</p>"
        },
        {
          "heading": "Common traps with time and volume",
          "keyIdea": "Most time errors come from reading decimals as minutes, adding clock times like plain numbers, and forgetting the next day.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Check each time answer against common sense. A liter at 125 mL/hr runs 8 hours. A liter at 60 mL/hr should take much longer, about 16 to 17 hours.</p>",
          "bullets": [
            "<b>Decimal as minutes.</b> 16.67 h is 16 h 40 min, not 16 h 67 min.",
            "<b>Rounding too early.</b> Keep the full decimal until you convert to minutes.",
            "<b>Adding like decimals.</b> 1850 + 230 is not 2080. Carry 60 minutes into an hour: 2120.",
            "<b>Missing midnight.</b> 3130 is not a time. Subtract 2400: 0730 the next day.",
            "<b>Using the drop factor.</b> Infusion time on a pump does not use the drop factor.",
            "<b>Using the bag size for I&O.</b> Record what actually went in, not the full bag."
          ]
        },
        {
          "heading": "How the NCLEX tests this",
          "keyIdea": "Expect an item that gives a volume, a rate, and a start time and asks for the completion time on the 24-hour clock.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>These items test two skills at once: the decimal-to-minutes step and clock math. Some cross midnight on purpose. Read whether the item wants the time in 24-hour format.</p><p><b>Sample item:</b> \"At 1945, the nurse starts D5W 750 mL IV at 90 mL/hr. At what time will the infusion be complete? Record your answer in 24-hour time. ____\"</p>",
          "steps": [
            "Infusion time: 750 ÷ 90 = 8.333 hours.",
            "Minutes: 0.333 × 60 = 20 minutes. So 8 hours 20 minutes.",
            "Add hours: 19 + 8 = 27.",
            "Add minutes: 45 + 20 = 65. That is 1 hour 5 minutes, so 28 hours 5 minutes.",
            "Cross midnight: 2805 − 2400 = 0405 the next day.",
            "Typed answer: <b>0405</b>"
          ]
        },
        {
          "heading": "Worked case: night shift IV handoff",
          "keyIdea": "At handoff, find what has infused, what is left, and when the bag will end, then plan the next bag.",
          "source": "Standard dosage-calculation method (desired-over-have / dimensional analysis)",
          "body": "<p>Mr. Lee, 52, has pneumonia and poor oral intake. His order is NS at 120 mL/hr, continuous. The evening nurse hung a new 1,000 mL bag at 1915. You take report at 2345. The pump shows 540 mL infused.</p><p>You need to give the next nurse a clear plan, and you need his IV intake total.</p>",
          "example": "<p><b>Step 1. Full bag time:</b> 1,000 ÷ 120 = 8.333 h = 8 h 20 min.</p><p><b>Step 2. Bag finish:</b> 19 + 8 = 27 hours. 15 + 20 = 35 minutes. 2735 − 2400 = <b>0335</b>.</p><p><b>Step 3. Check the pump:</b> 1915 to 2345 is 4.5 hours. 120 × 4.5 = 540 mL. This matches the pump, so the IV is on time.</p><p><b>Step 4. Volume left:</b> 1,000 − 540 = 460 mL.</p><p><b>Step 5. Time left:</b> 460 ÷ 120 = 3.833 h = 3 h 50 min. 2345 + 3 h 50 min = 0335. Both methods agree.</p><p><b>Step 6. Daily total:</b> 120 × 24 = 2,880 mL a day. Check his lungs and output, since this is a large daily volume.</p><p><b>Plan:</b> Have the next bag ready before 0335 so the line does not run dry.</p>"
        },
        {
          "heading": "Course source & clinical clarification",
          "source": "Course handout: Practice Dosage Calc IV (formulas; problems 7, 8, 9, 13 and 17)",
          "body": "<p>The time and volume problems come from your course IV handout. Its answer key is correct.</p>",
          "bullets": [
            "<b>From the handout:</b> problem 7 (16 hours; 0730 the next morning), problem 8 (3,000 mL per 24 h), problem 9 (6 hours), problem 13 (8 hours), and problem 17 (2240).",
            "<b>Not printed in the handout:</b> the handout lists only the gtt/min and mL/hr formulas. The time formula here is the mL/hr formula rearranged.",
            "<b>Standard practice, not in the handout:</b> decimal-to-minute conversion, minute carrying, volume infused and remaining, time from a drip rate, and handoff planning.",
            "<b>Clinical point:</b> on a pump, the volume-infused screen is the true record for I&O. Math is your check against it."
          ]
        }
      ],
      "pearls": [
        "Memorize the quarter-hours: 0.25 = 15 min, 0.5 = 30 min, 0.75 = 45 min.",
        "Check a completion time two ways: full bag from the start time, and remaining volume from now.",
        "A day at 125 mL/hr is 3,000 mL. Use it as a quick reference.",
        "Write 24-hour times with four digits: 0405, not 405."
      ],
      "redFlags": [
        "The bag holds much more or much less than your math predicts. Find the cause and assess the client.",
        "A large daily total in a client with heart failure or kidney disease. Check lung sounds, weight, and edema.",
        "An IV due to finish with no next bag ready. A dry line can clot off.",
        "A completion time written without saying it is the next day."
      ],
      "checks": [
        {
          "q": "D5W 500 mL at 75 mL/hr starts at 2200. How long does it run, and when does it finish?",
          "a": "500 ÷ 75 = 6.667 h = 6 h 40 min. 22 + 6 = 28 hours; 00 + 40 = 40 minutes. 2840 − 2400 = 0440 the next day."
        },
        {
          "q": "A gravity IV of NS 250 mL drips at 30 gtt/min with 15 gtt/mL tubing. How long will it take?",
          "a": "mL/hr = 30 × 60 ÷ 15 = 120. Time = 250 ÷ 120 = 2.083 h = 2 h 5 min."
        },
        {
          "q": "An IV runs at 83 mL/hr for 24 hours. What is the total volume?",
          "a": "83 × 24 = 1,992 mL."
        },
        {
          "q": "NS 1,000 mL started at 0800 at 125 mL/hr. At 1300, how much has gone in and how much is left?",
          "a": "Elapsed: 5 hours. Infused: 125 × 5 = 625 mL. Remaining: 1,000 − 625 = 375 mL."
        },
        {
          "q": "Convert 2.75 hours to hours and minutes.",
          "a": "0.75 × 60 = 45 minutes, so 2 hours 45 minutes."
        }
      ]
    }
  ]
});

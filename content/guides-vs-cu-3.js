window.NURSE_DATA = window.NURSE_DATA || [];
window.NURSE_DATA.push({
  "moduleId": "vs",
  "moduleNumber": 0,
  "moduleTitle": "Vital Signs",
  "kind": "guide",
  "topics": [
    {
      "id": "vs-blood-pressure-map",
      "title": "Blood Pressure Categories, Accurate Readings & MAP",
      "exemplar": null,
      "summary": "Get an accurate blood pressure, sort it into the current adult or child category, calculate and interpret MAP, and decide whether to recheck, teach, report, or act now.",
      "objectives": [
        "You can sort an adult reading into the 2025 AHA/ACC categories and name the next step for each.",
        "You can compare a child’s or infant’s reading with age norms and spot low blood pressure.",
        "You can set up an accurate reading: cuff size, position, limb, repeats, and both arms.",
        "You can calculate MAP and explain what a low MAP means for organ perfusion.",
        "You can decide when an automated reading needs a manual check.",
        "You can teach a client to measure and log blood pressure at home."
      ],
      "bigPicture": "<p>A blood pressure number is only as good as the way it was taken. A cuff that is too small, an arm that hangs down, or one rushed reading can add 10 mm Hg or more. That is enough to move a client into the wrong category and onto the wrong medicine.</p><p>This lesson closes the Vital Signs module. You will use the current adult categories from the 2025 AHA/ACC guideline and age norms for infants and children. You will calculate mean arterial pressure (MAP), the number that tells you whether organs are getting enough blood. You will learn when to trust a machine and when to check by hand. Then you will put a full set of vital signs together, the way the NCLEX does.</p>",
      "recap": [
        "Adult categories: normal <120/<80; elevated 120–129/<80; stage 1 130–139 or 80–89; stage 2 ≥140 or ≥90.",
        "Above 180 and/or 120 is severe hypertension. With acute organ damage, it is a hypertensive emergency.",
        "Never label a client from one reading. Repeat, average two or more readings, and look at the pattern over time.",
        "Bladder length about 80% and width about 40% of arm circumference. Too small reads high; too large reads low.",
        "MAP = DBP + 1/3 (SBP − DBP). Normal is about 70–100. Below 60–65, organs are underperfused.",
        "MAP measures perfusion. It is not a “more accurate” version of the systolic number.",
        "Automated (oscillometric) devices measure MAP and estimate systolic and diastolic. Check by hand when the number does not fit the client.",
        "In a child, compare with age norms. From 1 to 10 years, a systolic below 70 + (2 × age) is low."
      ],
      "keyTerms": [
        {
          "term": "Blood pressure (BP)",
          "def": "Force of blood against artery walls, recorded in mm Hg as systolic over diastolic."
        },
        {
          "term": "Systolic pressure",
          "def": "The peak pressure in the arteries while the ventricles contract and eject blood."
        },
        {
          "term": "Diastolic pressure",
          "def": "The lowest pressure in the arteries, between contractions, while the heart fills."
        },
        {
          "term": "Pulse pressure",
          "def": "Systolic minus diastolic. About 40 mm Hg at 120/80."
        },
        {
          "term": "Cardiac output",
          "def": "Blood pumped per minute: heart rate times stroke volume."
        },
        {
          "term": "Peripheral vascular resistance",
          "def": "Resistance to flow in the arteries, set by artery size, blood viscosity, and stiffness."
        },
        {
          "term": "Blood viscosity",
          "def": "How thick the blood is. Thicker blood raises resistance and BP."
        },
        {
          "term": "Arterial compliance",
          "def": "How easily arteries stretch. Stiff arteries raise systolic BP."
        },
        {
          "term": "Blood volume",
          "def": "Total circulating blood, about 5 L in an adult."
        },
        {
          "term": "Elevated blood pressure",
          "def": "Systolic 120–129 with diastolic below 80."
        },
        {
          "term": "Pre-hypertension",
          "def": "An outdated JNC 7 term for 120–139/80–89. Replaced by “elevated” and “stage 1 hypertension.”"
        },
        {
          "term": "Stage 1 hypertension",
          "def": "Systolic 130–139 or diastolic 80–89, averaged over two or more occasions."
        },
        {
          "term": "Stage 2 hypertension",
          "def": "Systolic 140 or higher or diastolic 90 or higher, averaged."
        },
        {
          "term": "Severe hypertension",
          "def": "Above 180 and/or 120 without acute organ damage. Replaces “hypertensive urgency.”"
        },
        {
          "term": "Hypertensive emergency",
          "def": "Above 180 and/or 120 with acute target-organ damage."
        },
        {
          "term": "Hypotension",
          "def": "Low BP, often systolic below 90 or MAP below 65 in an adult; matters most with poor perfusion."
        },
        {
          "term": "Orthostatic hypotension",
          "def": "A drop of 20 or more systolic or 10 or more diastolic within 3 minutes of standing."
        },
        {
          "term": "Korotkoff sounds",
          "def": "Sounds heard as the cuff deflates. Phase I is the systolic; phase V (silence) is the diastolic."
        },
        {
          "term": "Palpatory determination",
          "def": "Feeling for the pulse while inflating to estimate the systolic before listening."
        },
        {
          "term": "Auscultatory gap",
          "def": "A silent stretch in the sounds that can hide the true systolic."
        },
        {
          "term": "Brachial artery",
          "def": "Artery at the inner elbow; the usual BP site."
        },
        {
          "term": "Mean arterial pressure (MAP)",
          "def": "Average arterial pressure over one cardiac cycle; reflects organ perfusion."
        },
        {
          "term": "Oscillometric device",
          "def": "Automated cuff that measures MAP from pulse waves and estimates systolic and diastolic."
        },
        {
          "term": "Diurnal variation",
          "def": "Daily BP rhythm: lowest in sleep, usually highest late afternoon or evening."
        },
        {
          "term": "White-coat and masked hypertension",
          "def": "White-coat: high in the clinic, normal at home. Masked: normal in the clinic, high at home."
        },
        {
          "term": "Inter-arm difference",
          "def": "Gap between the two arms. A repeated systolic gap over 10 mm Hg is reported."
        }
      ],
      "sections": [
        {
          "heading": "What sets blood pressure, and what changes it",
          "keyIdea": "BP depends on cardiac output, resistance, and blood volume; many everyday factors shift a reading, so interpret it with the client in mind.",
          "source": "Unit 1 slides, Vital Signs, slides 21, 22, and 25; regulation reviewed from the Module 16 Perfusion lesson",
          "body": "<p><b>Blood pressure</b> is the force of blood against the artery walls. The <b>systolic</b> is the peak while the ventricles eject. The <b>diastolic</b> is the lowest pressure while the heart fills. Record both in mm Hg.</p><p>Three things set BP: <b>cardiac output</b>, <b>peripheral resistance</b> (artery size, blood thickness, and stiffness), and <b>blood volume</b>, about 5 L in an adult. When any of them rises, BP rises. The Module 16 lesson <i>Blood Pressure: What It Means and How to Measure It</i> teaches regulation in depth. Here, focus on what changes a single reading.</p>",
          "bullets": [
            "<b>Age and sex:</b> BP rises with age. Men run higher until about menopause; then women’s BP rises.",
            "<b>Family history, lifestyle, obesity:</b> salt, alcohol, smoking, and inactivity raise BP over time.",
            "<b>Exercise, stress, pain:</b> raise BP for a while. Note them with the reading.",
            "<b>Position and time of day:</b> BP may drop on standing. It is lowest in sleep and usually highest late in the day.",
            "<b>Medicines and diseases:</b> opioids and antihypertensives lower BP; decongestants and NSAIDs raise it. Bleeding and sepsis lower it.",
            "<b>Race:</b> in the U.S., high BP is more common and starts earlier in Black adults. Stress, racism, and access to care play a part. Screen everyone and ask the individual."
          ],
          "check": {
            "q": "A client’s BP is 152/94 right after walking back from the bathroom while upset about a phone call. What do you do?",
            "a": "Let the client sit quietly for 5 minutes, then recheck with correct technique. Note the activity and stress next to the first number."
          }
        },
        {
          "heading": "Adult categories: the 2025 AHA/ACC numbers",
          "keyIdea": "Sort the averaged reading by the higher category of either number, then match the action: healthy habits, lifestyle change, or lifestyle plus medicine.",
          "source": "Unit 1 slides, Vital Signs, slide 24; categories and actions from the 2025 AHA/ACC high blood pressure guideline (course term clarified)",
          "body": "<p>The 2025 AHA/ACC guideline kept the adult categories first set in 2017. Use the <b>average</b> of two or more careful readings taken on two or more occasions. If systolic and diastolic fall in different categories, use the <b>higher</b> one. So 128/84 is stage 1, because 84 is in the stage 1 range.</p><p>Your course calls 120–129/80–89 “pre-hypertensive.” That term is from an older guideline (JNC 7) and is no longer used. Today, 120–129 with a diastolic below 80 is <b>elevated</b>. A diastolic of 80–89 is already <b>stage 1 hypertension</b>.</p><p>The goal for most adults being treated is below 130/80. The RN does not diagnose or choose the drug. You measure accurately, report, teach, and help the client stick with the plan.</p>",
          "table": {
            "headers": [
              "Category",
              "Systolic",
              "Diastolic",
              "What usually happens next"
            ],
            "rows": [
              [
                "Normal",
                "Below 120",
                "and below 80",
                "Praise healthy habits; recheck at routine visits"
              ],
              [
                "Elevated",
                "120–129",
                "and below 80",
                "Lifestyle changes; recheck in 3–6 months"
              ],
              [
                "Stage 1 hypertension",
                "130–139",
                "or 80–89",
                "Lifestyle changes; medicine if risk is high or BP stays up after 3–6 months"
              ],
              [
                "Stage 2 hypertension",
                "140 or higher",
                "or 90 or higher",
                "Lifestyle plus medicine, often two drugs in one pill"
              ],
              [
                "Severe hypertension",
                "Above 180",
                "and/or above 120",
                "Recheck, assess for organ damage, and notify the provider promptly"
              ],
              [
                "Hypertensive emergency",
                "Above 180",
                "and/or above 120",
                "Plus acute organ damage: emergency care now"
              ]
            ]
          },
          "check": {
            "q": "Sort these averaged readings: 118/82, 126/76, 142/88.",
            "a": "118/82 is stage 1 (diastolic 80–89). 126/76 is elevated. 142/88 is stage 2 (systolic 140 or more)."
          }
        },
        {
          "heading": "Very high or very low: when to act now",
          "keyIdea": "A number above 180/120 is an emergency only with organ damage; a low BP matters when organs show poor perfusion. Assess the client, not just the cuff.",
          "source": "Unit 1 slides, Vital Signs, slide 23 (high vs low BP); severe-range actions and hypotension added for the NCLEX; BP crisis in the Module 16 Perfusion lesson",
          "body": "<p>When a reading is above 180 systolic and/or above 120 diastolic, recheck it with the right cuff. Then look for <b>acute target-organ damage</b>. If there is none, it is <b>severe hypertension</b>. The provider usually restarts or adds oral medicine. Lowering it too fast can cause a stroke.</p><p>With organ damage, it is a <b>hypertensive emergency</b>. Expect ICU care and IV medicine, lowering BP by no more than about 25% in the first hour. The Module 16 lesson on perfusion emergencies covers BP crisis care.</p><p><b>Low BP</b> is often a systolic below 90 or a MAP below 65. A fit adult may run 95/60 and feel fine. The same number with dizziness, confusion, cool skin, and low urine output means poor perfusion. <b>Orthostatic hypotension</b> is a drop of 20 or more systolic, or 10 or more diastolic, within 3 minutes of standing. It raises fall risk.</p>",
          "bullets": [
            "<b>Organ-damage cues:</b> severe headache, confusion, vision change, chest pain, shortness of breath, new weakness or trouble speaking, seizure, or low urine output.",
            "<b>Low-perfusion cues:</b> dizziness, new confusion, pale or cool skin, a fast weak pulse, and urine below 0.5 mL/kg/hr."
          ],
          "check": {
            "q": "A client’s BP is 188/118. He feels fine, has no symptoms, and missed two days of his pills. Emergency?",
            "a": "No, if a careful recheck and assessment find no organ damage. This is severe hypertension. Notify the provider promptly. Do not expect a rapid drop."
          }
        },
        {
          "heading": "Infants and children: different normal numbers",
          "keyIdea": "Children’s BP rises with age, so compare with age norms; from 1 to 10 years, a systolic below 70 + (2 × age) is low.",
          "source": "Unit 1 slides, Vital Signs, slide 24 (infant and child ranges, clarified); PALS reference ranges and AAP 2017 pediatric hypertension guideline (added for the NCLEX)",
          "body": "<p>Your course lists an infant BP of 60–70/30–45. Those numbers fit a term newborn in the first hours of life. BP climbs quickly over the first year. By the end of infancy, a systolic of 72–104 is typical. The course’s child range of 95–116/60–70 fits a school-age child.</p><p>For a child, <b>low BP is the late, dangerous sign</b>. Children keep their BP up by raising the heart rate and squeezing blood vessels. A fast heart rate, slow capillary refill, and cool hands come first. When BP finally falls, shock is advanced. Act on the early cues.</p><p>High BP in children is judged with percentile tables by age, sex, and height. From age 13, the adult categories apply. Use a cuff sized for the child’s arm, and record phase V as the diastolic, as in adults.</p>",
          "table": {
            "headers": [
              "Age",
              "Typical systolic",
              "Typical diastolic",
              "Low systolic (hypotension)"
            ],
            "rows": [
              [
                "Term newborn, first hours",
                "60–76",
                "31–45",
                "Below 60"
              ],
              [
                "Infant, 1–12 months",
                "72–104",
                "37–56",
                "Below 70"
              ],
              [
                "Toddler, 1–2 years",
                "86–106",
                "42–63",
                "Below 70 + (2 × age)"
              ],
              [
                "Preschool, 3–5 years",
                "89–112",
                "46–72",
                "Below 70 + (2 × age)"
              ],
              [
                "School age, 6–9 years",
                "97–115",
                "57–76",
                "Below 70 + (2 × age)"
              ],
              [
                "10 years and older",
                "102–131",
                "61–83",
                "Below 90"
              ]
            ]
          },
          "check": {
            "q": "A 4-year-old has a BP of 74/40, HR 150, and cool hands. Is this low?",
            "a": "Yes. The low limit is 70 + (2 × 4) = 78. With a fast heart rate and cool hands, this suggests shock. Get help now."
          }
        },
        {
          "heading": "Cuff size, position, and the right limb",
          "keyIdea": "Bladder length about 80% and width about 40% of arm circumference; arm at heart level; never a limb at risk of harm.",
          "source": "Unit 1 slides, Vital Signs, slides 26–27 (cuff size clarified); position details from the AHA blood pressure measurement statement",
          "body": "<p>Measure the arm around its middle. Choose a cuff whose <b>bladder length is about 80%</b> of that circumference and whose <b>width is about 40%</b>. Your course says the cuff should “cover 80% of the upper arm.” The 80% rule is about how far the bladder wraps <i>around</i> the arm, not how much of its length it covers. In a child, the bladder should wrap 80–100% of the way around.</p><p>A <b>cuff too small reads falsely high</b>. A <b>cuff too large reads falsely low</b>. Use the size lines printed on the cuff.</p><p><b>Position:</b> seated, back supported, feet flat, legs uncrossed. Rest the forearm on a surface so the cuff is at heart level. An arm below the heart reads high. An arm above the heart reads low. Put the cuff on bare skin, about 2–3 cm above the elbow crease.</p><p><b>Limb:</b> the brachial artery is the usual site. The Module 16 BP lesson covers limb choice and the thigh site in depth.</p>",
          "bullets": [
            "Avoid an arm with an IV line, a dialysis fistula or graft, a skin graft, a cast, paralysis, or major trauma.",
            "Do not use the arm on the side of breast, axillary, or shoulder surgery or a mastectomy unless the provider says it is safe."
          ],
          "check": {
            "q": "A client’s arm measures 34 cm around. About how long should the bladder be?",
            "a": "About 27 cm (80% of 34). Width about 14 cm (40%). Pick the cuff whose range includes 34 cm."
          }
        },
        {
          "heading": "Taking the reading: best practice and Korotkoff review",
          "keyIdea": "Prepare the client, palpate first, deflate slowly, and record phase I over phase V in adults.",
          "source": "Unit 1 slides, Vital Signs, slides 28–31 (Korotkoff sounds, best practice 1–7 and 11; phase IV and pain items clarified); Skill 1.5; Module 16 Perfusion lesson",
          "body": "<p>Prepare the client first. No caffeine, smoking, or exercise for 30 minutes. Empty the bladder. Then sit quietly for 5 minutes. Neither you nor the client should talk.</p><p>Place the stethoscope bell or diaphragm over the brachial artery, under no pressure from your thumb. Keep the tubing from rubbing the bed. Know the last reading, but do not let it shape what you “hear.” Do not round to 0 or 5.</p><p>The Module 16 BP lesson teaches the five Korotkoff phases and the auscultatory gap. For adults, record <b>phase I</b> (first tapping) as the systolic and <b>phase V</b> (silence) as the diastolic. Your course calls phase IV “important.” Use phase IV only when sounds go on to near zero. Then write all three numbers, such as 128/64/0.</p><p>Your course says not to check BP during a pain crisis. Do still measure it. Pain can hide a real problem, such as bleeding or a heart attack. Record the pain score with the reading, and recheck once pain is controlled.</p>",
          "bullets": [
            "<b>Phase I:</b> the first clear tapping. Record it as the systolic.",
            "<b>Phase II:</b> soft swishing. <b>Phase III:</b> sharper, crisp tapping.",
            "<b>Phase IV:</b> sounds become muffled and fade.",
            "<b>Phase V:</b> silence. Record it as the diastolic in adults and children."
          ],
          "steps": [
            "Palpate the radial or brachial pulse while inflating. Note where it disappears: the estimated systolic.",
            "Deflate fully and wait about 30 seconds.",
            "Inflate 30 mm Hg above that estimate. This avoids missing the systolic in an auscultatory gap.",
            "Deflate at 2–3 mm Hg per second. Too fast reads the systolic low and the diastolic high.",
            "Record phase I and phase V, the arm, the position, and the cuff size if it is not standard."
          ],
          "check": {
            "q": "Why palpate the systolic before you listen?",
            "a": "To avoid an auscultatory gap. If you pump only until sounds start, you may land in the silent gap and record a falsely low systolic."
          }
        },
        {
          "heading": "Repeat, average, and compare both arms",
          "keyIdea": "Never act on one reading: take two or more readings 1–2 minutes apart, average them, and use the arm with the higher reading.",
          "source": "Unit 1 slides, Vital Signs, slides 26 and 31 (best practice 8–10; timing clarified); AHA blood pressure measurement statement",
          "body": "<p>One reading can mislead. Take <b>at least two readings 1–2 minutes apart</b> and average them. Your course says 2–5 minutes apart. Current guidance is 1–2 minutes. If the first two differ widely, take more and average them all. To diagnose hypertension, use averages from two or more visits.</p><p>At the first full assessment, <b>measure both arms</b>. From then on, use the arm with the <b>higher reading</b>. The higher arm is closer to the true pressure. Your course says to confirm an elevated reading in the other arm. The better step is to repeat the reading with correct technique and check both arms at the first visit.</p><p>A small gap between arms is common. A systolic difference over 10 mm Hg that holds on repeat should be reported. It is linked to narrowed arteries and higher heart risk. A large new difference with sudden tearing chest or back pain may mean an aortic dissection. That is an emergency.</p>",
          "check": {
            "q": "Right arm 136/84, left arm 148/88, both confirmed. Which arm do you use from now on?",
            "a": "The left, the arm with the higher reading. Report the 12 mm Hg systolic difference, because it is over 10."
          }
        },
        {
          "heading": "Manual vs automated readings",
          "keyIdea": "Automated devices measure MAP and estimate systolic and diastolic with an algorithm; check by hand when a reading does not fit the client.",
          "source": "Unit 1 slides, Vital Signs, slide 34 (clarified); AHA blood pressure measurement statement",
          "body": "<p>Your course says an automated reading is “calculated by AI” and a manual reading is “a true reading.” Both statements need correcting.</p><p>An automated device is <b>oscillometric</b>. It senses tiny pulses in the cuff as it deflates. The strongest pulse matches the <b>MAP</b>, so the device measures MAP directly. It then <b>estimates</b> systolic and diastolic with a maker’s formula, or algorithm. That is math, not artificial intelligence.</p><p>A manual reading is not automatically “true.” It depends on your hearing, cuff size, deflation speed, and bias. <b>Validated automated devices are acceptable</b> and remove much of that observer error. Many facilities use them for routine checks. Some policies, like your course, ask for a manual first reading. Follow your policy.</p>",
          "bullets": [
            "<b>Check by hand</b> when a reading does not fit how the client looks.",
            "<b>Check by hand</b> with an irregular rhythm, such as atrial fibrillation, or a very high or very low BP.",
            "<b>Check by hand</b> when the client is moving, shivering, or seizing.",
            "Always <b>look at the client</b>. Do not just press “start” again and again."
          ],
          "check": {
            "q": "An automated cuff reads 78/40. The client is alert, warm, talking, and was 124/76 an hour ago. First step?",
            "a": "Assess the client and recheck manually with the right cuff. If the low BP is confirmed, notify the provider."
          }
        },
        {
          "heading": "MAP: a measure of organ perfusion",
          "keyIdea": "MAP is the average pressure pushing blood into organs; normal is about 70–100, and below 60–65 organs are underperfused.",
          "source": "Unit 1 slides, Vital Signs, slide 32 (MAP; “more accurate” clarified); sepsis target from the Surviving Sepsis Campaign 2021 (see the Module 9 Infection lesson)",
          "body": "<p><b>Mean arterial pressure</b> is the average pressure in the arteries over one full heartbeat. It is what pushes blood into the brain, heart, and kidneys. The heart spends more time filling than pumping. So MAP sits closer to the diastolic than to the systolic.</p><p><b>Normal MAP is about 70–100 mm Hg.</b> Below 60–65, organs may not get enough blood. Urine drops, the client grows confused, and lactate rises.</p><p>Your course says MAP is “more accurate than systolic.” Correct this. MAP is a different measure, not a better reading. It tells you about <b>perfusion</b>. A systolic of 90 can come with a MAP of 70 or 60, so MAP gives a clearer view of organ blood flow.</p>",
          "bullets": [
            "<b>Sepsis and septic shock:</b> the starting target is a MAP of 65 or more. The Module 9 lesson <i>Infection: Cues, Stages, Sepsis and Treatment</i> covers the bundle.",
            "<b>Head injury:</b> cerebral perfusion pressure (CPP) = MAP − intracranial pressure. A low MAP or high ICP lowers brain blood flow.",
            "<b>High MAP:</b> a MAP well above 100 means high pressure on vessel walls. Like any high BP, a MAP that stays high raises the risk of heart disease, stroke, and death from them."
          ],
          "check": {
            "q": "Two clients both have a systolic of 92. One is 92/64, the other 92/44. Which worries you more?",
            "a": "92/44. Its MAP is about 60, below 65. The 92/64 client has a MAP of about 73, which is in range."
          }
        },
        {
          "heading": "Calculating MAP step by step",
          "keyIdea": "MAP = DBP + 1/3 (SBP − DBP): subtract, divide by three, add to the diastolic, and round to a whole number.",
          "source": "Unit 1 slides, Vital Signs, slide 33 (MAP formula; arithmetic corrected)",
          "body": "<p>Use the formula from your course: <b>MAP = DBP + 1/3 (SBP − DBP)</b>. The part in parentheses is the pulse pressure. Another form gives the same result: <b>(SBP + 2 × DBP) ÷ 3</b>. Monitors round MAP to a whole number, and so should you.</p><p>Your course works 120/80 as 1/3 × 40 = 13.2 and MAP = 93.2. The math is slightly off. One third of 40 is <b>13.3</b>, so the MAP is <b>93.3, about 93</b>.</p>",
          "steps": [
            "Find the pulse pressure: SBP − DBP. For 120/80: 120 − 80 = 40.",
            "Divide by 3: 40 ÷ 3 = 13.3.",
            "Add to the diastolic: 80 + 13.3 = 93.3.",
            "Round: MAP about 93. Interpret: normal (70–100)."
          ],
          "table": {
            "headers": [
              "BP",
              "Pulse pressure ÷ 3",
              "MAP",
              "Meaning"
            ],
            "rows": [
              [
                "120/80",
                "40 ÷ 3 = 13.3",
                "About 93",
                "Normal"
              ],
              [
                "90/60",
                "30 ÷ 3 = 10",
                "70",
                "Low normal; watch the trend"
              ],
              [
                "92/50",
                "42 ÷ 3 = 14",
                "64",
                "Below 65: underperfusion"
              ],
              [
                "84/48",
                "36 ÷ 3 = 12",
                "60",
                "Organs at risk; act now"
              ],
              [
                "150/90",
                "60 ÷ 3 = 20",
                "110",
                "High"
              ],
              [
                "180/96",
                "84 ÷ 3 = 28",
                "124",
                "Very high"
              ]
            ]
          },
          "check": {
            "q": "Calculate the MAP for 132/84.",
            "a": "132 − 84 = 48. 48 ÷ 3 = 16. 84 + 16 = 100. MAP 100, the top of normal."
          }
        },
        {
          "heading": "Teaching home blood pressure monitoring",
          "keyIdea": "Teach a validated upper-arm device, a set routine, two readings morning and evening, and a full log; decisions come from the pattern, not one number.",
          "source": "Unit 1 slides, Vital Signs, slide 35 (home reading knowledge check); home monitoring steps from AHA/AMA self-measured BP guidance (added for the NCLEX)",
          "body": "<p>Home readings help find <b>white-coat hypertension</b> (high only in the clinic) and <b>masked hypertension</b> (normal in the clinic, high at home). A home average of 130/80 or higher points to hypertension.</p><p>One high home reading is not a reason to change medicine. The provider looks at the <b>pattern of averages</b>. Teach the client to keep taking medicine as prescribed and bring the log to each visit.</p>",
          "steps": [
            "Use a <b>validated upper-arm</b> cuff in the right size. Wrist devices are less reliable. Bring it to a visit to check it.",
            "Avoid caffeine, smoking, and exercise for 30 minutes. Empty the bladder.",
            "Sit for 5 minutes, back supported, feet flat, legs uncrossed, arm on a table at heart level, cuff on bare skin. Do not talk.",
            "Take <b>two readings 1 minute apart</b>, in the morning before BP medicine and again in the evening.",
            "Do this for 7 days before a visit (at least 3). Log every reading, or use the device memory. Do not skip high ones.",
            "If a reading is above 180/120, wait a few minutes and recheck. If it stays high with chest pain, shortness of breath, back pain, weakness, vision change, or trouble speaking, call 911. If there are no symptoms, call the provider."
          ],
          "check": {
            "q": "A client says, “My readings are fine at home, so I stopped my pill on weekends.” Best response?",
            "a": "Explain that the good readings come partly from the medicine. Ask about the reason, such as side effects or cost, and report it to the provider. Do not just praise the readings."
          }
        },
        {
          "heading": "Common traps: BP errors that cost points",
          "keyIdea": "Most BP errors come from bad technique, one-reading decisions, outdated categories, or trusting a number over the client.",
          "source": "Unit 1 slides, Vital Signs, slides 24–34; rows added for the NCLEX",
          "table": {
            "headers": [
              "Trap",
              "Why it is wrong",
              "Do this instead"
            ],
            "rows": [
              [
                "Calling 124/84 “pre-hypertension”",
                "Outdated term; a diastolic of 80–89 is stage 1",
                "Use the higher category of the two numbers"
              ],
              [
                "Acting on one high reading",
                "Single readings vary and mislead",
                "Repeat 1–2 minutes apart and average"
              ],
              [
                "Small cuff on a large arm",
                "Reads falsely high",
                "Bladder about 80% around the arm, width about 40%"
              ],
              [
                "Arm hanging at the side",
                "Below the heart reads high",
                "Support the arm at heart level"
              ],
              [
                "Calling MAP “more accurate”",
                "MAP measures perfusion, not accuracy",
                "Use MAP to judge organ blood flow"
              ],
              [
                "Treating 185/115 with no symptoms as an emergency",
                "Rapid lowering can cause a stroke",
                "Recheck, assess for organ damage, notify the provider"
              ],
              [
                "Recycling an automated cuff on a low reading",
                "The client may be in shock, or the device may be wrong",
                "Look at the client, then check manually"
              ],
              [
                "Skipping BP during severe pain",
                "Pain may hide bleeding or a heart attack",
                "Measure it and record the pain score with it"
              ],
              [
                "Adult numbers for a child",
                "Normal BP rises with age",
                "Use age norms; low BP is late"
              ]
            ]
          }
        },
        {
          "heading": "How the NCLEX tests this",
          "keyIdea": "Pick the answer that keeps decisions tied to the pattern of readings and keeps the client safe, not the one that alarms or falsely reassures.",
          "source": "Added for the NCLEX, based on Unit 1 slides, Vital Signs, slide 35 (knowledge check)",
          "body": "<p><b>Sample:</b> A client being treated for hypertension shows the clinic nurse a home log. Most morning readings are 124–132/76–82. The client says, “Yesterday it hit 150/90! I should double my pill.” Which response by the nurse is best?</p><p>A. “That is dangerously high. You need to be seen today.”<br>B. “You are probably right. The provider will raise your dose.”<br>C. “The provider will look at the pattern of all your readings. Let’s go over your log together.”<br>D. “Don’t worry. It was probably just stress.”</p>",
          "steps": [
            "Read the stem: one reading of 150/90 among mostly 124–132/76–82, and a plan to self-adjust medicine.",
            "What is it asking? The best response: teaching plus therapeutic communication.",
            "Key fact: decisions rest on the average and pattern, not one reading. 150/90 is not severe.",
            "A is wrong. It alarms the client. 150/90 without symptoms is not an emergency.",
            "B is wrong. It supports changing the dose from one number. That is not the nurse’s call.",
            "D is wrong. It is false reassurance and closes the conversation.",
            "The answer is C. It is accurate, reviews the whole log, and opens teaching about technique and not self-adjusting.",
            "Strategy: choose the option that uses all the data and keeps the plan with the provider."
          ]
        },
        {
          "heading": "Worked case: putting a full vital sign set together",
          "keyIdea": "Read every vital sign together and against the baseline; a falling MAP with fever, fast heart rate, fast breathing, and confusion is a perfusion emergency.",
          "source": "Added: worked example based on Unit 1 slides, Vital Signs (temperature, pulse, respirations, SpO2, BP, and MAP); sepsis care from the Module 9 Infection lesson",
          "body": "<p>Mr. Lewis, 68, is on day 2 after bowel surgery. At 0800 his vitals were T 37.1 °C, P 84, R 16, SpO2 96% on room air, and BP 128/76. At 1200 the nurse aide reports T 38.6 °C, P 118, R 26, SpO2 92%, and BP 92/50 on the automated cuff. Pain is 4/10. His daughter says, “He’s mixing up words.”</p>",
          "steps": [
            "<b>Recognize cues:</b> fever (38.6 °C = 101.5 °F), heart rate up 34, breathing fast, SpO2 down, BP down, and new confusion. Pain is only 4/10, so pain does not explain the change.",
            "<b>Analyze:</b> MAP = 50 + (42 ÷ 3) = 64, below 65. The heart rate is higher than the systolic. With fever and new confusion, this fits sepsis with poor perfusion.",
            "<b>Prioritize:</b> perfusion and oxygenation come first. This is not a “recheck in an hour” finding.",
            "<b>Act:</b> go to the bedside now. Raise oxygen per protocol. Recheck BP manually while a colleague calls the rapid response team or provider. Report in SBAR, including the MAP and the trend.",
            "<b>Anticipate:</b> cultures, lactate, IV fluids, and antibiotics within the first hour.",
            "<b>Delegate wisely:</b> the aide may keep measuring vital signs; the RN assesses and interprets. Name the values to report at once.",
            "<b>Evaluate:</b> MAP at or above 65, urine at least 0.5 mL/kg/hr, clearer thinking, and falling heart rate and lactate."
          ],
          "check": {
            "q": "Which single number in Mr. Lewis’s 1200 set most clearly shows his organs are at risk?",
            "a": "The MAP of 64. It is below the 65 needed to perfuse organs, and his new confusion and fast heart rate back it up."
          }
        },
        {
          "heading": "Course source & clinical clarification",
          "source": "Unit 1 slides, Vital Signs, slides 21–35; Skill 1.5 (Vol. 3, p. 11)",
          "bullets": [
            "Covers Unit 1 Vital Signs slides 21–35: definitions, regulation, high vs low BP, ranges, factors, cuff and position, sites, Korotkoff sounds, best practice 1–11, MAP and its formula, initial assessment, and the home-reading knowledge check.",
            "Your course materials say “pre-hypertensive: 120–129/80–89” and an adult range of 100–119/60–80. Current standard (2025 AHA/ACC): normal is below 120/80; 120–129/<80 is elevated; 130–139 or 80–89 is stage 1.",
            "Your course materials list an infant BP of 60–70/30–45. Current standard: that fits a term newborn; infants 1–12 months run about 72–104/37–56 (PALS).",
            "Your course materials say the cuff should “cover 80% of the upper arm.” Current standard: bladder length wraps about 80% of arm circumference (80–100% in a child); width is about 40%.",
            "Your course materials call Korotkoff phase IV “important.” Current standard: record phase V; use phase IV only when sounds persist to near zero.",
            "Your course materials say not to check BP in a pain crisis. Current standard: still assess, and interpret a pain-raised BP in that light.",
            "Your course materials say readings 2–5 minutes apart and to confirm a high reading in the other arm. Current standard: 1–2 minutes apart, averaged; check both arms at the first visit and use the higher arm.",
            "Your course materials work 120/80 as 13.2 and MAP 93.2. Correct: 40 ÷ 3 = 13.3; MAP about 93.",
            "Your course materials say MAP is “more accurate than systolic.” Current standard: MAP measures perfusion; it is not a more accurate reading.",
            "Your course materials say automated BP is “calculated by AI” and manual is “a true reading.” Current standard: oscillometric devices measure MAP and estimate systolic and diastolic by algorithm. Validated devices are acceptable; check by hand when a reading does not fit.",
            "Added for the NCLEX: severe vs emergency, hypotension, pediatric low-BP formula, inter-arm reporting, home monitoring, and the sepsis MAP target. The case and sample question are original. “Client” replaces the course’s “patient.”"
          ]
        }
      ],
      "mnemonics": [
        {
          "name": "Categories: “Under 120, 129 rings the bell, 130 is stage one, 140 is stage two”",
          "text": "Normal <120/<80. Elevated 120–129/<80. Stage 1 130 or 80. Stage 2 140 or 90. Take the higher of the two numbers."
        },
        {
          "name": "Cuff errors: “Small cuff, Sky-high”",
          "text": "A cuff too small or an arm below the heart reads high. A cuff too large or an arm above the heart reads low."
        },
        {
          "name": "MAP: “Diastolic plus a third”",
          "text": "Take the gap, divide by three, add it to the bottom number. Keep MAP at 65 or above."
        }
      ],
      "pearls": [
        "Use the higher category: 118/84 is stage 1, not normal.",
        "Two or more readings, 1–2 minutes apart, averaged. Never label from one reading.",
        "Measure both arms the first time; use the higher arm after that.",
        "MAP sits closer to the diastolic, because the heart spends longer filling than pumping.",
        "An automated cuff measures MAP and estimates the rest. When the number does not fit the client, check by hand."
      ],
      "redFlags": [
        "BP above 180/120 with headache, confusion, vision change, chest pain, shortness of breath, or new weakness: hypertensive emergency.",
        "MAP below 65, especially with new confusion or low urine output.",
        "A child’s systolic below 70 + (2 × age), or below 70 in an infant.",
        "A large new difference between arms with sudden tearing chest or back pain.",
        "BP that drops 20 systolic on standing, with dizziness or a fall."
      ],
      "checks": [
        {
          "q": "Sort 136/78 into the 2025 AHA/ACC adult categories.",
          "a": "Stage 1 hypertension, because the systolic is 130–139. The diastolic of 78 does not lower the category."
        },
        {
          "q": "Calculate the MAP for 100/52 and interpret it.",
          "a": "100 − 52 = 48. 48 ÷ 3 = 16. 52 + 16 = 68. Above 65, but at the low end. Watch the trend and the client."
        },
        {
          "q": "A cuff is too small for the client’s arm. Will the reading be high or low?",
          "a": "Falsely high. A small cuff needs extra pressure to squeeze the artery shut."
        },
        {
          "q": "When should you check an automated reading by hand?",
          "a": "When it does not fit the client, the rhythm is irregular, BP is very high or very low, or the client is moving or shivering."
        },
        {
          "q": "A home log shows one 152/92 among many near 125/78. What do you teach?",
          "a": "The provider decides from the pattern. Keep taking medicine as prescribed and keep logging."
        }
      ]
    }
  ]
});

// Dosage calculation practice (fill-in calculation items + safety judgment items).
// Answers are computed from the same numbers that appear in each stem; see the course IV handout for problems cited by number.
window.NURSE_DATA = window.NURSE_DATA || [];
(function () {
  const CN = 'Physiological Integrity: Pharmacological and Parenteral Therapies';
  const R = (x, d) => Number(Math.round(Number(Number(x).toFixed(10) + 'e' + d)) + 'e-' + d);
  const n = (x) => Number(x).toLocaleString('en-US', { maximumFractionDigits: 4 });
  const ROUND = ['Round to the nearest whole number.', 'Round to the nearest tenth.', 'Round to the nearest hundredth.'];
  const TOPICS = [
    ['basics', 'dc-basics', 'Conversions, Rounding & Safe Notation', 'Metric, weight, and household conversions, the 24-hour clock, rounding rules, and the notation habits that prevent tenfold errors.'],
    ['oral', 'dc-oral', 'Oral Doses: Tablets & Liquids', 'Desired-over-have and dimensional analysis for tablets, capsules, and oral liquids, with conversions done first.'],
    ['inj', 'dc-injectable', 'Injections, Insulin & Reconstitution', 'Drawing up the right volume from a vial or prefilled syringe, insulin units, and reconstituting powders from the label.'],
    ['wt', 'dc-weight', 'Weight-Based & Pediatric Doses', 'mg/kg and mcg/kg doses, per-dose versus per-day orders, safe dose ranges, and body surface area.'],
    ['pump', 'dc-iv-pump', 'IV Flow Rates on a Pump (mL/hr)', 'Programming an infusion pump in mL/hr for continuous fluids, piggybacks, potassium riders, and IVs that run behind.'],
    ['grav', 'dc-iv-gravity', 'IV Drip Rates by Gravity (gtt/min)', 'Drops per minute with macrodrip, microdrip, and blood tubing, and converting a drip rate back to mL/hr.'],
    ['time', 'dc-iv-time', 'Infusion Time, Completion Time & Volume', 'How long an IV will last, when it will finish on the 24-hour clock, and how much has infused or remains.'],
    ['dose', 'dc-iv-dose', 'Dose-Based IV Infusions', 'Turning units/hr, mg/hr, mcg/min, and milliunits/min orders into a pump rate, and back again.'],
    ['wtiv', 'dc-iv-weight', 'Weight-Based IV Infusions', 'mcg/kg/min and units/kg/hr drips, weight-based heparin, pediatric boluses, and maintenance fluids.'],
  ];
  const TT = Object.fromEntries(TOPICS.map(([k, id, title]) => [k, { id, title }]));
  const qs = [];
  const cnt = {};
  const problems = [];
  const nextId = (k) => 'dc-' + k + '-' + String((cnt[k] = (cnt[k] || 0) + 1)).padStart(3, '0');
  const HANDOUT = 'Course handout: Practice Dosage Calc IV, problem ';
  const HINT = {
    dh: ['Desired ÷ Have × Quantity. Put the order and the supply in the same unit before you divide.', 'Write the units in every step and cancel them. Then ask: is this a sensible amount (usually ½–3 tablets, or a few mL)?'],
    wt: ['Dose = dose per kg × weight in kg. If the order is per day, divide by the number of doses in a day.', 'Convert pounds to kilograms first (÷ 2.2). Then check whether the reference range is per dose or per day.'],
    mlhr: ['mL/hr = total volume (mL) ÷ total time (hr). For less than an hour: mL ÷ minutes × 60.', 'Pumps are programmed in mL/hr. Put time in hours (or minutes × 60) before you divide.'],
    gtt: ['gtt/min = volume (mL) × drop factor (gtt/mL) ÷ time (min).', 'Change hours to minutes first. Round to a whole drop only at the very end.'],
    time: ['Infusion time (hr) = volume (mL) ÷ rate (mL/hr). Multiply the decimal part of an hour by 60 to get minutes.', 'Add the infusion time to the start time on the 24-hour clock. If you pass 2400, subtract 24 hours (the next day).'],
    dose: ['First find the concentration (amount per mL). Then mL/hr = dose per hour ÷ concentration.', 'Per-minute orders: multiply by 60 to get per hour. Make the drug units match (mg vs mcg) before dividing.'],
    wtiv: ['mL/hr = dose (per kg per min) × weight (kg) × 60 ÷ concentration (per mL).', 'Convert the bag to mcg/mL, use kg, and multiply by 60 to turn minutes into hours. Check that the answer is a sensible pump rate.'],
  };
  const tw = (s) => s;
  function push(k, o, extra) {
    qs.push({
      id: nextId(k),
      topic: TT[k].id,
      ref: 'Dosage Calculation · ' + TT[k].title + (o.ref ? ' · ' + o.ref : ''),
      difficulty: o.diff || 1,
      clientNeed: o.cn || CN,
      cjmm: o.cjmm || 'Take Action',
      focus: o.focus || 'Pharmacology',
      alsoTests: [],
      ...extra,
      rationale: String(o.why).trim().replace(/(^|[^\d.,])1 units\//g, '$11 unit/'),
      takeaway: o.take,
      hintContent: o.hc,
      hintStrategy: o.hs,
    });
  }
  /** Generic fill-in calculation. o.raw is the unrounded answer; o.alt an alternate correct path. */
  function calc(k, o) {
    const time = o.format === 'time';
    const d = time ? 0 : o.d ?? 0;
    const answer = time ? o.raw : R(o.raw, d);
    const accept = o.alt === undefined ? [] : [R(o.alt, d)].filter((a) => a !== answer);
    const note = time ? 'Record the time on the 24-hour clock (for example, 0915).' : o.note || ROUND[d];
    const steps = [...o.steps];
    if (!time && R(o.raw, 4) !== answer) steps.push('Round as instructed: <b>' + n(answer) + ' ' + o.unit + '</b>.');
    for (const x of o.nums || []) if (!o.stem.includes(n(x))) problems.push(o.stem.slice(0, 60) + ' missing ' + n(x));
    for (let i = 0; i < steps.length; i++) steps[i] = steps[i].replace(/(^|[^\d.,])1 units\//g, '$11 unit/');
    push(k, o, { type: 'calc', stem: o.stem + ' ' + note, unit: o.unit, answer, decimals: d, ...(accept.length ? { accept } : {}), ...(time ? { format: 'time' } : {}), steps });
  }
  function mcq(k, o) {
    if (o.rats.length !== o.options.length) problems.push('rats mismatch ' + o.stem.slice(0, 40));
    push(k, { cjmm: 'Analyze Cues', ...o }, { type: 'mcq', priority: !!o.priority, stem: o.stem, options: o.options, answer: o.answer, optionRationales: o.rats });
  }
  const conv = { g: 1e6, mg: 1e3, mcg: 1 };
  const toU = (x, from, to) => (from === to ? x : (x * conv[from]) / conv[to]);
  const clock = (t) => Math.floor(t / 100) * 60 + (t % 100);
  const toClock = (mins) => {
    const m = ((Math.round(mins) % 1440) + 1440) % 1440;
    return Math.floor(m / 60) * 100 + (m % 60);
  };
  const ft = (t) => String(t).padStart(4, '0');
  const hm = (hours) => {
    let h = Math.floor(hours + 1e-9);
    let m = Math.round((hours - h) * 60);
    if (m === 60) { h += 1; m = 0; }
    return h + ' hr' + (m ? ' ' + m + ' min' : '');
  };

  /* ================= Conversions & notation ================= */
  const lbkg = [
    [154, 'A client being admitted for knee surgery weighs', 2],
    [132, 'An adult client on a medical unit weighs', 1],
    [205, 'A client with heart failure weighs', 1],
    [45, 'A preschool child weighs', 1],
    [28, 'A toddler with otitis media weighs', 1],
  ];
  for (const [lb, lead] of lbkg) {
    const raw = lb / 2.2;
    calc('basics', {
      stem: lead + ' ' + n(lb) + ' lb. What is the client’s weight in kilograms?', unit: 'kg', d: 1, raw, nums: [lb],
      steps: ['1 kg = 2.2 lb, so divide pounds by 2.2.', n(lb) + ' lb ÷ 2.2 = ' + n(R(raw, 4)) + ' kg.'],
      why: 'Most dosing references use kilograms, so convert pounds by dividing by 2.2 (a kilogram is heavier than a pound, so the number gets smaller). ' + n(lb) + ' ÷ 2.2 = ' + n(R(raw, 4)) + ', which rounds to ' + n(R(raw, 1)) + ' kg. A common error is multiplying by 2.2, which more than quadruples the weight-based dose.',
      take: 'Pounds to kilograms: divide by 2.2. The kilogram number is always smaller.',
      hc: '1 kg = 2.2 lb. Divide the pounds by 2.2.', hs: 'Sense-check: the weight in kg should be a bit less than half the weight in pounds.',
    });
  }
  {
    const lb = 7 + 8 / 16, raw = lb / 2.2;
    calc('basics', {
      stem: 'A newborn weighs 7 lb 8 oz. What is the newborn’s weight in kilograms?', unit: 'kg', d: 1, raw, diff: 2,
      steps: ['16 oz = 1 lb, so 8 oz = 8 ÷ 16 = 0.5 lb. Total weight = 7.5 lb.', '7.5 lb ÷ 2.2 = ' + n(R(raw, 4)) + ' kg.'],
      why: 'Change ounces to a fraction of a pound first (8 oz ÷ 16 = 0.5 lb), then divide the total by 2.2. 7.5 ÷ 2.2 = 3.409, which rounds to 3.4 kg. Writing 7 lb 8 oz as “7.8 lb” is a classic error: ounces are sixteenths, not tenths.',
      take: 'Ounces are sixteenths of a pound: convert them before dividing by 2.2.',
      hc: '1 lb = 16 oz; 1 kg = 2.2 lb.', hs: 'Do the conversion in two steps: ounces → pounds, then pounds → kilograms.',
    });
  }
  const metric = [
    [0.5, 'g', 'mg', 'The prescriber orders amoxicillin 0.5 g PO. How many milligrams is this?', 0],
    [1.5, 'g', 'mg', 'A client is to receive ceftriaxone 1.5 g IV. How many milligrams is this?', 0],
    [0.125, 'mg', 'mcg', 'The order reads digoxin 0.125 mg PO daily. How many micrograms is this?', 0],
    [0.088, 'mg', 'mcg', 'A levothyroxine dose is written as 0.088 mg. How many micrograms is this?', 0],
    [400, 'mcg', 'mg', 'The nurse has a vial of naloxone labeled 400 mcg/mL. How many milligrams are in 1 mL?', 1],
    [250, 'mg', 'g', 'A client takes 250 mg of a drug. How many grams is this?', 2],
  ];
  for (const [x, from, to, stem, d] of metric) {
    const raw = toU(x, from, to);
    const up = conv[from] > conv[to];
    calc('basics', {
      stem, unit: to, d, raw, nums: [x],
      steps: ['1 g = 1,000 mg and 1 mg = 1,000 mcg.', (up ? 'Larger unit → smaller unit: multiply by 1,000. ' : 'Smaller unit → larger unit: divide by 1,000. ') + n(x) + ' ' + from + (up ? ' × ' : ' ÷ ') + '1,000 = ' + n(raw) + ' ' + to + '.'],
      why: 'Each step in the metric ladder (g → mg → mcg) is a factor of 1,000. Going to a smaller unit makes the number bigger (multiply); going to a larger unit makes it smaller (divide). Moving the decimal point 3 places in the right direction gives ' + n(raw) + ' ' + to + '. Writing a leading zero for any amount under 1 (0.4, never .4) prevents tenfold errors.',
      take: 'g ↔ mg ↔ mcg: each step is × or ÷ 1,000. Smaller unit = bigger number.',
      hc: '1 g = 1,000 mg; 1 mg = 1,000 mcg.', hs: 'Ask which unit is smaller. Converting into a smaller unit gives a bigger number.',
    });
  }
  calc('basics', {
    stem: 'A client’s IV bag holds 2.5 L of lactated Ringer’s. How many milliliters is this?', unit: 'mL', d: 0, raw: 2500,
    steps: ['1 L = 1,000 mL.', '2.5 L × 1,000 = 2,500 mL.'],
    why: 'Liters to milliliters is a factor of 1,000, so 2.5 L = 2,500 mL. IV rate formulas use mL, so convert liters before calculating a flow rate.',
    take: '1 L = 1,000 mL. Convert liters before using any IV formula.', hc: '1 L = 1,000 mL.', hs: 'Liters are the larger unit, so the mL number is larger.',
  });
  calc('basics', {
    stem: 'A parent says the clinic told them to give 1½ teaspoons of a liquid antibiotic. How many milliliters should the parent draw up in the oral dosing syringe?', unit: 'mL', d: 1, raw: 7.5,
    steps: ['1 tsp = 5 mL.', '1.5 tsp × 5 mL = 7.5 mL.'],
    why: '1 teaspoon equals 5 mL, so 1½ teaspoons is 7.5 mL. Teach the parent to measure with the oral syringe or dosing cup in mL, not a kitchen spoon, because household spoons vary widely in size.',
    take: '1 tsp = 5 mL, 1 tbsp = 15 mL. Teach families to measure liquids in mL with an oral syringe.', hc: '1 tsp = 5 mL.', hs: 'Convert household measures to mL, the unit printed on dosing devices.',
    cjmm: 'Generate Solutions', focus: 'Client Teaching',
  });
  calc('basics', {
    stem: 'A client drank 6 oz of orange juice, 8 oz of coffee, and 4 oz of milk at breakfast. How many milliliters should the nurse record as oral intake?', unit: 'mL', d: 0, raw: 18 * 30, diff: 2,
    steps: ['Total ounces: 6 + 8 + 4 = 18 oz.', '1 oz = 30 mL, so 18 oz × 30 = 540 mL.'],
    why: 'Add the ounces first (18 oz), then convert with 1 oz = 30 mL: 18 × 30 = 540 mL. Intake and output are recorded in mL so that fluid balance can be compared across the shift.',
    take: '1 oz = 30 mL. Total the ounces, then convert once.', hc: '1 oz = 30 mL.', hs: 'Add like units first, then convert one time to cut down on errors.',
    cjmm: 'Recognize Cues', focus: 'Assessment Findings', cn: 'Physiological Integrity: Basic Care and Comfort',
  });
  calc('basics', {
    stem: 'A 70-kg client had 210 mL of urine output over the last 6 hours. What is the urine output in mL/kg/hr?', unit: 'mL/kg/hr', d: 1, raw: 210 / 6 / 70, diff: 2,
    steps: ['mL per hour: 210 mL ÷ 6 hr = 35 mL/hr.', 'Per kg: 35 mL/hr ÷ 70 kg = 0.5 mL/kg/hr.'],
    why: 'Divide the volume by the hours (35 mL/hr), then by the weight (0.5 mL/kg/hr). An adult output of about 0.5 mL/kg/hr is the lower limit of acceptable; anything less over several hours suggests oliguria and should be reported.',
    take: 'Urine output (mL/kg/hr) = mL ÷ hours ÷ kg. Below 0.5 mL/kg/hr is a red flag in adults.', hc: 'Find mL per hour, then divide by kg.', hs: 'Do one unit at a time: volume per hour first, then per kilogram.',
    cjmm: 'Analyze Cues', focus: 'Assessment Findings', cn: 'Physiological Integrity: Reduction of Risk Potential',
  });
  for (const [label, t] of [['2:45 p.m.', 1445], ['7:15 p.m.', 1915], ['12:30 a.m.', 30]]) {
    calc('basics', {
      stem: 'The nurse gives a medication at ' + label + ' and documents it in the electronic record, which uses the 24-hour clock. What time should be recorded?', unit: '', format: 'time', raw: t,
      steps: [t >= 1200 ? 'For 1:00 p.m. through 11:59 p.m., add 12 to the hour.' : 'The hour after midnight (12:00–12:59 a.m.) is written 00.', label + ' = <b>' + ft(t) + '</b>.'],
      why: 'Military (24-hour) time removes a.m./p.m. confusion. Add 12 to afternoon and evening hours; the hour after midnight is 00, so 12:30 a.m. is 0030. ' + label + ' is ' + ft(t) + '.',
      take: 'p.m. hours: add 12. Midnight hour: 00. Always four digits.', hc: 'Afternoon and evening: hour + 12. 12 a.m. = 00.', hs: 'Write four digits: two for hours, two for minutes.',
      cn: 'Safe and Effective Care Environment: Management of Care', focus: 'Delegation & Safety',
    });
  }
  mcq('basics', {
    stem: 'The nurse reviews four handwritten medication orders. Which order should the nurse clarify before giving the medication?',
    options: ['Digoxin .125 mg PO daily', 'Furosemide 40 mg PO daily', 'Lorazepam 0.5 mg IV every 6 hours PRN anxiety', 'Metoprolol tartrate 25 mg PO twice daily'], answer: 0,
    rats: ['Correct. A decimal with no leading zero (.125) can be misread as 125 mg, a 1,000-fold overdose of a narrow-margin drug. The order should read 0.125 mg.', 'Incorrect. This order is complete and uses safe notation.', 'Incorrect. 0.5 mg has the required leading zero, so it is written safely.', 'Incorrect. This order is complete and uses safe notation.'],
    why: 'ISMP safe-practice rules require a leading zero before a decimal point (0.125 mg) and forbid trailing zeros (5 mg, not 5.0 mg). A naked decimal point can be missed, turning .125 mg into 125 mg.',
    take: 'Always a leading zero (0.5); never a trailing zero (5, not 5.0).', hc: 'Look for notation that could be misread by a factor of 10 or more.', hs: 'Scan each dose for the decimal point: is there a zero in front of it?',
    cn: 'Safe and Effective Care Environment: Safety and Infection Control', focus: 'Delegation & Safety',
  });
  mcq('basics', {
    stem: 'A prescriber writes “regular insulin 10 U subcutaneously before breakfast.” What is the main safety concern with this order?',
    options: ['The “U” can be misread as a zero, so 10 units could be given as 100 units', 'Regular insulin cannot be given subcutaneously', 'The order should be written in milliliters instead of units', 'The order needs a trailing zero, written as 10.0 U'], answer: 0,
    rats: ['Correct. “U” is on the ISMP list of error-prone abbreviations because it can look like a 0 or a 4. The word “units” must be written out.', 'Incorrect. Regular insulin is commonly given subcutaneously, and it is also the insulin most often used for IV infusions.', 'Incorrect. Insulin is ordered and measured in units with an insulin syringe; converting to mL adds error.', 'Incorrect. A trailing zero (10.0) is itself error-prone: if the decimal is missed it reads as 100.'],
    why: 'Write “units” in full. A handwritten U can look like 0, turning 10 U into 100 units. Trailing zeros are also forbidden for the same tenfold-error reason.',
    take: 'Never abbreviate units as U or IU; write “units.”', hc: 'Think about how each letter or digit could be misread.', hs: 'Look for error-prone abbreviations: U, IU, trailing zeros, and missing leading zeros.',
    cn: 'Safe and Effective Care Environment: Safety and Infection Control', focus: 'Delegation & Safety', priority: false,
  });
  mcq('basics', {
    stem: 'A nurse is documenting a dose of warfarin. Which entry follows safe notation?',
    options: ['Warfarin 5.0 mg PO', 'Warfarin 5 mg PO', 'Warfarin 5mg. PO', 'Warfarin .5 mg PO'], answer: 1,
    rats: ['Incorrect. A trailing zero (5.0) can be misread as 50 mg if the decimal point is missed.', 'Correct. A whole-number dose with no trailing zero and a space before the unit is the safe way to write it.', 'Incorrect. Running the number into the unit and adding a period after “mg” can be misread (the period may look like a 1).', 'Incorrect. A missing leading zero (.5) can be misread as 5 mg; it also is not the intended dose.'],
    why: 'Safe notation: no trailing zeros, a leading zero for amounts under 1, and a space between the number and the unit. “5 mg” cannot be misread.',
    take: 'Write 5 mg, 0.5 mg — never 5.0 mg or .5 mg.', hc: 'Which entry could not be misread by a factor of 10?', hs: 'Eliminate any option with an extra or missing zero.',
    cn: 'Safe and Effective Care Environment: Safety and Infection Control', focus: 'Delegation & Safety',
  });

  /* ================= Oral doses ================= */
  function dh(k, o) {
    const [D, du] = o.dose, [H, hu] = o.have, [Q, qf] = o.per;
    const Dc = toU(D, du, hu);
    const raw = (Dc / H) * Q;
    const steps = [];
    if (du !== hu) steps.push('Convert the order to the supply unit: ' + n(D) + ' ' + du + ' = ' + n(Dc) + ' ' + hu + '.');
    steps.push('Desired ÷ Have × Quantity: ' + n(Dc) + ' ' + hu + ' ÷ ' + n(H) + ' ' + hu + ' × ' + n(Q) + ' ' + qf + ' = ' + n(R(raw, 4)) + ' ' + o.unit + '.');
    calc(k, {
      ...o, raw, steps, nums: [D, H],
      hc: o.hc || HINT.dh[0], hs: o.hs || HINT.dh[1],
      why: (du !== hu ? 'The order (' + du + ') and the supply (' + hu + ') use different units, so convert first: ' + n(D) + ' ' + du + ' = ' + n(Dc) + ' ' + hu + '. ' : '') + 'Then Desired ÷ Have × Quantity: ' + n(Dc) + ' ÷ ' + n(H) + ' × ' + n(Q) + ' = ' + n(R(raw, 4)) + ' ' + o.unit + '. ' + (o.note2 || ''),
      take: o.take || 'Desired ÷ Have × Quantity, with both doses in the same unit.',
    });
  }
  const oral = [
    { dose: [50, 'mg'], have: [25, 'mg'], per: [1, 'tablet'], unit: 'tablets', stem: 'The prescriber orders metoprolol tartrate 50 mg PO twice daily. The medication drawer has metoprolol tartrate 25 mg tablets. How many tablets should the nurse give per dose?', note2: 'Check the apical pulse and blood pressure before giving a beta blocker.' },
    { dose: [0.1, 'mg'], have: [50, 'mcg'], per: [1, 'tablet'], unit: 'tablets', diff: 2, stem: 'A client is prescribed levothyroxine 0.1 mg PO daily before breakfast. Levothyroxine is available as 50 mcg tablets. How many tablets should the nurse give?', note2: 'Unit mismatches (mg vs mcg) are the most common source of 10- to 1,000-fold errors.' },
    { dose: [40, 'mg'], have: [20, 'mg'], per: [1, 'tablet'], unit: 'tablets', stem: 'Furosemide 40 mg PO daily is ordered. The supply is furosemide 20 mg tablets. How many tablets should the nurse give?', note2: 'Check potassium and blood pressure before giving a loop diuretic.' },
    { dose: [0.25, 'mg'], have: [0.125, 'mg'], per: [1, 'tablet'], unit: 'tablets', stem: 'The order is digoxin 0.25 mg PO daily. Digoxin 0.125 mg tablets are available. How many tablets should the nurse give?', note2: 'Take an apical pulse for 1 full minute before giving digoxin.' },
    { dose: [5, 'mg'], have: [10, 'mg'], per: [1, 'tablet'], unit: 'tablet', d: 1, stem: 'The prescriber orders lisinopril 5 mg PO daily. Only lisinopril 10 mg scored tablets are available. How many tablets should the nurse give?', note2: 'Split only scored tablets, and never split extended-release or enteric-coated tablets.' },
    { dose: [650, 'mg'], have: [325, 'mg'], per: [1, 'tablet'], unit: 'tablets', stem: 'Acetaminophen 650 mg PO every 6 hours PRN pain is ordered. The supply is acetaminophen 325 mg tablets. How many tablets should the nurse give per dose?', note2: 'Track the total from all sources; adult maximum is usually 4 g per day or less.' },
    { dose: [12.5, 'mg'], have: [25, 'mg'], per: [1, 'tablet'], unit: 'tablet', d: 1, stem: 'A client with hypertension is started on metoprolol tartrate 12.5 mg PO twice daily. Metoprolol tartrate 25 mg scored tablets are available. How many tablets should the nurse give?', note2: 'Check the apical pulse and blood pressure before giving a beta blocker.' },
    { dose: [12.5, 'mg'], have: [6.25, 'mg'], per: [1, 'tablet'], unit: 'tablets', stem: 'The order is carvedilol 12.5 mg PO twice daily with food. Carvedilol 6.25 mg tablets are available. How many tablets should the nurse give?' },
    { dose: [0.075, 'mg'], have: [25, 'mcg'], per: [1, 'tablet'], unit: 'tablets', diff: 2, stem: 'Levothyroxine 0.075 mg PO daily is prescribed. The pharmacy sends levothyroxine 25 mcg tablets. How many tablets should the nurse give?', note2: 'Three tablets is at the upper end of a reasonable count; call the pharmacy for a single 75-mcg tablet if one is stocked.' },
    { dose: [0.5, 'g'], have: [250, 'mg'], per: [1, 'capsule'], unit: 'capsules', diff: 2, stem: 'The order reads amoxicillin 0.5 g PO every 8 hours. Amoxicillin 250 mg capsules are available. How many capsules should the nurse give per dose?' },
    { dose: [40, 'mEq'], have: [20, 'mEq'], per: [15, 'mL'], unit: 'mL', stem: 'A client with a potassium of 3.3 mEq/L is prescribed potassium chloride oral solution 40 mEq PO once. The bottle is labeled 20 mEq/15 mL. How many milliliters should the nurse give?', note2: 'Dilute oral potassium in juice or water to reduce GI irritation.' },
    { dose: [500, 'mg'], have: [250, 'mg'], per: [5, 'mL'], unit: 'mL', stem: 'Amoxicillin 500 mg PO every 8 hours is ordered. The suspension is labeled 250 mg/5 mL. How many milliliters should the nurse give?' },
    { dose: [300, 'mg'], have: [400, 'mg'], per: [5, 'mL'], unit: 'mL', d: 1, stem: 'A child is prescribed amoxicillin 300 mg PO every 12 hours. The suspension is labeled 400 mg/5 mL. How many milliliters should the nurse give?' },
    { dose: [375, 'mg'], have: [250, 'mg'], per: [5, 'mL'], unit: 'mL', d: 1, stem: 'Cephalexin 375 mg PO every 6 hours is ordered. Cephalexin oral suspension 250 mg/5 mL is available. How many milliliters should the nurse give?' },
    { dose: [20, 'g'], have: [10, 'g'], per: [15, 'mL'], unit: 'mL', stem: 'A client with hepatic encephalopathy is prescribed lactulose 20 g PO three times daily. Lactulose solution is labeled 10 g/15 mL. How many milliliters should the nurse give per dose?', note2: 'The goal is 2–3 soft stools a day and a falling ammonia level.' },
    { dose: [100, 'mg'], have: [125, 'mg'], per: [5, 'mL'], unit: 'mL', stem: 'Phenytoin oral suspension 100 mg via feeding tube three times daily is ordered. The suspension is labeled 125 mg/5 mL. How many milliliters should the nurse give?', note2: 'Shake phenytoin suspension well, and hold tube feeding around the dose per policy.' },
    { dose: [0.125, 'mg'], have: [0.05, 'mg'], per: [1, 'mL'], unit: 'mL', d: 1, stem: 'Digoxin elixir 0.125 mg PO daily is ordered for a client who cannot swallow tablets. The elixir is labeled 0.05 mg/mL. How many milliliters should the nurse give?' },
    { dose: [240, 'mg'], have: [160, 'mg'], per: [5, 'mL'], unit: 'mL', d: 1, stem: 'Acetaminophen 240 mg PO every 6 hours PRN fever is ordered for a child. Acetaminophen oral suspension 160 mg/5 mL is available. How many milliliters should the nurse give?' },
    { dose: [8, 'mg'], have: [4, 'mg'], per: [5, 'mL'], unit: 'mL', stem: 'Ondansetron oral solution 8 mg PO 30 minutes before chemotherapy is ordered. The solution is labeled 4 mg/5 mL. How many milliliters should the nurse give?' },
    { dose: [12, 'mg'], have: [15, 'mg'], per: [5, 'mL'], unit: 'mL', stem: 'A child with an asthma exacerbation is prescribed prednisolone 12 mg PO daily. Prednisolone oral solution 15 mg/5 mL is available. How many milliliters should the nurse give?' },
    { dose: [30, 'mg'], have: [10, 'mg'], per: [1, 'mL'], unit: 'mL', stem: 'Furosemide oral solution 30 mg PO daily is ordered. The solution is labeled 10 mg/mL. How many milliliters should the nurse give?' },
    { dose: [5, 'mg'], have: [20, 'mg'], per: [1, 'mL'], unit: 'mL', d: 2, diff: 2, stem: 'A hospice client is prescribed morphine oral concentrate 5 mg sublingually every 2 hours PRN dyspnea. The concentrate is labeled 20 mg/mL. How many milliliters should the nurse give?', note2: 'Concentrated morphine is high-alert: use the calibrated dropper or an oral syringe and double-check the strength, because mL-for-mg mix-ups cause deaths.' },
    { dose: [750, 'mg'], have: [100, 'mg'], per: [1, 'mL'], unit: 'mL', d: 1, stem: 'Levetiracetam oral solution 750 mg PO twice daily is ordered. The solution is labeled 100 mg/mL. How many milliliters should the nurse give?' },
    { dose: [7.5, 'mg'], have: [5, 'mg'], per: [5, 'mL'], unit: 'mL', d: 1, stem: 'Oxycodone oral solution 7.5 mg PO every 4 hours PRN pain is ordered. The solution is labeled 5 mg/5 mL. How many milliliters should the nurse give?' },
  ];
  oral.forEach((o) => dh('oral', o));
  calc('oral', {
    stem: 'A client is prescribed metformin 1,000 mg PO twice daily with meals. The pharmacy supplies metformin 500 mg tablets. How many tablets will the client take in 1 day?', unit: 'tablets', d: 0, raw: (1000 / 500) * 2, diff: 2,
    steps: ['Per dose: 1,000 mg ÷ 500 mg × 1 tablet = 2 tablets.', 'Per day: 2 tablets × 2 doses = 4 tablets.'],
    why: 'Find the tablets per dose first (2), then multiply by the number of doses per day (twice daily = 2): 4 tablets a day. Reading “per day” versus “per dose” carefully is the key step in many NCLEX calculation items.',
    take: 'Per dose first, then × doses per day.', hc: 'Tablets per dose × number of doses per day.', hs: 'Underline whether the question asks per dose or per day.', cn: 'Physiological Integrity: Pharmacological and Parenteral Therapies',
  });
  mcq('oral', {
    stem: 'The prescriber orders hydrochlorothiazide 50 mg PO daily. The only tablets in the automated cabinet are hydrochlorothiazide 12.5 mg. What is the nurse’s best action?',
    options: ['Give 4 tablets, since the math is correct', 'Recheck the order and calculation, then ask the pharmacy for a stronger tablet strength', 'Give 2 tablets now and 2 tablets later in the shift', 'Hold the dose and document that the correct strength was unavailable'], answer: 1,
    rats: ['Incorrect. The math (4 tablets) is right, but needing more than about 2–3 tablets is a warning sign of an order or supply error and a burden for the client.', 'Correct. A dose that needs many tablets should prompt a recheck of the order and the calculation, and a request for a strength that fits the dose.', 'Incorrect. Splitting a once-daily dose changes the order without a prescriber’s approval.', 'Incorrect. Holding the dose delays therapy when a correct strength can usually be obtained from the pharmacy.'],
    why: 'When a calculation calls for more than 2–3 tablets (or less than half a tablet), stop and verify. The order may be wrong, the wrong strength may have been stocked, or a better strength exists. Here, 50 ÷ 12.5 = 4 tablets.',
    take: 'More than 2–3 tablets for one dose? Stop, recheck, and call the pharmacy.', hc: 'The math gives 4 tablets. Is that a normal number of tablets for one dose?', hs: 'An unusual answer is a cue to verify before giving.',
    cjmm: 'Generate Solutions', focus: 'Delegation & Safety', cn: 'Safe and Effective Care Environment: Management of Care',
  });
  mcq('oral', {
    stem: 'A nurse is teaching a parent how to give amoxicillin suspension 7.5 mL by mouth twice daily at home. Which statement by the parent shows the teaching was effective?',
    options: ['“I will use a regular teaspoon and fill it one and a half times.”', '“I will measure 7.5 mL with the oral syringe that came with the medicine.”', '“I will mix the dose into the baby’s full bottle of formula.”', '“I will stop the medicine once the fever is gone.”'], answer: 1,
    rats: ['Incorrect. Kitchen teaspoons vary from about 2.5 to 7 mL, so the dose would be unreliable.', 'Correct. An oral syringe marked in mL measures the dose exactly and is the safest home device.', 'Incorrect. If the infant does not finish the bottle, part of the dose is lost.', 'Incorrect. Antibiotics should be finished as prescribed even after symptoms improve.'],
    why: 'Liquid doses at home should be measured in mL with an oral syringe or marked dosing cup. Household spoons are inaccurate, and mixing a dose into a full bottle risks an incomplete dose.',
    take: 'Teach families to dose liquids in mL with an oral syringe.', hc: 'Which device gives an exact 7.5 mL?', hs: 'For “teaching was effective,” pick the statement that is accurate and safe.',
    cjmm: 'Evaluate Outcomes', focus: 'Client Teaching', cn: 'Health Promotion and Maintenance',
  });

  /* ================= Injections, insulin, reconstitution ================= */
  const inj = [
    { dose: [4, 'mg'], have: [10, 'mg'], per: [1, 'mL'], unit: 'mL', d: 2, stem: 'Morphine 4 mg IV push every 3 hours PRN severe pain is ordered. The vial is labeled morphine 10 mg/mL. How many milliliters should the nurse draw up?', note2: 'Volumes under 1 mL are drawn up in a 1-mL syringe and rounded to the hundredth.' },
    { dose: [0.5, 'mg'], have: [2, 'mg'], per: [1, 'mL'], unit: 'mL', d: 2, stem: 'Hydromorphone 0.5 mg IV every 3 hours PRN pain is ordered. Hydromorphone 2 mg/mL is available. How many milliliters should the nurse give?', note2: 'Hydromorphone is about 5 to 7 times as potent as morphine; it is high-alert.' },
    { dose: [15, 'mg'], have: [30, 'mg'], per: [1, 'mL'], unit: 'mL', d: 2, stem: 'Ketorolac 15 mg IV every 6 hours is ordered for an older adult. The vial is labeled ketorolac 30 mg/mL. How many milliliters should the nurse give?' },
    { dose: [40, 'mg'], have: [10, 'mg'], per: [1, 'mL'], unit: 'mL', d: 1, stem: 'Furosemide 40 mg IV push is ordered for a client with crackles and edema. Furosemide 10 mg/mL is available. How many milliliters should the nurse give?', note2: 'Push IV furosemide slowly (about 20 mg/min or slower) to avoid ototoxicity.' },
    { dose: [12.5, 'mg'], have: [25, 'mg'], per: [1, 'mL'], unit: 'mL', d: 2, stem: 'Promethazine 12.5 mg deep IM every 6 hours PRN nausea is ordered. Promethazine 25 mg/mL is available. How many milliliters should the nurse give?', note2: 'Deep IM is the preferred route; IV promethazine can cause severe tissue injury.' },
    { dose: [0.1, 'mg'], have: [0.4, 'mg'], per: [1, 'mL'], unit: 'mL', d: 2, diff: 2, stem: 'A postoperative client has a respiratory rate of 7/min after opioids. The prescriber orders naloxone 0.1 mg IV now, repeated every 2 minutes as needed. Naloxone 0.4 mg/mL is available. How many milliliters is each dose?', note2: 'Small, repeated naloxone doses reverse respiratory depression without causing sudden severe pain and withdrawal.', cjmm: 'Take Action' },
    { dose: [1, 'mg'], have: [0.1, 'mg'], per: [1, 'mL'], unit: 'mL', d: 1, stem: 'A client has symptomatic bradycardia. Atropine 1 mg IV push is ordered. The prefilled syringe is labeled atropine 0.1 mg/mL. How many milliliters should the nurse give?' },
    { dose: [1, 'mg'], have: [1000, 'mcg'], per: [1, 'mL'], unit: 'mL', d: 1, diff: 2, stem: 'Cyanocobalamin (vitamin B12) 1 mg IM monthly is ordered. The vial is labeled 1,000 mcg/mL. How many milliliters should the nurse give?' },
    { dose: [2, 'mg'], have: [5, 'mg'], per: [1, 'mL'], unit: 'mL', d: 2, stem: 'Haloperidol lactate 2 mg IM is ordered for an agitated client. Haloperidol 5 mg/mL is available. How many milliliters should the nurse give?' },
    { dose: [25, 'mg'], have: [50, 'mg'], per: [1, 'mL'], unit: 'mL', d: 2, stem: 'Diphenhydramine 25 mg IV is ordered before a blood transfusion. Diphenhydramine 50 mg/mL is available. How many milliliters should the nurse give?' },
    { dose: [0.3, 'mg'], have: [1, 'mg'], per: [1, 'mL'], unit: 'mL', d: 2, stem: 'A client develops anaphylaxis. Epinephrine 0.3 mg IM into the thigh is ordered. The vial is labeled epinephrine 1 mg/mL. How many milliliters should the nurse give?', note2: 'The 1 mg/mL strength is for IM use; IV epinephrine uses a far more dilute solution.' },
    { dose: [5000, 'units'], have: [10000, 'units'], per: [1, 'mL'], unit: 'mL', d: 2, stem: 'Heparin 5,000 units subcutaneously every 8 hours is ordered for DVT prevention. The vial is labeled heparin 10,000 units/mL. How many milliliters should the nurse give?', note2: 'Heparin vials come in many strengths; read the label every time.' },
    { dose: [7500, 'units'], have: [10000, 'units'], per: [1, 'mL'], unit: 'mL', d: 2, stem: 'Heparin 7,500 units subcutaneously every 8 hours is ordered. Heparin 10,000 units/mL is available. How many milliliters should the nurse give?' },
    { dose: [80, 'mg'], have: [125, 'mg'], per: [2, 'mL'], unit: 'mL', d: 1, diff: 2, stem: 'Methylprednisolone 80 mg IV is ordered. The reconstituted vial contains 125 mg in 2 mL. How many milliliters should the nurse give?' },
    { dose: [10, 'mg'], have: [4, 'mg'], per: [1, 'mL'], unit: 'mL', d: 1, stem: 'Dexamethasone 10 mg IV is ordered for cerebral edema. Dexamethasone 4 mg/mL is available. How many milliliters should the nurse give?' },
    { dose: [4, 'mg'], have: [2, 'mg'], per: [1, 'mL'], unit: 'mL', d: 1, stem: 'Ondansetron 4 mg IV every 8 hours PRN nausea is ordered. The vial is labeled ondansetron 2 mg/mL. How many milliliters should the nurse give?' },
  ];
  inj.forEach((o) => dh('inj', o));
  calc('inj', {
    stem: 'Enoxaparin 60 mg subcutaneously every 12 hours is ordered. The only syringe available is a prefilled enoxaparin 80 mg/0.8 mL syringe. How many milliliters should remain in the syringe after the nurse expels the excess?', unit: 'mL', d: 1, raw: (60 / 80) * 0.8, diff: 2, nums: [60, 80, 0.8],
    steps: ['Desired ÷ Have × Quantity: 60 mg ÷ 80 mg × 0.8 mL = 0.6 mL.', 'Expel 0.2 mL so that 0.6 mL (60 mg) remains.'],
    why: 'The syringe holds 80 mg in 0.8 mL (100 mg/mL). 60 mg is 0.6 mL, so expel 0.2 mL before injecting. When the full syringe is the dose, do not expel the air bubble (this prevents loss of drug); when the dose is smaller, expel the excess drug first.',
    take: 'For prefilled syringes, calculate the volume to keep and expel the rest before injecting.', hc: HINT.dh[0], hs: 'Find the volume to give, not the volume to discard.',
  });
  const recon = [
    ['ceftriaxone 1 g vial', 2.1, '1% lidocaine', 350, 500, 'IM', 1, 'The label says that adding 2.1 mL of 1% lidocaine to the 1 g vial yields 350 mg/mL.', 'ceftriaxone'],
    ['cefazolin 1 g vial', 2.5, 'sterile water', 330, 500, 'IM', 1, 'The label says that adding 2.5 mL of sterile water to the 1 g vial yields about 330 mg/mL.', 'cefazolin'],
    ['ampicillin 500 mg vial', 1.8, 'sterile water', 250, 500, 'IM', 1, 'The label says that adding 1.8 mL of sterile water to the 500 mg vial yields 250 mg/mL.', 'ampicillin'],
    ['vancomycin 1 g vial', 20, 'sterile water', 50, 750, 'IV (to be added to an IV bag)', 0, 'The label says that adding 20 mL of sterile water to the 1 g vial yields 50 mg/mL.', 'vancomycin'],
  ];
  for (const [vial, dil, diluent, conc, dose, route, d, label, drug] of recon) {
    const raw = dose / conc;
    calc('inj', {
      stem: 'The prescriber orders ' + drug + ' ' + n(dose) + ' mg ' + route + '. The pharmacy sends ' + (/^[aeiou]/i.test(vial) ? 'an ' : 'a ') + vial + ' of powder. ' + label + ' How many milliliters of the reconstituted solution should the nurse withdraw?', unit: 'mL', d, raw, diff: 2, nums: [dose, conc, dil],
      steps: ['Use the concentration on the label after reconstitution: ' + n(conc) + ' mg/mL (not the diluent volume).', 'Desired ÷ Have × Quantity: ' + n(dose) + ' mg ÷ ' + n(conc) + ' mg × 1 mL = ' + n(R(raw, 4)) + ' mL.'],
      why: 'After reconstitution, calculate with the concentration printed on the label (' + n(conc) + ' mg/mL). The powder adds volume, so the diluent amount (' + n(dil) + ' mL) is not the final volume and should not be used as the “quantity.” ' + n(dose) + ' ÷ ' + n(conc) + ' = ' + n(R(raw, 4)) + ' mL. These are single-dose vials: use the dose needed and discard the rest. (If you reconstitute a true multi-dose vial, label it with the date, time, concentration, and your initials.)',
      take: 'Reconstitution: follow the label, then use the resulting concentration (mg/mL) in Desired ÷ Have.', hc: 'Use the mg/mL concentration that the label gives after mixing.', hs: 'The diluent volume is a distractor. The concentration is what you divide by.',
    });
  }
  calc('inj', {
    stem: 'A client’s mealtime insulin order is insulin lispro 1 unit for every 15 g of carbohydrate. The client’s lunch tray has 60 g of carbohydrate. How many units of insulin lispro should the nurse give for the meal?', unit: 'units', d: 0, raw: 60 / 15, nums: [60, 15],
    steps: ['Carbohydrate ÷ ratio: 60 g ÷ 15 g per unit = 4 units.'],
    why: 'With an insulin-to-carbohydrate ratio of 1:15, divide the grams of carbohydrate by 15: 60 ÷ 15 = 4 units. Give rapid-acting insulin within about 15 minutes of the meal and confirm the client will eat.',
    take: 'Carb dose = grams of carbohydrate ÷ grams covered by 1 unit.', hc: 'Divide grams of carbohydrate by 15.', hs: 'Set it up as a ratio: 1 unit covers 15 g.',
  });
  calc('inj', {
    stem: 'A client’s orders: insulin aspart 1 unit per 10 g of carbohydrate, plus a correction dose of 1 unit for every 50 mg/dL above 150 mg/dL. Before dinner the blood glucose is 250 mg/dL and the meal has 50 g of carbohydrate. How many total units of insulin aspart should the nurse give?', unit: 'units', d: 0, raw: 50 / 10 + (250 - 150) / 50, diff: 3,
    note: 'Record your answer as a whole number of units.', nums: [10, 50, 150, 250],
    steps: ['Meal dose: 50 g ÷ 10 g per unit = 5 units.', 'Correction: (250 − 150) ÷ 50 = 100 ÷ 50 = 2 units.', 'Total: 5 + 2 = 7 units.'],
    why: 'Add the meal (carbohydrate) dose and the correction dose. Meal: 50 ÷ 10 = 5 units. Correction: the glucose is 100 mg/dL above target, which is 2 steps of 50, so 2 units. Total: 7 units in one injection. Confirm the client will eat before giving rapid-acting insulin.',
    take: 'Mealtime insulin = carbohydrate dose + correction dose.', hc: 'Find the meal dose and the correction dose separately, then add.', hs: 'Correction dose = (current glucose − target) ÷ correction factor.',
  });
  calc('inj', {
    stem: 'A sliding-scale order for regular insulin reads: glucose 151–200 mg/dL, give 2 units; 201–250 mg/dL, give 4 units; 251–300 mg/dL, give 6 units; over 300 mg/dL, give 8 units and call the provider. The client’s blood glucose is 268 mg/dL. How many units should the nurse give?', unit: 'units', d: 0, raw: 6, cjmm: 'Analyze Cues',
    steps: ['268 mg/dL falls in the 251–300 mg/dL row.', 'That row calls for 6 units.'],
    why: 'Match the glucose value to the right row of the scale: 268 is between 251 and 300, so the dose is 6 units. Recheck the glucose if the value seems out of line with the client’s condition, and give the insulin with food available.',
    take: 'For a sliding scale, find the row that contains the glucose value.', hc: 'Which range contains 268?', hs: 'Read range boundaries carefully; a value on the line belongs to only one row.',
  });
  calc('inj', {
    stem: 'A client is to receive NPH insulin 14 units and regular insulin 6 units subcutaneously before breakfast, mixed in one syringe. What is the total number of units in the syringe?', unit: 'units', d: 0, raw: 20,
    steps: ['Draw up regular (clear) first: 6 units.', 'Then NPH (cloudy): 14 more units, to a total of 20 units.'],
    why: 'Add the two doses: 6 + 14 = 20 units. Draw up regular (clear) insulin first and NPH (cloudy) second so that NPH does not contaminate the regular vial. The syringe reading after the second insulin should be the total.',
    take: 'Mixing insulins: clear before cloudy; the final syringe reading is the total dose.', hc: 'Add the two doses.', hs: 'Know the order for mixing: clear (regular) before cloudy (NPH).',
  });
  mcq('inj', {
    stem: 'A prescriber orders potassium chloride 20 mEq IV push now for a potassium level of 3.0 mEq/L. What should the nurse do first?', priority: true,
    options: ['Dilute the dose in 10 mL of saline and push it over 5 minutes', 'Hold the order and contact the prescriber to clarify the route and rate', 'Give the dose through the central line instead of the peripheral IV', 'Give half the dose now and recheck the potassium level in an hour'], answer: 1,
    rats: ['Incorrect. Dilution does not make potassium safe to push; a bolus of potassium can cause fatal cardiac arrest.', 'Correct. IV potassium is never given by IV push. It must be diluted and infused, usually no faster than 10 mEq/hr peripherally, so the order must be clarified first.', 'Incorrect. A central line allows higher concentrations by infusion, but potassium still must never be pushed.', 'Incorrect. Changing the dose does not fix an unsafe route, and the nurse cannot change the order on their own.'],
    why: 'Potassium chloride is a high-alert drug that is never given IV push or IM. It is infused on a pump, usually at 10 mEq/hr or less through a peripheral IV. An order for IV push must be held and clarified.',
    take: 'Never IV push potassium. Infuse it on a pump, usually ≤10 mEq/hr peripherally.', hc: 'What happens to the heart when potassium arrives as a bolus?', hs: 'For “first” items with an unsafe order, the answer is to hold and clarify before acting.',
    cjmm: 'Take Action', focus: 'Delegation & Safety', cn: 'Safe and Effective Care Environment: Safety and Infection Control',
  });
  mcq('inj', {
    stem: 'The nurse calculates that 0.35 mL of a medication should be given subcutaneously. Which syringe should the nurse use?',
    options: ['A 1-mL (tuberculin) syringe marked in hundredths of a mL', 'A 3-mL syringe marked in tenths of a mL', 'A 100-unit insulin syringe', 'A 5-mL syringe marked in fifths of a mL'], answer: 0,
    rats: ['Correct. A 1-mL syringe is marked in 0.01-mL steps, so 0.35 mL can be measured exactly.', 'Incorrect. A 3-mL syringe is marked in 0.1-mL steps, so 0.35 mL cannot be measured accurately.', 'Incorrect. Insulin syringes are for insulin only; they are marked in units, not mL.', 'Incorrect. A 5-mL syringe is far too imprecise for a volume under 1 mL.'],
    why: 'Choose the smallest syringe that holds the dose and is marked finely enough to measure it. Doses under 1 mL that need hundredths go in a 1-mL syringe; insulin always goes in an insulin syringe.',
    take: 'Under 1 mL with hundredths → 1-mL syringe. Insulin → insulin syringe only.', hc: 'Which syringe can measure to the hundredth of a mL?', hs: 'Match the syringe markings to the precision of the dose.',
    cjmm: 'Generate Solutions', focus: 'Nursing Interventions',
  });
  mcq('inj', {
    stem: 'The nurse is preparing regular insulin and NPH insulin in the same syringe. Which step is correct?',
    options: ['Inject air into the regular vial first, then draw up the NPH', 'Draw up the regular insulin first, then the NPH insulin', 'Shake the NPH vial hard to mix it before drawing it up', 'Draw up the NPH insulin first so that it does not settle'], answer: 1,
    rats: ['Incorrect. Air is injected into the NPH vial first and then the regular vial, but the regular insulin is withdrawn first.', 'Correct. Clear before cloudy: drawing regular first keeps NPH out of the regular vial.', 'Incorrect. NPH is gently rolled, not shaken, to avoid bubbles and an inaccurate dose.', 'Incorrect. Drawing NPH first risks pushing NPH into the regular vial and changing its action.'],
    why: 'When mixing, inject air into the NPH vial (without drawing), then into the regular vial, then withdraw regular first and NPH second. Roll NPH gently; do not shake.',
    take: 'Clear before cloudy. Roll NPH; do not shake.', hc: 'Which vial should stay free of the other insulin?', hs: 'Recall the mnemonic “clear before cloudy.”',
    cjmm: 'Take Action', focus: 'Nursing Interventions',
  });

  /* ================= Weight-based doses ================= */
  function wtq(o) {
    // o.kg or o.lb (+ o.roundKg), o.mgkg (per dose) or o.mgkgday + o.div, optional o.conc [amt, vol] → mL
    const steps = [];
    let kg = o.kg, kgExact = o.kg;
    if (o.lb) {
      kgExact = o.lb / 2.2;
      kg = o.roundKg ? R(kgExact, 1) : kgExact;
      steps.push('Weight: ' + n(o.lb) + ' lb ÷ 2.2 = ' + n(R(kgExact, 4)) + ' kg' + (o.roundKg ? ', rounded to ' + n(kg) + ' kg as instructed.' : '.'));
    }
    const u = o.u || 'mg';
    const f = (w) => (o.mgkgday ? (o.mgkgday * w) / o.div : o.mgkg * w);
    const dose = f(kg), doseAlt = f(kgExact);
    if (o.mgkgday) steps.push('Daily dose: ' + n(o.mgkgday) + ' ' + u + '/kg/day × ' + n(R(kg, 4)) + ' kg = ' + n(R(o.mgkgday * kg, 4)) + ' ' + u + '/day. Divided into ' + o.div + ' doses: ' + n(R(o.mgkgday * kg, 4)) + ' ÷ ' + o.div + ' = ' + n(R(dose, 4)) + ' ' + u + ' per dose.');
    else steps.push('Dose: ' + n(o.mgkg) + ' ' + u + '/kg × ' + n(R(kg, 4)) + ' kg = ' + n(R(dose, 4)) + ' ' + u + '.');
    let raw = dose, alt = doseAlt;
    if (o.conc) {
      raw = (dose / o.conc[0]) * o.conc[1];
      alt = (doseAlt / o.conc[0]) * o.conc[1];
      steps.push('Volume: ' + n(R(dose, 4)) + ' ' + u + ' ÷ ' + n(o.conc[0]) + ' ' + u + ' × ' + n(o.conc[1]) + ' mL = ' + n(R(raw, 4)) + ' mL.');
    }
    calc('wt', {
      ...o, raw, alt: o.lb && o.roundKg ? alt : undefined, steps, unit: o.conc ? 'mL' : u, nums: [o.lb || o.kg, o.mgkg || o.mgkgday],
      hc: HINT.wt[0], hs: HINT.wt[1],
      why: o.why || (steps.map((s) => s.replace(/<[^>]+>/g, '')).join(' ') + ' ' + (o.note2 || '')),
      take: o.take || 'Weight-based dose = dose per kg × kg (÷ doses per day if the order is per day).',
    });
  }
  wtq({ kg: 18, mgkg: 15, d: 0, stem: 'A child weighing 18 kg has a fever. Acetaminophen 15 mg/kg PO every 6 hours PRN is ordered. How many milligrams should the nurse give per dose?', note2: 'Do not exceed 75 mg/kg/day (and no more than 4,000 mg/day) from all sources.' });
  wtq({ kg: 18, mgkg: 15, conc: [160, 5], d: 1, diff: 2, stem: 'A child weighing 18 kg is prescribed acetaminophen 15 mg/kg PO every 6 hours PRN fever. The suspension is labeled 160 mg/5 mL. How many milliliters should the nurse give?' });
  wtq({ lb: 22, mgkg: 10, conc: [100, 5], d: 1, diff: 2, stem: 'A toddler weighs 22 lb. Ibuprofen 10 mg/kg PO every 6 hours PRN fever is ordered. Ibuprofen oral suspension 100 mg/5 mL is available. How many milliliters should the nurse give?', note2: 'Give ibuprofen with food or milk to protect the stomach.' });
  wtq({ kg: 15, mgkgday: 40, div: 3, d: 0, diff: 2, stem: 'A 15-kg child is prescribed amoxicillin 40 mg/kg/day PO divided every 8 hours. How many milligrams should the child receive per dose?', note2: 'Every 8 hours means 3 doses in 24 hours.' });
  wtq({ kg: 15, mgkgday: 40, div: 3, conc: [400, 5], d: 1, diff: 3, stem: 'A 15-kg child is prescribed amoxicillin 40 mg/kg/day PO divided every 8 hours. Amoxicillin suspension 400 mg/5 mL is available. How many milliliters should the nurse give per dose?' });
  wtq({ kg: 20, mgkgday: 50, div: 4, d: 0, diff: 2, stem: 'Cephalexin 50 mg/kg/day PO divided every 6 hours is ordered for a 20-kg child with cellulitis. How many milligrams should the child receive per dose?' });
  wtq({ kg: 70, mgkg: 1.5, conc: [40, 1], d: 1, diff: 2, stem: 'Gentamicin 1.5 mg/kg IV every 8 hours is ordered for a 70-kg client. Gentamicin 40 mg/mL is available. How many milliliters of gentamicin should the nurse add to the IV piggyback?', note2: 'Monitor peak and trough levels, creatinine, and hearing with aminoglycosides.' });
  wtq({ kg: 82, mgkg: 15, d: 0, stem: 'Vancomycin 15 mg/kg IV every 12 hours is ordered for an 82-kg client. How many milligrams is each dose?', note2: 'Many facilities have pharmacy round vancomycin doses and adjust them by trough or AUC levels.' });
  wtq({ lb: 176, mgkg: 1, d: 0, stem: 'A client who weighs 176 lb is prescribed enoxaparin 1 mg/kg subcutaneously every 12 hours to treat a DVT. How many milligrams should the nurse give?' });
  wtq({ kg: 70, mgkg: 1.5, conc: [120, 0.8], d: 1, diff: 3, stem: 'Enoxaparin 1.5 mg/kg subcutaneously once daily is ordered for a 70-kg client. A prefilled syringe of enoxaparin 120 mg/0.8 mL is available. How many milliliters should the nurse give?', note2: 'Expel the excess from the prefilled syringe before injecting.' });
  wtq({ kg: 25, mgkg: 0.1, conc: [4, 1], d: 2, diff: 2, stem: 'A 25-kg child after surgery is prescribed morphine 0.1 mg/kg IV every 4 hours PRN severe pain. Morphine 4 mg/mL is available. How many milliliters should the nurse give?', note2: 'Assess respiratory rate and sedation level before and after each dose.' });
  wtq({ kg: 18, mgkg: 50, d: 0, stem: 'Ceftriaxone 50 mg/kg IV once daily is ordered for an 18-kg child. How many milligrams should the child receive?' });
  wtq({ kg: 14, mgkg: 0.6, conc: [1, 1], d: 1, diff: 2, stem: 'A 14-kg child with croup is prescribed dexamethasone 0.6 mg/kg PO once. Dexamethasone oral solution 1 mg/mL is available. How many milliliters should the nurse give?' });
  wtq({ kg: 20, mgkg: 0.15, conc: [2, 1], d: 1, diff: 2, stem: 'Ondansetron 0.15 mg/kg IV is ordered for a 20-kg child with vomiting. Ondansetron 2 mg/mL is available. How many milliliters should the nurse give?' });
  wtq({ kg: 70, mgkg: 1, u: 'mcg', conc: [50, 1], d: 1, diff: 2, stem: 'Fentanyl 1 mcg/kg IV is ordered before a bedside procedure for a 70-kg client. Fentanyl 50 mcg/mL is available. How many milliliters should the nurse give?', note2: 'Have naloxone and airway equipment ready when giving IV opioids for procedures.' });
  wtq({ lb: 44, mgkg: 15, d: 0, stem: 'A child weighs 44 lb. Acetaminophen 15 mg/kg PO every 6 hours PRN is ordered. How many milligrams should the nurse give per dose?' });
  wtq({ lb: 33, mgkg: 10, conc: [100, 5], d: 1, diff: 3, stem: 'A child weighs 33 lb. Ibuprofen 10 mg/kg PO every 8 hours PRN pain is ordered, and ibuprofen suspension 100 mg/5 mL is available. How many milliliters should the nurse give?' });
  wtq({ lb: 50, roundKg: true, mgkgday: 45, div: 2, d: 0, diff: 3, stem: 'A child weighs 50 lb. Amoxicillin 45 mg/kg/day PO divided every 12 hours is ordered. Convert the weight to kilograms and round it to the nearest tenth before calculating. How many milligrams should the child receive per dose?' });
  calc('wt', {
    stem: 'The drug reference lists a safe range for amoxicillin of 20–40 mg/kg/day divided every 8 hours. A child weighs 12 kg. What is the maximum safe daily dose?', unit: 'mg/day', d: 0, raw: 40 * 12, cjmm: 'Analyze Cues', nums: [12],
    steps: ['Maximum: 40 mg/kg/day × 12 kg = 480 mg/day.'],
    why: 'Multiply the top of the range by the weight: 40 × 12 = 480 mg/day. The minimum would be 20 × 12 = 240 mg/day. An ordered daily total outside 240–480 mg should be held and clarified.',
    take: 'Safe range = low and high mg/kg × kg. Compare the ordered daily total to it.', hc: HINT.wt[0], hs: 'Use the upper number of the range for the maximum.',
  });
  calc('wt', {
    stem: 'Ceftriaxone has a safe range of 50–75 mg/kg/day. A child weighs 22 kg. What is the minimum safe daily dose?', unit: 'mg/day', d: 0, raw: 50 * 22, cjmm: 'Analyze Cues', nums: [22],
    steps: ['Minimum: 50 mg/kg/day × 22 kg = 1,100 mg/day.'],
    why: '50 × 22 = 1,100 mg/day is the minimum and 75 × 22 = 1,650 mg/day is the maximum. Doses below the range may not treat the infection, so an order below the minimum also needs clarification.',
    take: 'Underdosing is also unsafe: compare orders to both ends of the range.', hc: HINT.wt[0], hs: 'Use the lower number of the range for the minimum.',
  });
  calc('wt', {
    stem: 'The maximum daily dose of acetaminophen for a child is 75 mg/kg/day. A child weighs 16 kg. What is the maximum amount the child may receive in 24 hours from all sources?', unit: 'mg/day', d: 0, raw: 75 * 16, cjmm: 'Analyze Cues', nums: [16, 75],
    steps: ['75 mg/kg/day × 16 kg = 1,200 mg/day.'],
    why: '75 × 16 = 1,200 mg in 24 hours. Count acetaminophen in combination cold medicines too; overdose causes liver injury.',
    take: 'Maximum daily dose = mg/kg/day limit × kg, counting every source.', hc: HINT.wt[0], hs: 'Multiply the daily limit by the weight in kg.',
  });
  calc('wt', {
    stem: 'A client is 160 cm tall and weighs 64 kg. Using the formula BSA (m²) = √(height in cm × weight in kg ÷ 3,600), what is the client’s body surface area?', unit: 'm²', d: 2, raw: Math.sqrt((160 * 64) / 3600), diff: 2, nums: [160, 64],
    steps: ['160 × 64 = 10,240.', '10,240 ÷ 3,600 = ' + n(R(10240 / 3600, 4)) + '.', '√' + n(R(10240 / 3600, 4)) + ' = ' + n(R(Math.sqrt(10240 / 3600), 4)) + ' m².'],
    why: 'Multiply height (cm) by weight (kg), divide by 3,600, then take the square root: √2.8444 = 1.6865, which rounds to 1.69 m². BSA is used for chemotherapy and some pediatric doses.',
    take: 'BSA (m²) = √(cm × kg ÷ 3,600).', hc: 'Multiply, divide by 3,600, then square root.', hs: 'Do the square root last.',
  });
  calc('wt', {
    stem: 'A child is 100 cm tall and weighs 16 kg. Using BSA (m²) = √(height in cm × weight in kg ÷ 3,600), what is the child’s body surface area?', unit: 'm²', d: 2, raw: Math.sqrt((100 * 16) / 3600), diff: 2, nums: [100, 16],
    steps: ['100 × 16 = 1,600.', '1,600 ÷ 3,600 = ' + n(R(1600 / 3600, 4)) + '.', '√' + n(R(1600 / 3600, 4)) + ' = ' + n(R(Math.sqrt(1600 / 3600), 4)) + ' m².'],
    why: '100 × 16 = 1,600; ÷ 3,600 = 0.4444; the square root is 0.6667, which rounds to 0.67 m².',
    take: 'BSA (m²) = √(cm × kg ÷ 3,600).', hc: 'Multiply, divide by 3,600, then square root.', hs: 'A child’s BSA is usually well under 1 m².',
  });
  calc('wt', {
    stem: 'A client’s body surface area is 1.8 m². A drug is ordered at 75 mg/m² IV. How many milligrams should the client receive?', unit: 'mg', d: 0, raw: 75 * 1.8, nums: [1.8, 75],
    steps: ['75 mg/m² × 1.8 m² = 135 mg.'],
    why: 'Multiply the dose per m² by the BSA: 75 × 1.8 = 135 mg. BSA-based drugs (often chemotherapy) are high-alert and need an independent double check.',
    take: 'BSA dose = mg/m² × m².', hc: 'Multiply the dose per square meter by the BSA.', hs: 'Treat m² like kg in a weight-based dose.',
  });
  const safe = [
    {
      stem: 'A 12-kg child is prescribed amoxicillin 250 mg PO every 8 hours. The drug reference lists 20–40 mg/kg/day divided every 8 hours. What should the nurse do?',
      options: ['Give the dose; it is within the safe range', 'Hold the dose and contact the prescriber because the daily total exceeds the safe range', 'Give the dose and monitor for diarrhea', 'Give half the dose, which falls within the range'], answer: 1,
      rats: ['Incorrect. 250 mg × 3 = 750 mg/day, which is above the maximum of 480 mg/day (40 × 12).', 'Correct. The safe range is 240–480 mg/day; the order totals 750 mg/day, so it must be clarified before giving.', 'Incorrect. Monitoring does not make an overdose safe; the order must be clarified first.', 'Incorrect. The nurse cannot change the dose without a new order.'],
      why: 'Safe range: 20 × 12 = 240 to 40 × 12 = 480 mg/day. Ordered: 250 mg × 3 doses = 750 mg/day, which is too high. Hold and clarify.',
    },
    {
      stem: 'An 18-kg child is prescribed cephalexin 125 mg PO every 6 hours. The reference range is 25–50 mg/kg/day divided every 6 hours. What should the nurse conclude?',
      options: ['The dose is too low and must be clarified', 'The dose is too high and must be clarified', 'The dose is within the safe range and can be given', 'The dose cannot be judged without the child’s height'], answer: 2,
      rats: ['Incorrect. 125 × 4 = 500 mg/day, which is above the 450 mg/day minimum.', 'Incorrect. 500 mg/day is below the 900 mg/day maximum.', 'Correct. Safe range is 450–900 mg/day (25 × 18 to 50 × 18), and 125 mg × 4 = 500 mg/day falls inside it.', 'Incorrect. This drug is dosed by weight, not body surface area.'],
      why: 'Range: 25 × 18 = 450 to 50 × 18 = 900 mg/day. Ordered: 125 × 4 = 500 mg/day, within range. The dose is safe to give.',
    },
    {
      stem: 'A 20-kg child is prescribed acetaminophen 160 mg PO every 6 hours PRN fever. The reference dose is 10–15 mg/kg per dose. What should the nurse do?',
      options: ['Give the dose, since lower doses are always safer', 'Give 2 doses at once to reach the therapeutic range', 'Contact the prescriber because the dose is below the therapeutic range', 'Hold the dose because it exceeds the maximum'], answer: 2,
      rats: ['Incorrect. A dose below the range may not control the fever, and the order should be clarified.', 'Incorrect. The nurse cannot change the dose without an order.', 'Correct. The per-dose range is 200–300 mg (10 × 20 to 15 × 20); 160 mg is below it, so it is likely to be ineffective.', 'Incorrect. 160 mg is below, not above, the 300 mg maximum.'],
      why: 'Per-dose range: 10 × 20 = 200 mg to 15 × 20 = 300 mg. The order of 160 mg is below the range. Underdosing is also a safety issue, so clarify.',
    },
    {
      stem: 'A 30-kg child is prescribed morphine 2 mg IV every 4 hours PRN pain. The reference dose is 0.05–0.1 mg/kg per dose. What should the nurse conclude?',
      options: ['The dose is within the safe range', 'The dose is above the safe range', 'The dose is below the safe range', 'The range cannot be used because morphine is not weight-based in children'], answer: 0,
      rats: ['Correct. The range is 1.5–3 mg per dose (0.05 × 30 to 0.1 × 30), and 2 mg falls inside it.', 'Incorrect. 2 mg is less than the 3 mg maximum.', 'Incorrect. 2 mg is more than the 1.5 mg minimum.', 'Incorrect. Pediatric opioid doses are calculated by weight.'],
      why: 'Range: 0.05 × 30 = 1.5 mg to 0.1 × 30 = 3 mg per dose. 2 mg is within range; still assess respiratory rate and sedation before and after.',
    },
    {
      stem: 'A child weighs 44 lb. For an order of acetaminophen 15 mg/kg, a nurse calculates a dose of 660 mg. What error did the nurse make?',
      options: ['Divided by 2.2 instead of multiplying', 'Used the weight in pounds instead of kilograms', 'Used a per-day dose instead of a per-dose dose', 'Rounded the weight before calculating'], answer: 1,
      rats: ['Incorrect. Dividing 44 by 2.2 is the correct conversion (20 kg).', 'Correct. 15 × 44 = 660, so the nurse used pounds. The correct dose is 15 × 20 kg = 300 mg, less than half.', 'Incorrect. The order is per dose, and 660 mg does not come from a daily-dose error.', 'Incorrect. 44 lb converts exactly to 20 kg, so rounding is not the issue.'],
      why: 'Using pounds instead of kilograms inflates a weight-based dose 2.2 times. 44 lb = 20 kg, so the dose is 15 × 20 = 300 mg.',
    },
  ];
  for (const s of safe) mcq('wt', { ...s, take: 'Calculate the safe range for the weight, compare, and clarify anything outside it — too high or too low.', hc: 'Multiply each end of the reference range by the weight in kg, then compare with the order.', hs: 'Check per dose versus per day before comparing.', cjmm: 'Analyze Cues', focus: 'Pharmacology' });

  /* ================= IV pump (mL/hr) ================= */
  function mlhr(o) {
    const mins = o.min ?? o.hr * 60;
    const raw = (o.vol / mins) * 60;
    const steps = o.min !== undefined
      ? ['The time is given in minutes, so divide by minutes: ' + n(o.vol) + ' mL ÷ ' + n(o.min) + ' min = ' + n(R(o.vol / o.min, 4)) + ' mL/min.', 'Per hour: ' + n(R(o.vol / o.min, 4)) + ' mL/min × 60 = ' + n(R(raw, 4)) + ' mL/hr.']
      : ['mL/hr = total volume ÷ total hours: ' + n(o.vol) + ' mL ÷ ' + n(o.hr) + ' hr = ' + n(R(raw, 4)) + ' mL/hr.'];
    calc('pump', {
      ...o, raw, steps: o.pre ? [...o.pre, ...steps] : steps, unit: 'mL/hr', nums: o.nums || [o.vol, o.min ?? o.hr],
      hc: HINT.mlhr[0], hs: HINT.mlhr[1],
      why: (o.whyPre || '') + steps.join(' ') + ' ' + (o.note2 || 'The pump is programmed in mL/hr.'),
      take: o.take || 'mL/hr = mL ÷ hours (or mL ÷ minutes × 60).',
    });
  }
  mlhr({ vol: 1000, hr: 8, stem: 'The prescriber orders 0.9% sodium chloride 1,000 mL IV over 8 hours. At what rate should the nurse set the infusion pump?' });
  mlhr({ vol: 1000, hr: 10, stem: 'D5W 1,000 mL IV over 10 hours is ordered. At what rate should the nurse program the pump?' });
  mlhr({ vol: 500, hr: 4, stem: 'Lactated Ringer’s 500 mL IV over 4 hours is ordered after surgery. What pump rate should the nurse set?' });
  mlhr({ vol: 1000, hr: 6, d: 1, stem: 'A client with dehydration is prescribed 0.9% sodium chloride 1,000 mL IV over 6 hours. What rate should the nurse program on the pump?' });
  mlhr({ vol: 1200, hr: 10, stem: 'D5 ½NS 1,200 mL IV over 10 hours is ordered. At what rate should the pump be set?' });
  mlhr({ vol: 2000, hr: 24, stem: 'The prescriber orders 2,000 mL of D5W IV over 24 hours. At what rate should the nurse set the pump?' });
  mlhr({ vol: 3000, hr: 24, ref: HANDOUT + '5 (pump version)', diff: 2, nums: [1000, 2000, 24], pre: ['Total volume: 1,000 mL + 2,000 mL = 3,000 mL.'], whyPre: 'Add the two bags first: 3,000 mL. ', stem: 'Order: NS 1,000 mL followed by D5W 2,000 mL IV to run over 24 hours on an infusion pump. At what rate should the nurse set the pump?' });
  mlhr({ vol: 200, hr: 24, d: 1, ref: HANDOUT + '4 (pump version)', stem: 'Order: NS 200 mL IV over 24 hours to keep the vein open, on an infusion pump. What rate should the nurse program?' });
  mlhr({ vol: 100, min: 30, ref: HANDOUT + '10 (pump version)', stem: 'Order: cefazolin 1 g in 100 mL D5W IV piggyback over 30 minutes. The piggyback will run on an electronic infusion pump. At what rate should the nurse program the pump?', note2: 'Electronic pumps are always programmed in mL/hr; gtt/min is only for gravity tubing.' });
  mlhr({ vol: 50, min: 20, ref: HANDOUT + '11 (pump version)', stem: 'Cefotetan 500 mg in 50 mL NS IV piggyback is to infuse over 20 minutes by pump. At what rate should the nurse set the pump?' });
  mlhr({ vol: 50, min: 30, stem: 'Piperacillin-tazobactam 3.375 g in 50 mL IV piggyback over 30 minutes is ordered. At what rate should the nurse program the pump?' });
  mlhr({ vol: 100, min: 45, d: 1, ref: HANDOUT + '16 (pump version)', stem: 'Ampicillin 500 mg in 100 mL NS IV piggyback over 45 minutes is ordered, to run on a pump. What rate should the nurse program?' });
  mlhr({ vol: 250, hr: 2, stem: 'Vancomycin 1,000 mg in 250 mL NS IV over 2 hours is ordered. At what rate should the nurse set the pump?', note2: 'Vancomycin is infused no faster than 10 mg/min (and over at least 60 minutes) to prevent vancomycin infusion reaction (flushing, itching, low blood pressure).' });
  mlhr({ vol: 100, hr: 1, stem: 'Metronidazole 500 mg in 100 mL IV over 60 minutes is ordered. What pump rate should the nurse set?' });
  mlhr({ vol: 150, min: 90, stem: 'Levofloxacin 750 mg in 150 mL D5W IV over 90 minutes is ordered. At what rate should the nurse program the pump?' });
  mlhr({ vol: 100, hr: 1, stem: 'Potassium chloride 10 mEq in 100 mL IV over 1 hour is ordered through a peripheral IV. At what rate should the nurse set the pump?', note2: 'This gives 10 mEq/hr, the usual peripheral maximum. Potassium must always run on a pump.' });
  mlhr({
    vol: 100, hr: 2, diff: 2, cjmm: 'Generate Solutions', nums: [20, 100, 10],
    pre: ['Minimum time at 10 mEq/hr: 20 mEq ÷ 10 mEq/hr = 2 hr.'], whyPre: 'First find the shortest safe time: 20 mEq at no more than 10 mEq/hr takes at least 2 hours. ',
    stem: 'Potassium chloride 20 mEq in 100 mL is ordered through a peripheral IV. Facility policy limits peripheral potassium to 10 mEq/hr. What is the fastest rate the nurse may set on the pump?',
  });
  mlhr({ vol: 50, hr: 2, stem: 'Magnesium sulfate 2 g in 50 mL IV over 2 hours is ordered for a magnesium level of 1.3 mg/dL. At what rate should the nurse set the pump?' });
  mlhr({
    vol: 600, hr: 4, diff: 3, cjmm: 'Generate Solutions', nums: [1000, 8, 600],
    pre: ['Hours left: 8 − 4 = 4 hr.'], whyPre: 'Use only what is left: 600 mL over the remaining 4 hours. ',
    stem: 'At 0800, 1,000 mL of NS was started to infuse over 8 hours. At 1200 the nurse finds 600 mL still in the bag. The prescriber says to finish the infusion on time, and policy allows the change. At what rate should the nurse reset the pump?',
    note2: 'Before speeding up any infusion, assess the client (lung sounds, edema, vital signs) and follow policy; many facilities limit rate changes to about 25% without a new order.',
  });
  mlhr({
    vol: 300, hr: 4, diff: 3, cjmm: 'Generate Solutions', nums: [1000, 10, 300, 6],
    pre: ['Hours left: 10 − 6 = 4 hr.'], whyPre: 'This IV is ahead of schedule. Spread the remaining 300 mL over the remaining 4 hours. ',
    stem: 'A 1,000-mL bag of LR was ordered over 10 hours. After 6 hours, only 300 mL remain. The client’s lungs are clear, and the prescriber agrees to finish on schedule. At what rate should the nurse reset the pump?',
    note2: 'An IV running ahead is a fluid overload risk: assess lung sounds and oxygen saturation.',
  });
  mlhr({ vol: 280, min: 105, diff: 2, nums: [280, 105], stem: 'A unit of packed red blood cells was started slowly for the first 15 minutes with no reaction. 280 mL remain, and the transfusion must finish in the next 105 minutes. At what rate should the nurse set the pump?', note2: 'Stay with the client for the first 15 minutes, and complete the transfusion within 4 hours of leaving the blood bank.' });
  mlhr({ vol: 1800, hr: 24, stem: 'Parenteral nutrition 1,800 mL over 24 hours is ordered. At what rate should the nurse program the pump?', note2: 'Never speed up parenteral nutrition to “catch up”; it can cause hyperglycemia.' });
  mlhr({ vol: 500, min: 30, stem: 'A client with sepsis has a prescribed fluid bolus of 500 mL NS IV over 30 minutes. At what rate should the nurse set the pump?', note2: 'During a bolus, watch for crackles and dyspnea.' });
  mlhr({ vol: 100, min: 15, stem: 'Acetaminophen 1,000 mg in 100 mL IV over 15 minutes is ordered. At what rate should the nurse program the pump?' });
  mcq('pump', {
    stem: 'Cefazolin 1 g in 100 mL is ordered IV piggyback over 30 minutes. The secondary infusion will run on an electronic infusion pump. How should the nurse program the pump?',
    options: ['200 mL/hr', '67 gtt/min', '100 mL/hr', '50 mL/hr'], answer: 0,
    rats: ['Correct. 100 mL ÷ 30 min × 60 = 200 mL/hr. Pumps are programmed in mL/hr.', 'Incorrect. 67 gtt/min is the gravity rate with 20 gtt/mL tubing; pumps are not set in drops per minute.', 'Incorrect. 100 mL/hr would take 60 minutes, twice as long as ordered.', 'Incorrect. 50 mL/hr would take 2 hours.'],
    why: 'For a piggyback under an hour, divide mL by minutes and multiply by 60: 100 ÷ 30 × 60 = 200 mL/hr. Drops per minute apply only to gravity tubing.',
    take: 'Pump → mL/hr. Gravity → gtt/min.', hc: HINT.mlhr[0], hs: 'Check the unit in each option: what unit does a pump use?',
    cjmm: 'Take Action', focus: 'Nursing Interventions',
  });
  mcq('pump', {
    stem: 'A 1,000-mL IV ordered over 8 hours is 300 mL behind schedule at midshift. What should the nurse do first?', priority: true,
    options: ['Increase the rate enough to infuse the missed 300 mL in the next hour', 'Assess the client and the IV site, then follow policy about adjusting the rate', 'Leave the rate as is and document that the IV is behind', 'Open the roller clamp fully to run the missed volume as a bolus'], answer: 1,
    rats: ['Incorrect. Running a large “catch-up” volume quickly can cause fluid overload, especially in older adults or clients with heart or kidney disease.', 'Correct. First find out why the IV is behind (positional catheter, infiltration, pump hold) and how the client is tolerating fluids; then recalculate within policy or call the prescriber.', 'Incorrect. Documenting without acting leaves the client underhydrated and does not fix the cause.', 'Incorrect. A free-flowing bolus is never an acceptable way to catch up.'],
    why: 'A behind-schedule IV needs assessment before any rate change: check the client (lung sounds, edema, vital signs) and the site and tubing. Then recalculate the remaining volume over the remaining time within policy (often ≤25% change) or get an order.',
    take: 'Behind schedule? Assess first, then recalculate remaining mL ÷ remaining hours within policy.', hc: 'What could go wrong if the nurse speeds up the IV without checking?', hs: 'For “first,” assessment comes before intervention.',
    cjmm: 'Prioritize Hypotheses', focus: 'Prioritization', cn: 'Physiological Integrity: Reduction of Risk Potential',
  });

  /* ================= Gravity (gtt/min) ================= */
  function gtt(o) {
    const mins = o.min ?? o.hr * 60;
    const raw = (o.vol * o.df) / mins;
    const steps = [];
    if (o.min === undefined) steps.push('Time in minutes: ' + n(o.hr) + ' hr × 60 = ' + n(mins) + ' min.');
    steps.push('gtt/min = ' + n(o.vol) + ' mL × ' + n(o.df) + ' gtt/mL ÷ ' + n(mins) + ' min = ' + n(R(raw, 4)) + ' gtt/min.');
    calc('grav', {
      ...o, raw, steps: o.pre ? [...o.pre, ...steps] : steps, unit: 'gtt/min', d: 0, nums: o.nums || [o.vol, o.df],
      hc: HINT.gtt[0], hs: HINT.gtt[1],
      why: (o.whyPre || '') + steps.join(' ') + ' Drops cannot be split, so round to the nearest whole drop (0.5 or more rounds up): ' + n(R(raw, 0)) + ' gtt/min. ' + (o.note2 || ''),
      take: o.take || 'gtt/min = mL × drop factor ÷ minutes, rounded to a whole drop.',
    });
  }
  gtt({ vol: 100, hr: 1, df: 10, ref: HANDOUT + '1', stem: 'Order: ampicillin 500 mg dissolved in 100 mL NS IV to run over 1 hour by gravity. Drop factor: 10 gtt/mL. What is the flow rate in drops per minute?' });
  gtt({ vol: 1000, hr: 24, df: 60, ref: HANDOUT + '2', stem: 'Order: D5W 1,000 mL IV over 24 hours. Drop factor: 60 gtt/mL. What is the flow rate in drops per minute?', note2: 'On microdrip tubing (60 gtt/mL), gtt/min equals mL/hr.' });
  gtt({ vol: 1500, hr: 12, df: 20, ref: HANDOUT + '3', stem: 'Order: D5LR 1,500 mL IV to run over 12 hours. Drop factor: 20 gtt/mL. What is the flow rate in drops per minute?' });
  gtt({ vol: 200, hr: 24, df: 60, ref: HANDOUT + '4', stem: 'Order: NS 200 mL IV over 24 hours. Drop factor: 60 gtt/mL. What is the flow rate in drops per minute?' });
  gtt({ vol: 3000, hr: 24, df: 15, ref: HANDOUT + '5', diff: 2, nums: [1000, 2000, 15], pre: ['Total volume: 1,000 + 2,000 = 3,000 mL.'], whyPre: 'Add both bags (3,000 mL) because they run back to back over the same 24 hours. ', stem: 'Order: NS 1,000 mL followed by D5W 2,000 mL IV to run over 24 hours. Drop factor: 15 gtt/mL. What is the flow rate in drops per minute?' });
  gtt({ vol: 125, hr: 1, df: 20, ref: HANDOUT + '6', diff: 2, nums: [125, 20], pre: ['The order already gives the hourly rate, so use 125 mL over 60 minutes. The total volume (2.5 L) does not change the rate.'], whyPre: 'The rate is already set at 125 mL/hr, so use 125 mL in 60 minutes; the total volume (2.5 L) is a distractor. ', stem: 'Order: NS 2.5 L IV to infuse at 125 mL/hr by gravity. Drop factor: 20 gtt/mL. What is the flow rate in drops per minute?' });
  gtt({ vol: 20, hr: 1, df: 60, ref: HANDOUT + '9', stem: 'Order: NS 120 mL IV to run at 20 mL/hr. Drop factor: 60 gtt/mL. What is the flow rate in drops per minute?', nums: [120, 20, 60], note2: 'With microdrip tubing, gtt/min is the same number as mL/hr.' });
  gtt({ vol: 100, min: 30, df: 20, ref: HANDOUT + '10', stem: 'Order: cefazolin 1 g in 100 mL D5W IV piggyback over 30 minutes, infusing by gravity. The drop factor is 20 gtt/mL. How many drops per minute should the nurse count?' });
  gtt({ vol: 50, min: 20, df: 10, ref: HANDOUT + '11', stem: 'IV piggyback: cefotetan 500 mg in 50 mL NS to infuse by gravity over 20 minutes. Drop factor: 10 gtt/mL. What is the flow rate in drops per minute?' });
  gtt({ vol: 100, min: 30, df: 60, ref: HANDOUT + '12', diff: 2, stem: 'IV piggyback: piperacillin-tazobactam 3.375 g in 100 mL D5W to infuse by gravity over 30 minutes. Drop factor: 60 gtt/mL. What is the flow rate in drops per minute?', note2: 'In practice, 200 gtt/min cannot be counted reliably and microdrip tubing is meant for slow rates; this piggyback belongs on a pump (200 mL/hr).' });
  gtt({ vol: 125, hr: 1, df: 10, ref: HANDOUT + '14', stem: 'Order: D5W 1,000 mL IV at 125 mL/hr by gravity. Drop factor: 10 gtt/mL. What is the flow rate in drops per minute?', nums: [125, 10] });
  gtt({ vol: 150, hr: 1, df: 15, ref: HANDOUT + '15', stem: 'Order: LR 1,000 mL IV at 150 mL/hr by gravity. Drop factor: 15 gtt/mL. What is the flow rate in drops per minute?', nums: [150, 15] });
  gtt({ vol: 100, min: 45, df: 20, ref: HANDOUT + '16', stem: 'IV piggyback: ampicillin 500 mg in 100 mL NS to infuse over 45 minutes by gravity. Drop factor: 20 gtt/mL. What is the flow rate in drops per minute?' });
  gtt({ vol: 1000, hr: 8, df: 15, stem: 'NS 1,000 mL IV over 8 hours is ordered. The gravity tubing delivers 15 gtt/mL. How many drops per minute should the nurse set?' });
  gtt({ vol: 500, hr: 5, df: 20, stem: 'LR 500 mL IV over 5 hours is ordered. The drop factor is 20 gtt/mL. What is the flow rate in drops per minute?' });
  gtt({ vol: 250, hr: 3, df: 15, stem: 'D5W 250 mL IV over 3 hours is ordered by gravity. Drop factor: 15 gtt/mL. What is the flow rate in drops per minute?' });
  gtt({ vol: 100, hr: 1, df: 15, stem: 'A client’s IV is ordered at 100 mL/hr by gravity with 15 gtt/mL tubing. What is the flow rate in drops per minute?', nums: [100, 15] });
  gtt({ vol: 75, hr: 1, df: 60, stem: 'No pump is available, so an older adult’s IV ordered at 75 mL/hr is hung by gravity with microdrip tubing (60 gtt/mL). What is the flow rate in drops per minute?', nums: [75, 60] });
  gtt({ vol: 300, hr: 2, df: 10, stem: 'A unit of packed red blood cells (300 mL) is to infuse by gravity over 2 hours through blood tubing with a drop factor of 10 gtt/mL. What is the flow rate in drops per minute?', note2: 'Blood tubing has a filter and is usually 10 gtt/mL.' });
  gtt({ vol: 100, min: 20, df: 15, stem: 'An IV piggyback of 100 mL is to infuse over 20 minutes by gravity. The drop factor is 15 gtt/mL. What is the flow rate in drops per minute?' });
  gtt({ vol: 1000, hr: 12, df: 20, stem: 'D5 ½NS 1,000 mL IV over 12 hours is ordered by gravity. Drop factor: 20 gtt/mL. What is the flow rate in drops per minute?' });
  gtt({ vol: 500, hr: 6, df: 60, stem: 'No pump is available. NS 500 mL IV over 6 hours is ordered for an older adult, using microdrip tubing (60 gtt/mL). What is the flow rate in drops per minute?' });
  gtt({ vol: 50, min: 15, df: 10, stem: 'An IV piggyback of 50 mL is to run over 15 minutes. The drop factor is 10 gtt/mL. What is the flow rate in drops per minute?' });
  calc('grav', {
    stem: 'The nurse counts a gravity IV at 25 gtt/min. The tubing drop factor is 15 gtt/mL. At how many mL/hr is the IV infusing?', unit: 'mL/hr', d: 0, raw: (25 / 15) * 60, diff: 2, cjmm: 'Evaluate Outcomes', nums: [25, 15],
    steps: ['mL/min = 25 gtt/min ÷ 15 gtt/mL = ' + n(R(25 / 15, 4)) + ' mL/min.', 'mL/hr = ' + n(R(25 / 15, 4)) + ' × 60 = 100 mL/hr.'],
    why: 'Work the formula backward: drops ÷ drop factor gives mL per minute, and × 60 gives mL per hour. 25 ÷ 15 × 60 = 100 mL/hr. Compare it with the ordered rate.',
    take: 'mL/hr = gtt/min ÷ drop factor × 60.', hc: 'Divide drops by the drop factor, then multiply by 60.', hs: 'Reverse the gtt/min formula.',
  });
  calc('grav', {
    stem: 'A gravity IV is dripping at 21 gtt/min with 10 gtt/mL tubing. At how many mL/hr is the IV infusing?', unit: 'mL/hr', d: 0, raw: (21 / 10) * 60, diff: 2, cjmm: 'Evaluate Outcomes', nums: [21, 10],
    steps: ['mL/min = 21 ÷ 10 = 2.1 mL/min.', 'mL/hr = 2.1 × 60 = 126 mL/hr.'],
    why: '21 ÷ 10 × 60 = 126 mL/hr. An order of 125 mL/hr rounds to 21 gtt/min on this tubing, so 126 mL/hr is the expected small rounding difference.',
    take: 'mL/hr = gtt/min ÷ drop factor × 60.', hc: 'Divide drops by the drop factor, then multiply by 60.', hs: 'Reverse the gtt/min formula.',
  });
  calc('grav', {
    stem: 'The nurse counts 8 drops falling in the drip chamber in 15 seconds. What is the flow rate in drops per minute?', unit: 'gtt/min', d: 0, raw: 8 * 4, cjmm: 'Recognize Cues',
    steps: ['15 seconds is one-quarter of a minute.', '8 drops × 4 = 32 gtt/min.'],
    why: 'Counting for 15 seconds and multiplying by 4 gives drops per minute: 8 × 4 = 32 gtt/min. Counting for a full minute is more accurate for slow rates.',
    take: 'Drops in 15 seconds × 4 = gtt/min.', hc: 'How many 15-second periods are in a minute?', hs: 'Scale the count up to a full minute.',
  });
  mcq('grav', {
    stem: 'An infant needs IV fluids at 12 mL/hr, and no pump is available yet. Which tubing should the nurse choose?',
    options: ['Microdrip tubing, 60 gtt/mL', 'Macrodrip tubing, 10 gtt/mL', 'Macrodrip tubing, 15 gtt/mL', 'Blood administration tubing, 10 gtt/mL'], answer: 0,
    rats: ['Correct. Microdrip tubing gives small drops, so 12 mL/hr = 12 gtt/min, which can be counted and controlled.', 'Incorrect. At 10 gtt/mL, 12 mL/hr is only 2 gtt/min, too slow to regulate accurately.', 'Incorrect. At 15 gtt/mL, 12 mL/hr is 3 gtt/min, too slow to regulate accurately.', 'Incorrect. Blood tubing is for blood products and gives large drops.'],
    why: 'Microdrip (60 gtt/mL) is used for small volumes and slow rates, such as for infants and clients at risk for fluid overload. Macrodrip is for faster rates. Infants should be moved to a pump as soon as possible.',
    take: 'Slow rate or small client → microdrip (60 gtt/mL). gtt/min = mL/hr on microdrip.', hc: 'Calculate gtt/min with each drop factor. Which can be counted?', hs: 'Pick the tubing that makes the drop rate measurable.',
    cjmm: 'Generate Solutions', focus: 'Nursing Interventions',
  });
  mcq('grav', {
    stem: 'NS 1,000 mL over 8 hours is infusing by gravity with 15 gtt/mL tubing. The nurse counts 45 gtt/min. Which action is best?',
    options: ['Leave the rate, since a faster rate will finish the infusion sooner', 'Slow the rate to 31 gtt/min and assess the client for signs of fluid overload', 'Stop the infusion until the prescriber returns the call', 'Recalculate using 60 gtt/mL, since the count may be from microdrip tubing'], answer: 1,
    rats: ['Incorrect. Running faster than ordered risks fluid overload and breaks the order.', 'Correct. The ordered rate is 1,000 × 15 ÷ 480 = 31 gtt/min. Correct it and check lung sounds, breathing, and edema.', 'Incorrect. Stopping a needed IV is unnecessary; correcting the rate fixes the problem.', 'Incorrect. The tubing drop factor is printed on the package; it is 15 gtt/mL here.'],
    why: 'The correct rate is 1,000 mL × 15 gtt/mL ÷ 480 min = 31.25, or 31 gtt/min. The IV is running about 45% too fast, so adjust the roller clamp and assess for fluid overload.',
    take: 'Gravity IVs drift: recount, correct to the calculated rate, and assess the client.', hc: 'Calculate the ordered gtt/min and compare.', hs: 'Correct the problem and assess its effect on the client.',
    cjmm: 'Take Action', focus: 'Nursing Interventions', cn: 'Physiological Integrity: Reduction of Risk Potential',
  });

  /* ================= Time, completion, volume ================= */
  function hrs(o) {
    const raw = o.vol / o.rate;
    calc('time', {
      ...o, raw, unit: 'hr', d: o.d ?? 1, nums: [o.vol, o.rate],
      steps: ['Infusion time = volume ÷ rate: ' + n(o.vol) + ' mL ÷ ' + n(o.rate) + ' mL/hr = ' + n(R(raw, 4)) + ' hr' + (hm(raw) !== n(R(raw, 4)) + ' hr' ? ' (' + hm(raw) + ')' : '') + '.'],
      hc: HINT.time[0], hs: HINT.time[1],
      why: 'Divide the volume by the hourly rate: ' + n(o.vol) + ' ÷ ' + n(o.rate) + ' = ' + n(R(raw, 4)) + ' hours' + (hm(raw) !== n(R(raw, 4)) + ' hr' ? ', or ' + hm(raw) : '') + '. ' + (o.note2 || ''),
      take: 'Hours = mL ÷ mL/hr.',
    });
  }
  function done(o) {
    const h = o.vol / o.rate;
    const end = toClock(clock(o.start) + h * 60);
    calc('time', {
      ...o, raw: end, format: 'time', unit: '', nums: [o.vol, o.rate],
      steps: ['Infusion time: ' + n(o.vol) + ' mL ÷ ' + n(o.rate) + ' mL/hr = ' + n(R(h, 4)) + ' hr' + (hm(h) !== n(R(h, 4)) + ' hr' ? ' = ' + hm(h) : '') + '.', 'Start ' + ft(o.start) + ' + ' + hm(h) + ' = <b>' + ft(end) + '</b>' + (clock(o.start) + h * 60 >= 1440 ? ' (the next day).' : '.')],
      hc: HINT.time[0], hs: HINT.time[1],
      why: 'First find how long it will run (' + hm(h) + '), then add that to the start time on the 24-hour clock: ' + ft(o.start) + ' + ' + hm(h) + ' = ' + ft(end) + (clock(o.start) + h * 60 >= 1440 ? ', the next day. Past 2400, subtract 24 hours.' : '.') + ' ' + (o.note2 || ''),
      take: 'Completion time = start time + (mL ÷ mL/hr), on the 24-hour clock.',
    });
  }
  hrs({ vol: 2000, rate: 125, d: 0, ref: HANDOUT + '7', stem: 'At 1530 the nurse starts D5W 2,000 mL IV at 125 mL/hr. How many hours will the infusion take?' });
  done({ vol: 2000, rate: 125, start: 1530, ref: HANDOUT + '7', diff: 2, stem: 'At 1530 the nurse starts D5W 2,000 mL IV at 125 mL/hr. At what time will the infusion be complete?' });
  calc('time', {
    stem: 'An IV of D5LR is infusing on an electronic pump at 125 mL/hr. What total volume will infuse in 24 hours?', unit: 'mL', d: 0, raw: 125 * 24, ref: HANDOUT + '8', nums: [125, 24],
    steps: ['Volume = rate × time: 125 mL/hr × 24 hr = 3,000 mL.'],
    why: 'Multiply the hourly rate by the number of hours: 125 × 24 = 3,000 mL in 24 hours.', take: 'Volume = mL/hr × hours.', hc: 'Rate × time = volume.', hs: 'Check the time period the question asks about.',
  });
  hrs({ vol: 120, rate: 20, d: 0, ref: HANDOUT + '9', stem: 'Order: NS 120 mL IV to run at 20 mL/hr. How many hours will this infusion take?' });
  hrs({ vol: 1000, rate: 125, d: 0, ref: HANDOUT + '13', stem: 'LR 1,000 mL IV is running at 125 mL/hr. How long will this IV last, in hours?' });
  done({ vol: 1000, rate: 60, start: 600, ref: HANDOUT + '17', diff: 2, stem: 'D5W 1,000 mL IV is to infuse at 60 mL/hr, beginning at 0600. At what time will the IV be complete?', note2: '1,000 ÷ 60 = 16.67 hr; 0.67 hr × 60 = 40 minutes.' });
  hrs({ vol: 1000, rate: 80, stem: 'A 1,000-mL bag of NS is infusing at 80 mL/hr. How many hours will the bag last?' });
  done({ vol: 1000, rate: 80, start: 900, diff: 2, stem: 'A 1,000-mL bag of NS is hung at 0900 and runs at 80 mL/hr. At what time will the bag be empty?' });
  hrs({ vol: 500, rate: 75, stem: 'A 500-mL bag of LR is infusing at 75 mL/hr. How many hours will it take to infuse?' });
  done({ vol: 500, rate: 75, start: 1415, diff: 2, stem: 'A 500-mL bag of LR is started at 1415 at 75 mL/hr. At what time will the infusion be complete?' });
  hrs({ vol: 1000, rate: 150, stem: 'NS 1,000 mL is infusing at 150 mL/hr. How many hours will the infusion take?' });
  done({ vol: 1000, rate: 100, start: 2200, diff: 2, stem: 'At 2200 the nurse hangs 1,000 mL of D5 ½NS to run at 100 mL/hr. At what time should the next bag be ready?' });
  done({ vol: 250, rate: 50, start: 2330, diff: 2, stem: 'A 250-mL IV is started at 2330 at 50 mL/hr. At what time will it finish?' });
  done({ vol: 350, rate: 100, start: 1400, diff: 2, stem: 'At 1400 the nurse notes that 350 mL remain in the IV bag, which is infusing at 100 mL/hr. At what time will the bag be empty?' });
  calc('time', {
    stem: 'An IV is infusing at 125 mL/hr. How many milliliters will the client receive during a 12-hour shift?', unit: 'mL', d: 0, raw: 125 * 12, nums: [125, 12],
    steps: ['125 mL/hr × 12 hr = 1,500 mL.'], why: 'Rate × time: 125 × 12 = 1,500 mL, recorded as IV intake for the shift.', take: 'Volume = mL/hr × hours.', hc: 'Rate × time = volume.', hs: 'Multiply by the hours in the shift.',
    cn: 'Physiological Integrity: Basic Care and Comfort', cjmm: 'Recognize Cues',
  });
  calc('time', {
    stem: 'A client’s IV has run at 83 mL/hr for an 8-hour shift. How many milliliters of IV fluid should the nurse record as intake?', unit: 'mL', d: 0, raw: 83 * 8, nums: [83, 8],
    steps: ['83 mL/hr × 8 hr = 664 mL.'], why: 'Rate × time: 83 × 8 = 664 mL.', take: 'Volume = mL/hr × hours.', hc: 'Rate × time = volume.', hs: 'Multiply by the hours in the shift.',
    cn: 'Physiological Integrity: Basic Care and Comfort', cjmm: 'Recognize Cues',
  });
  calc('time', {
    stem: 'At 0700 a new 1,000-mL bag of NS is started at 100 mL/hr. How many milliliters will have infused by 1130?', unit: 'mL', d: 0, raw: 100 * 4.5, diff: 2, nums: [1000, 100],
    steps: ['Elapsed time: 0700 to 1130 = 4 hr 30 min = 4.5 hr.', 'Volume infused: 100 mL/hr × 4.5 hr = 450 mL.'],
    why: 'Find the elapsed time (4.5 hours), then multiply by the rate: 100 × 4.5 = 450 mL.', take: 'Volume infused = rate × elapsed hours.', hc: 'How many hours from 0700 to 1130?', hs: '30 minutes is 0.5 hour.',
  });
  calc('time', {
    stem: 'At 0700 a new 1,000-mL bag of NS is started at 100 mL/hr. How many milliliters should remain in the bag at 1130?', unit: 'mL', d: 0, raw: 1000 - 100 * 4.5, diff: 2, cjmm: 'Evaluate Outcomes', nums: [1000, 100],
    steps: ['Elapsed time: 4.5 hr. Infused: 100 × 4.5 = 450 mL.', 'Remaining: 1,000 − 450 = 550 mL.'],
    why: 'Infused = 100 × 4.5 = 450 mL, so 1,000 − 450 = 550 mL should remain. If the bag shows much more or less, check the pump, tubing, and site.',
    take: 'Remaining = bag volume − (rate × elapsed hours).', hc: 'Find what has infused, then subtract from the bag.', hs: 'Compare expected and actual volumes to catch problems.',
  });
  calc('time', {
    stem: 'A 1,000-mL IV is running by gravity at 25 gtt/min with tubing that delivers 15 gtt/mL. How many hours will the bag last?', unit: 'hr', d: 0, raw: 1000 / ((25 / 15) * 60), diff: 3, nums: [1000, 25, 15],
    steps: ['mL/hr = 25 gtt/min ÷ 15 gtt/mL × 60 = 100 mL/hr.', 'Hours = 1,000 mL ÷ 100 mL/hr = 10 hr.'],
    why: 'Convert the drip rate to mL/hr first (25 ÷ 15 × 60 = 100 mL/hr), then divide the volume by the rate: 1,000 ÷ 100 = 10 hours.',
    take: 'From gtt/min: convert to mL/hr, then hours = mL ÷ mL/hr.', hc: 'Turn gtt/min into mL/hr first.', hs: 'Two steps: rate, then time.',
  });
  calc('time', {
    stem: 'A 50-mL IV piggyback is programmed at 100 mL/hr. How many minutes will it take to infuse?', unit: 'min', d: 0, raw: (50 / 100) * 60, nums: [50, 100],
    steps: ['Hours = 50 ÷ 100 = 0.5 hr.', 'Minutes = 0.5 × 60 = 30 min.'],
    why: '50 mL at 100 mL/hr takes 0.5 hour, which is 30 minutes.', take: 'Minutes = (mL ÷ mL/hr) × 60.', hc: HINT.time[0], hs: 'Convert the hours to minutes at the end.',
  });
  calc('time', {
    stem: 'A client receives a continuous IV at 75 mL/hr plus an IV piggyback of 50 mL every 6 hours (the piggybacks run in addition to the continuous infusion). What is the total IV intake in 24 hours?', unit: 'mL', d: 0, raw: 75 * 24 + 50 * 4, diff: 2, nums: [75, 50, 6],
    steps: ['Continuous: 75 mL/hr × 24 hr = 1,800 mL.', 'Piggybacks: every 6 hours = 4 doses; 4 × 50 mL = 200 mL.', 'Total: 1,800 + 200 = 2,000 mL.'],
    why: 'Add the continuous volume (75 × 24 = 1,800 mL) and the intermittent volume (4 × 50 = 200 mL) for 2,000 mL in 24 hours.',
    take: 'Total IV intake = continuous volume + all piggyback volumes.', hc: 'How many piggybacks run in 24 hours?', hs: 'Calculate each source, then add.',
    cn: 'Physiological Integrity: Basic Care and Comfort', cjmm: 'Recognize Cues',
  });

  /* ================= Dose-based infusions ================= */
  function drip(o) {
    // o.drug [amt, unit], o.vol, o.rate [amt, unit, per 'hr'|'min'], o.du dose unit; reverse if o.mlhr given
    const [A, au] = o.bag;
    const du = o.du;
    const concDu = toUX(A, au, du) / o.vol; // dose units per mL
    const perHr = o.per === 'min' ? o.dose * 60 : o.dose;
    const steps = [];
    if (au !== du) steps.push('Convert the bag to ' + du + ': ' + n(A) + ' ' + au + ' = ' + n(toUX(A, au, du)) + ' ' + du + '.');
    steps.push('Concentration: ' + n(toUX(A, au, du)) + ' ' + du + ' ÷ ' + n(o.vol) + ' mL = ' + n(R(concDu, 4)) + ' ' + du + '/mL.');
    let raw, unit;
    if (o.reverse) {
      const dosePerHr = o.mlhr * concDu;
      raw = o.per === 'min' ? dosePerHr / 60 : dosePerHr;
      unit = du + '/' + o.per;
      steps.push('Dose per hour: ' + n(o.mlhr) + ' mL/hr × ' + n(R(concDu, 4)) + ' ' + du + '/mL = ' + n(R(dosePerHr, 4)) + ' ' + du + '/hr.');
      if (o.per === 'min') steps.push('Per minute: ' + n(R(dosePerHr, 4)) + ' ÷ 60 = ' + n(R(raw, 4)) + ' ' + du + '/min.');
    } else {
      if (o.per === 'min') steps.push('Dose per hour: ' + n(o.dose) + ' ' + du + '/min × 60 = ' + n(perHr) + ' ' + du + '/hr.');
      raw = perHr / concDu;
      unit = 'mL/hr';
      steps.push('Rate: ' + n(perHr) + ' ' + du + '/hr ÷ ' + n(R(concDu, 4)) + ' ' + du + '/mL = ' + n(R(raw, 4)) + ' mL/hr.');
    }
    calc(o.k || 'dose', {
      ...o, raw, unit, steps, nums: o.reverse ? [A, o.vol, o.mlhr] : [A, o.vol, o.dose],
      hc: HINT.dose[0], hs: HINT.dose[1],
      why: steps.join(' ') + ' ' + (o.note2 || ''),
      take: o.take || (o.reverse ? 'Dose = mL/hr × concentration (÷ 60 for a per-minute dose).' : 'mL/hr = dose per hour ÷ concentration per mL.'),
    });
  }
  const convX = { g: 1e6, mg: 1e3, mcg: 1, units: 1, milliunits: 0.001 };
  function toUX(x, from, to) {
    if (from === to) return x;
    if (from === 'units' && to === 'milliunits') return x * 1000;
    return (x * convX[from]) / convX[to];
  }
  const HEP = 'Heparin is high-alert: verify with an independent double check, and follow the aPTT or anti-Xa protocol.';
  drip({ bag: [25000, 'units'], vol: 250, du: 'units', dose: 1000, per: 'hr', stem: 'A client is prescribed a heparin infusion at 1,000 units/hr. The bag contains heparin 25,000 units in 250 mL D5W. At what rate should the nurse set the pump?', note2: HEP });
  drip({ bag: [25000, 'units'], vol: 250, du: 'units', dose: 1200, per: 'hr', stem: 'The heparin protocol calls for an increase to 1,200 units/hr. The bag is heparin 25,000 units in 250 mL. What is the new pump rate?', note2: HEP });
  drip({ bag: [25000, 'units'], vol: 500, du: 'units', dose: 1100, per: 'hr', diff: 2, stem: 'Heparin 25,000 units in 500 mL D5W is to infuse at 1,100 units/hr. At what rate should the nurse program the pump?', note2: HEP });
  drip({ bag: [25000, 'units'], vol: 500, du: 'units', reverse: true, mlhr: 18, per: 'hr', diff: 2, cjmm: 'Evaluate Outcomes', stem: 'At the start of the shift the nurse finds a heparin infusion of 25,000 units in 500 mL running at 18 mL/hr. How many units per hour is the client receiving?', note2: 'Compare the result with the current order before continuing.' });
  drip({ bag: [100, 'units'], vol: 100, du: 'units', dose: 6, per: 'hr', stem: 'An insulin infusion of regular insulin 100 units in 100 mL NS is ordered at 6 units/hr. At what rate should the nurse set the pump?', note2: 'Check blood glucose every hour during an insulin infusion.' });
  drip({ bag: [100, 'units'], vol: 100, du: 'units', reverse: true, mlhr: 4.5, per: 'hr', d: 1, cjmm: 'Evaluate Outcomes', stem: 'An insulin drip (regular insulin 100 units in 100 mL NS) is running at 4.5 mL/hr. How many units per hour is the client receiving?' });
  drip({ bag: [125, 'mg'], vol: 125, du: 'mg', dose: 10, per: 'hr', stem: 'A client in atrial fibrillation with a rapid rate is prescribed diltiazem 10 mg/hr IV. The bag contains diltiazem 125 mg in 125 mL. At what rate should the nurse set the pump?', note2: 'Monitor blood pressure and heart rate closely.' });
  drip({ bag: [50, 'mg'], vol: 250, du: 'mcg', dose: 10, per: 'min', diff: 2, stem: 'Nitroglycerin 10 mcg/min IV is ordered for chest pain. The bag contains nitroglycerin 50 mg in 250 mL D5W. At what rate should the nurse set the pump?', note2: 'Titrate for chest pain while keeping systolic BP above the ordered limit.' });
  drip({ bag: [50, 'mg'], vol: 250, du: 'mcg', dose: 35, per: 'min', d: 1, diff: 2, stem: 'The nitroglycerin infusion (50 mg in 250 mL) is titrated to 35 mcg/min. What pump rate delivers this dose?' });
  drip({ bag: [50, 'mg'], vol: 250, du: 'mcg', reverse: true, mlhr: 12, per: 'min', diff: 2, cjmm: 'Evaluate Outcomes', stem: 'A nitroglycerin infusion of 50 mg in 250 mL D5W is running at 12 mL/hr. How many mcg/min is the client receiving?' });
  drip({ bag: [4, 'mg'], vol: 250, du: 'mcg', dose: 8, per: 'min', diff: 2, stem: 'Norepinephrine 8 mcg/min IV is ordered for septic shock. The bag contains norepinephrine 4 mg in 250 mL. At what rate should the nurse set the pump?', note2: 'Norepinephrine should run through a central line when possible; watch peripheral sites closely for extravasation.' });
  drip({ bag: [4, 'mg'], vol: 250, du: 'mcg', reverse: true, mlhr: 15, per: 'min', diff: 2, cjmm: 'Evaluate Outcomes', stem: 'A norepinephrine infusion (4 mg in 250 mL) is running at 15 mL/hr. How many mcg/min is the client receiving?' });
  drip({ bag: [20, 'g'], vol: 500, du: 'g', dose: 2, per: 'hr', diff: 2, stem: 'A client with severe preeclampsia is prescribed a magnesium sulfate maintenance infusion of 2 g/hr. The bag contains magnesium sulfate 20 g in 500 mL. At what rate should the nurse set the pump?', note2: 'Monitor deep tendon reflexes, respiratory rate, and urine output; keep calcium gluconate available.' });
  calc('dose', {
    stem: 'The same client is to receive a magnesium sulfate loading dose of 4 g over 20 minutes from the 20 g/500 mL bag, using the pump’s bolus feature per protocol. At what rate does the pump deliver the loading dose?', unit: 'mL/hr', d: 0, raw: (4 / (20 / 500) / 20) * 60, diff: 3, nums: [4, 20, 500],
    steps: ['Concentration: 20 g ÷ 500 mL = 0.04 g/mL.', 'Volume for 4 g: 4 ÷ 0.04 = 100 mL.', 'Rate: 100 mL ÷ 20 min × 60 = 300 mL/hr.'],
    why: 'Find the volume that holds the dose (4 g ÷ 0.04 g/mL = 100 mL), then turn “100 mL over 20 minutes” into mL/hr: 100 ÷ 20 × 60 = 300 mL/hr. Program the bolus as a separate step so that the pump returns to the maintenance rate afterward.',
    take: 'Loading dose: dose ÷ concentration = mL; mL ÷ minutes × 60 = mL/hr.', hc: 'Find the mL that contain 4 g, then the hourly rate for 20 minutes.', hs: 'Two steps: volume, then rate.',
  });
  drip({ bag: [30, 'units'], vol: 500, du: 'milliunits', dose: 2, per: 'min', diff: 2, stem: 'Oxytocin is started at 2 milliunits/min for labor induction. The bag contains oxytocin 30 units in 500 mL LR. At what rate should the nurse set the pump?', note2: 'With 30 units/500 mL, each 1 mL/hr delivers 1 milliunit/min.' });
  drip({ bag: [20, 'units'], vol: 1000, du: 'milliunits', dose: 4, per: 'min', diff: 3, stem: 'Oxytocin 20 units in 1,000 mL LR is ordered to infuse at 4 milliunits/min. At what rate should the nurse set the pump?', note2: '1 unit = 1,000 milliunits, so the bag holds 20,000 milliunits.' });
  drip({ bag: [900, 'mg'], vol: 500, du: 'mg', dose: 1, per: 'min', d: 1, diff: 2, stem: 'Amiodarone 1 mg/min IV for 6 hours is ordered after a loading dose. The bag contains amiodarone 900 mg in 500 mL D5W. At what rate should the nurse set the pump?' });
  drip({ bag: [900, 'mg'], vol: 500, du: 'mg', dose: 0.5, per: 'min', d: 1, diff: 2, stem: 'After 6 hours, the amiodarone infusion (900 mg in 500 mL) is to decrease to 0.5 mg/min. What is the new pump rate?' });
  drip({ bag: [2, 'g'], vol: 500, du: 'mg', dose: 2, per: 'min', diff: 2, stem: 'Lidocaine 2 mg/min IV is ordered. The premixed bag contains lidocaine 2 g in 500 mL D5W. At what rate should the nurse set the pump?' });
  drip({ bag: [25, 'mg'], vol: 250, du: 'mg', dose: 5, per: 'hr', stem: 'Nicardipine 5 mg/hr IV is ordered for a hypertensive emergency. The bag contains nicardipine 25 mg in 250 mL. At what rate should the nurse set the pump?' });
  drip({ bag: [80, 'mg'], vol: 100, du: 'mg', dose: 8, per: 'hr', stem: 'A client with an upper GI bleed is prescribed pantoprazole 8 mg/hr IV. The bag contains pantoprazole 80 mg in 100 mL NS. At what rate should the nurse set the pump?' });
  drip({ bag: [20, 'units'], vol: 100, du: 'units', dose: 0.03, per: 'min', diff: 3, stem: 'Vasopressin 0.03 units/min IV is ordered for septic shock. The bag contains vasopressin 20 units in 100 mL NS. At what rate should the nurse set the pump?' });
  drip({ bag: [10, 'mg'], vol: 50, du: 'mg', dose: 0.5, per: 'hr', d: 1, stem: 'A hospice client is prescribed a continuous hydromorphone infusion at 0.5 mg/hr. The syringe contains hydromorphone 10 mg in 50 mL. At what rate should the nurse set the pump?' });
  mcq('dose', {
    stem: 'Nitroglycerin 10 mcg/min is ordered, and the bag contains 50 mg in 250 mL. A nurse calculates a pump rate of 3,000 mL/hr. What is the most likely error?',
    options: ['The nurse did not convert the concentration from mg/mL to mcg/mL', 'The nurse forgot to multiply by 60', 'The nurse used the wrong bag volume', 'The nurse rounded too early'], answer: 0,
    rats: ['Correct. 50 mg ÷ 250 mL = 0.2 mg/mL = 200 mcg/mL. Using 0.2 as if it were mcg/mL gives 600 ÷ 0.2 = 3,000 mL/hr, 1,000 times too fast. The correct rate is 600 ÷ 200 = 3 mL/hr.', 'Incorrect. Leaving out × 60 would make the rate 60 times too small, not 1,000 times too large.', 'Incorrect. 250 mL gives the right concentration once units are converted.', 'Incorrect. Rounding cannot cause a 1,000-fold error.'],
    why: 'Mixed units cause 1,000-fold errors. Convert the bag to the dose unit first: 50 mg = 50,000 mcg; 50,000 ÷ 250 = 200 mcg/mL. Then 10 mcg/min × 60 = 600 mcg/hr ÷ 200 = 3 mL/hr.',
    take: 'Convert the bag concentration into the same unit as the dose before dividing.', hc: 'How far off is 3,000 from the correct answer?', hs: 'An error of exactly 1,000 times points to an mg–mcg mix-up.',
    cjmm: 'Evaluate Outcomes', focus: 'Delegation & Safety',
  });
  mcq('dose', {
    stem: 'A nurse is about to start a heparin infusion at 18 mL/hr. Which action best prevents a dosing error?', priority: true,
    options: ['Ask a second nurse to independently check the order, concentration, calculation, and pump settings', 'Recheck the calculation a second time yourself', 'Ask the pharmacy what rate they usually use', 'Start the infusion and check the aPTT in 6 hours'], answer: 0,
    rats: ['Correct. An independent double check by a second nurse, done separately, is the standard safeguard for high-alert infusions like heparin.', 'Incorrect. Rechecking your own work tends to repeat the same error.', 'Incorrect. The rate must come from this client’s order, weight, and protocol, not a usual rate.', 'Incorrect. The aPTT monitors effect but does not prevent a programming error at the start.'],
    why: 'Heparin, insulin, opioid, and vasoactive infusions are high-alert. An independent double check of the order, bag concentration, calculation, and pump programming catches errors before they reach the client.',
    take: 'High-alert drips need an independent double check before starting.', hc: 'Which option adds a second, independent set of eyes?', hs: 'Choose the safety check that works even if your own math is wrong.',
    cjmm: 'Take Action', focus: 'Delegation & Safety', cn: 'Safe and Effective Care Environment: Safety and Infection Control',
  });

  /* ================= Weight-based infusions ================= */
  function wdrip(o) {
    const steps = [];
    let kg = o.kg;
    if (o.lb) { kg = o.lb / 2.2; steps.push('Weight: ' + n(o.lb) + ' lb ÷ 2.2 = ' + n(R(kg, 4)) + ' kg.'); }
    const [A, au] = o.bag;
    const du = o.du || 'mcg';
    const conc = toUX(A, au, du) / o.vol;
    if (au !== du) steps.push('Convert the bag: ' + n(A) + ' ' + au + ' = ' + n(toUX(A, au, du)) + ' ' + du + '.');
    steps.push('Concentration: ' + n(toUX(A, au, du)) + ' ' + du + ' ÷ ' + n(o.vol) + ' mL = ' + n(R(conc, 4)) + ' ' + du + '/mL.');
    let raw, unit;
    const tm = o.per || 'min';
    if (o.reverse) {
      const perHr = o.mlhr * conc;
      raw = tm === 'min' ? perHr / kg / 60 : perHr / kg;
      unit = du + '/kg/' + tm;
      steps.push('Dose per hour: ' + n(o.mlhr) + ' mL/hr × ' + n(R(conc, 4)) + ' = ' + n(R(perHr, 4)) + ' ' + du + '/hr.');
      steps.push('Per kg' + (tm === 'min' ? ' per minute' : '') + ': ' + n(R(perHr, 4)) + ' ÷ ' + n(R(kg, 4)) + ' kg' + (tm === 'min' ? ' ÷ 60' : '') + ' = ' + n(R(raw, 4)) + ' ' + unit + '.');
    } else {
      const perHr = o.dose * kg * (tm === 'min' ? 60 : 1);
      steps.push('Dose per hour: ' + n(o.dose) + ' ' + du + '/kg/' + tm + ' × ' + n(R(kg, 4)) + ' kg' + (tm === 'min' ? ' × 60' : '') + ' = ' + n(R(perHr, 4)) + ' ' + du + '/hr.');
      raw = perHr / conc;
      unit = 'mL/hr';
      steps.push('Rate: ' + n(R(perHr, 4)) + ' ÷ ' + n(R(conc, 4)) + ' ' + du + '/mL = ' + n(R(raw, 4)) + ' mL/hr.');
    }
    calc('wtiv', {
      ...o, raw, unit, steps, nums: [o.lb || o.kg, A, o.vol],
      hc: tm === 'hr' ? 'mL/hr = dose (per kg per hr) × weight (kg) ÷ concentration (per mL). No × 60: the order is already per hour.' : HINT.wtiv[0],
      hs: tm === 'hr' ? 'Find the concentration in the same unit as the order (units/mL or mcg/mL), then multiply the per-kg dose by the weight.' : HINT.wtiv[1],
      why: steps.join(' ') + ' ' + (o.note2 || ''),
      take: o.take || (o.reverse ? 'Dose/kg/min = mL/hr × concentration ÷ kg ÷ 60.' : tm === 'hr' ? 'mL/hr = dose/kg/hr × kg ÷ concentration.' : 'mL/hr = dose/kg/min × kg × 60 ÷ concentration.'),
    });
  }
  const VASO = 'Vasoactive drips are high-alert: use a dedicated line, double-check the setup, and titrate to the ordered blood pressure or MAP goal.';
  wdrip({ bag: [400, 'mg'], vol: 250, dose: 5, kg: 80, d: 0, diff: 2, stem: 'Dopamine 5 mcg/kg/min IV is ordered for an 80-kg client. The bag contains dopamine 400 mg in 250 mL D5W. At what rate should the nurse set the pump?', note2: VASO });
  wdrip({ bag: [400, 'mg'], vol: 250, dose: 3, kg: 70, d: 1, diff: 2, stem: 'A 70-kg client is prescribed dopamine 3 mcg/kg/min IV. The bag contains dopamine 400 mg in 250 mL. At what rate should the nurse program the pump?' });
  wdrip({ bag: [250, 'mg'], vol: 250, dose: 5, kg: 70, d: 0, diff: 2, stem: 'Dobutamine 5 mcg/kg/min IV is ordered for a 70-kg client with cardiogenic shock. The premixed bag contains dobutamine 250 mg in 250 mL. At what rate should the nurse set the pump?' });
  wdrip({ bag: [500, 'mg'], vol: 250, dose: 2.5, kg: 90, d: 1, diff: 2, stem: 'A 90-kg client is prescribed dobutamine 2.5 mcg/kg/min. The bag contains dobutamine 500 mg in 250 mL. At what rate should the nurse set the pump?' });
  wdrip({ bag: [4, 'mg'], vol: 250, dose: 0.1, kg: 75, d: 1, diff: 3, stem: 'Norepinephrine 0.1 mcg/kg/min IV is ordered for a 75-kg client. The bag contains norepinephrine 4 mg in 250 mL. At what rate should the nurse set the pump?', note2: VASO });
  wdrip({ bag: [1000, 'mg'], vol: 100, dose: 20, kg: 80, d: 1, diff: 2, stem: 'Propofol 20 mcg/kg/min IV is ordered for sedation of an 80-kg ventilated client. Propofol comes as 1,000 mg in 100 mL (10 mg/mL). At what rate should the nurse set the pump?', note2: 'Propofol is a lipid emulsion: change the tubing and bottle per policy (usually every 12 hours) and watch triglycerides.' });
  calc('wtiv', {
    stem: 'A 90-kg client with a pulmonary embolism is started on the weight-based heparin protocol: bolus 80 units/kg IV. How many units should the bolus contain?', unit: 'units', d: 0, raw: 80 * 90, nums: [90, 80],
    steps: ['80 units/kg × 90 kg = 7,200 units.'],
    why: '80 × 90 = 7,200 units. Many protocols round the bolus to the nearest 100 units and cap it at a maximum; follow your facility protocol and double-check with a second nurse.',
    take: 'Heparin bolus = units/kg × kg.', hc: 'Multiply the units per kg by the weight.', hs: 'Bolus doses are in units, not units/hr.',
  });
  calc('wtiv', {
    stem: 'The heparin bolus for a 90-kg client is 80 units/kg IV. Heparin 1,000 units/mL is available. How many milliliters should the nurse give?', unit: 'mL', d: 1, raw: (80 * 90) / 1000, diff: 2, nums: [90, 80],
    steps: ['Bolus: 80 units/kg × 90 kg = 7,200 units.', 'Volume: 7,200 units ÷ 1,000 units/mL = 7.2 mL.'],
    why: 'Find the bolus in units (7,200), then divide by the vial strength (1,000 units/mL) to get 7.2 mL. Heparin comes in strengths from 10 units/mL (flush) to 20,000 units/mL, so read the label carefully.',
    take: 'Units ÷ units/mL = mL. Always confirm the heparin vial strength.', hc: 'Units first, then mL.', hs: 'Two steps: dose, then volume.',
  });
  wdrip({ bag: [25000, 'units'], vol: 250, du: 'units', per: 'hr', dose: 18, kg: 90, d: 1, diff: 2, stem: 'After the bolus, the heparin protocol starts an infusion at 18 units/kg/hr for a 90-kg client. The bag contains heparin 25,000 units in 250 mL. At what rate should the nurse set the pump?', note2: HEP, take: 'mL/hr = units/kg/hr × kg ÷ units/mL.' });
  wdrip({ bag: [25000, 'units'], vol: 250, du: 'units', per: 'hr', dose: 18, lb: 176, d: 1, diff: 3, stem: 'A client who weighs 176 lb is started on heparin at 18 units/kg/hr. The bag contains 25,000 units of heparin in 250 mL. At what rate should the nurse set the pump?', note2: HEP, take: 'Convert lb to kg, then mL/hr = units/kg/hr × kg ÷ units/mL.' });
  wdrip({ bag: [25000, 'units'], vol: 250, du: 'units', per: 'hr', dose: 20, kg: 90, d: 0, diff: 3, cjmm: 'Generate Solutions', stem: 'A 90-kg client is receiving heparin at 18 units/kg/hr. The aPTT is low, and the protocol says to increase the infusion by 2 units/kg/hr. The bag contains 25,000 units in 250 mL. What is the new pump rate?', note2: 'New dose = 18 + 2 = 20 units/kg/hr.', take: 'mL/hr = units/kg/hr × kg ÷ units/mL.' });
  wdrip({ bag: [100, 'units'], vol: 100, du: 'units', per: 'hr', dose: 0.1, kg: 70, d: 0, diff: 2, stem: 'A 70-kg client in diabetic ketoacidosis is prescribed regular insulin 0.1 units/kg/hr IV. The bag contains regular insulin 100 units in 100 mL NS. At what rate should the nurse set the pump?', note2: 'Confirm potassium is at least 3.3 mEq/L before starting insulin, and check glucose hourly.', take: 'mL/hr = units/kg/hr × kg ÷ units/mL.' });
  wdrip({ bag: [2500, 'mg'], vol: 250, dose: 50, kg: 80, d: 0, diff: 2, stem: 'Esmolol 50 mcg/kg/min IV is ordered for an 80-kg client. The premixed bag contains esmolol 2,500 mg in 250 mL. At what rate should the nurse set the pump?' });
  wdrip({ bag: [50, 'mg'], vol: 250, dose: 0.5, kg: 70, d: 1, diff: 2, stem: 'Nitroprusside 0.5 mcg/kg/min IV is ordered for a 70-kg client. The bag contains nitroprusside 50 mg in 250 mL D5W. At what rate should the nurse set the pump?', note2: 'Protect nitroprusside from light and monitor for cyanide toxicity with prolonged use.' });
  wdrip({ bag: [400, 'mg'], vol: 250, reverse: true, mlhr: 18, kg: 80, d: 0, diff: 3, cjmm: 'Evaluate Outcomes', stem: 'A dopamine infusion of 400 mg in 250 mL is running at 18 mL/hr for an 80-kg client. How many mcg/kg/min is the client receiving?', note2: 'Compare the result with the ordered dose before titrating.' });
  wdrip({ bag: [250, 'mg'], vol: 250, reverse: true, mlhr: 12, kg: 80, d: 1, diff: 3, cjmm: 'Evaluate Outcomes', stem: 'A dobutamine infusion of 250 mg in 250 mL is running at 12 mL/hr for an 80-kg client. How many mcg/kg/min is the client receiving?' });
  wdrip({ bag: [400, 'mg'], vol: 250, dose: 5, lb: 165, d: 1, diff: 3, stem: 'A client who weighs 165 lb is prescribed dopamine 5 mcg/kg/min. The bag contains dopamine 400 mg in 250 mL. At what rate should the nurse set the pump?' });
  wdrip({ bag: [4, 'mg'], vol: 250, dose: 0.05, lb: 220, d: 1, diff: 3, stem: 'A client who weighs 220 lb is prescribed norepinephrine 0.05 mcg/kg/min. The bag contains norepinephrine 4 mg in 250 mL. At what rate should the nurse set the pump?', note2: VASO });
  wdrip({ bag: [2500, 'mcg'], vol: 250, per: 'hr', dose: 1, kg: 80, d: 0, diff: 2, stem: 'A fentanyl infusion at 1 mcg/kg/hr is ordered for an 80-kg ventilated client. The bag contains fentanyl 2,500 mcg in 250 mL. At what rate should the nurse set the pump?', take: 'mL/hr = mcg/kg/hr × kg ÷ mcg/mL (no × 60 for per-hour orders).' });
  wdrip({ bag: [400, 'mcg'], vol: 100, per: 'hr', dose: 0.4, kg: 75, d: 1, diff: 2, stem: 'Dexmedetomidine 0.4 mcg/kg/hr IV is ordered for a 75-kg client. The bag contains dexmedetomidine 400 mcg in 100 mL. At what rate should the nurse set the pump?', take: 'mL/hr = mcg/kg/hr × kg ÷ mcg/mL.' });
  wdrip({ bag: [20, 'mg'], vol: 100, dose: 0.375, kg: 80, d: 0, diff: 3, stem: 'Milrinone 0.375 mcg/kg/min IV is ordered for an 80-kg client with heart failure. The bag contains milrinone 20 mg in 100 mL. At what rate should the nurse set the pump?' });
  calc('wtiv', {
    stem: 'An 18-kg child in shock is prescribed a fluid bolus of 20 mL/kg of NS. How many milliliters should the child receive?', unit: 'mL', d: 0, raw: 20 * 18, nums: [18, 20],
    steps: ['20 mL/kg × 18 kg = 360 mL.'],
    why: '20 × 18 = 360 mL. Reassess heart rate, capillary refill, mental status, and lung sounds after each pediatric bolus.',
    take: 'Pediatric fluid bolus: 10–20 mL/kg, reassessing after each.', hc: 'Multiply mL per kg by the weight.', hs: 'Weight-based volume, like a weight-based dose.',
  });
  calc('wtiv', {
    stem: 'A 15-kg child is prescribed an NS bolus of 20 mL/kg to infuse over 30 minutes. At what rate should the nurse set the pump?', unit: 'mL/hr', d: 0, raw: ((20 * 15) / 30) * 60, diff: 2, nums: [15, 20, 30],
    steps: ['Volume: 20 mL/kg × 15 kg = 300 mL.', 'Rate: 300 mL ÷ 30 min × 60 = 600 mL/hr.'],
    why: 'Find the bolus volume (300 mL), then convert “300 mL over 30 minutes” into mL/hr: 300 ÷ 30 × 60 = 600 mL/hr.',
    take: 'Weight-based bolus: volume first, then mL ÷ minutes × 60.', hc: 'Volume first, then rate.', hs: 'The pump needs mL/hr even for a 30-minute bolus.',
  });
  const four21 = [[8, 'an 8-kg infant'], [25, 'a 25-kg child'], [32, 'a 32-kg child']];
  for (const [kg, who] of four21) {
    const a = Math.min(kg, 10) * 4, b = Math.max(0, Math.min(kg, 20) - 10) * 2, c = Math.max(0, kg - 20) * 1;
    const parts = [(kg > 10 ? 'First 10 kg' : kg + ' kg (all within the first 10 kg)') + ' × 4 mL/kg/hr = ' + a + ' mL/hr.'];
    if (kg > 10) parts.push('Next ' + (Math.min(kg, 20) - 10) + ' kg × 2 mL/kg/hr = ' + b + ' mL/hr.');
    if (kg > 20) parts.push('Remaining ' + (kg - 20) + ' kg × 1 mL/kg/hr = ' + c + ' mL/hr.');
    parts.push('Total: ' + (a + b + c) + ' mL/hr.');
    calc('wtiv', {
      stem: 'Using the 4-2-1 rule (4 mL/kg/hr for the first 10 kg, 2 mL/kg/hr for the next 10 kg, and 1 mL/kg/hr for each kg over 20), what is the hourly maintenance IV rate for ' + who + '?', unit: 'mL/hr', d: 0, raw: a + b + c, diff: kg > 20 ? 3 : 2, nums: [kg],
      steps: parts,
      why: 'Apply each tier only to the kilograms in that tier. ' + parts.join(' ') + ' Maintenance rates are a starting point; adjust for losses, fever, and kidney function per orders.',
      take: '4-2-1 rule: 4 mL/kg/hr for the first 10 kg, 2 for the next 10, 1 for each kg after.', hc: 'Split the weight into 10 kg, 10 kg, and the rest.', hs: 'Do not multiply the whole weight by one number.',
    });
  }
  calc('wtiv', {
    stem: 'Vancomycin 15 mg/kg IV is ordered for an 80-kg client. The dose is mixed in 250 mL NS to infuse over 2 hours. At what rate should the nurse set the pump?', unit: 'mL/hr', d: 0, raw: 250 / 2, diff: 3, nums: [80, 15, 250],
    steps: ['Dose: 15 mg/kg × 80 kg = 1,200 mg. Over 120 minutes that is 10 mg/min, the maximum vancomycin rate.', 'Rate: 250 mL ÷ 2 hr = 125 mL/hr.'],
    why: 'The pump rate depends on the bag volume and the time, not the mg: 250 ÷ 2 = 125 mL/hr. The mg is the safety check: 1,200 mg over 120 minutes is 10 mg/min, which does not exceed the 10 mg/min limit that prevents vancomycin infusion reaction.',
    take: 'For a piggyback, the pump rate comes from mL and minutes; the mg is a safety check.', hc: 'What two numbers determine a pump rate?', hs: 'Notice which numbers are distractors for the rate.',
  });
  mcq('wtiv', {
    stem: 'Dopamine 5 mcg/kg/min is ordered for an 80-kg client, with 400 mg in 250 mL. A nurse calculates a rate of 0.25 mL/hr. What error did the nurse make?',
    options: ['Did not multiply by 60 to change minutes to hours', 'Did not convert mg to mcg', 'Used pounds instead of kilograms', 'Divided by the weight instead of multiplying'], answer: 0,
    rats: ['Correct. 5 × 80 = 400 mcg/min ÷ 1,600 mcg/mL = 0.25 mL/min. Multiplying by 60 gives the correct 15 mL/hr.', 'Incorrect. A missed mg–mcg conversion produces a 1,000-fold error, not a 60-fold one.', 'Incorrect. The weight is already in kilograms.', 'Incorrect. Dividing by the weight would give a much smaller, different number.'],
    why: 'The order is per minute and the pump runs per hour, so multiply by 60. 5 mcg/kg/min × 80 kg × 60 = 24,000 mcg/hr ÷ 1,600 mcg/mL = 15 mL/hr.',
    take: 'Per-minute doses need × 60 for a pump rate in mL/hr.', hc: 'The error is 60-fold. What step uses 60?', hs: 'Match the size of the error to the step that was skipped.',
    cjmm: 'Evaluate Outcomes', focus: 'Delegation & Safety',
  });

  if (problems.length) throw new Error('Content problems:\n' + problems.join('\n'));

  const topics = TOPICS.map(([, id, title, summary]) => ({ id, title, exemplar: null, summary }));
  const flashcards = [
    ['dc-basics', 'Convert pounds to kilograms', 'Divide by 2.2. The kilogram number is always smaller.'],
    ['dc-basics', 'g → mg → mcg', 'Each step is × 1,000 going to the smaller unit (1 g = 1,000 mg; 1 mg = 1,000 mcg).'],
    ['dc-basics', 'Household to mL', '1 tsp = 5 mL; 1 tbsp = 15 mL; 1 oz = 30 mL.'],
    ['dc-basics', 'Leading and trailing zeros', 'Always a leading zero (0.5 mg). Never a trailing zero (5 mg, not 5.0 mg).'],
    ['dc-oral', 'Desired-over-have formula', '(Desired ÷ Have) × Quantity, after converting so the units match.'],
    ['dc-oral', 'When to stop and verify a tablet count', 'If a dose needs more than 2–3 tablets or less than ½ tablet, recheck the order and ask the pharmacy.'],
    ['dc-oral', 'Oral liquids at home', 'Measure in mL with an oral syringe or marked cup, never a kitchen spoon.'],
    ['dc-oral', 'Per dose vs per day', 'Calculate the dose first; multiply by doses per day only if the question asks per day.'],
    ['dc-injectable', 'Rounding injection volumes', 'Follow the question. Common rule: over 1 mL to the tenth; under 1 mL to the hundredth in a 1-mL syringe.'],
    ['dc-injectable', 'Reconstitution', 'Add the diluent the label states, then use the resulting concentration (mg/mL) in the calculation.'],
    ['dc-injectable', 'Mixing insulins', 'Clear (regular) before cloudy (NPH). Roll NPH; do not shake.'],
    ['dc-injectable', 'IV potassium', 'Never IV push. Infuse on a pump, usually no faster than 10 mEq/hr peripherally.'],
    ['dc-weight', 'Weight-based dose', 'Dose = dose per kg × kg. Per-day orders: divide by the number of doses per day.'],
    ['dc-weight', 'Safe dose range check', 'Low and high mg/kg × kg, compare with the ordered amount (same per dose or per day). Outside the range → hold and clarify.'],
    ['dc-weight', 'Body surface area (Mosteller)', 'BSA (m²) = √(height cm × weight kg ÷ 3,600).'],
    ['dc-weight', 'Every 6 / 8 / 12 hours', '4, 3, and 2 doses per day.'],
    ['dc-iv-pump', 'mL/hr', 'Total mL ÷ total hours. Under an hour: mL ÷ minutes × 60.'],
    ['dc-iv-pump', 'What unit is a pump programmed in?', 'mL/hr — never gtt/min.'],
    ['dc-iv-pump', 'IV behind schedule', 'Assess the client and site first; then remaining mL ÷ remaining hours, within policy.'],
    ['dc-iv-pump', 'IV piggyback 100 mL over 30 min', '100 ÷ 30 × 60 = 200 mL/hr.'],
    ['dc-iv-gravity', 'gtt/min formula', 'Volume (mL) × drop factor (gtt/mL) ÷ time (min). Round to a whole drop.'],
    ['dc-iv-gravity', 'Macrodrip vs microdrip', 'Macrodrip 10, 15, or 20 gtt/mL; microdrip 60 gtt/mL (gtt/min = mL/hr).'],
    ['dc-iv-gravity', 'Drop-factor constant', '60 ÷ drop factor: 10 → 6, 15 → 4, 20 → 3, 60 → 1. gtt/min = mL/hr ÷ constant.'],
    ['dc-iv-gravity', 'gtt/min back to mL/hr', 'mL/hr = gtt/min ÷ drop factor × 60.'],
    ['dc-iv-time', 'Infusion time', 'Hours = mL ÷ mL/hr. Decimal part of an hour × 60 = minutes.'],
    ['dc-iv-time', 'Completion time', 'Start time + infusion time on the 24-hour clock; past 2400, subtract 24 hours.'],
    ['dc-iv-time', 'Total volume', 'Volume = mL/hr × hours.'],
    ['dc-iv-time', 'Volume remaining', 'Bag volume − (rate × elapsed hours).'],
    ['dc-iv-dose', 'Dose-based drip rate', 'Concentration = drug ÷ mL. mL/hr = dose per hour ÷ concentration.'],
    ['dc-iv-dose', 'Per-minute orders (mcg/min)', 'Multiply by 60 to get per hour before dividing by the concentration.'],
    ['dc-iv-dose', 'Heparin 25,000 units/250 mL', '100 units/mL, so 1,000 units/hr = 10 mL/hr.'],
    ['dc-iv-dose', 'Nitroglycerin 50 mg/250 mL', '200 mcg/mL; 10 mcg/min = 3 mL/hr.'],
    ['dc-iv-weight', 'mcg/kg/min → mL/hr', 'Dose × kg × 60 ÷ concentration (mcg/mL).'],
    ['dc-iv-weight', 'Dopamine 400 mg/250 mL', '1,600 mcg/mL.'],
    ['dc-iv-weight', 'Weight-based heparin', 'Bolus 80 units/kg, then 18 units/kg/hr, adjusted by aPTT or anti-Xa protocol.'],
    ['dc-iv-weight', '4-2-1 maintenance rule', '4 mL/kg/hr for the first 10 kg, 2 for the next 10, 1 for each kg over 20.'],
  ].map(([topic, front, back]) => ({ topic, front, back }));

  window.NURSE_DATA.push({
    moduleId: 'dc',
    moduleNumber: 0,
    moduleTitle: 'Dosage Calculation',
    tagline: 'Set it up, cancel the units, check that it makes sense.',
    overview: 'Practice the math every nurse does at the bedside: oral and injectable doses, weight-based and pediatric doses, IV flow and drip rates, infusion and completion times, and dose- and weight-based IV drips. Questions are fill-in-the-blank with a worked solution after each answer, like the NCLEX calculation items.',
    topics,
    flashcards,
    questions: qs,
  });
})();

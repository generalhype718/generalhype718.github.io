/* Public, owner-neutral teaching cards. No private data. */
var QUICK_CARDS = {
  "I-B": {
    "objective": "Use learning principles to rebuild a poor habit.",
    "teach": "Use a short, correct demonstration; make the task achievable; give timely practice and feedback. Explain why the habit transfers or fails when the scenario changes.",
    "scenario": "A learner memorized a smooth approach only at the home airport. A new runway picture produces a high roundout.",
    "check": "Have the learner point out the cue at two runways, then explain what changes and what does not.",
    "criterion": "Learner can explain the cue and apply it under a changed condition, not merely recite the procedure.",
    "keywords": "learning laws primacy plateau recall transfer",
    "refs": [
      "AIH Chapter 3",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook"
    ]
  },
  "II-D": {
    "objective": "Teach angle of attack and explain why speed alone does not define a stall.",
    "teach": "Draw the relative wind, chord line, and angle between them. Use a bank or load-factor example to show why the same speed can be safe in one situation and not another. Explain and demonstrate only within the aircraft POH/approved setup.",
    "scenario": "A student says a wing cannot stall above its published wings-level stall speed.",
    "check": "Draw a second situation with a different load factor and ask what changes before the wing stalls.",
    "criterion": "Learner identifies critical angle of attack as the governing condition; recognizes the scenario hazard and states the first recovery priority.",
    "keywords": "why does this aircraft stall critical angle of attack lift wake wingtip vortices load factor",
    "refs": [
      "PHAK Chapter 5",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak",
      "AFH Chapter 5",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "II-E": {
    "objective": "Trace a system from normal operation to an observable failure.",
    "teach": "Use the specific airplane diagram and checklist. Point from control and power source to component and indication. Ask which signals identify the failed system and which still work.",
    "scenario": "A student sees an electrical annunciation and assumes every instrument has failed.",
    "check": "Give a new indication from the aircraft’s actual checklist. Have the learner describe what to verify and where to find the procedure.",
    "criterion": "Learner separates the confirmed failure from assumptions and uses the correct aircraft checklist.",
    "keywords": "brakes fuel oil hydraulics pitot electrical alternator aircraft systems",
    "refs": [
      "PHAK Chapters 6–8",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak"
    ]
  },
  "II-F": {
    "objective": "Use the airplane’s approved charts rather than a single memorized number.",
    "teach": "Explain pressure altitude as altitude referenced to standard pressure, and density altitude as pressure altitude corrected for nonstandard temperature. Show each chart input and why performance changes; do not substitute generic output.",
    "scenario": "Hot day, heavy aircraft, short runway. The student points to the normal-day distance.",
    "check": "Have them identify pressure altitude, temperature, weight, wind, surface and applicable chart limits before deciding.",
    "criterion": "Learner selects the correct chart and conditions, identifies margins and limitations, and will not extrapolate beyond approved data.",
    "keywords": "pressure altitude density altitude aircraft performance chart runway CG weight balance moment",
    "refs": [
      "PHAK Chapters 10–11",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak"
    ]
  },
  "II-G": {
    "objective": "Teach entry requirements and weather minimums from a real chart.",
    "teach": "Use the current sectional to determine class and floor/ceiling, then verify weather minimums, communication, clearance, equipment and qualifications for the actual flight.",
    "scenario": "A student plans to fly below a shelf and asks whether the same rule applies if climbing into it.",
    "check": "Change altitude or flight visibility and ask for a new decision with a source.",
    "criterion": "Learner identifies the class at that location and altitude and cites the applicable requirements.",
    "keywords": "airspace class B C D E G weather minimums",
    "refs": [
      "14 CFR Part 91 (§§ 91.126–91.131, 91.155)",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91",
      "FAA AIM Chapter 3",
      "https://www.faa.gov/air_traffic/publications/"
    ]
  },
  "II-H": {
    "objective": "Select a navigation aid and verify its limitations.",
    "teach": "Identify the source, position, intended course, receiver and available service. Confirm correct identification and any applicable equipment check before reliance; distinguish a VOR check for IFR from VFR training.",
    "scenario": "A student sees a centered VOR indication but cannot tell which way the course runs.",
    "check": "Have the student identify the station and explain what a changed TO/FROM indication would mean.",
    "criterion": "Learner independently sets, confirms and interprets a suitable course and verifies the applicable service limitation.",
    "keywords": "VOR GPS OBS radar signal integrity navigator CDI",
    "refs": [
      "FAA AIM Chapter 1",
      "https://www.faa.gov/air_traffic/publications/",
      "14 CFR § 91.171",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91#91.171"
    ]
  },
  "II-I": {
    "objective": "Build and revise a VFR cross-country decision.",
    "teach": "Use current weather, aeronautical charts and NOTAMs. Distinguish route legality, fuel planning, aircraft performance, and personal margins; brief a divert and recalculate with new winds.",
    "scenario": "Weather worsens en route and a student wants to hold the original plan.",
    "check": "Give a new headwind and a diversion airport. Ask the learner to update time, fuel and decision points.",
    "criterion": "Learner has a source-backed diversion and a fuel estimate with verified legal and personal reserves.",
    "keywords": "cross country flight planning plotting course wind fuel diversion navlog",
    "refs": [
      "14 CFR §§ 91.103, 91.151",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91",
      "FAA Chart Supplements",
      "https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/dafd/"
    ]
  },
  "II-J": {
    "objective": "Choose the binding rule and use a handbook or advisory circular for explanation.",
    "teach": "Separate regulation, advisory material and aircraft-specific approval. For an accident/incident scenario, distinguish immediate notification from the later written report and apply the actual definitions and events list.",
    "scenario": "A training aircraft has a propeller strike, bent flap and expensive repairs; someone assumes the bill determines reportability.",
    "check": "Show which 49 CFR Part 830 definitions and reporting sections control and ask what missing facts would change the result.",
    "criterion": "Learner distinguishes substantial damage from exceptions and does not assume cost alone determines notification.",
    "keywords": "14 CFR publication NTSB 830 incident accident report substantial damage",
    "refs": [
      "49 CFR Part 830 (§§ 830.2, 830.5, 830.15)",
      "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-VIII/part-830",
      "14 CFR Parts 61 and 91",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-D/part-61"
    ]
  },
  "II-K": {
    "objective": "Separate eligibility, training, proficiency, and the correct endorsement.",
    "teach": "Start with the intended privilege and what was verified. Use AC 61-65K samples: A.36/A.37 private pilot knowledge and practical tests; A.69 flight review; A.71 instrument proficiency check; A.14 U.S. citizenship sample. Verify current rules and instructor authority; do not sign from a template alone.",
    "scenario": "Previous instructor moved; a 90-day solo endorsement has expired and the student wants to fly a different make/model.",
    "check": "Ask the learner to identify facts to verify, needed proficiency, current logbook endorsements, and any night or cross-country restrictions before authorizing solo.",
    "criterion": "Learner locates the rule and sample separately, identifies missing information, and withholds definitive authorization until requirements are verified.",
    "keywords": "endorsement expired previous instructor student solo tonight TSA flight review IPC CFI recent experience renewal reinstatement logbook",
    "refs": [
      "FAA AC 61-65K, Appendix A",
      "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_61-65K.pdf",
      "14 CFR Part 61 (§§ 61.87, 61.93, 61.189, 61.197, 61.199)",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-D/part-61",
      "49 CFR Part 1552 (§§ 1552.7, 1552.15)",
      "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-XII/subchapter-C/part-1552",
      "§ 61.197 — CFI recent experience",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-D/part-61/subpart-H/section-61.197",
      "§ 61.199 — reinstatement",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-D/part-61/subpart-H/section-61.199"
    ],
    "additional": [
      {
        "scenario": "An active CFI’s recent experience period ended two calendar months ago. Now change it to four.",
        "teach": "Certificate duration is separate from authority to exercise privileges. Check § 61.197 for the recent experience period and qualifying methods. Do not instruct while lapsed. Under § 61.199(a), the standard reinstatement route requires a signed FAA application. At three calendar months or less since the last month of the period, an approved FIRC is an option; beyond three months the usual path is a qualifying instructor practical test. Check the military exception separately.",
        "check": "Ask whether the instructor can teach today, what date starts each window, and how the route changes at four months."
      },
      {
        "scenario": "A new trainee has not completed flight-training security screening.",
        "teach": "Separate pilot certification and endorsements from the provider’s TSA Flight Training Security Program obligations. Verify the individual’s applicable status and the provider’s lawful documentation path before training; the sample U.S. citizenship endorsement in AC 61-65K is A.14.",
        "check": "Ask what documentation or TSA determination must be verified, and where the provider finds the current rule."
      }
    ]
  },
  "III-A": {
    "objective": "Decide whether a specific pilot can serve in the intended role.",
    "teach": "Identify who is PIC and who is required crew; verify certificate, ratings, endorsements, medical qualification and currency separately. BasicMed is not an unrestricted commercial privilege. For qualifying instruction, FAA distinguishes compensation for teaching from compensation for flight.",
    "scenario": "An instructor using BasicMed is asked to teach as PIC for compensation. The aircraft seats seven and there are six passengers proposed.",
    "check": "Ask what changes if another pilot is PIC, the aircraft is not eligible, or the operation itself is for compensation or hire.",
    "criterion": "Learner checks §§ 61.23(c) and 61.113(i) plus current FAA guidance instead of using a blanket yes or no.",
    "keywords": "pilot qualifications BasicMed instruct compensation medical can I instruct legal currency certification",
    "refs": [
      "FAA BasicMed guidance",
      "https://www.faa.gov/licenses_certificates/airmen_certification/basic_med",
      "14 CFR §§ 61.23, 61.113",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-D/part-61",
      "§ 61.113(i) — BasicMed operating boundaries",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-D/part-61/subpart-E/section-61.113#p-61.113(i)",
      "FAA: compensation for flight instruction vs. operating the flight for compensation",
      "https://www.faa.gov/sites/faa.gov/files/2022-01/JulAug2017.pdf#page=21"
    ]
  },
  "III-B": {
    "objective": "Resolve an inoperative item or an inspection question from the actual record and rules.",
    "teach": "For a no-MEL airplane, work through § 91.213(d): approved and regulatory requirements, ADs, proper removal or deactivation and placarding, and a no-hazard determination. For § 91.409(b), distinguish aircraft provided by the instructor for instruction for hire from the student’s own airplane. ELT battery rule uses more than one cumulative hour, not consecutive time.",
    "scenario": "COM 2 fails. A student points out another radio works; separately, maintenance records show two 35-minute ELT uses.",
    "check": "Ask whether the intended operation, equipment list, applicable rules, record and safety assessment support dispatch. Ask whether the two ELT uses count together.",
    "criterion": "Learner does not issue blanket clearance, documents the decision path, and correctly totals ELT on-time.",
    "keywords": "airworthiness 91.213 broken radio inoperative MEL KOEL 100-hour ELT cumulative annual required equipment",
    "refs": [
      "14 CFR §§ 91.207, 91.213, 91.409",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91",
      "FAA AC 91-67A",
      "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_91-67A.pdf",
      "§ 91.207(c) — ELT batteries",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91/subpart-C/section-91.207#p-91.207(c)",
      "§ 91.213(d) — without MEL",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91/subpart-C/section-91.213#p-91.213(d)",
      "§ 91.409(b) — 100-hour inspection",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91/subpart-E/section-91.409#p-91.409(b)"
    ]
  },
  "III-C": {
    "objective": "Teach a dynamic weather decision rather than reciting a report.",
    "teach": "Compare current observations and forecasts over the route, time and alternate. Use more than one relevant product, check issue/valid times, and revise the plan as trends change.",
    "scenario": "Destination visibility is barely above minimums, upstream smoke is spreading, and a front is moving faster than expected.",
    "check": "Ask the learner to explain a go/no-go decision, a trigger to turn around, and what product they will monitor next.",
    "criterion": "Learner considers hazard trend and escape options, not simply legal minima.",
    "keywords": "METAR TAF smoke microburst visibility air masses fronts aviation weather go no go",
    "refs": [
      "FAA Aviation Weather Handbook (FAA-H-8083-28B)",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation",
      "14 CFR § 91.103",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91#91.103"
    ]
  },
  "IV-A": {
    "objective": "Deliver a brief maneuver lesson before entering the aircraft.",
    "teach": "State purpose, entry setup, outside cues, safety risks, common errors, corrections and completion criteria. Show a sketch or hands-on visual; then give an opportunity to restate and apply.",
    "scenario": "The examiner asks for a steep-turn ground lesson in three minutes.",
    "check": "Ask the student to brief entry, name an early error cue, and explain when to stop and reset.",
    "criterion": "Learner can state the setup and fix an observable error without prompting; use selected maneuver task and POH for exact criteria.",
    "keywords": "maneuver lesson attention motivation overview objective completion lesson plan",
    "refs": [
      "AIH Chapters 5 and 9",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook",
      "AFH Chapter 10",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "V-A": {
    "objective": "Make a go/no-go assessment before operating the aircraft.",
    "teach": "Verify aircraft condition, records, loading, weather, departure performance and risk factors from actual dispatch sources and approved aircraft material.",
    "scenario": "An unresolved defect is found after the student has already told family the flight is on.",
    "check": "Have the learner state what to check, whom to consult and what would stop the flight.",
    "criterion": "Learner identifies the defect and decision gate before moving the aircraft.",
    "keywords": "preflight inspection risk safety planning go no go",
    "refs": [
      "14 CFR §§ 91.7, 91.103, 91.213",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91",
      "AFH Chapter 2",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "V-B": {
    "objective": "Build a cockpit setup that survives interruption.",
    "teach": "Arrange checklists, charts, controls and briefings before high-workload points. Pause, restore the flight path and return to a verified checklist point after an interruption.",
    "scenario": "Student sets OBS and assumes all approach actions are done, then receives a call.",
    "check": "Pause the practice and ask what has actually been completed, what remains, and which checklist to resume.",
    "criterion": "Learner separates avionics setup from checklist completion and positively resumes the task.",
    "keywords": "flight deck management interruption OBS checklist positive exchange of controls",
    "refs": [
      "AFH Chapter 2",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook",
      "AIH Chapter 10",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook"
    ]
  },
  "V-C": {
    "objective": "Teach a controlled, aircraft-specific engine start.",
    "teach": "Verify the propeller area is clear, use the tail-specific start checklist and explain what indications trigger an abort or shutdown. Normal and abnormal starts are not interchangeable.",
    "scenario": "The student reaches for the starter while distracted and no one confirmed the propeller area.",
    "check": "Ask for start preconditions and where to find the applicable abnormal procedure.",
    "criterion": "Learner stops, clears the area and follows the correct aircraft checklist without guessing.",
    "keywords": "engine starting oil pressure fuel flow ramp",
    "refs": [
      "AFH Chapter 2",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "V-D": {
    "objective": "Teach an interruption-proof taxi and runway-crossing plan.",
    "teach": "Preview likely routing only as preparation. Read back and compare the actual clearance to the chart, then stop and verify when uncertain. Treat crossing permissions as clearance-specific.",
    "scenario": "Tower changes your expected taxi route while a checklist is interrupted.",
    "check": "Have the learner trace the new route and point out its actual hold-short points and where to resume the checklist.",
    "criterion": "Learner does not rely on the anticipated taxi route and does not cross without confirmed authorization.",
    "keywords": "taxi clearance runway incursion hold short KISP signs lights",
    "refs": [
      "FAA AIM airport operations",
      "https://www.faa.gov/air_traffic/publications/",
      "FAA Chart Supplements and airport diagrams",
      "https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/dafd/",
      "14 CFR § 91.129",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91#91.129"
    ]
  },
  "V-F": {
    "objective": "Finish a safety-critical before-takeoff check, not just a run-up.",
    "teach": "Use the airplane checklist and brief runway, departure, reject criteria and initial abnormal plan before accepting high workload. Verify correct runway and configuration.",
    "scenario": "A runway change interrupts the final checks while the learner lines up.",
    "check": "Have the learner stop where appropriate, verify clearance and runway, and recover the checklist deliberately.",
    "criterion": "Learner finds and confirms unchecked items before takeoff.",
    "keywords": "before takeoff check runup configure runway",
    "refs": [
      "AFH Chapters 2 and 6",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "VI-A": {
    "objective": "Handle lost communications and light-signal references.",
    "teach": "Find current frequencies and use accurate concise radio phraseology. Know the appropriate local lost-comms procedure; distinguish light signals to aircraft on the ground from those in flight.",
    "scenario": "Radio fails before entering the pattern at a towered airport.",
    "check": "Ask the learner to locate the appropriate procedure, explain one light signal in both contexts, and avoid assuming permission.",
    "criterion": "Learner checks the signal table and identifies the appropriate operating constraints.",
    "keywords": "radio call tower communications light gun light signal runway lighting",
    "refs": [
      "FAA AIM Chapter 4",
      "https://www.faa.gov/air_traffic/publications/",
      "14 CFR Part 91",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91"
    ]
  },
  "VI-B": {
    "objective": "Teach predictable traffic-pattern decisions.",
    "teach": "Use local published procedures and current instructions; observe winds, spacing and traffic; coordinate rather than force a marginal approach.",
    "scenario": "A student turns base behind traffic much closer than expected.",
    "check": "Ask how they would preserve spacing, communicate and decide whether to discontinue.",
    "criterion": "Learner demonstrates safe sequencing without relying on a fixed pattern regardless of conditions.",
    "keywords": "traffic pattern pattern entry crosswind downwind turn base separation",
    "refs": [
      "FAA AIM Chapter 4",
      "https://www.faa.gov/air_traffic/publications/",
      "AFH Chapters 8–9",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "VII-F": {
    "objective": "Teach short-field landing accuracy without accepting an unstable approach.",
    "teach": "Use the approved performance and approach setup for actual conditions. Choose a touchdown target and brief go-around triggers. Do not use one generic speed or force the airplane down to hit a mark.",
    "scenario": "The learner floats beyond the planned touchdown point on a short runway.",
    "check": "Ask the learner to identify the decision point before touching down and explain the risk of forcing a touchdown.",
    "criterion": "Learner recognizes the missed plan, chooses a timely go-around when unsafe, and uses current task/POH standards.",
    "keywords": "short field landing stabilized approach float obstacle",
    "refs": [
      "AFH Chapter 9",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "VII-N": {
    "objective": "Recognize when and why to discontinue a landing.",
    "teach": "Brief a stabilized-approach/decision gate, go-around path, traffic/wind and aircraft-specific configuration changes. Execute with control first; communicate as workload allows.",
    "scenario": "The student is high and fast and says this checkride landing must count.",
    "check": "Have the student call the go-around, state why, and identify the applicable checklist or aircraft sequence.",
    "criterion": "Learner promptly makes the safe decision and demonstrates or explains the associated aircraft limits.",
    "keywords": "unstable landing inflight go around rejected landing go-around",
    "refs": [
      "AFH Chapter 9",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "VIII-D": {
    "objective": "Teach controlled descent and prevent speed, altitude and configuration errors.",
    "teach": "Set and verify the descent plan, trim, maintain coordination, and use visual and instrument cues. Correct the cause, not just the indicated symptom.",
    "scenario": "The student fixates on a target altitude and allows speed to creep up in a descending turn.",
    "check": "Have them identify what to monitor, what changed and an appropriate correction.",
    "criterion": "Learner explains and demonstrates coordinated flight, planned airspeed, and recovery to the desired path.",
    "keywords": "straight descents descending turns common errors speed trim",
    "refs": [
      "AFH Chapter 3",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "IX-A": {
    "objective": "Teach coordinated steep turns and energy management.",
    "teach": "Brief entry and target from the ACS and POH. Set an outside reference and compare attitude, bank, altitude, and speed; teach anticipation of rollout rather than reacting late.",
    "scenario": "The student looks inside, loses altitude and adds abrupt back pressure.",
    "check": "Ask them to diagnose the trend, identify one outside cue, and explain load factor and stall margin.",
    "criterion": "Learner maintains coordination, demonstrates an appropriate correction, and states current task standards.",
    "keywords": "steep turns rollout altitude load factor",
    "refs": [
      "AFH Chapter 10",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "IX-B": {
    "objective": "Teach a safe steep spiral around a ground reference.",
    "teach": "Use a stable glide and vary bank with wind to maintain radius within task limits. Brief terrain, traffic, emergency options and the completion altitude before entry.",
    "scenario": "The student tries to hold the same bank through a strong wind and the radius changes.",
    "check": "Ask at which part of the turn bank is adjusted and what would force discontinuation.",
    "criterion": "Learner explains wind effects and maintains clear recovery room, rather than tightening regardless of safety.",
    "keywords": "steep spiral wind radius bank",
    "refs": [
      "AFH Chapter 10",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "IX-C": {
    "objective": "Teach the purpose and two phases of a chandelle.",
    "teach": "Use the published climbing-turn sequence and outside orientation; explain how pitch, bank, speed and coordination change. Compare the demonstration to the selected ACS and POH.",
    "scenario": "Learner rolls wings level early and tries to chase an exact heading at the expense of coordination.",
    "check": "Have them sketch the two phases and name one cue for the transition and completion.",
    "criterion": "Learner teaches the sequence and identifies why abrupt inputs near low speed are unsafe.",
    "keywords": "chandelle maximum performance climbing turn",
    "refs": [
      "AFH Chapter 10",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "IX-D": {
    "objective": "Teach energy management and symmetry in lazy eights.",
    "teach": "Explain how pitch, bank and airspeed change continuously; use outside landmarks and check key points rather than freezing pitch or bank.",
    "scenario": "The student speeds up at 180° and produces a lopsided pair.",
    "check": "Ask for what they would watch earlier in each half and how they would evaluate symmetry and coordination.",
    "criterion": "Learner identifies a likely cause and a specific cue, then verifies the current ACS targets.",
    "keywords": "lazy eights lazy eight symmetry airspeed common errors",
    "refs": [
      "AFH Chapter 10",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "IX-E": {
    "objective": "Teach how ground track changes with wind.",
    "teach": "Draw wind relative to a point and use groundspeed, bank and turn radius to explain the varying bank required. Select an area and altitude that comply with terrain, hazards and applicable rules.",
    "scenario": "The learner holds a fixed bank during turns around a point and loses the desired radius.",
    "check": "Have the learner predict which segment needs more or less bank and why; add a nearby obstacle to force reassessment.",
    "criterion": "Learner predicts ground-track change and identifies a safe reset or alternate area.",
    "keywords": "ground reference maneuvers wind drift turns around a point S turns rectangular course",
    "refs": [
      "AFH Chapter 7",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook",
      "14 CFR § 91.119",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91#91.119"
    ]
  },
  "IX-F": {
    "objective": "Explain pivotal altitude and keep pylon practice safe.",
    "teach": "Distinguish the line-of-sight relationship from a constant-radius turn. Discuss how groundspeed changes pivotal altitude; do not salvage a poor setup with hazardous low maneuvering.",
    "scenario": "A stronger wind changes groundspeed as the learner transitions between pylons.",
    "check": "Ask what happens to pivotal altitude and what to do if the required setup conflicts with terrain clearance.",
    "criterion": "Learner explains the relationship and chooses a safe reset or discontinuation over an unsafe correction.",
    "keywords": "eights on pylons pivotal altitude wind groundspeed",
    "refs": [
      "AFH Chapter 7",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "X-F": {
    "objective": "Teach cross-controlled stall recognition in the relevant scenario.",
    "teach": "Use a base-to-final overshoot example. Separate a controlled slip from an unintended skidding turn; teach recognition, prevention and prompt recovery per approved procedures. Check the ACS altitude floor and restrictions before any demonstration.",
    "scenario": "A student adds inside rudder to tighten the turn while holding opposite aileron.",
    "check": "Ask what warning signs appeared and what decision prevents the situation before stall onset.",
    "criterion": "Learner identifies the skid, reduces the demand for the turn or goes around, and explains the aircraft-specific recovery priority.",
    "keywords": "cross-controlled stall skid base final overshoot",
    "refs": [
      "AFH Chapter 5",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "X-G": {
    "objective": "Teach how trim and power changes can increase angle of attack.",
    "teach": "Explain the difference between holding attitude and relying on trim. Use approved aircraft procedures and brief the recovery altitude before any demonstration.",
    "scenario": "During an approach-to-go-around transition the nose rises rapidly when power changes.",
    "check": "Have the learner demonstrate or narrate which cue requires immediate correction and how to confirm safe configuration.",
    "criterion": "Learner controls attitude, adjusts trim after control is established, and verifies aircraft-specific procedures.",
    "keywords": "elevator trim stall go around power pitch",
    "refs": [
      "AFH Chapter 5",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "X-H": {
    "objective": "Distinguish initial stall recovery from a secondary stall.",
    "teach": "Teach why pulling too early or too hard can raise angle of attack back above critical. Agree on the scenario and complete by the applicable ACS minimum altitude; brief escape conditions and aircraft limits.",
    "scenario": "The trainee breaks the initial stall but aggressively pulls to regain altitude.",
    "check": "Ask them to identify the second stall cue and explain why accepting safe altitude loss protects the recovery.",
    "criterion": "Learner correctly prioritizes angle of attack and explains the recovery from both events.",
    "keywords": "secondary stall angle of attack training recovery altitude",
    "refs": [
      "AFH Chapter 5",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "XI-A": {
    "objective": "Teach a basic instrument cross-check without fixation.",
    "teach": "Link an attitude/control indication to performance instruments; detect trends and verify that the instrument or data source is reliable. Use current ACS for task standards.",
    "scenario": "A learner stares at the altimeter while heading and airspeed drift.",
    "check": "Ask them to narrate a cross-check that catches the trend and correction.",
    "criterion": "Learner uses a repeatable scan and states evidence that the correction worked.",
    "keywords": "instrument straight level cross-check fixation scan",
    "refs": [
      "FAA Instrument Flying Handbook, handbooks index",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation"
    ]
  },
  "XI-E": {
    "objective": "Recognize unusual attitudes without chasing an isolated indication.",
    "teach": "Use instrument cross-check and approved procedures; preserve orientation and avoid overstress. Teach when to transfer control or terminate a demonstration.",
    "scenario": "The primary display seems inconsistent with backup indications during a practice upset.",
    "check": "Have the learner explain which indications confirm attitude and where aircraft-specific recovery procedures come from.",
    "criterion": "Learner identifies a trustworthy attitude, uses correct recovery priorities and verifies the result.",
    "keywords": "unusual flight attitudes instrument upset abnormal",
    "refs": [
      "AFH Chapter 5",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook",
      "FAA Instrument Flying Handbook, handbooks index",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation"
    ]
  },
  "XII-A": {
    "objective": "Teach emergency descent decision-making and flightpath risk.",
    "teach": "Identify the actual emergency; apply the aircraft emergency procedure and select a safe level-off with traffic and terrain in mind. No generic airspeed overrides the POH.",
    "scenario": "Smoke is reported while terrain and traffic limit easy descent.",
    "check": "Ask the learner to describe what controls the initial descent and what would make them stop at a higher altitude.",
    "criterion": "Learner identifies the emergency, respects limitations and plans a safe recovery and landing option.",
    "keywords": "emergency descent smoke fire terrain",
    "refs": [
      "AFH Chapter 18",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "XII-B": {
    "objective": "Teach a forced-landing plan that changes with wind and range.",
    "teach": "Maintain aircraft control and get to the approved target, then update a realistic landing site with terrain, wind, and reach. Use approved emergency checklist and communicate when able.",
    "scenario": "The original field is no longer in reachable glide range after a turn into stronger wind.",
    "check": "Ask the learner to reprioritize two alternate sites and explain the assumptions behind reach.",
    "criterion": "Learner identifies a reachable option without stretching the glide, demonstrates re-evaluation and follows checklist priorities.",
    "keywords": "emergency landing simulated engine failure forced landing glide",
    "refs": [
      "AFH Chapter 18",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "XII-C": {
    "objective": "Separate aircraft control from diagnosis and checklist execution.",
    "teach": "Maintain control and identify the indications; use the airplane’s approved abnormal checklist. Verify the affected system before changing configuration or securing equipment. Do not restart an unresolved fault by habit.",
    "scenario": "An electrical warning appears, one display goes dark, and the student considers cycling a circuit breaker.",
    "check": "Ask what information is confirmed, what backup is available, which approved checklist applies, and whether to land.",
    "criterion": "Learner preserves control, does not improvise prohibited actions, and communicates an appropriate diversion or landing plan.",
    "keywords": "systems malfunction electrical alternator circuit breaker pitot smoke",
    "refs": [
      "AFH Chapter 18",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "XIV-A": {
    "objective": "Secure the airplane and give a useful student critique.",
    "teach": "Use the approved shutdown and securing checklist; record and report discrepancies to the operator. Ask for student self-assessment before assigning a specific skill to practice next.",
    "scenario": "After parking, the learner notices a new abnormal indication, minimizes it, then wants a broad 'how did I do?'",
    "check": "Have them document the observation accurately, identify next action and describe their own improvement target.",
    "criterion": "Learner secures the airplane, does not make an unsupported airworthiness determination, and can state a measurable practice goal.",
    "keywords": "postflight parking shutdown securing discrepancy critique",
    "refs": [
      "AFH Chapter 2",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook",
      "AIH Chapter 6",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/aviation_instructors_handbook"
    ]
  },
  "VII-A": {
    "objective": "Demonstrate a normal takeoff with runway alignment and aircraft-specific targets.",
    "teach": "Confirm runway and clearance, wind, available distance, performance, expected indications and planned reject point. Establish the POH liftoff and climb targets; verify flightpath before after-takeoff checks.",
    "scenario": "Engine indications are abnormal early in the roll and the student wants to continue.",
    "check": "Have them call the abnormal cue and describe the next action while runway remains.",
    "criterion": "Learner recognizes a reject trigger, protects control and uses normal or abnormal aircraft procedure as appropriate.",
    "keywords": "normal takeoff runway reject engine indications climb",
    "refs": [
      "AFH Chapter 6",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "VII-B": {
    "objective": "Show a stable approach, wind correction and positive landing decision.",
    "teach": "Brief speed, configuration, runway, aiming point and missed approach or go-around. Use the aircraft checklist and approved crosswind technique, rather than a generic numerical setup.",
    "scenario": "Gusts increase on short final and the learner starts drifting toward the runway edge.",
    "check": "Ask which condition is no longer met, how to recover a stable approach if appropriate, and when to discontinue.",
    "criterion": "Learner maintains directional control and makes a timely landing or go-around decision.",
    "keywords": "normal approach landing crosswind gust touchdown flare",
    "refs": [
      "AFH Chapter 9",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "VII-C": {
    "objective": "Teach what changes on a soft-field takeoff.",
    "teach": "Use the aircraft-approved surface, configuration, speed and clearance plan. Manage nosewheel loading and accelerate safely rather than forcing a premature climb or remaining low near obstacles.",
    "scenario": "The student tries to climb at a speed below the approved target immediately after liftoff.",
    "check": "Ask what cue tells them the aircraft is ready to leave ground effect and what obstacle assumptions matter.",
    "criterion": "Learner explains the transition without using an invented speed or violating limits.",
    "keywords": "soft field takeoff ground effect obstacles",
    "refs": [
      "AFH Chapter 6",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "VII-D": {
    "objective": "Teach a controlled touchdown on a suitable soft surface.",
    "teach": "Check the surface, performance and wind before deciding to land. Use approved procedures to control touchdown and manage nosewheel load, steering, braking and rollout.",
    "scenario": "A wet soft surface worsens as the trainee approaches.",
    "check": "Ask which conditions would make the learner reject the landing and what they will monitor on rollout if safe.",
    "criterion": "Learner reevaluates conditions before commitment and uses an appropriate touchdown and rollout plan.",
    "keywords": "soft field landing soft surface touchdown rollout",
    "refs": [
      "AFH Chapter 9",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "VII-E": {
    "objective": "Teach departure performance and decision margins for a short runway.",
    "teach": "Begin with actual runway distance, obstacle data, elevation, wind, temperature, weight, runway condition and POH chart. Verify takeoff technique and climb targets rather than relying on memorized distances.",
    "scenario": "The baseline chart fits, but the latest temperature, tailwind, or surface moves forecast performance beyond conservative margins.",
    "check": "Have them calculate again from the actual chart, identify a no-go, and propose an alternative.",
    "criterion": "Learner uses chart limits and can explain how the new conditions change the decision.",
    "keywords": "short field takeoff obstacle maximum performance climb",
    "refs": [
      "AFH Chapter 6",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "VII-M": {
    "objective": "Teach when a slip helps and when a go-around is safer.",
    "teach": "Explain forward and side slip using a simple drawing; check aircraft limitations, configuration, airspeed indications, wind and landing alignment. Avoid improvised techniques near terrain.",
    "scenario": "The trainee is high and asks to slip with the landing configuration already selected.",
    "check": "Ask how they verify whether that configuration is allowed and when to abandon the approach.",
    "criterion": "Learner distinguishes use cases, checks POH and sets safe exit criteria.",
    "keywords": "slip forward side crosswind descent approach",
    "refs": [
      "AFH Chapter 9",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "VII-O": {
    "objective": "Teach a power-off accuracy approach without stretching the glide.",
    "teach": "Brief a touchdown reference; use actual wind and energy to plan the path. Compare performance to current ACS while keeping the ability to go around; this is a maneuver, not a reason to accept an unsafe landing.",
    "scenario": "The student tries to extend glide by raising the nose with too little energy.",
    "check": "Ask what change would have worked earlier and what decision protects safety now.",
    "criterion": "Learner manages energy and chooses to discontinue rather than force a landing outside safe conditions.",
    "keywords": "power off 180 accuracy approach and landing glide touchdown",
    "refs": [
      "AFH Chapter 9",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "X-A": {
    "objective": "Teach the margin between slow flight and a stall warning.",
    "teach": "Brief the ACS setup and aircraft restrictions. Describe the cues, place special emphasis on coordination and control effectiveness, and recover from a warning as appropriate to the tasked procedure.",
    "scenario": "A learner tries to hold altitude with increasing pitch while slowing and starts to hear a warning.",
    "check": "Have them identify the relevant warning and demonstrate what changes restore an appropriate margin.",
    "criterion": "Learner distinguishes the ACS slow-flight objective from a stall and demonstrates recovery or transition at appropriate cues.",
    "keywords": "maneuvering slow flight stall warning coordination",
    "refs": [
      "AFH Chapter 5",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "X-B": {
    "objective": "Explain how configuration, angle of attack and loading alter control feel and stall cues.",
    "teach": "Use a sketch or graph and approved aircraft figures to connect lift, drag and available power. Compare configurations by condition; use the ACS and aircraft limitations for demonstration, speed markings and altitude.",
    "scenario": "The student treats a published stalling speed as unchanged with weight and bank.",
    "check": "Have the learner sketch why the indication changes between two realistic configurations, identify the source and explain how they would preserve margin in each.",
    "criterion": "Learner identifies critical angle of attack, predicts the effect of the changed conditions and names the airplane-specific source.",
    "keywords": "flight characteristics demo critical angle of attack why does this aircraft stall airspeeds K4 K7f power curve",
    "refs": [
      "PHAK Chapters 5 and 11",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak",
      "AFH Chapter 5",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "X-C": {
    "objective": "Teach recognition and recovery from a power-off stall.",
    "teach": "Describe an approach/landing scenario, entry and recognition cues. Reduce angle of attack as the first recovery priority and apply the approved aircraft-specific procedure. Look up the applicable ACS minimum completion altitude before the demonstration.",
    "scenario": "The trainee tries to eliminate altitude loss by adding power without first correcting angle of attack.",
    "check": "Ask what came first, what cue confirmed recovery and what would cause a secondary stall.",
    "criterion": "Learner recognizes entry cues and follows the approved recovery; no invented altitude, sequence or airspeed substitutes.",
    "keywords": "power off stall power-off stall approach stall reduce angle of attack",
    "refs": [
      "AFH Chapter 5",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "X-D": {
    "objective": "Teach a departure stall with clear cues and safety limits.",
    "teach": "Brief the desired demonstration condition, allowed configurations, recovery altitude and transition. Use coordinated flight and correct excessive angle of attack promptly under the approved procedure.",
    "scenario": "After liftoff in a training scenario, the learner pulls toward the horizon and lets the nose yaw.",
    "check": "Ask which cues triggered a correction and how they would avoid the departure stall.",
    "criterion": "Learner describes avoidance, recognizes stall onset, and follows aircraft-specific recovery priorities.",
    "keywords": "power on departure stall pitch yaw",
    "refs": [
      "AFH Chapter 5",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "X-E": {
    "objective": "Explain why increased load factor can raise stall speed.",
    "teach": "Connect bank/load, required lift and angle of attack; use a controlled briefing and approved aircraft limitations. Do not assume the same setup as a power-off approach stall.",
    "scenario": "A student believes a stall cannot occur at a speed above the published unaccelerated figure.",
    "check": "Have them compare a coordinated higher-load turn with a lower-load situation and identify a safe recovery priority.",
    "criterion": "Learner recognizes the danger of abrupt loading and applies current ACS/POH guidance.",
    "keywords": "accelerated stall load factor steep turn",
    "refs": [
      "AFH Chapter 5",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "X-I": {
    "objective": "Teach spin avoidance and the aircraft-approved recovery.",
    "teach": "Explain the stall-plus-yaw scenario and distinguish prevention, recognition and recovery. The approved POH/AFM, airplane authorization and training restrictions govern any real demonstration; a generic mnemonic is not authority.",
    "scenario": "The student knows a generic recovery mnemonic but it differs from the aircraft manual.",
    "check": "Ask where they'd verify authorization and how they would respond differently based on aircraft-specific instructions.",
    "criterion": "Learner cites the actual aircraft procedure and eligibility, and explains recognition and prevention without guessing.",
    "keywords": "spin awareness recovery PARE aircraft approved POH",
    "refs": [
      "AFH Chapter 5",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
    ]
  },
  "XI-B": {
    "objective": "Teach a constant-airspeed climb by reference to instruments.",
    "teach": "Set and verify attitude and power; cross-check speed, heading, vertical trend and any reliable backup. Teach planned lead for level-off without fixation.",
    "scenario": "The learner holds a constant pitch indication but the speed is trending away from target.",
    "check": "Ask which instrument trend shows the problem and what controlled adjustment they expect to work.",
    "criterion": "Learner explains the correction and demonstrates the current ACS parameter targets.",
    "keywords": "instrument constant airspeed climb level off cross check",
    "refs": [
      "FAA Instrument Flying Handbook, handbooks index",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation"
    ]
  },
  "XI-C": {
    "objective": "Teach a constant-airspeed descent without losing scan.",
    "teach": "Set recommended attitude and power, trim and confirm airspeed and heading trends. Brief level-off and cross-check instead of chasing one display.",
    "scenario": "The learner chases altitude with large control changes and picks up speed.",
    "check": "Ask what airspeed/attitude signals they would look for and how they will catch the trend early.",
    "criterion": "Learner holds the desired flightpath and transitions out of descent using coordinated measured inputs.",
    "keywords": "instrument constant airspeed descent scan",
    "refs": [
      "FAA Instrument Flying Handbook, handbooks index",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation"
    ]
  },
  "XI-D": {
    "objective": "Teach a turn to an assigned heading by instruments.",
    "teach": "Use an appropriate entry, cross-check bank, heading and performance, and lead rollout based on the actual turn. Keep checking instrument reliability.",
    "scenario": "The student rolls out late and tries to fix a heading overshoot with a fast correction.",
    "check": "Ask what early cue would have prevented the overshoot and how to verify the next change.",
    "criterion": "Learner makes a controlled rollout and demonstrates assigned ACS parameters.",
    "keywords": "instrument turns to heading rollout standard rate",
    "refs": [
      "FAA Instrument Flying Handbook, handbooks index",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation"
    ]
  },
  "XII-D": {
    "objective": "Teach how available emergency equipment changes your plan.",
    "teach": "Identify installed or carried equipment and operating instructions. Consider route, terrain, weather, occupants and rescue; distinguish required equipment from optional equipment suited to the mission.",
    "scenario": "A winter cross-country is planned over remote terrain with summer equipment aboard.",
    "check": "Ask which item is legally required, which adds a safety margin and how the learner would use it.",
    "criterion": "Learner verifies equipment requirements and demonstrates or explains practical deployment.",
    "keywords": "emergency equipment survival gear ELT rescue",
    "refs": [
      "AFH Chapter 18",
      "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook",
      "14 CFR § 91.207",
      "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91#91.207"
    ]
  }
};

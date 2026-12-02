/* ==========================================================================
   cards.js — the scenario deck.
   Every card is a small decision problem: three responses, each with a real
   cost. Effects are deltas applied by the state machine.

   keys: insulin · glucagon · adrenaline · cortisol · budget · glucose
         brain · muscles · mood
   ========================================================================== */

export const CARDS = [
  {
    id: 'cake',
    title: 'SURPRISE BIRTHDAY CAKE',
    kicker: 'FLOOR 4 — BREAK ROOM',
    art: 'cake',
    narration:
      'A cake has appeared in the break room with your name on it. You have never met the person who organized this. She is watching you from behind the printer.',
    options: [
      {
        label: 'Eat a slice. Be a team player.',
        effects: { glucose: 52, mood: 12, muscles: 5, insulin: -10, cortisol: 3 },
        result: 'You said "just a small one" three times. The cake disagreed.',
      },
      {
        label: 'Bolus for it like a professional.',
        effects: { insulin: -20, glucose: 16, brain: 3, mood: 5 },
        result: 'You did arithmetic at a party. Everyone was uncomfortable. Glucose was fine.',
      },
      {
        label: 'Decline. "I\'m good, thanks."',
        effects: { mood: -11, brain: 4, cortisol: 4, glucose: -4 },
        result: 'You are now the person who does not eat cake. This is a permanent identity.',
      },
    ],
  },
  {
    id: 'sensor',
    title: 'SENSOR WARM-UP OUTAGE',
    kicker: 'YOUR LEFT ARM',
    art: 'sensor',
    narration:
      'Your sensor has been "warming up" for 47 minutes. The app suggests you try again later. Your body suggests nothing at all, which is worse.',
    options: [
      {
        label: 'Fingerstick every 20 minutes.',
        effects: { brain: 6, mood: -4, cortisol: 7, adrenaline: 5, glucose: -3 },
        result: 'Ten pricks, one thumb, zero regrets.',
      },
      {
        label: 'Vibes-based management.',
        effects: { glucose: 22, brain: -7, cortisol: 9 },
        result: 'You felt "probably fine". The board felt otherwise.',
      },
      {
        label: 'Buy a replacement from petty cash.',
        effects: { budget: -8, brain: 5, mood: 4, cortisol: -4 },
        result: 'Procurement approved it in nine days. It arrived today. Extremely useful.',
      },
    ],
  },
  {
    id: 'dawn',
    title: 'DAWN PHENOMENON, 03:00',
    kicker: 'YOUR BEDROOM',
    art: 'dawn',
    narration:
      'It is three in the morning. Your liver has decided to hold an unscheduled earnings call and is releasing glucose to investors.',
    options: [
      {
        label: 'Take two units and go back to sleep.',
        effects: { insulin: -12, glucose: -30, brain: 4, mood: 2 },
        result: 'You did algebra half-asleep. It worked.',
      },
      {
        label: 'Ignore it. Sleep is a human right.',
        effects: { glucose: 38, brain: -5, mood: 4 },
        result: 'You slept beautifully. Your blood did not.',
      },
      {
        label: 'Wake up properly and log everything.',
        effects: { cortisol: 8, mood: -6, brain: 6, glucose: -18 },
        result: 'A beautiful spreadsheet. A terrible night.',
      },
    ],
  },
  {
    id: 'pizza',
    title: 'QUARTERLY ALL-HANDS',
    kicker: 'AUDITORIUM — WITH PIZZA',
    art: 'pizza',
    narration:
      'The CEO announces record synergy. There are fourteen boxes of pizza and one salad, which is a metaphor nobody in the room has time to unpack.',
    options: [
      {
        label: 'Two slices and a proper bolus.',
        effects: { insulin: -22, glucose: 30, mood: 10, muscles: 4 },
        result: 'The salad was decoration. You understood the assignment.',
      },
      {
        label: 'The salad. Just the salad.',
        effects: { mood: -8, brain: 3, glucose: -8 },
        result: 'You ate leaves while Accounting cheered.',
      },
      {
        label: 'Skip the food. Work the room.',
        effects: { budget: 6, mood: 4, cortisol: 6, glucose: 4 },
        result: 'You shook eleven hands and forgot nine names.',
      },
    ],
  },
  {
    id: 'stairs',
    title: 'THE ELEVATOR IS BROKEN',
    kicker: 'LOBBY — 14 FLOORS',
    art: 'stairs',
    narration:
      'Facilities says the elevator is "under review". Your office is on the fourteenth floor. There is a stairwell, and there is your dignity.',
    options: [
      {
        label: 'Take the stairs. Cardio.',
        effects: { glucose: -32, muscles: 8, mood: 3, cortisol: 5 },
        result: 'Fourteen flights. Your quadriceps have filed a formal complaint.',
      },
      {
        label: 'Wait for the repair crew.',
        effects: { cortisol: 8, mood: -6, budget: -2, glucose: 10 },
        result: 'You waited ninety minutes and then took the stairs anyway.',
      },
      {
        label: 'Work from the lobby today.',
        effects: { brain: -4, mood: 6, budget: -5, glucose: 2 },
        result: 'You took three calls next to a ficus.',
      },
    ],
  },
  {
    id: 'coffee',
    title: 'THE COFFEE MACHINE DIED',
    kicker: 'KITCHEN — FLOOR 6',
    art: 'coffee',
    narration:
      'The machine displays "DESCALE ME" and then nothing at all. Floor 6 has already formed a support group and a Slack channel.',
    options: [
      {
        label: 'Buy coffee for the whole floor.',
        effects: { budget: -12, mood: 14, cortisol: -3 },
        result: 'You are briefly a hero. It cost twelve budget units and your parking spot.',
      },
      {
        label: 'Caffeine is a stress hormone. Abstain.',
        effects: { mood: -10, cortisol: -6, brain: -3, glucose: -4 },
        result: 'You are technically correct, and everyone hates you.',
      },
      {
        label: 'File an extremely angry ticket.',
        effects: { cortisol: 7, mood: 3, budget: 2 },
        result: 'Ticket #4471. Status: "Acknowledged".',
      },
    ],
  },
  {
    id: 'microwave',
    title: 'SOMEONE MICROWAVED FISH',
    kicker: 'FLOOR 5 — VENTILATION',
    art: 'microwave',
    narration:
      'The smell has entered the ventilation system and, spiritually, your bloodstream. Nobody will admit to owning the fish.',
    options: [
      {
        label: 'Evacuate to the roof.',
        effects: { mood: 8, brain: 3, glucose: -6, cortisol: -4 },
        result: 'Fresh air. The roof is now your office.',
      },
      {
        label: 'Open every window and endure.',
        effects: { cortisol: 8, mood: -9, adrenaline: -6 },
        result: 'You will smell this in your dreams until retirement.',
      },
      {
        label: 'Email all-staff about microwave policy.',
        effects: { mood: -4, budget: 3, cortisol: 5, brain: 2 },
        result: 'You are now, officially and permanently, the Fish Cop.',
      },
    ],
  },
  {
    id: 'meeting',
    title: 'MEETING MOVED TO 07:00',
    kicker: 'CALENDAR — "QUICK SYNC"',
    art: 'meeting',
    narration:
      'The invite says "quick sync". The invite is lying. It has thirty-four attendees, no agenda, and a dial-in from a conference room in the same building.',
    options: [
      {
        label: 'Attend. Say "let\'s take this offline" four times.',
        effects: { cortisol: 10, mood: -7, budget: 4, brain: -2, adrenaline: -8 },
        result: 'Nothing was decided. A follow-up was scheduled to decide nothing again.',
      },
      {
        label: 'Decline with a calm "conflict".',
        effects: { mood: 6, brain: 2, budget: -3, cortisol: -3 },
        result: 'You protected your morning. HR noticed, and wrote it down.',
      },
      {
        label: 'Send an intern.',
        effects: { mood: -3, cortisol: 4, budget: 2, brain: 3 },
        result: 'The intern now knows your calendar better than you do.',
      },
    ],
  },
  {
    id: 'night',
    title: 'LATE-NIGHT DEPLOYMENT',
    kicker: 'YOUR DESK — 02:47',
    art: 'night',
    narration:
      'Production is down. You are the only person who can press the button. The button is on a page nobody has opened since 2019.',
    options: [
      {
        label: 'Stay and fix it yourself.',
        effects: { cortisol: 12, brain: -5, mood: -6, budget: 8, adrenaline: -10 },
        result: 'Fixed at 04:10. You now have a personal relationship with the vending machine.',
      },
      {
        label: 'Delegate to the on-call engineer.',
        effects: { mood: 3, cortisol: 3, budget: -5, brain: 2 },
        result: 'They fixed it. You slept. Leadership called this "empowerment".',
      },
      {
        label: 'Roll back and go to bed.',
        effects: { cortisol: 2, budget: -3, mood: 5, brain: 2 },
        result: 'Reverted. Everything is fine. Nobody will ever know.',
      },
    ],
  },
  {
    id: 'donut',
    title: 'THE INTERN BROUGHT DONUTS',
    kicker: 'KITCHEN — TWO DOZEN',
    art: 'donut',
    narration:
      'A new intern has brought two dozen donuts as a thank-you. They have not yet learned how this place works. You have.',
    options: [
      {
        label: 'One donut. One bolus. One adult.',
        effects: { insulin: -14, glucose: 22, mood: 8 },
        result: 'The glaze was worth it. You told absolutely no one.',
      },
      {
        label: 'Two donuts. No bolus. YOLO.',
        flag: 'intern_witness',
        effects: { glucose: 48, mood: 14, brain: -4, cortisol: 2 },
        result: 'Bold. Reckless. Delicious. The afternoon is going to be a ride.',
      },
      {
        label: 'Thank them and pass the box along.',
        effects: { mood: 3, brain: 3, glucose: -2 },
        result: 'The box reached Floor 7 in four minutes flat.',
      },
    ],
  },
  {
    id: 'virus',
    title: 'FLU SEASON HITS FLOOR 3',
    kicker: 'OPEN PLAN — EVERYONE SNEEZING',
    art: 'virus',
    narration:
      'Half the floor is sneezing. Infection raises glucose, and everyone is breathing in your general direction with enthusiasm.',
    options: [
      {
        label: 'Work from home immediately.',
        effects: { cortisol: -6, mood: 8, budget: -4, glucose: -4 },
        result: 'You attended every meeting in a hoodie. Nobody could tell.',
      },
      {
        label: 'Mask up and stay at your desk.',
        effects: { cortisol: 6, mood: -3, budget: 2, glucose: 10, adrenaline: -8 },
        result: 'You survived. Your immune system is now on the org chart.',
      },
      {
        label: 'Vitamin C and aggressive denial.',
        effects: { glucose: 16, brain: -3, mood: -2, cortisol: 4 },
        result: 'The denial worked beautifully until Thursday.',
      },
    ],
  },
  {
    id: 'heat',
    title: 'AIR CONDITIONING FAILURE',
    kicker: 'WHOLE BUILDING — 34°C',
    art: 'heat',
    narration:
      'Facilities says the AC is "performing within tolerance". The thermometer, which cannot be gaslit, says 34 degrees.',
    options: [
      {
        label: 'Buy fans for the entire floor.',
        effects: { budget: -10, mood: 12, cortisol: -4 },
        result: 'Twelve fans. One microclimate. Morale restored for one afternoon.',
      },
      {
        label: 'Work from a café with AC.',
        effects: { budget: -6, mood: 6, cortisol: -2, glucose: 8 },
        result: 'You ordered one espresso and stayed for five hours.',
      },
      {
        label: 'Complain loudly in the group chat.',
        effects: { mood: 4, cortisol: 7, brain: -2, adrenaline: -6 },
        result: 'Forty-seven thumbs up. Zero degrees of cooling.',
      },
    ],
  },
  {
    id: 'gym',
    title: 'GYM DISCOUNT IN YOUR INBOX',
    kicker: 'CORPORATE WELLNESS',
    art: 'gym',
    narration:
      'Corporate wellness has negotiated a gym membership for all staff. The email contains three exclamation marks and one waiver.',
    options: [
      {
        label: 'Sign up. Go once. Feel virtuous.',
        effects: { budget: -6, muscles: 10, mood: 6, glucose: -12 },
        result: 'One session. Forty photographs of that session. Net positive.',
      },
      {
        label: 'Sign up and never go.',
        effects: { budget: -6, mood: 2, muscles: -2 },
        result: 'You are now funding a building you have visited exactly once.',
      },
      {
        label: 'Delete the email.',
        effects: { muscles: -4, mood: -2, budget: 2 },
        result: 'Deleted. The email will return. The email always returns.',
      },
    ],
  },
  {
    id: 'vending',
    title: 'VENDING MACHINE RESTOCKED',
    kicker: 'FLOOR 5 — ROW B',
    art: 'vending',
    narration:
      'Row B is full again. Row B is entirely chocolate. Row B knows exactly what it is doing and has no plan to stop.',
    options: [
      {
        label: 'Row B, item four.',
        effects: { insulin: -10, glucose: 30, mood: 9 },
        result: 'The machine took your coin and, in a sense, your dignity.',
      },
      {
        label: 'Buy the bar labeled "protein".',
        effects: { insulin: -6, glucose: 12, muscles: 3, mood: -2 },
        result: 'It tastes like a cardboard apology with a hint of dates.',
      },
      {
        label: 'Walk past it with purpose.',
        effects: { mood: 3, brain: 3, glucose: -6, cortisol: 2 },
        result: 'You did not look at Row B. Row B looked at you.',
      },
    ],
  },
  {
    id: 'baklava',
    title: 'KAREN FROM ACCOUNTING',
    kicker: 'YOUR DESK — HOMEMADE',
    art: 'baklava',
    narration:
      'Karen has brought homemade baklava. It is roughly four hundred calories per square, and she is watching you from a distance of one metre.',
    options: [
      {
        label: 'Eat three. Compliment the pistachios.',
        effects: { glucose: 60, mood: 14, insulin: -16, cortisol: 4 },
        result: 'Karen is delighted. Your pancreas is a distant memory.',
      },
      {
        label: 'Eat one. Nurse it for twenty minutes.',
        effects: { glucose: 22, mood: 7, insulin: -8 },
        result: 'One square, twenty minutes, an ocean of small talk.',
      },
      {
        label: '"I\'m allergic to joy, Karen."',
        flag: 'karen_grudge',
        effects: { mood: -10, cortisol: 5, glucose: -4 },
        result: 'Karen will remember this at review time. Karen remembers everything.',
      },
    ],
  },
  {
    id: 'sweat',
    title: 'SUDDEN COLD SWEAT',
    kicker: 'YOUR DESK — HANDS SHAKING',
    art: 'sweat',
    narration:
      'Your hands are shaking and your shirt is damp. This is either hypoglycemia or the quarterly numbers. Both are on the table.',
    options: [
      {
        label: 'Treat it: fifteen grams of fast carbs.',
        effects: { glucose: 34, mood: 6, brain: 4 },
        result: 'Fifteen minutes later you are, technically, a person again.',
      },
      {
        label: 'Check the numbers first.',
        effects: { glucose: -12, brain: -6, cortisol: 8, budget: 3 },
        result: 'The numbers were fine. You were not.',
      },
      {
        label: 'Ignore it and keep typing.',
        effects: { glucose: -20, brain: -9, mood: -4 },
        result: 'The email had four typos and one existential crisis.',
      },
    ],
  },
  {
    id: 'wellness',
    title: 'MANDATORY WELLNESS WEBINAR',
    kicker: 'HR — "THRIVING UNDER PRESSURE"',
    art: 'wellness',
    narration:
      'HR has scheduled a webinar on stress management at 16:00. Attendance is mandatory. Cameras must be on. The irony is not discussed.',
    options: [
      {
        label: 'Attend with the camera off.',
        effects: { cortisol: -5, mood: 4, budget: -2, brain: 2 },
        result: 'You learned about box breathing and used none of it.',
      },
      {
        label: 'Attend, camera on, ask a thoughtful question.',
        effects: { mood: 8, cortisol: 4, budget: 4 },
        result: 'You were described as "engaged". It will appear in your review.',
      },
      {
        label: 'Skip it. "Customer emergency."',
        effects: { mood: -5, cortisol: 6, budget: 3 },
        result: 'Nobody checked. Everybody knew.',
      },
    ],
  },
  {
    id: 'alarm',
    title: '47 ALERTS IN 20 MINUTES',
    kicker: 'YOUR PHONE — NONSTOP',
    art: 'alarm',
    narration:
      'Your phone is vibrating continuously. Every alert says the same four words: CHECK YOUR GLUCOSE. It is not helping. It has never helped.',
    options: [
      {
        label: 'Silence all alerts.',
        effects: { brain: -5, cortisol: -4, mood: 6, glucose: 14 },
        result: 'Blissful silence. Beautiful, medically inadvisable ignorance.',
      },
      {
        label: 'Triage every single one.',
        effects: { brain: 6, cortisol: 8, mood: -6, glucose: -8 },
        result: 'You now have a graph, a headache, and a new respect for silence.',
      },
      {
        label: 'Raise the alert threshold.',
        effects: { brain: -2, mood: 3, cortisol: -2, glucose: 6 },
        result: 'The alarm now only fires when it is already too late to matter.',
      },
    ],
  },
  {
    id: 'fire',
    title: 'FIRE DRILL DURING LUNCH',
    kicker: 'BUILDING — 12:40',
    art: 'fire',
    narration:
      'The alarm goes off at 12:40. It is a drill. You are holding a sandwich and standing fourteen floors above the street.',
    options: [
      {
        label: 'Take the stairs with the sandwich.',
        effects: { glucose: -22, muscles: 7, mood: 3, cortisol: 5, adrenaline: -8 },
        result: 'You ate it in the parking lot. Best sandwich of your life.',
      },
      {
        label: 'Leave the sandwich. Take the elevator.',
        effects: { cortisol: 8, mood: -6, glucose: -8, brain: -2 },
        result: 'The elevator was locked. So, briefly, was your patience.',
      },
      {
        label: 'Declare yourself fire warden.',
        effects: { budget: 5, mood: 6, cortisol: 7 },
        result: 'You now own a high-visibility vest and a clipboard. Power suits you.',
      },
    ],
  },
  {
    id: 'two_cakes',
    title: 'TWO CAKES, ONE FRIDAY',
    kicker: 'FLOOR 4 AND FLOOR 6',
    art: 'cake',
    narration:
      'Two departments. Two birthdays. Two cakes. Both departments know your name, and both have already cut you a slice.',
    options: [
      {
        label: 'One slice from each. Diplomacy.',
        effects: { insulin: -20, glucose: 58, mood: 16, cortisol: 3 },
        result: 'Diplomacy has a glycemic cost, and you have just paid it in full.',
      },
      {
        label: 'A sliver from each, announced with a bolus.',
        effects: { insulin: -26, glucose: 24, mood: 8, brain: 4 },
        result: 'You were called "disciplined". You were called other things too.',
      },
      {
        label: 'Skip both. "Saving room for dinner."',
        effects: { mood: -12, cortisol: 4, glucose: -6 },
        result: 'Both cakes were gone in eleven minutes. Nobody mourned you.',
      },
    ],
  },
  {
    id: 'sprint',
    title: 'SPRINT REVIEW RUNS LONG',
    kicker: 'ROOM 3B — MINUTE 140',
    art: 'meeting',
    narration:
      'The review was scheduled for sixty minutes. It is minute one hundred and forty. Someone has just said "while we are all here".',
    options: [
      {
        label: 'Stay to the bitter end.',
        effects: { cortisol: 11, mood: -8, brain: -3, budget: 5, adrenaline: -8 },
        result: 'You left at minute 190 with one new action item and no answers.',
      },
      {
        label: 'Leave at minute sixty-five.',
        effects: { mood: 6, cortisol: -3, budget: -4 },
        result: 'You walked out. It felt like skydiving, but with worse chairs.',
      },
      {
        label: 'Order food for the room.',
        effects: { budget: -9, mood: 11, glucose: 10, cortisol: 2 },
        result: 'The meeting continued. Everyone was happier. You paid for it.',
      },
    ],
  },
  {
    id: 'payday',
    title: 'PAYDAY AT THE BAKERY',
    kicker: 'STREET LEVEL — WINDOW DISPLAY',
    art: 'bakery',
    narration:
      'It is payday. The bakery downstairs has assembled a window display that is, functionally, a threat.',
    options: [
      {
        label: 'Buy the whole box for the team.',
        effects: { budget: -14, mood: 15, glucose: 14 },
        result: 'You are a legend for approximately six working hours.',
      },
      {
        label: 'Buy one pastry. Eat it on a bench.',
        effects: { budget: -3, mood: 9, glucose: 26, insulin: -8 },
        result: 'A private, perfect, structurally unsound moment.',
      },
      {
        label: 'Walk past. Save the money.',
        effects: { budget: 4, mood: -6, glucose: -4 },
        result: 'You walked past. The croissant watched you go.',
      },
    ],
  },
  {
    id: 'cold',
    title: 'YOU CAUGHT THE OFFICE COLD',
    kicker: 'HOME — THROAT: SCRATCHY',
    art: 'virus',
    narration:
      'Your throat is scratchy, your glucose is high, and your calendar is full. This is the trilemma they do not cover in onboarding.',
    options: [
      {
        label: 'Call in sick. Actually rest.',
        effects: { cortisol: -10, mood: 10, budget: -4, glucose: -8, brain: 3 },
        result: 'You slept for eleven hours. The company survived. Barely.',
      },
      {
        label: 'Power through on video calls.',
        effects: { cortisol: 10, mood: -8, glucose: 14, budget: 3, adrenaline: -10 },
        result: 'You said "sorry, I am a bit under the weather" twenty-two times.',
      },
      {
        label: 'Medicine, then ignore everything.',
        effects: { glucose: 20, brain: -5, cortisol: 6, mood: -3 },
        result: 'The medicine worked. The denial worked harder.',
      },
    ],
  },
  {
    id: 'audit',
    title: 'SURPRISE FINANCIAL AUDIT',
    kicker: 'BOARDROOM — TWO AUDITORS',
    art: 'folder',
    narration:
      'Two auditors have arrived with a folder. The folder is thicker than your employment contract, which is itself not thin.',
    options: [
      {
        label: 'Cooperate fully and answer everything.',
        effects: { cortisol: 12, budget: -6, brain: 3, mood: -4 },
        result: 'Everything was in order. You aged roughly two years.',
      },
      {
        label: 'Delegate to the CFO.',
        effects: { budget: -8, cortisol: 4, mood: 3 },
        result: 'The CFO handled it, and now knows absolutely everything.',
      },
      {
        label: 'Stall. "The system is down."',
        effects: { cortisol: 9, budget: 3, mood: -2, brain: -3, adrenaline: -8 },
        result: 'They rescheduled. They will return. They always return.',
      },
    ],
  },
  {
    id: 'elevator_pitch',
    title: 'THE CEO WANTS A QUICK SYNC',
    kicker: 'CORRIDOR — NO ESCAPE',
    art: 'meeting',
    narration:
      'The CEO has caught you in the corridor. "So. How is the... pancreas situation going?" He is holding a golf club indoors.',
    options: [
      {
        label: 'Give the honest report.',
        effects: { brain: 5, cortisol: 8, budget: 4, mood: -3 },
        result: 'The CEO nodded fourteen times and understood none of it.',
      },
      {
        label: 'Say "great, on track".',
        flag: 'ceo_told_fine',
        effects: { mood: 5, cortisol: -4, budget: 2, brain: -2 },
        result: 'You are now on record. Good luck with the record.',
      },
      {
        label: 'Pivot to a headcount request.',
        effects: { budget: 8, mood: 6, cortisol: 5, brain: 2 },
        result: 'You got one intern. The intern is a coffee machine.',
      },
    ],
  },
  {
    id: 'retreat',
    title: 'COMPANY RETREAT ANNOUNCED',
    kicker: 'EMAIL — "MANDATORY FUN"',
    art: 'retreat',
    narration:
      'Three days. A ropes course. The itinerary includes a 06:00 "mindful hike" and a trust fall with the sales team.',
    options: [
      {
        label: 'Go. Embrace it fully.',
        effects: { muscles: 10, mood: 12, cortisol: -8, glucose: -14, budget: -8, adrenaline: -10 },
        result: 'You climbed a wall, trusted a colleague, and fell. Twice.',
      },
      {
        label: 'Find a business reason to skip.',
        effects: { cortisol: 6, budget: 2, mood: -8, brain: 3 },
        result: 'You "had a conflict". Everyone knew about the conflict.',
      },
      {
        label: 'Attend only the dinner portion.',
        effects: { mood: 8, glucose: 20, insulin: -10, cortisol: -2 },
        result: 'You showed up at dinner. And at dessert. And at the second dinner.',
      },
    ],
  },
];

/* --------------------------------------------------------------------------
   Emergency protocols. These interrupt the deck when glucose leaves the
   survivable working range, and they are not optional.
   -------------------------------------------------------------------------- */

export const EMERGENCY = {
  hypo: {
    id: 'em_hypo',
    emergency: true,
    title: 'CODE RED: HYPOGLYCEMIA',
    kicker: 'PROTOCOL 15/15 — ACT NOW',
    art: 'crisis_low',
    narration:
      'Glucose is under 55. Your vision has opinions. The room is performing a slow barrel roll and the floor is noticeably closer than it was.',
    options: [
      {
        label: 'Fifteen grams of fast carbs. Now.',
        effects: { glucose: 55, brain: 4, mood: 2 },
        result: 'The world reassembled itself in roughly fourteen minutes.',
      },
      {
        label: 'Glucagon injection.',
        effects: { glucagon: -25, glucose: 70, cortisol: 6, mood: -2 },
        result: 'Effective. Unpleasant. Your liver has been formally notified.',
      },
      {
        label: 'Wait it out. It will bounce.',
        effects: { glucose: -20, brain: -12, mood: -6 },
        result: 'It did not bounce. It fell.',
      },
    ],
  },
  hyper: {
    id: 'em_hyper',
    emergency: true,
    title: 'CODE RED: HYPERGLYCEMIA',
    kicker: 'PROTOCOL DKA — ACT NOW',
    art: 'crisis_high',
    narration:
      'Glucose is over 330. Your blood has the consistency of syrup, your kidneys are writing a complaint, and your breath smells faintly of fruit.',
    options: [
      {
        label: 'Aggressive correction bolus.',
        effects: { insulin: -30, glucose: -90, brain: -3, cortisol: 4 },
        result: 'Down it went. Beautifully, terrifyingly fast.',
      },
      {
        label: 'Walk it off. Literally.',
        effects: { glucose: -35, muscles: 5, mood: -3, cortisol: 4 },
        result: 'Twenty laps around the floor. It helped a little.',
      },
      {
        label: 'Drink water and hope.',
        effects: { glucose: -15, mood: -5, brain: -4 },
        result: 'Hydration is not a treatment plan, but it is a start.',
      },
    ],
  },
};

/* The board checks in halfway through. */
export const SCRIPTED = { 7: 'board_review' };

export const EXTRA = [
  {
    id: 'ceo_allhands',
    title: 'THE CEO QUOTES YOU',
    kicker: 'ALL-HANDS — FRONT ROW',
    art: 'meeting',
    narration:
      'The CEO has opened the all-hands with your own words. "The pancreas situation," he says, "is great. On track." Four hundred people turn to look at whoever said that. He is pointing. It is you.',
    options: [
      {
        label: 'Double down. It is tracking beautifully.',
        flag: 'ceo_doubled',
        effects: { mood: 6, brain: -6, cortisol: 10, budget: 5 },
        result: 'You said "tracking" nine times. The room wrote it down. So did the auditors.',
      },
      {
        label: 'Correct the record, politely.',
        effects: { brain: 7, mood: -5, cortisol: 6, budget: -4 },
        result: 'You told four hundred people the truth. The CEO has not spoken to you since, which is a relief.',
      },
      {
        label: 'Blame the market.',
        effects: { mood: 4, budget: 7, brain: -3, glucose: 16, cortisol: 4 },
        result: 'The market took the blame. The market has no comment and no lawyer.',
      },
    ],
  },
  {
    id: 'ceo_promotion',
    title: 'THE CEO OFFERS YOU A PROMOTION',
    kicker: 'CORNER OFFICE — SMALLER DESK',
    art: 'folder',
    narration:
      'Your consistency has been rewarded with a new title: Senior Director of Pancreatic Operations. The budget is unchanged. The desk is smaller. The title is longer than the job description.',
    options: [
      {
        label: 'Accept it with both hands.',
        effects: { mood: 9, cortisol: 5, budget: -4, brain: 2 },
        result: 'You are now senior. The pancreas does not care what you are called.',
      },
      {
        label: 'Ask what the budget is.',
        effects: { budget: 6, mood: -4, cortisol: 7, brain: 4 },
        result: 'The CEO laughed for a while, then said "no", which was the answer.',
      },
      {
        label: 'Decline. Keep the small desk.',
        effects: { mood: 3, cortisol: 3, brain: 3, budget: 2 },
        result: 'You declined a promotion. Word got around. It made you strangely popular.',
      },
    ],
  },
  {
    id: 'karen_review',
    title: "KAREN'S PERFORMANCE REVIEW",
    kicker: 'HR — EXIT INTERVIEW ROOM',
    art: 'baklava',
    narration:
      'Karen from Accounting has joined the review panel. She has brought a folder, a laminated timeline, and the exact date you said you were allergic to joy. The folder has tabs. One tab is your name.',
    options: [
      {
        label: 'Apologise. Bring a cake.',
        effects: { budget: -10, mood: 12, cortisol: -6, glucose: 14 },
        result: 'Karen accepted the cake. She has not accepted the apology. Progress.',
      },
      {
        label: 'Stand your ground.',
        effects: { mood: -8, brain: 4, cortisol: 9, budget: 3 },
        result: 'You won the argument and lost the room. The folder stays open.',
      },
      {
        label: 'Blame the bakery.',
        effects: { mood: 4, budget: -3, cortisol: 4, glucose: -4 },
        result: 'Karen has added the bakery to the timeline. The bakery is now a defendant.',
      },
    ],
  },
  {
    id: 'intern_resigns',
    title: 'THE INTERN RESIGNS',
    kicker: 'KITCHEN — TWO WEEKS NOTICE',
    art: 'donut',
    narration:
      'The intern who brought the donuts has handed in a resignation letter. It is one sentence long, and the sentence is about you. The donuts were not mentioned.',
    options: [
      {
        label: 'Counter-offer with real responsibility.',
        effects: { budget: -8, mood: 10, brain: 3, glucose: 6 },
        result: 'They stayed. They now run the coffee machine and half your calendar.',
      },
      {
        label: 'Accept it gracefully.',
        effects: { mood: -6, cortisol: 5, budget: 2 },
        result: 'You wished them well. They took the donut recipe with them.',
      },
      {
        label: 'Ask them to stay one more week.',
        effects: { cortisol: 8, mood: 4, brain: -2, budget: 4 },
        result: 'They stayed a week and did nothing. It was still better than nothing.',
      },
    ],
  },
  {
    id: 'last_warning',
    title: 'THE BOARD ISSUES A WARNING',
    kicker: 'BOARDROOM — ONE LAST CHANCE',
    art: 'folder',
    narration:
      'A department has hit zero. The board has decided, in its mercy, to give you one final day to fix it. The chairman is holding a pen and looking directly at a form with your name on it.',
    options: [
      {
        label: 'Grovel, and mean it.',
        effects: { brain: 12, muscles: 12, mood: 12, cortisol: 10, budget: -8 },
        result: 'You meant it. The board has agreed to pretend this never happened. This time.',
      },
      {
        label: 'Promise a full recovery plan.',
        effects: { brain: 9, muscles: 9, mood: 9, cortisol: 6, budget: 2 },
        result: 'Slides were promised. Slides were delivered. Nobody read them.',
      },
      {
        label: 'Blame the automated line.',
        effects: { brain: 6, muscles: 6, mood: 6, budget: 4, cortisol: 3 },
        result: 'The line took the blame again. The line has an excellent lawyer.',
      },
    ],
  },
  {
    id: 'board_review',
    title: 'MID-RUN BOARD REVIEW',
    kicker: 'BOARDROOM — PROJECTOR ON',
    art: 'meeting',
    narration:
      'The board has questions. The projector shows a chart that goes down and to the right. Someone has written "SYNERGY" on the whiteboard in a different colour.',
    options: [
      {
        label: 'Present the wins. Skip the chart.',
        effects: { budget: 10, mood: 8, cortisol: 6, brain: -2 },
        result: 'The board loved the slides. The board did not read the slides.',
      },
      {
        label: 'Be transparent about the risk.',
        effects: { cortisol: 12, budget: -6, brain: 6, mood: -4 },
        result: 'Honesty earned you one "concern" and one follow-up meeting.',
      },
      {
        label: 'Blame the automated line.',
        effects: { mood: 5, cortisol: 3, budget: 4, brain: 3 },
        result: 'The line has been offline for years. Nobody thought to check.',
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */

export const ALL = [...CARDS, ...EXTRA];

export const BY_ID = Object.fromEntries(ALL.map((c) => [c.id, c]));

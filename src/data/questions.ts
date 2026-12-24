import type { QuizQuestion } from "@/types/miraculous";

export const QUIZ_ACTS = [
  {
    act: 1 as const,
    title: "Moral & Heroic Dilemmas",
    subtitle: "Choices under pressure, sacrifice, and the weight of power",
    range: "Q1–Q15",
  },
  {
    act: 2 as const,
    title: "Social & Friend-Group Dynamics",
    subtitle: "Leadership, mischief, loyalty, and how you move with a team",
    range: "Q16–Q25",
  },
  {
    act: 3 as const,
    title: "Treats, Aesthetics & Daily Habits",
    subtitle: "Cravings, personal style, sanctuary rituals, and rhythm",
    range: "Q26–Q35",
  },
  {
    act: 4 as const,
    title: "Stress, Conflict & Crisis Reactions",
    subtitle: "Emotional storms, stoic resolve, and split-second instincts",
    range: "Q36–Q45",
  },
  {
    act: 5 as const,
    title: "Wildcard & Cosmic Scenarios",
    subtitle: "Timelines, secret identities, and the price of a Wish",
    range: "Q46–Q50",
  },
];

export const QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // ACT I (Q1–Q15): MORAL & HEROIC DILEMMAS
  // =========================================================================
  {
    id: 1,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "A villain corners you on the rooftops of Paris and demands you hand over a Miraculous to save a bystander. What is your first instinct?",
    flavor: "Rain hammers the zinc tiles beneath your boots.",
    options: [
      {
        label: "A",
        text: "Improvise a clever decoy from whatever is within arm's reach to outsmart them.",
        traitDeltas: { creativity: 2, wisdom: 1 },
        kwamiBoosts: { tikki: 2, trixx: 2, ziggy: 1 },
      },
      {
        label: "B",
        text: "Plant your feet between them and the civilian—they will have to go through you.",
        traitDeltas: { devotion: 2, discipline: 1 },
        kwamiBoosts: { wayzz: 2, stompp: 2, barkk: 1 },
      },
      {
        label: "C",
        text: "Shatter the ledge beneath the villain's feet before they can finish their monologue.",
        traitDeltas: { energy: 2, mischief: 1 },
        kwamiBoosts: { plagg: 2, roaar: 2, xuppu: 1 },
      },
      {
        label: "D",
        text: "Appeal to the hurt hidden behind their mask—maybe they can still be talked down.",
        traitDeltas: { emotion: 2, devotion: 1 },
        kwamiBoosts: { nooroo: 3, daizzi: 2 },
      },
    ],
  },
  {
    id: 2,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "You discover an ancient Guardian rule is actively hurting an innocent person. How do you respond?",
    options: [
      {
        label: "A",
        text: "Break the rule without hesitation—freedom and conscience outrank dusty parchment.",
        traitDeltas: { creativity: 1, wisdom: 1 },
        kwamiBoosts: { liiri: 3, plagg: 2, roaar: 1 },
      },
      {
        label: "B",
        text: "Study the loophole carefully so you can save them while honoring the spirit of the code.",
        traitDeltas: { wisdom: 2, discipline: 1 },
        kwamiBoosts: { sass: 2, longg: 2, tikki: 1 },
      },
      {
        label: "C",
        text: "Bend the narrative with a convincing illusion so nobody realizes the rule was bypassed.",
        traitDeltas: { mischief: 2, creativity: 1 },
        kwamiBoosts: { trixx: 3, kaalki: 1, orikko: 1 },
      },
      {
        label: "D",
        text: "Rally your entire team to openly petition the Guardians for reform.",
        traitDeltas: { social: 2, discipline: 1 },
        kwamiBoosts: { mullo: 2, pollen: 2, barkk: 1 },
      },
    ],
  },
  {
    id: 3,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "A former rival begs for a second chance after betraying the team. Where do you stand?",
    options: [
      {
        label: "A",
        text: "Everyone deserves redemption if their heart is truly changing—welcome them back warmly.",
        traitDeltas: { emotion: 2, social: 1 },
        kwamiBoosts: { daizzi: 2, nooroo: 2, duusu: 1 },
      },
      {
        label: "B",
        text: "Grant them a supervised trial—trust must be rebuilt through consistent action.",
        traitDeltas: { discipline: 2, devotion: 1 },
        kwamiBoosts: { barkk: 2, pollen: 2, wayzz: 1 },
      },
      {
        label: "C",
        text: "Observe their micro-expressions silently; intuition will reveal whether they mean it.",
        traitDeltas: { wisdom: 2 },
        kwamiBoosts: { sass: 3, longg: 1, stompp: 1 },
      },
      {
        label: "D",
        text: "Accept them only if they prove they're worthy of my standards—no dead weight allowed.",
        traitDeltas: { discipline: 1, emotion: 1 },
        kwamiBoosts: { kaalki: 3, orikko: 2 },
      },
    ],
  },
  {
    id: 4,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "A stray Miraculous jewel tumbles into your backpack by accident. What do you do first?",
    options: [
      {
        label: "A",
        text: "Track down its rightful Guardian immediately—powers like this aren't toys.",
        traitDeltas: { discipline: 2, devotion: 1 },
        kwamiBoosts: { wayzz: 2, barkk: 2, tikki: 1 },
      },
      {
        label: "B",
        text: "Try it on for five minutes—surely one quick rooftop test flight won't hurt!",
        traitDeltas: { energy: 2, mischief: 1 },
        kwamiBoosts: { xuppu: 2, plagg: 2, fluff: 1 },
      },
      {
        label: "C",
        text: "Examine its craftsmanship and history—imagine the stories encoded in this metal.",
        traitDeltas: { creativity: 2, wisdom: 1 },
        kwamiBoosts: { ziggy: 2, fluff: 2, longg: 1 },
      },
      {
        label: "D",
        text: "Feel an electrifying surge of destiny—clearly the universe chose me for a reason.",
        traitDeltas: { emotion: 2, energy: 1 },
        kwamiBoosts: { orikko: 3, kaalki: 2, roaar: 1 },
      },
    ],
  },
  {
    id: 5,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "During a rescue, you can either stop the villain from escaping or save an irreplaceable historic artwork. Which wins?",
    options: [
      {
        label: "A",
        text: "Save the artwork—beauty, memory, and human expression are what we fight to preserve.",
        traitDeltas: { creativity: 2, emotion: 1 },
        kwamiBoosts: { ziggy: 3, duusu: 2, tikki: 1 },
      },
      {
        label: "B",
        text: "Split tasks with allies or multiply your reach so neither is lost!",
        traitDeltas: { social: 2, energy: 1 },
        kwamiBoosts: { mullo: 3, kaalki: 1, trixx: 1 },
      },
      {
        label: "C",
        text: "Lock down the villain first—if they escape, far more people will suffer tomorrow.",
        traitDeltas: { discipline: 2, wisdom: 1 },
        kwamiBoosts: { pollen: 2, stompp: 2, barkk: 1 },
      },
      {
        label: "D",
        text: "Let the painting fall—material things are temporary, and freedom from tyranny matters more.",
        traitDeltas: { wisdom: 1, energy: 1 },
        kwamiBoosts: { liiri: 2, plagg: 2, roaar: 1 },
      },
    ],
  },
  {
    id: 6,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "Your secret identity is on the verge of being exposed to your closest friend. What do you choose?",
    options: [
      {
        label: "A",
        text: "Guard the secret at all costs—even if it breaks my heart to lie to them.",
        traitDeltas: { discipline: 2, devotion: 2 },
        kwamiBoosts: { wayzz: 2, tikki: 2, stompp: 1 },
      },
      {
        label: "B",
        text: "Spin an elaborate alibi so convincingly that they laugh off their own suspicion.",
        traitDeltas: { mischief: 2, creativity: 1 },
        kwamiBoosts: { trixx: 3, xuppu: 1, plagg: 1 },
      },
      {
        label: "C",
        text: "Confide in them—true trust should never be locked behind masks forever.",
        traitDeltas: { social: 2, emotion: 1 },
        kwamiBoosts: { daizzi: 2, nooroo: 2, mullo: 1 },
      },
      {
        label: "D",
        text: "Rewind or slip out of the moment cleanly before they can connect the dots.",
        traitDeltas: { wisdom: 2 },
        kwamiBoosts: { sass: 2, fluff: 2, kaalki: 1 },
      },
    ],
  },
  {
    id: 7,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "What kind of superpower feels truest to your moral compass?",
    options: [
      {
        label: "A",
        text: "A power that liberates minds from fear and lets people choose their own destiny.",
        traitDeltas: { wisdom: 2, creativity: 1 },
        kwamiBoosts: { liiri: 3, nooroo: 1, daizzi: 1 },
      },
      {
        label: "B",
        text: "An unyielding shield or immovable stance so nobody behind me ever gets hurt.",
        traitDeltas: { devotion: 2, discipline: 1 },
        kwamiBoosts: { stompp: 3, wayzz: 2, barkk: 1 },
      },
      {
        label: "C",
        text: "A dazzling ability I get to customize on the fly to match my exact ambition.",
        traitDeltas: { creativity: 2, energy: 1 },
        kwamiBoosts: { orikko: 3, ziggy: 2, longg: 1 },
      },
      {
        label: "D",
        text: "Pure chaotic disruption that turns arrogant tyrants into laughingstocks.",
        traitDeltas: { mischief: 2, energy: 1 },
        kwamiBoosts: { xuppu: 3, plagg: 2, trixx: 1 },
      },
    ],
  },
  {
    id: 8,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "A bully is humiliating a quiet classmate in front of a crowd. How do you intervene?",
    options: [
      {
        label: "A",
        text: "Step straight in with booming confidence and tell the bully to back off right now.",
        traitDeltas: { energy: 2, emotion: 1 },
        kwamiBoosts: { roaar: 3, stompp: 2, barkk: 1 },
      },
      {
        label: "B",
        text: "Pull a harmless prank that makes the bully look ridiculous while everyone laughs with the target.",
        traitDeltas: { mischief: 2, social: 1 },
        kwamiBoosts: { xuppu: 3, trixx: 2, plagg: 1 },
      },
      {
        label: "C",
        text: "Deliver a razor-sharp, composed lecture so dignified the bully shrinks in embarrassment.",
        traitDeltas: { discipline: 2, wisdom: 1 },
        kwamiBoosts: { kaalki: 2, longg: 2, pollen: 2 },
      },
      {
        label: "D",
        text: "Sit beside the classmate, lift their spirits publicly, and make sure they feel surrounded by friends.",
        traitDeltas: { social: 2, devotion: 1 },
        kwamiBoosts: { daizzi: 2, mullo: 2, nooroo: 2 },
      },
    ],
  },
  {
    id: 9,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "You are offered a promotion that requires taking credit for a quiet teammate's idea. Your verdict?",
    options: [
      {
        label: "A",
        text: "Refuse flatly—honor and integrity are non-negotiable, even if it costs me.",
        traitDeltas: { discipline: 2, wisdom: 1 },
        kwamiBoosts: { longg: 2, stompp: 2, pollen: 2 },
      },
      {
        label: "B",
        text: "Insist we share the stage together—victory is sweeter when the whole team rises.",
        traitDeltas: { social: 2, devotion: 1 },
        kwamiBoosts: { mullo: 3, tikki: 2, daizzi: 1 },
      },
      {
        label: "C",
        text: "Walk away and build something ten times better under my own name instead.",
        traitDeltas: { creativity: 2, energy: 1 },
        kwamiBoosts: { orikko: 2, liiri: 2, kaalki: 1 },
      },
      {
        label: "D",
        text: "Politely decline while secretly exposing whoever tried to rig the credit.",
        traitDeltas: { mischief: 2, wisdom: 1 },
        kwamiBoosts: { trixx: 2, sass: 2, plagg: 1 },
      },
    ],
  },
  {
    id: 10,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "If you could banish one flaw from human nature forever, which would you pick?",
    options: [
      {
        label: "A",
        text: "Cruelty—no gentle soul should ever be exploited or silenced.",
        traitDeltas: { emotion: 2, devotion: 1 },
        kwamiBoosts: { nooroo: 3, duusu: 2, daizzi: 1 },
      },
      {
        label: "B",
        text: "Tyranny—every individual deserves the liberty to chart their own sky.",
        traitDeltas: { wisdom: 2 },
        kwamiBoosts: { liiri: 3, roaar: 1, plagg: 1 },
      },
      {
        label: "C",
        text: "Recklessness—foresight and discipline would prevent half the world's tragedies.",
        traitDeltas: { discipline: 2, wisdom: 1 },
        kwamiBoosts: { wayzz: 2, sass: 2, longg: 2 },
      },
      {
        label: "D",
        text: "Boredom and conformity—imagine a world overflowing with bold imagination!",
        traitDeltas: { creativity: 2, energy: 1 },
        kwamiBoosts: { ziggy: 3, fluff: 2, xuppu: 1 },
      },
    ],
  },
  {
    id: 11,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "A mission requires one hero to stay behind in total solitude for a year to guard a vault. Would you volunteer?",
    options: [
      {
        label: "A",
        text: "Yes, without complaint. Duty is quiet, and I can endure anything to protect others.",
        traitDeltas: { discipline: 2, devotion: 2 },
        kwamiBoosts: { stompp: 2, wayzz: 2, longg: 2 },
      },
      {
        label: "B",
        text: "Only if I can bring sketchbooks, music, or endless projects to invent while I wait.",
        traitDeltas: { creativity: 2 },
        kwamiBoosts: { ziggy: 2, fluff: 2, sass: 1 },
      },
      {
        label: "C",
        text: "No way—I'd go stir-crazy alone! Let's build a rotating schedule so everyone shares the load.",
        traitDeltas: { social: 2, energy: 1 },
        kwamiBoosts: { mullo: 2, daizzi: 2, barkk: 1 },
      },
      {
        label: "D",
        text: "Why sit in a basement for a year when I can portal in twice a day and still live my life?",
        traitDeltas: { mischief: 1, wisdom: 1 },
        kwamiBoosts: { kaalki: 3, plagg: 2, trixx: 1 },
      },
    ],
  },
  {
    id: 12,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "You witness someone bending the rules for a genuinely noble reason. What do you do?",
    options: [
      {
        label: "A",
        text: "Look the other way—or quietly lend them a hand so they succeed.",
        traitDeltas: { mischief: 2, devotion: 1 },
        kwamiBoosts: { liiri: 2, plagg: 2, trixx: 2 },
      },
      {
        label: "B",
        text: "Warn them of the consequences; good intentions still need a wise plan.",
        traitDeltas: { wisdom: 2, discipline: 1 },
        kwamiBoosts: { tikki: 2, wayzz: 2, sass: 2 },
      },
      {
        label: "C",
        text: "Cheer them on loudly—sometimes you have to smash through red tape!",
        traitDeltas: { energy: 2, emotion: 1 },
        kwamiBoosts: { roaar: 2, orikko: 2, xuppu: 1 },
      },
      {
        label: "D",
        text: "Offer to follow proper procedure together so their cause stays spotless.",
        traitDeltas: { discipline: 2, social: 1 },
        kwamiBoosts: { pollen: 3, barkk: 2, nooroo: 1 },
      },
    ],
  },
  {
    id: 13,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "An ally loses confidence right before the decisive battle. How do you rally them?",
    options: [
      {
        label: "A",
        text: "Remind them gently of every small triumph that brought them here—you believe in them completely.",
        traitDeltas: { devotion: 2, emotion: 1 },
        kwamiBoosts: { tikki: 2, nooroo: 2, daizzi: 2 },
      },
      {
        label: "B",
        text: "Hype them up with fierce fire—tell them to lift their chin and shake the earth!",
        traitDeltas: { energy: 2, emotion: 1 },
        kwamiBoosts: { roaar: 3, orikko: 2, duusu: 1 },
      },
      {
        label: "C",
        text: "Give them a calm, crystal-clear strategy so fear dissolves into focus.",
        traitDeltas: { wisdom: 2, discipline: 1 },
        kwamiBoosts: { sass: 2, longg: 2, kaalki: 1 },
      },
      {
        label: "D",
        text: "Crack an absurd joke to break the tension—if they're laughing, they aren't scared.",
        traitDeltas: { mischief: 2, social: 1 },
        kwamiBoosts: { xuppu: 2, fluff: 2, plagg: 1 },
      },
    ],
  },
  {
    id: 14,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "Which motto would you engrave inside your Miraculous jewel?",
    options: [
      {
        label: "A",
        text: "“Precision in action, grace under every crown.”",
        traitDeltas: { discipline: 2 },
        kwamiBoosts: { pollen: 3, kaalki: 2, longg: 1 },
      },
      {
        label: "B",
        text: "“Feel deeply, dream boldly, create without fear.”",
        traitDeltas: { creativity: 2, emotion: 1 },
        kwamiBoosts: { duusu: 2, ziggy: 2, tikki: 1 },
      },
      {
        label: "C",
        text: "“Unbroken loyalty, unmovable ground.”",
        traitDeltas: { devotion: 2, discipline: 1 },
        kwamiBoosts: { barkk: 2, stompp: 2, wayzz: 2 },
      },
      {
        label: "D",
        text: "“Unchained wings, unwritten skies.”",
        traitDeltas: { energy: 1, wisdom: 1 },
        kwamiBoosts: { liiri: 3, fluff: 2, plagg: 1 },
      },
    ],
  },
  {
    id: 15,
    act: 1,
    actTitle: "Moral & Heroic Dilemmas",
    prompt:
      "After saving the city, the press swarms to crown a single hero. Where are you?",
    options: [
      {
        label: "A",
        text: "Front and center striking a dazzling pose—excellence deserves a standing ovation!",
        traitDeltas: { emotion: 2, energy: 1 },
        kwamiBoosts: { orikko: 3, kaalki: 2, roaar: 1 },
      },
      {
        label: "B",
        text: "Pulling all my teammates into the frame so every quiet helper gets cheered.",
        traitDeltas: { social: 2, devotion: 1 },
        kwamiBoosts: { mullo: 3, daizzi: 2, tikki: 1 },
      },
      {
        label: "C",
        text: "Already vanished onto a distant rooftop watching quietly from the shadows.",
        traitDeltas: { wisdom: 2 },
        kwamiBoosts: { sass: 2, liiri: 2, stompp: 1 },
      },
      {
        label: "D",
        text: "Leaving a fake mirage waving to the cameras while I raid the nearest bakery or cheese shop.",
        traitDeltas: { mischief: 2, creativity: 1 },
        kwamiBoosts: { trixx: 2, plagg: 2, xuppu: 1 },
      },
    ],
  },

  // =========================================================================
  // ACT II (Q16–Q25): SOCIAL & FRIEND-GROUP DYNAMICS
  // =========================================================================
  {
    id: 16,
    act: 2,
    actTitle: "Social & Friend-Group Dynamics",
    prompt:
      "Your friend group is planning a chaotic weekend trip and nobody can agree. What role do you naturally claim?",
    options: [
      {
        label: "A",
        text: "The master organizer—color-coded itinerary, crisp reservations, zero wasted time.",
        traitDeltas: { discipline: 2, social: 1 },
        kwamiBoosts: { pollen: 2, kaalki: 2, tikki: 1 },
      },
      {
        label: "B",
        text: "The spark plug pitching five wild detours, hidden alleys, and midnight adventures!",
        traitDeltas: { energy: 2, creativity: 1 },
        kwamiBoosts: { fluff: 2, xuppu: 2, roaar: 1 },
      },
      {
        label: "C",
        text: "The peacemaker quietly finding the compromise that makes even the shyest friend smile.",
        traitDeltas: { social: 2, emotion: 1 },
        kwamiBoosts: { daizzi: 2, nooroo: 2, mullo: 2 },
      },
      {
        label: "D",
        text: "The calm navigator in the passenger seat who already checked the weather and backup routes.",
        traitDeltas: { wisdom: 2, devotion: 1 },
        kwamiBoosts: { sass: 2, wayzz: 2, barkk: 1 },
      },
    ],
  },
  {
    id: 17,
    act: 2,
    actTitle: "Social & Friend-Group Dynamics",
    prompt:
      "How do you show your closest friends that you genuinely adore them?",
    options: [
      {
        label: "A",
        text: "Relentless sarcastic teasing—if I roast you affectionately, you're practically family.",
        traitDeltas: { mischief: 2, social: 1 },
        kwamiBoosts: { plagg: 2, xuppu: 2, trixx: 2 },
      },
      {
        label: "B",
        text: "Fierce reliability—I remember their favorite things, guard their backs, and show up at 3 AM.",
        traitDeltas: { devotion: 2, discipline: 1 },
        kwamiBoosts: { barkk: 3, wayzz: 2, stompp: 1 },
      },
      {
        label: "C",
        text: "Overflowing affection—handmade gifts, dramatic compliments, and huge celebratory hugs!",
        traitDeltas: { emotion: 2, creativity: 1 },
        kwamiBoosts: { duusu: 3, daizzi: 2, ziggy: 1 },
      },
      {
        label: "D",
        text: "Pushing them to grow—honest feedback, high respect, and cheering their boldest leaps.",
        traitDeltas: { wisdom: 1, energy: 1 },
        kwamiBoosts: { roaar: 2, liiri: 2, longg: 1 },
      },
    ],
  },
  {
    id: 18,
    act: 2,
    actTitle: "Social & Friend-Group Dynamics",
    prompt:
      "You walk into a bustling Parisian gala where you barely know anyone. What happens next?",
    options: [
      {
        label: "A",
        text: "Make a grand entrance and gravitate straight toward the most fascinating, accomplished guests.",
        traitDeltas: { social: 1, emotion: 1 },
        kwamiBoosts: { kaalki: 3, orikko: 2, pollen: 1 },
      },
      {
        label: "B",
        text: "Mingle effortlessly across every circle—by dessert I've made six new friends.",
        traitDeltas: { social: 2, energy: 1 },
        kwamiBoosts: { mullo: 2, daizzi: 2, trixx: 1 },
      },
      {
        label: "C",
        text: "Slip onto the quiet balcony with one deep conversationalist—or enjoy the night sky solo.",
        traitDeltas: { wisdom: 2 },
        kwamiBoosts: { longg: 2, sass: 2, liiri: 2 },
      },
      {
        label: "D",
        text: "Head directly for the buffet table, pocket the best snacks, and people-watch with commentary.",
        traitDeltas: { mischief: 2 },
        kwamiBoosts: { plagg: 3, xuppu: 1, fluff: 1 },
      },
    ],
  },
  {
    id: 19,
    act: 2,
    actTitle: "Social & Friend-Group Dynamics",
    prompt:
      "Two friends are locked in a stubborn argument and ask you to referee. How do you handle it?",
    options: [
      {
        label: "A",
        text: "Listen deeply to both sides' hidden feelings until they realize they both just want to be heard.",
        traitDeltas: { emotion: 2, devotion: 1 },
        kwamiBoosts: { nooroo: 3, duusu: 1, tikki: 2 },
      },
      {
        label: "B",
        text: "Lay out the objective facts plainly and firmly—no sugarcoating, just fairness.",
        traitDeltas: { discipline: 2, wisdom: 1 },
        kwamiBoosts: { stompp: 3, longg: 2, pollen: 1 },
      },
      {
        label: "C",
        text: "Reframe the issue from an unexpected angle so both sides see a creative third option.",
        traitDeltas: { creativity: 2, wisdom: 1 },
        kwamiBoosts: { trixx: 2, ziggy: 2, sass: 1 },
      },
      {
        label: "D",
        text: "Challenge them to settle it with a ridiculous mini-game so nobody stays mad for long.",
        traitDeltas: { mischief: 2, energy: 1 },
        kwamiBoosts: { xuppu: 3, roaar: 1, fluff: 1 },
      },
    ],
  },
  {
    id: 20,
    act: 2,
    actTitle: "Social & Friend-Group Dynamics",
    prompt:
      "Someone casually dismisses your ideas in a group meeting as 'impractical.' Your instant reaction?",
    options: [
      {
        label: "A",
        text: "My pride flares—watch me execute this idea so brilliantly you have to applaud!",
        traitDeltas: { emotion: 2, energy: 1 },
        kwamiBoosts: { orikko: 3, kaalki: 2, roaar: 1 },
      },
      {
        label: "B",
        text: "Smile mysteriously, prototype a quick demo, and let the result speak for itself.",
        traitDeltas: { creativity: 2, wisdom: 1 },
        kwamiBoosts: { ziggy: 2, trixx: 2, tikki: 1 },
      },
      {
        label: "C",
        text: "Stay rock-steady and calmly ask what specific flaw they see—confidence doesn't need to shout.",
        traitDeltas: { discipline: 1, wisdom: 2 },
        kwamiBoosts: { stompp: 2, sass: 2, wayzz: 1 },
      },
      {
        label: "D",
        text: "Shrug and do it my own way anyway—I never needed committee approval.",
        traitDeltas: { mischief: 1 },
        kwamiBoosts: { liiri: 2, plagg: 2, fluff: 1 },
      },
    ],
  },
  {
    id: 21,
    act: 2,
    actTitle: "Social & Friend-Group Dynamics",
    prompt:
      "What kind of team dynamic brings out your absolute best?",
    options: [
      {
        label: "A",
        text: "A tight-knit hive where everyone plays their exact role with crisp coordination.",
        traitDeltas: { social: 2, discipline: 2 },
        kwamiBoosts: { mullo: 3, pollen: 2, barkk: 1 },
      },
      {
        label: "B",
        text: "A wildly expressive creative studio bouncing chaotic ideas off the walls!",
        traitDeltas: { creativity: 2, energy: 2 },
        kwamiBoosts: { ziggy: 2, duusu: 2, fluff: 2 },
      },
      {
        label: "C",
        text: "A quiet partnership of two or three deeply trusted equals who read each other's minds.",
        traitDeltas: { wisdom: 2, devotion: 1 },
        kwamiBoosts: { sass: 2, tikki: 2, wayzz: 1 },
      },
      {
        label: "D",
        text: "Honestly? Give me clear autonomy to solo my piece and regroup at the finish line.",
        traitDeltas: { discipline: 1 },
        kwamiBoosts: { liiri: 2, longg: 2, kaalki: 2 },
      },
    ],
  },
  {
    id: 22,
    act: 2,
    actTitle: "Social & Friend-Group Dynamics",
    prompt:
      "Your best friend is about to make a reckless mistake they're super excited about. What do you say?",
    options: [
      {
        label: "A",
        text: "“Wait—think this through! Let me help you build a safety net before you jump.”",
        traitDeltas: { devotion: 2, wisdom: 1 },
        kwamiBoosts: { wayzz: 3, tikki: 2, nooroo: 1 },
      },
      {
        label: "B",
        text: "“Go for it! Life's too short to play safe—and I'm coming right behind you!”",
        traitDeltas: { energy: 2, social: 1 },
        kwamiBoosts: { roaar: 2, xuppu: 2, fluff: 2 },
      },
      {
        label: "C",
        text: "“If you insist on leaping, at least let me watch your perimeter and fetch you out of trouble.”",
        traitDeltas: { devotion: 2, discipline: 1 },
        kwamiBoosts: { barkk: 3, stompp: 1, mullo: 1 },
      },
      {
        label: "D",
        text: "“Fascinating choice. I'll stay right here with popcorn and a clever backup exit.”",
        traitDeltas: { mischief: 2, wisdom: 1 },
        kwamiBoosts: { plagg: 2, trixx: 2, sass: 1 },
      },
    ],
  },
  {
    id: 23,
    act: 2,
    actTitle: "Social & Friend-Group Dynamics",
    prompt:
      "Which compliment from a friend genuinely warms your soul the most?",
    options: [
      {
        label: "A",
        text: "“Being around you always makes even my worst days feel bright again.”",
        traitDeltas: { emotion: 2, social: 2 },
        kwamiBoosts: { daizzi: 3, duusu: 2, nooroo: 1 },
      },
      {
        label: "B",
        text: "“You're the one person I'd trust with my life—no questions asked.”",
        traitDeltas: { devotion: 2, discipline: 1 },
        kwamiBoosts: { barkk: 2, wayzz: 2, stompp: 2 },
      },
      {
        label: "C",
        text: "“Your mind works on a level nobody else even sees coming.”",
        traitDeltas: { wisdom: 2, creativity: 1 },
        kwamiBoosts: { trixx: 2, sass: 2, ziggy: 1 },
      },
      {
        label: "D",
        text: "“You're fearless—watching you be unapologetically yourself gives me courage.”",
        traitDeltas: { energy: 2 },
        kwamiBoosts: { roaar: 2, liiri: 2, orikko: 2 },
      },
    ],
  },
  {
    id: 24,
    act: 2,
    actTitle: "Social & Friend-Group Dynamics",
    prompt:
      "In a lively group chat, what is your unmistakable texting style?",
    options: [
      {
        label: "A",
        text: "Eloquent full sentences, impeccable punctuation, and the occasional devastatingly refined reaction.",
        traitDeltas: { discipline: 2, wisdom: 1 },
        kwamiBoosts: { kaalki: 3, longg: 2, pollen: 2 },
      },
      {
        label: "B",
        text: "Seven rapid-fire messages in a row, voice notes, sparkle emojis, and ALL-CAPS excitement!",
        traitDeltas: { energy: 2, emotion: 2 },
        kwamiBoosts: { duusu: 2, daizzi: 2, fluff: 2 },
      },
      {
        label: "C",
        text: "Lurks silently for three hours, drops one lethal meme or chaotic one-liner, vanishes again.",
        traitDeltas: { mischief: 2 },
        kwamiBoosts: { plagg: 2, xuppu: 2, trixx: 1 },
      },
      {
        label: "D",
        text: "Checks in on whoever went quiet, pins the schedule, and sends helpful reminders.",
        traitDeltas: { social: 2, devotion: 1 },
        kwamiBoosts: { mullo: 2, tikki: 2, nooroo: 1 },
      },
    ],
  },
  {
    id: 25,
    act: 2,
    actTitle: "Social & Friend-Group Dynamics",
    prompt:
      "A newcomer joins your circle and seems nervous. What is your signature move?",
    options: [
      {
        label: "A",
        text: "Greet them with warm, gracious hospitality and personally introduce them to everyone.",
        traitDeltas: { social: 2, discipline: 1 },
        kwamiBoosts: { pollen: 2, mullo: 2, daizzi: 2 },
      },
      {
        label: "B",
        text: "Ask about their wildest passion or creative hobby—watch their eyes light up immediately.",
        traitDeltas: { creativity: 2, emotion: 1 },
        kwamiBoosts: { ziggy: 3, duusu: 2, fluff: 1 },
      },
      {
        label: "C",
        text: "Give them space without hovering, then offer a quiet, sincere conversation one-on-one.",
        traitDeltas: { wisdom: 2, devotion: 1 },
        kwamiBoosts: { nooroo: 2, sass: 2, wayzz: 1 },
      },
      {
        label: "D",
        text: "Drag them straight into the fun—nothing cures shyness faster than bold energy!",
        traitDeltas: { energy: 2, social: 1 },
        kwamiBoosts: { roaar: 2, orikko: 2, xuppu: 1 },
      },
    ],
  },

  // =========================================================================
  // ACT III (Q26–Q35): TREATS, AESTHETICS & DAILY HABITS
  // =========================================================================
  {
    id: 26,
    act: 3,
    actTitle: "Treats, Aesthetics & Daily Habits",
    prompt:
      "After an exhausting mission, you need to recharge your energy. Which snack calls to your soul?",
    options: [
      {
        label: "A",
        text: "Warm chocolate-chip cookies, pastel macarons, or honey-glazed pastries fresh from a bakery.",
        traitDeltas: { emotion: 1, social: 1 },
        kwamiBoosts: { tikki: 3, daizzi: 2, pollen: 2 },
      },
      {
        label: "B",
        text: "Rich, gloriously pungent aged cheese—bonus points if everyone else flees the room.",
        traitDeltas: { mischief: 2, energy: 1 },
        kwamiBoosts: { plagg: 3, mullo: 2 },
      },
      {
        label: "C",
        text: "Crisp orchard fruit, leafy greens, herbal tea, or sweet flower nectar—clean and revitalizing.",
        traitDeltas: { discipline: 2, wisdom: 1 },
        kwamiBoosts: { wayzz: 2, kaalki: 2, longg: 2, nooroo: 1 },
      },
      {
        label: "D",
        text: "A chaotic mix of crunchy carrots, grapes, bananas, and gummy candy eaten while pacing!",
        traitDeltas: { energy: 2, creativity: 1 },
        kwamiBoosts: { fluff: 2, trixx: 2, xuppu: 2, sass: 1 },
      },
    ],
  },
  {
    id: 27,
    act: 3,
    actTitle: "Treats, Aesthetics & Daily Habits",
    prompt:
      "Design your dream personal sanctuary in Paris. What does it look like?",
    options: [
      {
        label: "A",
        text: "A sunlit loft overflowing with canvases, sketchbooks, vintage curiosities, and mismatched rugs.",
        traitDeltas: { creativity: 2, emotion: 1 },
        kwamiBoosts: { ziggy: 3, duusu: 2, fluff: 1 },
      },
      {
        label: "B",
        text: "A minimalist zen conservatory with jade accents, quiet water features, and spotless shelves.",
        traitDeltas: { discipline: 2, wisdom: 2 },
        kwamiBoosts: { longg: 3, wayzz: 2, sass: 2 },
      },
      {
        label: "C",
        text: "A sleek penthouse suite with gilded mirrors, dramatic lighting, and panoramic views.",
        traitDeltas: { discipline: 1, emotion: 1 },
        kwamiBoosts: { kaalki: 2, orikko: 2, pollen: 2 },
      },
      {
        label: "D",
        text: "A high-altitude rooftop terrace open to the wind—freedom beats four walls any day.",
        traitDeltas: { energy: 1, creativity: 1 },
        kwamiBoosts: { liiri: 3, roaar: 2, stompp: 1 },
      },
    ],
  },
  {
    id: 28,
    act: 3,
    actTitle: "Treats, Aesthetics & Daily Habits",
    prompt:
      "What does your desk or workspace usually look like mid-project?",
    options: [
      {
        label: "A",
        text: "Immaculately aligned—every notebook, pen, and tool has an exact home.",
        traitDeltas: { discipline: 2 },
        kwamiBoosts: { pollen: 2, longg: 2, barkk: 2, stompp: 1 },
      },
      {
        label: "B",
        text: "Creative tornado—six tabs, half-finished doodles, sticky notes, yet I know where everything is!",
        traitDeltas: { creativity: 2, energy: 1 },
        kwamiBoosts: { fluff: 2, ziggy: 2, tikki: 1, mullo: 1 },
      },
      {
        label: "C",
        text: "Minimalist—just what I need for the task, plus a cozy blanket or snack stash within reach.",
        traitDeltas: { wisdom: 1, mischief: 1 },
        kwamiBoosts: { plagg: 2, sass: 2, nooroo: 1 },
      },
      {
        label: "D",
        text: "Bold statement pieces, vibrant colors, and a playlist blasting at maximum vibe.",
        traitDeltas: { energy: 2, emotion: 1 },
        kwamiBoosts: { roaar: 2, orikko: 2, xuppu: 1, duusu: 1 },
      },
    ],
  },
  {
    id: 29,
    act: 3,
    actTitle: "Treats, Aesthetics & Daily Habits",
    prompt:
      "Which fashion or costume aesthetic instantly makes you feel unstoppable?",
    options: [
      {
        label: "A",
        text: "Regal gold trim, tailored silhouettes, and sharp iconic accessories like sunglasses or combs.",
        traitDeltas: { discipline: 2, emotion: 1 },
        kwamiBoosts: { kaalki: 3, pollen: 2, orikko: 2 },
      },
      {
        label: "B",
        text: "Sleek, stealthy, agile gear built for rooftops, shadows, and quick escapes.",
        traitDeltas: { mischief: 1, wisdom: 1 },
        kwamiBoosts: { trixx: 2, plagg: 2, sass: 2, liiri: 1 },
      },
      {
        label: "C",
        text: "Electric colors, fierce patterns, or theatrical capes that own every room you enter.",
        traitDeltas: { energy: 2, creativity: 1 },
        kwamiBoosts: { roaar: 2, duusu: 2, ziggy: 2 },
      },
      {
        label: "D",
        text: "Practical, durable, comforting layers—built for reliability, warmth, and long journeys.",
        traitDeltas: { devotion: 2, discipline: 1 },
        kwamiBoosts: { stompp: 2, barkk: 2, wayzz: 2, mullo: 1 },
      },
    ],
  },
  {
    id: 30,
    act: 3,
    actTitle: "Treats, Aesthetics & Daily Habits",
    prompt:
      "It is a completely free Sunday with zero obligations. How do you spend it?",
    options: [
      {
        label: "A",
        text: "Sleeping until noon, snacking guilt-free, and doing gloriously nothing.",
        traitDeltas: { mischief: 1 },
        kwamiBoosts: { plagg: 3, xuppu: 1, stompp: 1 },
      },
      {
        label: "B",
        text: "Diving headfirst into a creative obsession—painting, writing, baking, or inventing.",
        traitDeltas: { creativity: 2, emotion: 1 },
        kwamiBoosts: { ziggy: 3, tikki: 2, duusu: 1 },
      },
      {
        label: "C",
        text: "Spontaneous road trip, museum hop, or exploring a corner of the city I've never seen!",
        traitDeltas: { energy: 2, wisdom: 1 },
        kwamiBoosts: { kaalki: 2, liiri: 2, fluff: 2 },
      },
      {
        label: "D",
        text: "Hosting a cozy hangout, volunteering, or pampering the people I care about.",
        traitDeltas: { social: 2, devotion: 2 },
        kwamiBoosts: { daizzi: 3, mullo: 2, nooroo: 2 },
      },
    ],
  },
  {
    id: 31,
    act: 3,
    actTitle: "Treats, Aesthetics & Daily Habits",
    prompt:
      "What time of day does your mind feel sharpest and most alive?",
    options: [
      {
        label: "A",
        text: "Golden sunrise—fresh air, crisp focus, ready to claim the entire day first!",
        traitDeltas: { energy: 1, discipline: 2 },
        kwamiBoosts: { orikko: 3, pollen: 2, barkk: 1 },
      },
      {
        label: "B",
        text: "Bright midday bustle—when the city is humming with energy and people.",
        traitDeltas: { social: 2, energy: 1 },
        kwamiBoosts: { mullo: 2, daizzi: 2, roaar: 1 },
      },
      {
        label: "C",
        text: "Twilight and midnight—when the world slows down and clever minds roam free.",
        traitDeltas: { wisdom: 2, mischief: 1 },
        kwamiBoosts: { sass: 2, trixx: 2, plagg: 2, longg: 1 },
      },
      {
        label: "D",
        text: "Honestly, time is a flat circle—my best sparks hit randomly at 2:17 AM or 4 PM.",
        traitDeltas: { creativity: 2, energy: 1 },
        kwamiBoosts: { fluff: 3, ziggy: 2, duusu: 1 },
      },
    ],
  },
  {
    id: 32,
    act: 3,
    actTitle: "Treats, Aesthetics & Daily Habits",
    prompt:
      "Pick a weather phenomenon that matches your inner vibe.",
    options: [
      {
        label: "A",
        text: "A dramatic summer thunderstorm—cracking lightning, howling wind, pure electric majesty.",
        traitDeltas: { energy: 2, wisdom: 1 },
        kwamiBoosts: { longg: 3, roaar: 2, orikko: 1 },
      },
      {
        label: "B",
        text: "Warm spring sunshine with cherry blossoms swirling on a gentle breeze.",
        traitDeltas: { emotion: 2, social: 1 },
        kwamiBoosts: { daizzi: 2, tikki: 2, nooroo: 2 },
      },
      {
        label: "C",
        text: "Crisp high-altitude mountain air beneath an endless cobalt sky.",
        traitDeltas: { discipline: 1, wisdom: 1 },
        kwamiBoosts: { liiri: 3, stompp: 2, wayzz: 1 },
      },
      {
        label: "D",
        text: "A shimmering heat mirage or sudden sunshower that catches everyone off guard.",
        traitDeltas: { mischief: 2, creativity: 1 },
        kwamiBoosts: { trixx: 2, fluff: 2, xuppu: 2 },
      },
    ],
  },
  {
    id: 33,
    act: 3,
    actTitle: "Treats, Aesthetics & Daily Habits",
    prompt:
      "How do you usually approach learning a brand-new skill?",
    options: [
      {
        label: "A",
        text: "Drill fundamentals patiently until every movement is pure effortless mastery.",
        traitDeltas: { discipline: 2, wisdom: 2 },
        kwamiBoosts: { longg: 3, stompp: 2, pollen: 1 },
      },
      {
        label: "B",
        text: "Jump straight into experimenting, break three rules, and invent my own technique!",
        traitDeltas: { creativity: 2, energy: 1 },
        kwamiBoosts: { ziggy: 2, orikko: 2, xuppu: 2 },
      },
      {
        label: "C",
        text: "Study how the masters do it, spot the hidden shortcuts, and adapt on the fly.",
        traitDeltas: { wisdom: 2, mischief: 1 },
        kwamiBoosts: { trixx: 2, sass: 2, kaalki: 2 },
      },
      {
        label: "D",
        text: "Practice with friends or a mentor—encouragement and teamwork accelerate everything.",
        traitDeltas: { social: 2, devotion: 1 },
        kwamiBoosts: { mullo: 2, barkk: 2, tikki: 2 },
      },
    ],
  },
  {
    id: 34,
    act: 3,
    actTitle: "Treats, Aesthetics & Daily Habits",
    prompt:
      "You're browsing a Parisian curiosity shop. Which keepsake catches your eye?",
    options: [
      {
        label: "A",
        text: "An antique brass pocket watch whose hands tick slightly out of sync.",
        traitDeltas: { creativity: 1, wisdom: 2 },
        kwamiBoosts: { fluff: 3, sass: 2 },
      },
      {
        label: "B",
        text: "A hand-carved jade amulet radiating calm, ancient steadiness.",
        traitDeltas: { devotion: 2, discipline: 1 },
        kwamiBoosts: { wayzz: 3, stompp: 2, nooroo: 1 },
      },
      {
        label: "C",
        text: "An iridescent peacock-feather brooch that shimmers with every mood of light.",
        traitDeltas: { emotion: 2, creativity: 1 },
        kwamiBoosts: { duusu: 3, ziggy: 2, kaalki: 1 },
      },
      {
        label: "D",
        text: "A bronze eagle talon or compass engraved with forgotten travel routes.",
        traitDeltas: { energy: 1, wisdom: 1 },
        kwamiBoosts: { liiri: 3, kaalki: 2, barkk: 1 },
      },
    ],
  },
  {
    id: 35,
    act: 3,
    actTitle: "Treats, Aesthetics & Daily Habits",
    prompt:
      "What small daily quirk would your friends immediately recognize as 100% YOU?",
    options: [
      {
        label: "A",
        text: "Getting dramatically swept up in a story, song, or sunset—zero poker face!",
        traitDeltas: { emotion: 2, energy: 1 },
        kwamiBoosts: { duusu: 3, daizzi: 2, roaar: 1 },
      },
      {
        label: "B",
        text: "Always noticing tiny details nobody else spotted—missing keys, subtle moods, hidden exits.",
        traitDeltas: { wisdom: 2, devotion: 1 },
        kwamiBoosts: { barkk: 2, sass: 2, trixx: 2 },
      },
      {
        label: "C",
        text: "Insisting on polite manners, sharp presentation, and doing things properly the first time.",
        traitDeltas: { discipline: 2 },
        kwamiBoosts: { pollen: 3, kaalki: 2, longg: 1 },
      },
      {
        label: "D",
        text: "Turning mundane errands into comedy bits, mini-challenges, or spontaneous snack quests.",
        traitDeltas: { mischief: 2, energy: 1 },
        kwamiBoosts: { xuppu: 2, plagg: 2, mullo: 1, fluff: 1 },
      },
    ],
  },

  // =========================================================================
  // ACT IV (Q36–Q45): STRESS, CONFLICT & CRISIS REACTIONS
  // =========================================================================
  {
    id: 36,
    act: 4,
    actTitle: "Stress, Conflict & Crisis Reactions",
    prompt:
      "Everything in your carefully laid plan explodes ten minutes before the deadline. What happens inside your head?",
    options: [
      {
        label: "A",
        text: "Instant calm—panic solves nothing. Breathe, reassess, and execute Plan B cleanly.",
        traitDeltas: { wisdom: 2, discipline: 2 },
        kwamiBoosts: { sass: 3, longg: 2, wayzz: 2 },
      },
      {
        label: "B",
        text: "Pure adrenaline clarity! I thrive under chaos—watch me improvise a miracle!",
        traitDeltas: { energy: 2, creativity: 2 },
        kwamiBoosts: { tikki: 2, orikko: 2, roaar: 2 },
      },
      {
        label: "C",
        text: "Brief theatrical meltdown—then wipe the tears and channel that intensity into brilliance.",
        traitDeltas: { emotion: 2, creativity: 1 },
        kwamiBoosts: { duusu: 3, ziggy: 2, fluff: 1 },
      },
      {
        label: "D",
        text: "Laugh at the absurdity, toss the rulebook out the window, and wing it with style!",
        traitDeltas: { mischief: 2, energy: 1 },
        kwamiBoosts: { xuppu: 2, plagg: 2, trixx: 2 },
      },
    ],
  },
  {
    id: 37,
    act: 4,
    actTitle: "Stress, Conflict & Crisis Reactions",
    prompt:
      "Someone speaks to you rudely and tries to boss you around like a servant. How do you react?",
    options: [
      {
        label: "A",
        text: "Cross my arms and refuse to budge an inch—disrespect earns zero cooperation from me.",
        traitDeltas: { discipline: 1, wisdom: 1 },
        kwamiBoosts: { stompp: 3, roaar: 2, orikko: 2 },
      },
      {
        label: "B",
        text: "Deliver a frosty, devastatingly polite put-down that reminds them exactly who they're addressing.",
        traitDeltas: { discipline: 2, emotion: 1 },
        kwamiBoosts: { kaalki: 3, longg: 1, pollen: 1 },
      },
      {
        label: "C",
        text: "Smile sweetly—then subtly sabotage their ego with a brilliantly timed prank.",
        traitDeltas: { mischief: 2, creativity: 1 },
        kwamiBoosts: { plagg: 2, xuppu: 2, trixx: 2 },
      },
      {
        label: "D",
        text: "Feel genuinely stung, yet try to stay gracious while quietly seeking a kinder path.",
        traitDeltas: { emotion: 2, devotion: 1 },
        kwamiBoosts: { nooroo: 3, daizzi: 2, mullo: 1 },
      },
    ],
  },
  {
    id: 38,
    act: 4,
    actTitle: "Stress, Conflict & Crisis Reactions",
    prompt:
      "When you feel overwhelmed or hurt, what actually restores your balance?",
    options: [
      {
        label: "A",
        text: "Open sky, fresh wind, and zero expectations—I need space to reclaim my freedom.",
        traitDeltas: { wisdom: 1 },
        kwamiBoosts: { liiri: 3, plagg: 2, kaalki: 1 },
      },
      {
        label: "B",
        text: "Pouring every feeling into art, music, journaling, or a big honest cry with someone safe.",
        traitDeltas: { emotion: 2, creativity: 2 },
        kwamiBoosts: { duusu: 3, ziggy: 2, nooroo: 1 },
      },
      {
        label: "C",
        text: "Physical release—a fierce workout, loud music, or smashing through a tough obstacle!",
        traitDeltas: { energy: 2 },
        kwamiBoosts: { roaar: 3, stompp: 2, barkk: 1 },
      },
      {
        label: "D",
        text: "Being surrounded by warm friends, laughter, and comforting treats.",
        traitDeltas: { social: 2, devotion: 2 },
        kwamiBoosts: { daizzi: 2, mullo: 2, tikki: 2 },
      },
    ],
  },
  {
    id: 39,
    act: 4,
    actTitle: "Stress, Conflict & Crisis Reactions",
    prompt:
      "You make a major mistake that costs your team a crucial win. What is your next step?",
    options: [
      {
        label: "A",
        text: "Replay every second analytically until I uncover the exact adjustment for next time.",
        traitDeltas: { wisdom: 2, discipline: 1 },
        kwamiBoosts: { sass: 3, fluff: 2, longg: 1 },
      },
      {
        label: "B",
        text: "Own it openly with zero excuses and immediately work twice as hard to make it right.",
        traitDeltas: { discipline: 2, devotion: 2 },
        kwamiBoosts: { barkk: 2, pollen: 2, wayzz: 2, stompp: 1 },
      },
      {
        label: "C",
        text: "Turn the setback into fuel—next round I'm coming back ten times bolder!",
        traitDeltas: { energy: 2, emotion: 1 },
        kwamiBoosts: { orikko: 2, roaar: 2, tikki: 1 },
      },
      {
        label: "D",
        text: "Refuse to drown in guilt—shrug, crack a grin, and keep moving forward.",
        traitDeltas: { mischief: 1, creativity: 1 },
        kwamiBoosts: { plagg: 2, xuppu: 2, liiri: 1 },
      },
    ],
  },
  {
    id: 40,
    act: 4,
    actTitle: "Stress, Conflict & Crisis Reactions",
    prompt:
      "A villain traps your squad in an impenetrable maze with the walls closing in. Your strategy?",
    options: [
      {
        label: "A",
        text: "Blow straight through the wall—why solve a maze when brute force makes a doorway?",
        traitDeltas: { energy: 2 },
        kwamiBoosts: { roaar: 3, plagg: 2, stompp: 1 },
      },
      {
        label: "B",
        text: "Portal right over the maze or bend space/time—work smarter, not harder.",
        traitDeltas: { wisdom: 2, creativity: 1 },
        kwamiBoosts: { kaalki: 3, fluff: 2, orikko: 1 },
      },
      {
        label: "C",
        text: "Fan out into multiple scouts, map every corridor simultaneously, and share findings.",
        traitDeltas: { social: 2, discipline: 1 },
        kwamiBoosts: { mullo: 3, barkk: 2, wayzz: 1 },
      },
      {
        label: "D",
        text: "Sketch an improvised tool or trick the villain's sensors into opening the exit themselves.",
        traitDeltas: { creativity: 2, mischief: 1 },
        kwamiBoosts: { ziggy: 2, trixx: 2, tikki: 2 },
      },
    ],
  },
  {
    id: 41,
    act: 4,
    actTitle: "Stress, Conflict & Crisis Reactions",
    prompt:
      "How easily do other people read your emotions during a tense standoff?",
    options: [
      {
        label: "A",
        text: "Impossible—my composure is stone and still water.",
        traitDeltas: { discipline: 2, wisdom: 1 },
        kwamiBoosts: { stompp: 3, longg: 2, sass: 2 },
      },
      {
        label: "B",
        text: "They only read whatever expression I deliberately choose to show them.",
        traitDeltas: { mischief: 2, wisdom: 1 },
        kwamiBoosts: { trixx: 3, kaalki: 2, pollen: 1 },
      },
      {
        label: "C",
        text: "Instantly—my face, voice, and gestures broadcast every spark at full volume!",
        traitDeltas: { emotion: 2, energy: 2 },
        kwamiBoosts: { duusu: 3, roaar: 2, daizzi: 1 },
      },
      {
        label: "D",
        text: "My closest allies can tell in a heartbeat, because I hate hiding how much I care.",
        traitDeltas: { devotion: 2, social: 1 },
        kwamiBoosts: { nooroo: 2, barkk: 2, mullo: 1, tikki: 1 },
      },
    ],
  },
  {
    id: 42,
    act: 4,
    actTitle: "Stress, Conflict & Crisis Reactions",
    prompt:
      "You sense an unseen threat lurking right behind a closed door. What is your gut move?",
    options: [
      {
        label: "A",
        text: "Raise a protective barrier and position myself in front of everyone else first.",
        traitDeltas: { devotion: 2, discipline: 1 },
        kwamiBoosts: { wayzz: 3, stompp: 2, barkk: 2 },
      },
      {
        label: "B",
        text: "Pause, listen to the faintest whisper of intuition, and map the room before touching the handle.",
        traitDeltas: { wisdom: 2 },
        kwamiBoosts: { sass: 3, longg: 2, nooroo: 1 },
      },
      {
        label: "C",
        text: "Send an illusion or decoy through first to bait out whatever is waiting.",
        traitDeltas: { mischief: 2, creativity: 1 },
        kwamiBoosts: { trixx: 3, mullo: 2, xuppu: 1 },
      },
      {
        label: "D",
        text: "Kick the door open with full theatrical flair—surprise works both ways!",
        traitDeltas: { energy: 2, emotion: 1 },
        kwamiBoosts: { orikko: 2, roaar: 2, liiri: 2 },
      },
    ],
  },
  {
    id: 43,
    act: 4,
    actTitle: "Stress, Conflict & Crisis Reactions",
    prompt:
      "Which personal weakness do you have to watch out for the most?",
    options: [
      {
        label: "A",
        text: "Perfectionism and pride—setting sky-high standards for myself and everyone else.",
        traitDeltas: { discipline: 2, wisdom: 1 },
        kwamiBoosts: { kaalki: 2, longg: 2, pollen: 2, orikko: 1 },
      },
      {
        label: "B",
        text: "Getting distracted, scattered, or jumping into chaos before reading the fine print.",
        traitDeltas: { energy: 2, mischief: 1 },
        kwamiBoosts: { fluff: 3, xuppu: 2, plagg: 2 },
      },
      {
        label: "C",
        text: "Feeling everything too deeply—or carrying everyone else's burdens on my own shoulders.",
        traitDeltas: { emotion: 2, devotion: 2 },
        kwamiBoosts: { nooroo: 2, duusu: 2, tikki: 2, wayzz: 1 },
      },
      {
        label: "D",
        text: "Stubborn independence—refusing help even when a team would make life easier.",
        traitDeltas: { wisdom: 1 },
        kwamiBoosts: { liiri: 3, stompp: 2, ziggy: 1 },
      },
    ],
  },
  {
    id: 44,
    act: 4,
    actTitle: "Stress, Conflict & Crisis Reactions",
    prompt:
      "A supervillain uses a fear-inducing ray on Paris. What keeps your spirit unbroken?",
    options: [
      {
        label: "A",
        text: "The joy and beauty of the people I love—hope always outshines despair.",
        traitDeltas: { emotion: 2, social: 1 },
        kwamiBoosts: { daizzi: 3, tikki: 2, nooroo: 1 },
      },
      {
        label: "B",
        text: "Pure unyielding willpower—fear has zero authority over a mind that refuses to kneel.",
        traitDeltas: { discipline: 2, wisdom: 1 },
        kwamiBoosts: { stompp: 3, liiri: 2, longg: 1 },
      },
      {
        label: "C",
        text: "Mocking the fear out loud—nothing shrinks a monster faster than laughing in its face!",
        traitDeltas: { mischief: 2, energy: 1 },
        kwamiBoosts: { xuppu: 3, plagg: 2, roaar: 1 },
      },
      {
        label: "D",
        text: "My unbreakable bond with my pack—as long as we guard each other, we can't fall.",
        traitDeltas: { devotion: 2, social: 1 },
        kwamiBoosts: { barkk: 3, wayzz: 2, mullo: 2 },
      },
    ],
  },
  {
    id: 45,
    act: 4,
    actTitle: "Stress, Conflict & Crisis Reactions",
    prompt:
      "When a battle ends and an akumatized victim wakes up confused and guilty, what do you do?",
    options: [
      {
        label: "A",
        text: "Kneel beside them gently, reassure them it wasn't their fault, and offer a warm smile.",
        traitDeltas: { devotion: 2, emotion: 2 },
        kwamiBoosts: { daizzi: 2, nooroo: 2, tikki: 2, duusu: 1 },
      },
      {
        label: "B",
        text: "Hand them a crisp handkerchief, ensure their safety with poise, and see them home.",
        traitDeltas: { discipline: 2, social: 1 },
        kwamiBoosts: { pollen: 3, wayzz: 2, barkk: 1 },
      },
      {
        label: "C",
        text: "Encourage them fiercely to speak up for themselves next time instead of bottling it in!",
        traitDeltas: { energy: 1, wisdom: 1 },
        kwamiBoosts: { liiri: 2, roaar: 2, ziggy: 1 },
      },
      {
        label: "D",
        text: "Leave a playful note or cheerful illusion so they wake up smiling instead of embarrassed.",
        traitDeltas: { creativity: 2, mischief: 1 },
        kwamiBoosts: { trixx: 2, fluff: 2, xuppu: 1 },
      },
    ],
  },

  // =========================================================================
  // ACT V (Q46–Q50): WILDCARD & COSMIC SCENARIOS
  // =========================================================================
  {
    id: 46,
    act: 5,
    actTitle: "Wildcard & Cosmic Scenarios",
    prompt:
      "A swirling portal to the Burrow opens before you, revealing every point in history and the future. Where do you step?",
    options: [
      {
        label: "A",
        text: "Right into the far future—I'm bursting to see what humanity invents and becomes!",
        traitDeltas: { energy: 2, creativity: 2 },
        kwamiBoosts: { fluff: 3, ziggy: 2, orikko: 1 },
      },
      {
        label: "B",
        text: "Back to an ancient golden age of philosophy, art, and legendary heroes.",
        traitDeltas: { wisdom: 2, discipline: 1 },
        kwamiBoosts: { longg: 2, kaalki: 2, tikki: 1 },
      },
      {
        label: "C",
        text: "Nowhere—meddling with time breaks delicate balances. I'd seal the portal immediately.",
        traitDeltas: { discipline: 2, wisdom: 2 },
        kwamiBoosts: { sass: 3, wayzz: 2, stompp: 1 },
      },
      {
        label: "D",
        text: "Five minutes ago so I can grab a second helping of my favorite treat—and maybe poke a dinosaur.",
        traitDeltas: { mischief: 2, energy: 1 },
        kwamiBoosts: { plagg: 3, xuppu: 2, trixx: 1 },
      },
    ],
  },
  {
    id: 47,
    act: 5,
    actTitle: "Wildcard & Cosmic Scenarios",
    prompt:
      "You are entrusted as Guardian of the entire Miracle Box for one week. What is your governing philosophy?",
    options: [
      {
        label: "A",
        text: "Treat every kwami as a cherished friend, host cozy gatherings, and keep joy thriving inside.",
        traitDeltas: { social: 2, devotion: 2 },
        kwamiBoosts: { daizzi: 2, mullo: 2, tikki: 2, nooroo: 1 },
      },
      {
        label: "B",
        text: "Establish strict security protocols, clear schedules, and absolute vigilance.",
        traitDeltas: { discipline: 2, devotion: 1 },
        kwamiBoosts: { wayzz: 2, pollen: 2, barkk: 2, stompp: 1 },
      },
      {
        label: "C",
        text: "Give every kwami open freedom to roam, explore, and choose their own adventures!",
        traitDeltas: { creativity: 1, energy: 1 },
        kwamiBoosts: { liiri: 3, fluff: 2, plagg: 1 },
      },
      {
        label: "D",
        text: "Curate a brilliant strategic roster—matching the right concept to the right moment with flair.",
        traitDeltas: { wisdom: 2, creativity: 1 },
        kwamiBoosts: { sass: 2, kaalki: 2, orikko: 2 },
      },
    ],
  },
  {
    id: 48,
    act: 5,
    actTitle: "Wildcard & Cosmic Scenarios",
    prompt:
      "The Ladybug Earrings and Cat Ring lie side by side before you—offering Gimmi's Cosmic Wish, knowing Reality will demand an equal price. What do you do?",
    flavor: "Creation hums crimson; Destruction crackles emerald.",
    options: [
      {
        label: "A",
        text: "Hold both without making a wish—I respect both Creation's hope and Destruction's truth in equal measure.",
        traitDeltas: { wisdom: 2, creativity: 1 },
        kwamiBoosts: { tikki: 3, plagg: 3 },
      },
      {
        label: "B",
        text: "Refuse the Wish completely—true miracles are built by mortal hands, not traded through cosmic shortcuts.",
        traitDeltas: { discipline: 2, devotion: 2 },
        kwamiBoosts: { tikki: 2, wayzz: 2, longg: 2, liiri: 1 },
      },
      {
        label: "C",
        text: "Tear the bargain apart—who put the universe in charge of charging interest on our dreams?!",
        traitDeltas: { energy: 2, mischief: 2 },
        kwamiBoosts: { plagg: 2, roaar: 2, xuppu: 2 },
      },
      {
        label: "D",
        text: "Feel the aching pull of wishing away everyone's sorrow—even while knowing how deeply it would cost.",
        traitDeltas: { emotion: 2, devotion: 1 },
        kwamiBoosts: { duusu: 3, nooroo: 2, daizzi: 1 },
      },
    ],
  },
  {
    id: 49,
    act: 5,
    actTitle: "Wildcard & Cosmic Scenarios",
    prompt:
      "If you could invent a brand-new Miraculous superpower with Orikko's Sublimation for just one day, what would you choose?",
    options: [
      {
        label: "A",
        text: "The power to step effortlessly between any two worlds or minds to spark understanding.",
        traitDeltas: { wisdom: 2, social: 1 },
        kwamiBoosts: { kaalki: 2, nooroo: 2, mullo: 1, liiri: 1 },
      },
      {
        label: "B",
        text: "The power to paint living worlds and impossible inventions straight out of pure imagination!",
        traitDeltas: { creativity: 2, emotion: 1 },
        kwamiBoosts: { ziggy: 3, duusu: 2, tikki: 1 },
      },
      {
        label: "C",
        text: "The power to command the spotlight with dazzling, unstoppable brilliance.",
        traitDeltas: { energy: 2, emotion: 1 },
        kwamiBoosts: { orikko: 3, roaar: 2, pollen: 1 },
      },
      {
        label: "D",
        text: "The power to slip out of any trap, rewrite the odds, and always land on my feet.",
        traitDeltas: { mischief: 2, wisdom: 1 },
        kwamiBoosts: { trixx: 2, sass: 2, plagg: 2 },
      },
    ],
  },
  {
    id: 50,
    act: 5,
    actTitle: "Wildcard & Cosmic Scenarios",
    prompt:
      "Final Resonance: As the Miracle Box opens in a swirl of golden light, what truth echoes loudest in your heart?",
    flavor: "The Kwami meant for you steps forward from the light.",
    options: [
      {
        label: "A",
        text: "“I exist to create, protect, and leave every life brighter than I found it.”",
        traitDeltas: { devotion: 2, creativity: 1 },
        kwamiBoosts: { tikki: 3, daizzi: 2, wayzz: 1, barkk: 1 },
      },
      {
        label: "B",
        text: "“I exist to challenge limits, disrupt stagnation, and stay gloriously untamed.”",
        traitDeltas: { mischief: 2, energy: 1 },
        kwamiBoosts: { plagg: 3, liiri: 2, roaar: 1, xuppu: 1 },
      },
      {
        label: "C",
        text: "“I exist to master myself, see the deeper pattern, and act with refined purpose.”",
        traitDeltas: { wisdom: 2, discipline: 2 },
        kwamiBoosts: { sass: 2, longg: 2, pollen: 2, stompp: 2 },
      },
      {
        label: "D",
        text: "“I exist to feel everything boldly, imagine wildly, and turn life into wonder.”",
        traitDeltas: { emotion: 2, creativity: 2 },
        kwamiBoosts: { duusu: 2, ziggy: 2, fluff: 2, orikko: 1 },
      },
    ],
  },
];

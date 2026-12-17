export const PET_STATES = {
  IDLE: "IDLE",
  HAPPY: "HAPPY",
  ANGRY: "ANGRY",
  SLEEPING: "SLEEPING",
  CURIOUS: "CURIOUS",
  DANCING: "DANCING",
  JUMPING: "JUMPING",
  SURPRISED: "SURPRISED",
  CRAZY: "CRAZY",
  FALLING: "FALLING",
};

export const STATE_BUBBLES = {
  [PET_STATES.SURPRISED]: ["Hey!", "What?!", "Whoa!"],
  [PET_STATES.HAPPY]: ["Hehe!", "Yay!"],
  [PET_STATES.ANGRY]: ["Ouch!", "Leave me alone!", "Hey, stop!"],
  [PET_STATES.SLEEPING]: ["I'm sleepy...", "Zzz..."],
  [PET_STATES.DANCING]: ["Hehe!", "♪ ♫"],
  [PET_STATES.CURIOUS]: ["Ooh?", "Hmm..."],
  [PET_STATES.CRAZY]: ["Wheee!", "Whoa!!"],
};

const RANDOM_POOL = [
  { state: PET_STATES.JUMPING, weight: 24 },
  { state: PET_STATES.CURIOUS, weight: 26 },
  { state: PET_STATES.DANCING, weight: 16 },
  { state: PET_STATES.HAPPY, weight: 20 },
  { state: PET_STATES.CRAZY, weight: 14 },
];

export function pickWeightedRandomState() {
  const total = RANDOM_POOL.reduce((acc, item) => acc + item.weight, 0);
  let roll = Math.random() * total;
  for (const item of RANDOM_POOL) {
    roll -= item.weight;
    if (roll <= 0) return item.state;
  }
  return PET_STATES.CURIOUS;
}

export function pickBubbleText(state) {
  const list = STATE_BUBBLES[state];
  if (!list || list.length === 0) return null;
  return list[Math.floor(Math.random() * list.length)];
}

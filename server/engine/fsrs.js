// FSRS-4.5 memory model (open-spaced-repetition/fsrs4anki, MIT). Used to model
// retention of *concepts* from question attempts. Anki card scheduling stays in Anki.
export const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474,
  0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const DECAY = -0.5, FACTOR = 19 / 81;
const clampD = d => Math.min(10, Math.max(1, d));

export const retrievability = (elapsedDays, S) => Math.pow(1 + FACTOR * elapsedDays / S, DECAY);
export const intervalFor = (S, desired = 0.9) => Math.max(1, Math.round(S / FACTOR * (Math.pow(desired, 1 / DECAY) - 1)));
const initD = g => clampD(W[4] - (g - 3) * W[5]);

/** grade: 1 Again, 2 Hard, 3 Good, 4 Easy. state: {stability, difficulty} or null */
export function nextState(state, grade, elapsedDays) {
  if (!state || state.stability == null) return { stability: W[grade - 1], difficulty: initD(grade) };
  const { stability: S, difficulty: D } = state;
  const R = retrievability(Math.max(0, elapsedDays), S);
  const dNew = clampD(W[7] * initD(4) + (1 - W[7]) * (D - W[6] * (grade - 3)));
  let sNew;
  if (grade === 1) {
    sNew = Math.min(S, W[11] * Math.pow(D, -W[12]) * (Math.pow(S + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R)));
  } else {
    const hard = grade === 2 ? W[15] : 1, easy = grade === 4 ? W[16] : 1;
    sNew = S * (Math.exp(W[8]) * (11 - D) * Math.pow(S, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) * hard * easy + 1);
  }
  return { stability: sNew, difficulty: dNew };
}

/** Map a question attempt to an FSRS grade using correctness + confidence (1-4). */
export function gradeFromAttempt(correct, confidence) {
  if (!correct) return 1;
  if (confidence == null) return 3;
  if (confidence <= 2) return 2;   // correct but unsure / guessed: treat as Hard
  return confidence === 4 ? 4 : 3;
}

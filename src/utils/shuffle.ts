import { McqOption, McqQuestion, ShuffledMcqQuestion } from '../types/quiz';

/**
 * Uniform Fisher-Yates shuffle returning a new array without mutating input.
 */
export function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Shuffles a single MCQ question's options while strictly preserving which
 * option is the correct answer via the `isCorrect` flag.
 */
export function shuffleMcqOptions(question: McqQuestion): ShuffledMcqQuestion {
  const taggedOptions: McqOption[] = question.options.map((text, idx) => ({
    originalIndex: idx,
    text,
    isCorrect: idx === question.correctIndex,
  }));

  const shuffled = fisherYatesShuffle(taggedOptions);
  const correctDisplayIndex = shuffled.findIndex((opt) => opt.isCorrect);

  return {
    id: question.id,
    question: question.question,
    topic: question.topic,
    options: shuffled,
    correctDisplayIndex,
  };
}

/**
 * Shuffles both the order of MCQ questions and the A/B/C/D order inside each question.
 */
export function buildShuffledMcqDeck(
  questions: readonly McqQuestion[],
): ShuffledMcqQuestion[] {
  return fisherYatesShuffle(questions).map(shuffleMcqOptions);
}

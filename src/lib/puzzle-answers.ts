export function normalizePuzzleAnswer(value: string): string {
  return value.normalize('NFKC').toLowerCase().replace(/\s+/gu, '')
    .replace(/[\u30a1-\u30f6]/g, char => String.fromCharCode(char.charCodeAt(0) - 0x60));
}

export function isPuzzleAnswerCorrect(input: string, answer: string, aliases: string[] = []): boolean {
  const normalized = normalizePuzzleAnswer(input);
  return normalized.length > 0 && [answer, ...aliases].some(value => normalizePuzzleAnswer(value) === normalized);
}
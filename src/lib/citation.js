/*
 * Citation helpers: turn retrieved sources + course info into the small
 * "source chip" shown under an answer.
 */
const CHAPTER_PATTERN = /\b(?:chapter|ch\.?)\s*([0-9]{1,2})\b/i;

export function detectChapter(...texts) {
  for (const text of texts) {
    if (!text) continue;
    const match = String(text).match(CHAPTER_PATTERN);
    if (match) return match[1];
  }
  return null;
}

export function buildCitation({ course, message }) {
  const sources = Array.isArray(message?.meta?.sources) ? message.meta.sources : [];
  const chapter = detectChapter(
    message?.text,
    ...sources.map((source) => source?.chunk_text)
  );
  const excerpt = String(sources[0]?.chunk_text || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 260);

  return {
    label: course?.name || null,
    detail: chapter ? `Ch ${chapter}` : null,
    excerpt,
    sourceCount: sources.length,
  };
}

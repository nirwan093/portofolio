// Strip leading decorative emoji tokens while preserving all text words verbatim.
const LEADING_EMOJI_RE = /^(?:\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}]|\uFE0F|\u200D)+\s*/u;

export function stripLeadingEmoji(text) {
  if (!text) return '';
  let result = text;
  while (LEADING_EMOJI_RE.test(result)) {
    result = result.replace(LEADING_EMOJI_RE, '');
  }
  return result.trim();
}

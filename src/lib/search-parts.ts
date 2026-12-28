// Match reordered model numbers, spaced names and Arabic numerals.
function normalize(text: string) {
  return text.toLowerCase().replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 1632));
}
export function matchesPart(text: string, query: string) {
  const compact = normalize(text).replace(/[\s_-]+/g, "");
  return normalize(query.trim()).split(/\s+/).every(word => compact.includes(word.replace(/[_-]/g, "")));
}

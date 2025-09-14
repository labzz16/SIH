// tiny NLP functions: keyword frequency, naive sentiment
const POSITIVE = ["safe", "ok", "normal", "calm", "low", "clear"];
const NEGATIVE = ["danger", "flood", "high", "surge", "unusual", "damage", "alert", "urgent", "panic"];

export function extractKeywords(text) {
  const words = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const freq = {};
  for (const w of words) {
    if (w.length < 3) continue;
    freq[w] = (freq[w] || 0) + 1;
  }
  // convert to array and pick top 6
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map((x) => x[0]);
}

export function scoreSentiment(text) {
  const t = text.toLowerCase();
  let score = 0;
  for (const p of POSITIVE) if (t.includes(p)) score += 1;
  for (const n of NEGATIVE) if (t.includes(n)) score -= 1;
  // normalize to -1..1
  if (score > 3) score = 3;
  if (score < -3) score = -3;
  return +(score / 3).toFixed(2);
}

export function topicsFromText(text) {
  // crude mapping
  const t = text.toLowerCase();
  const topics = [];
  if (t.match(/flood|tide|surge|high tide/)) topics.push("flooding");
  if (t.match(/wave|swell|high waves/)) topics.push("waves");
  if (t.match(/erosion|damage|shore/)) topics.push("coastal-erosion");
  if (t.match(/tsunami/)) topics.push("tsunami");
  if (topics.length === 0) topics.push("general");
  return topics;
}

/**
 * Pure, dependency-free search helpers for ranking conversations from a
 * natural-language description. The host plugin supplies session metadata and
 * excerpts; this module only tokenizes and scores text.
 */

const LATIN_STOP = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'being', 'but', 'by',
  'can', 'could', 'did', 'do', 'does', 'for', 'from', 'had', 'has', 'have',
  'he', 'her', 'him', 'his', 'i', 'if', 'in', 'into', 'is', 'it', 'its',
  'just', 'let', 'me', 'my', 'of', 'on', 'or', 'our', 'please', 'she',
  'should', 'so', 'than', 'that', 'the', 'their', 'them', 'then', 'there',
  'these', 'they', 'this', 'those', 'to', 'was', 'we', 'were', 'will',
  'with', 'would', 'you', 'your',
  // Words that describe the request itself rather than the target topic.
  'about', 'another', 'ask', 'before', 'chat', 'chats', 'context', 'conversation',
  'conversations', 'earlier', 'inject', 'into', 'mention', 'mentioned',
  'message', 'messages', 'other', 'previous', 'recent', 'recently', 'say',
  'send', 'session', 'sessions', 'share', 'talk', 'talked', 'talking',
  'tell', 'thread', 'threads', 'worked', 'working',
])

const CJK_STOP_CHARS = new Set(
  '的了呢吗吧啊我你他她它这那哪谁个把给向和与及在里中是就都也还又很么呀嘛哦嗯啦着过'.split(''),
)

const CJK_STOP_TERMS = new Set([
  '对话', '聊天', '会话', '消息', '内容', '信息', '问题', '事情', '上下文',
  '之前', '刚才', '最近', '上次', '那个', '这个', '那些', '这些',
  '其他', '别的', '另一个', '另外', '一个', '一下', '我们', '你们',
  '他们', '咱们', '帮我', '请你', '告诉', '通知', '发送', '发给',
  '关于', '有关', '里面', '之间', '那边', '这里', '那里', '现在',
])

/**
 * Build the search terms for a description.
 * Latin words stay whole; CJK runs become overlapping bigrams with common
 * particles and request words removed. Both choices keep the search local and
 * dependency-free, which is enough for the model to judge a short candidate list.
 * @param {string} description - natural-language description of the target.
 * @returns {string[]} unique lowercase terms.
 */
export function buildTerms(description) {
  const lower = String(description ?? '').toLowerCase()
  const terms = new Set()

  for (const raw of lower.match(/[a-z0-9][a-z0-9._-]*/g) ?? []) {
    if (raw.length >= 2 && !LATIN_STOP.has(raw)) terms.add(raw)
  }

  for (const run of lower.match(/[\u3400-\u9fff]+/g) ?? []) {
    if (run.length === 1) {
      if (!CJK_STOP_CHARS.has(run)) terms.add(run)
      continue
    }
    for (let i = 0; i < run.length - 1; i += 1) {
      const bigram = run.slice(i, i + 2)
      if (CJK_STOP_TERMS.has(bigram)) continue
      if (CJK_STOP_CHARS.has(bigram[0]) || CJK_STOP_CHARS.has(bigram[1])) continue
      terms.add(bigram)
    }
  }

  return [...terms]
}

/**
 * Count how many distinct terms occur in a piece of text.
 * @param {string} text - haystack (already lowercased by the caller if desired).
 * @param {readonly string[]} terms - lowercase terms from {@link buildTerms}.
 * @returns {number} number of distinct matched terms.
 */
export function countMatches(text, terms) {
  if (!text) return 0
  const haystack = text.toLowerCase()
  let matches = 0
  for (const term of terms) {
    if (haystack.includes(term)) matches += 1
  }
  return matches
}

/**
 * Rank candidate conversations. A candidate matches when any query term
 * occurs in its title, workspace path, id, or recent human-message text.
 * Ties keep the input order (the host passes records newest-first).
 * @param {object} options - ranking inputs.
 * @param {Array<{id: string, title?: string, cwd?: string, excerpt?: string, searchText?: string}>} options.docs - candidates newest-first.
 * @param {string} options.description - natural-language description of the target.
 * @param {number} options.limit - maximum number of candidates to return.
 * @returns {Array<object>} the highest-scoring candidates, bounded by limit.
 */
export function rankCandidates({ docs, description, limit }) {
  const terms = buildTerms(description)
  const phrase = String(description ?? '').trim().toLowerCase()
  if (terms.length === 0 && phrase.length < 2) return []

  const scored = []
  docs.forEach((doc, index) => {
    const title = String(doc.title ?? '').toLowerCase()
    const cwd = String(doc.cwd ?? '').toLowerCase()
    const id = String(doc.id ?? '').toLowerCase()
    const excerptText = String(doc.searchText ?? doc.excerpt ?? '').toLowerCase()

    const titleHits = countMatches(title, terms)
    const cwdHits = countMatches(cwd, terms)
    const excerptHits = countMatches(excerptText, terms)
    const idHits = countMatches(id, terms)

    let score = titleHits * 5 + cwdHits * 1.5 + excerptHits * 2 + idHits * 4
    if (phrase.length >= 2 && title.includes(phrase)) score += 6
    if (phrase.length >= 4 && excerptText.includes(phrase)) score += 4
    if (id === phrase) score += 100

    if (score > 0) scored.push({ doc, index, score })
  })

  scored.sort((a, b) => b.score - a.score || a.index - b.index)
  const bounded = Math.max(0, limit)
  return scored.slice(0, bounded).map(entry => entry.doc)
}

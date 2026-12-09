/**
 * pastoral-ai-engine.js
 * Modular, offline-first Pastoral Scripture AI Engine.
 * Works standalone in any browser/PWA and drops cleanly into Jonathan later.
 */

import { parseReference, splitReferences } from './bible-provider.js';

const STOPWORDS = new Set([
  'i','me','my','myself','we','our','ours','you','your','yours','he','him','his','she','her',
  'it','its','they','them','their','am','is','are','was','were','be','been','being','have',
  'has','had','do','does','did','a','an','the','and','but','if','or','because','as','until',
  'while','of','at','by','for','with','about','against','between','into','through','during',
  'before','after','above','below','to','from','up','down','in','out','on','off','over',
  'under','again','further','then','once','here','there','when','where','why','how','all',
  'any','both','each','few','more','most','other','some','such','no','nor','not','only',
  'own','same','so','than','too','very','can','will','just','should','now','im','ive','dont',
  'cant','wont','really','feel','feeling','felt','like','get','getting','make','making',
  'going','go','much','lot','keep','keeps','still','says','said','told','tell','tells',
  'think','thinking','want','wanting','completely','totally','everyone','everything','someone',
  'something','always','never','every','day','today','right','also','even','thing','things'
]);

/**
 * Safe suffix stemmer — intentionally DOES NOT strip "-less"
 * so "hopeless", "worthless", "helpless", "loveless" never invert to their positive roots.
 */
function safeStem(word) {
  if (word.length <= 3 || /[^\x00-\x7F]/.test(word)) return word;
  if (word.endsWith('less')) return word;
  const suffixes = [
    'ation','ition','ness','ment','able','ible','ical','ious','eous',
    'ing','ies','ied','ful','ish','ist','ity','ive','ous','ize','ise',
    'ers','est','ed','es','ly','er','s'
  ];
  for (const suf of suffixes) {
    if (word.endsWith(suf) && word.length - suf.length >= 3) {
      if (suf === 'ies' || suf === 'ied') return word.slice(0, -3) + 'y';
      return word.slice(0, -suf.length);
    }
  }
  return word;
}

function tokenize(text) {
  if (!text) return [];
  const normalized = text
    .toLowerCase()
    .replace(/['’]m\b/g, '')
    .replace(/['’]re\b/g, '')
    .replace(/['’]ve\b/g, '')
    .replace(/['’]ll\b/g, '')
    .replace(/['’]d\b/g, '')
    .replace(/n['’]t\b/g, ' not');

  const raw = normalized.match(/[a-z0-9]+|[\u0C00-\u0C7F]+/g) || [];
  const tokens = [];
  for (const t of raw) {
    if (!t || STOPWORDS.has(t)) continue;
    tokens.push(t);
    const st = safeStem(t);
    if (st !== t && !STOPWORDS.has(st)) tokens.push(st);
  }
  return tokens;
}

function charTrigrams(str) {
  const s = `  ${str.toLowerCase().replace(/[^a-z0-9\u0C00-\u0C7F]/g, ' ')}  `;
  const set = new Set();
  for (let i = 0; i <= s.length - 3; i++) set.add(s.slice(i, i + 3));
  return set;
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

/**
 * Everyday-speech & Telugu/Tenglish semantic bridge.
 * Expands colloquial user language into concepts indexed in emotions_kb.json.
 */
const COLLOQUIAL_EXPANSIONS = [
  // Everyday English phrases
  { rx: /\b(tomorrow|next week|future|what if|what happens next|coming up)\b/i, add: 'dread uncertainty worry future anxiety' },
  { rx: /\b(exam|exams|test|grades|gpa|gate|upsc|study|studying|marks|rank|fail(?:ed|ing)?)\b/i, add: 'academic stress pressure fear failure perfectionism' },
  { rx: /\b(feel(?:ing)? like a (?:total )?fraud|don'?t belong|fake|found out|undeserving)\b/i, add: 'imposter syndrome inadequacy self-doubt' },
  { rx: /\b(nobody (?:cares|notices|sees|loves)|no friends|all alone|left out)\b/i, add: 'loneliness invisible overlooked rejected isolated' },
  { rx: /\b(can'?t sleep|3\s*am|awake all night|insomnia|nightmares|tossing)\b/i, add: 'insomnia sleeplessness night rumination restlessness' },
  { rx: /\b(so tired|drained|no energy|exhausted|burned out|burnt out|worn out)\b/i, add: 'emotional exhaustion weariness fatigue burnout' },
  { rx: /\b(instagram|tiktok|reels|youtube shorts|scrolling|phone all day|screen time)\b/i, add: 'social media idolatry compulsive scrolling smartphone comparison' },
  { rx: /\b(prayers? feel empty|god feels? far|god is silent|nothing in worship|can'?t feel god)\b/i, add: 'spiritual dryness aridity spiritual desertion hidden face' },
  { rx: /\b(mad at god|why did god allow|god didn'?t answer|god said no|unfair god)\b/i, add: 'disappointment with god unanswered prayer anger toward god' },
  { rx: /\b(fight(?:ing)? about money|spending too much|spouse.*money|budget fight)\b/i, add: 'financial conflict in marriage marital money conflict' },
  { rx: /\b(coworker|boss|manager|office|workplace).*(lied|toxic|bully|yell|unfair|harsh)\b/i, add: 'toxic workplace hostile boss slander' },
  { rx: /\b(can'?t forgive|holding a grudge|so bitter|won'?t let go)\b/i, add: 'bitterness resentment unforgiveness holding grudges' },
  { rx: /\b(relaps(?:ed|ing)|fell again|can'?t stop sinning|same sin again)\b/i, add: 'habitual sin relapse cycle besetting sin' },
  { rx: /\b(porn|lust|impure|tempted sexually)\b/i, add: 'pornography lust digital impurity temptation' },
  { rx: /\b(mom|dad|mother|father|parent|friend|spouse|wife|husband|child|baby).*(died|passed away|funeral|lost)\b/i, add: 'grief bereavement mourning loss acute grief' },
  { rx: /\b(fresh grief|just died|died today|died yesterday|funeral)\b/i, add: 'acute grief bereavement mourning' },

  // Telugu Unicode + Tenglish everyday feelings
  { rx: /(భయం|భయంగా|bhayam|bhayamga)/i, add: 'fear afraid dread anxiety panic' },
  { rx: /(ఆందోళన|టెన్షన్|andolana|tension|kangaruga|కంగారు)/i, add: 'anxiety worry stress dread overwhelm' },
  { rx: /(బాధ|బాధగా|దుఃఖం|badha|badhaga|dukham|edupu|ఏడుపు)/i, add: 'sadness grief sorrow heartbreak weeping' },
  { rx: /(కోపం|కోపంగా|kopam|kopamga|chiraku|చిరాకు)/i, add: 'anger wrath rage irritation frustration' },
  { rx: /(ఒంటరి|ఒంటరితనం|ontari|ontariga|ontaritanam)/i, add: 'loneliness isolated invisible alone' },
  { rx: /(నిరాశ|నిరుత్సాహం|nirasha|nirutsaham|asahaayatha)/i, add: 'despair discouragement hopelessness despondency' },
  { rx: /(అలసట|అలసిపోయాను|alasata|alasi|alisipoyanu)/i, add: 'exhaustion weariness burnout fatigue' },
  { rx: /(నిద్ర|nidra|nidra pattatledu|నిద్ర పట్టడం లేదు)/i, add: 'insomnia sleeplessness sleep disorders restlessness' },
  { rx: /(అపరాధ|తప్పు|papam|పాపం|tappu|aparadha)/i, add: 'guilt conviction repentance confession shame' },
  { rx: /(సిగ్గు|అవమానం|siggu|avamanam)/i, add: 'shame toxic shame humiliation embarrassment' },
  { rx: /(క్షమ|క్షమించ|kshama|kshamincha)/i, add: 'forgiveness unforgiveness mercy reconciliation' },
  { rx: /(శాంతి|సమాధానం|shanti|samadhanam)/i, add: 'peace serenity calm wholeness shalom' },
  { rx: /(ఆనందం|సంతోషం|anandam|santhosham|santosham)/i, add: 'joy happiness gladness gratitude delight' },
  { rx: /(ఆశ|నమ్మకం|asha|nammakam|viswasam|విశ్వాసం)/i, add: 'hope trust faith assurance' },
  { rx: /(ప్రార్థన|దేవుడు దూరంగా|prarthana|devudu)/i, add: 'prayer spiritual dryness unanswered prayer communion' },
  { rx: /(పరీక్ష|చదువు|pareeksha|chaduvu)/i, add: 'academic stress pressure exam anxiety failure' },
  { rx: /(కుటుంబం|భార్య|భర్త|kutumbam|bharya|bhartha|pelli|పెళ్లి)/i, add: 'marriage family conflict spouse' },
  { rx: /(అప్పు|డబ్బు|appu|dabbu|ఆర్థిక)/i, add: 'debt financial hardship poverty money anxiety' },
  { rx: /(చనిపోవాలని|బతకాలని లేదు|chanipovalani|bathakalani ledu)/i, add: 'suicidal ideation self-harm despair' }
];

/**
 * Layer 0: High-precision Crisis Pre-Scanner (runs BEFORE normal BM25 ranking)
 */
const ACUTE_CRISIS_RULES = [
  {
    entryId: 280,
    tier: 'urgent_safety',
    rx: /\b(kill myself|end my life|end it all|want(?:ing)? to die|don'?t want to live|suicide|suicidal|cut(?:ting)? myself|self[- ]?harm|hurt(?:ing)? myself|overdose|jump off|hang myself)\b|(చనిపోవాలని|బతకాలని లేదు|ఆత్మహత్య|chanipovalani|bathakalani ledu)/i
  },
  {
    entryId: 233,
    tier: 'abuse_safety',
    rx: /\b(husband|wife|spouse|partner)\b.{0,40}\b(hits?|beats?|slaps?|chokes?|hurts?|abuses?|violent|threatens?)\b|\b(domestic violence|battered|spousal abuse|physical abuse at home)\b/i
  },
  {
    entryId: 190,
    tier: 'abuse_safety',
    rx: /\b(sexually? (?:abused|assaulted|molested|exploited)|raped?|trafficked|predator)\b/i
  },
  {
    entryId: 278,
    tier: 'abuse_safety',
    rx: /\b(childhood abuse|abused as a child|molested as a kid|my (?:dad|father|uncle|parent) (?:beats?|abuses?|hits?))\b/i
  },
  {
    entryId: 284,
    tier: 'urgent_safety',
    rx: /\b(hearing voices|hallucinat(?:ing|ions)|schizophrenia|psychosis|psychotic|people are controlling my thoughts)\b/i
  },
  {
    entryId: 380,
    tier: 'abuse_safety',
    rx: /\b(kidnapped|abducted|forced marriage|forced conversion)\b/i
  },
  {
    entryId: 168,
    tier: 'clinical_care',
    rx: /\b(unpardonable sin|unforgivable sin|blasphem(?:ed|y) (?:against )?the holy spirit|gone too far for god)\b/i
  },
  {
    entryId: 166,
    tier: 'clinical_care',
    rx: /\b(intrusive (?:blasphemous )?thoughts|blasphemous thoughts|cursing god involuntarily)\b/i
  },
  {
    entryId: 167,
    tier: 'clinical_care',
    rx: /\b(scrupulosity|religious ocd|compulsive (?:prayer|confession)|afraid i prayed wrong)\b/i
  }
];

const CRISIS_FLAG_TIER = {
  'suicide/self-harm': 'urgent_safety',
  'despair': 'urgent_safety',
  'psychosis/severe mental illness': 'urgent_safety',
  'postpartum/perinatal mental health': 'urgent_safety',
  'domestic violence': 'abuse_safety',
  'sexual abuse/violence': 'abuse_safety',
  'childhood abuse': 'abuse_safety',
  'emotional/verbal/financial abuse': 'abuse_safety',
  'spiritual abuse': 'abuse_safety',
  'clergy abuse': 'abuse_safety',
  'abduction/forced conversion': 'abuse_safety',
  'crime victimization': 'abuse_safety',
  'eating disorders': 'clinical_care',
  'clinical depression': 'clinical_care',
  'clinical anxiety': 'clinical_care',
  'bipolar': 'clinical_care',
  'trauma/PTSD': 'clinical_care',
  'moral injury': 'clinical_care',
  'alcohol abuse': 'clinical_care',
  'drug dependency': 'clinical_care',
  'addiction recovery': 'clinical_care',
  'scrupulosity/religious OCD': 'clinical_care',
  'intrusive/blasphemous thoughts': 'clinical_care',
  'unpardonable sin fear': 'clinical_care',
  'cancer': 'grief_crisis',
  'miscarriage/stillbirth': 'grief_crisis',
  'loss of a child': 'grief_crisis',
  'facing own death': 'grief_crisis',
  'survivor guilt': 'grief_crisis',
  'false charges/persecution': 'persecution_legal',
  'imprisonment/persecution': 'persecution_legal'
};

const CRISIS_CARE_CARDS = {
  urgent_safety: {
    title: 'You Are Not Alone — Please Reach Out to a Real Person Right Now',
    lead: 'What you are carrying right now is too heavy to hold by yourself, and an AI is never a substitute for real human care. Please contact someone who can sit with you or help keep you safe today—a trusted friend, family member, pastor, or crisis responder.',
    helplines: [
      { region: 'India (24/7 Free)', label: 'Tele-MANAS Mental Health', contact: '14416 or 1800-891-4416' },
      { region: 'India (24/7)', label: 'KIRAN Helpline / Emergency', contact: '1800-599-0019 • Emergency: 112' },
      { region: 'US & Canada', label: 'Suicide & Crisis Lifeline', contact: 'Call or Text 988' },
      { region: 'Global', label: 'Find Local Helplines', contact: 'findahelpline.com' }
    ]
  },
  abuse_safety: {
    title: 'Your Safety Comes First — Abuse Is Never God’s Will',
    lead: 'Scripture never asks anyone to stay in danger, submit to violence, or hide abuse to protect a reputation. Please prioritize your physical safety and speak with a trusted advocate, counselor, or civil authority.',
    helplines: [
      { region: 'India', label: 'Emergency / Women / Childline', contact: 'Police: 112 • Women: 181 • Childline: 1098' },
      { region: 'US', label: 'National Domestic Violence Hotline', contact: '1-800-799-7233 (SAFE)' },
      { region: 'Global', label: 'Safety & Support Directory', contact: 'findahelpline.com' }
    ]
  },
  clinical_care: {
    title: 'Compassionate Pastoral + Clinical Care Together',
    lead: 'Faith and professional medical or therapeutic care are not opposites—God often works through skilled doctors, therapists, and safe church community. You do not have to fight this by willpower alone.',
    helplines: [
      { region: 'India', label: 'Tele-MANAS (Free 24/7)', contact: '14416' },
      { region: 'Next Step', label: 'Recommended Support', contact: 'Licensed therapist / physician + safe pastor' }
    ]
  },
  grief_crisis: {
    title: 'Sitting Gently With Deep Sorrow',
    lead: 'Some losses shatter words. Please do not feel pressured to rush past grief or force a smile—invite a safe friend, family member, or pastor to sit with you and share practical burdens.',
    helplines: [
      { region: 'Support', label: 'Community & Care', contact: 'Reach out to a trusted pastor, grief counselor, or close friend' }
    ]
  },
  persecution_legal: {
    title: 'Solidarity, Wise Safety & Legal Advocacy',
    lead: 'God sees every injustice and never calls believers to endure unlawful harm without wise counsel, legal aid, and the tangible solidarity of the wider church.',
    helplines: [
      { region: 'Action', label: 'Practical Help', contact: 'Contact trusted church elders, legal aid advocates, and safe community' }
    ]
  }
};

// Domain-tailored warm empathy openers (pastoral rule: acknowledge feeling BEFORE quoting Scripture)
const DOMAIN_EMPATHY = {
  1: (name) => `It is a genuine gift to pause and notice ${name.toLowerCase()}. Savoring goodness with gratitude anchors your heart in God's presence.`,
  2: (name) => `Navigating ${name.toLowerCase()} touches the deepest places of how we relate to God and the people around us.`,
  3: (name) => `I hear the heaviness in what you shared around ${name.toLowerCase()}. You don't have to rush past this pain or put on a brave face—God welcomes raw, honest lament.`,
  4: (name) => `Carrying ${name.toLowerCase()} can feel exhausting in both mind and body. Let's take a slow breath together—God meets you with steadiness before asking anything of you.`,
  5: (name) => `Your longing to walk faithfully in ${name.toLowerCase()} is deeply meaningful. Spiritual growth happens step by step in grace, not by frantic performance.`,
  6: (name) => `Walking through ${name.toLowerCase()} can feel disorienting and lonely, especially when you want to feel close to God. Wrestling honestly is not the same as walking away.`,
  7: (name) => `Thank you for being honest about ${name.toLowerCase()}. Bringing real struggles into the light is where grace begins to break secrecy and shame.`,
  8: (name) => `Matters of ${name.toLowerCase()} carry deep hopes, vulnerabilities, and covenant weight. God cares deeply about both your heart and your relationships.`,
  9: (name) => `Walking through ${name.toLowerCase()} in family life can stretch your strength and patience to the limit. You are seen in the hidden, daily weight of this season.`,
  10: (name) => `Facing ${name.toLowerCase()} affects the whole person—body, mind, and spirit. Scripture treats physical and emotional frailty with deep tenderness, never shaming you for being finite.`,
  11: (name) => `Pressure around ${name.toLowerCase()} weighs heavily on everyday peace and identity. Your worth before God is never measured by a paycheck, title, or exam score.`,
  12: (name) => `Navigating ${name.toLowerCase()} can be especially painful because community is meant to be a place of refuge. Christ Himself remains the faithful Shepherd even when people fail.`,
  13: (name) => `Living faithfully amid ${name.toLowerCase()} is one of the defining struggles of our modern world. Noticing the pull is already a wise first step toward reclaiming peace.`,
  14: (name) => `Facing ${name.toLowerCase()} raises hard, real-world questions of courage, justice, and belonging. God stands closely with the vulnerable and calls His people to steadfast love and truth.`
};

// Entries representing fresh/acute grief where Rom 8:28 must NOT be pushed prematurely
const FRESH_GRIEF_IDS = new Set([58, 59, 60, 61, 241, 294, 295, 296]);

function overlapsPassage(parsedA, parsedB) {
  if (!parsedA || !parsedB || parsedA.usfm !== parsedB.usfm) return false;
  for (const sa of parsedA.segments) {
    for (const sb of parsedB.segments) {
      if (sa.chapter === sb.chapter && !(sa.end < sb.start || sa.start > sb.end)) {
        return true;
      }
    }
  }
  return false;
}

export class PastoralAIEngine {
  constructor({ emotionsKb, misusedAudit = [], lexiconBridge = [], crosswalk = null, bibleProvider = null }) {
    this.kb = emotionsKb || [];
    this.kbById = new Map(this.kb.map(e => [e.id, e]));
    this.misused = (misusedAudit || []).map(item => ({
      ...item,
      parsed: parseReference(item.passage)
    }));
    this.lexicon = (lexiconBridge || []).map(item => {
      const ids = [];
      const rangeMatches = item.mapped.matchAll(/#(\d+)\s*[–-]\s*#(\d+)/g);
      for (const m of rangeMatches) {
        for (let i = Number(m[1]); i <= Number(m[2]); i++) ids.push(i);
      }
      const singleMatches = item.mapped.matchAll(/#(\d+)/g);
      for (const m of singleMatches) {
        const id = Number(m[1]);
        if (!ids.includes(id)) ids.push(id);
      }
      const terms = item.term
        .replace(/\([^)]*\)/g, '')
        .split(/[/,]/)
        .map(t => t.trim().toLowerCase())
        .filter(Boolean);
      return { ...item, mappedIds: ids, terms };
    });
    this.crosswalk = crosswalk;
    this.bibleProvider = bibleProvider;

    // Optional Layer 2 semantic embedder hook (e.g. Xenova/all-MiniLM-L6-v2 in Jonathan)
    this._embedFn = null;
    this._entryVectors = null;

    this._buildIndex();
  }

  _buildIndex() {
    const N = this.kb.length;
    this.docTf = [];
    this.docLen = [];
    this.docTrigrams = [];
    const df = new Map();

    for (const e of this.kb) {
      const tf = new Map();
      const add = (txt, weight) => {
        if (!txt) return;
        for (const tok of tokenize(txt)) {
          tf.set(tok, (tf.get(tok) || 0) + weight);
        }
      };

      add(e.name, 4.2);
      add(e.search_keywords, 3.2);
      add(e.synonyms_and_roots, 2.6);
      add(e.domain_name, 0.7);
      for (const link of (e.scripture_links || [])) {
        add(link.name, 2.0);
        add(link.scripture_keywords, 2.0);
        add(link.counsel, 0.55);
      }

      this.docTf.push(tf);
      let dl = 0;
      for (const v of tf.values()) dl += v;
      this.docLen.push(dl);
      for (const tok of tf.keys()) df.set(tok, (df.get(tok) || 0) + 1);

      this.docTrigrams.push(
        charTrigrams(`${e.name} ${e.search_keywords || ''} ${e.synonyms_and_roots || ''}`)
      );
    }

    this.avgdl = this.docLen.reduce((a, b) => a + b, 0) / Math.max(1, N);
    this.idf = new Map();
    for (const [tok, freq] of df.entries()) {
      this.idf.set(tok, Math.log((N - freq + 0.5) / (freq + 0.5) + 1.0));
    }
  }

  /**
   * Optional Layer 2 Upgrade: Wire Xenova/all-MiniLM-L6-v2 (or any async text->Float32Array embedder).
   * Once attached, retrieve() blends 55% semantic cosine + 45% BM25 automatically.
   */
  async attachEmbedder(embedFn, precomputedVectors = null) {
    this._embedFn = embedFn;
    if (precomputedVectors && precomputedVectors.length === this.kb.length) {
      this._entryVectors = precomputedVectors;
      return;
    }
    this._entryVectors = [];
    for (const e of this.kb) {
      const text = `${e.name}. ${e.synonyms_and_roots || ''}. ${e.search_keywords || ''}`;
      this._entryVectors.push(await embedFn(text));
    }
  }

  _cosine(a, b) {
    if (!a || !b || a.length !== b.length) return 0;
    let dot = 0, na = 0, nb = 0;
    for (let i = 0; i < a.length; i++) {
      dot += a[i] * b[i];
      na += a[i] * a[i];
      nb += b[i] * b[i];
    }
    return na && nb ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0;
  }

  _expandQuery(raw) {
    let expanded = raw;
    for (const rule of COLLOQUIAL_EXPANSIONS) {
      if (rule.rx.test(raw)) expanded += ' ' + rule.add;
    }
    return expanded;
  }

  /**
   * Layer 0.5: Detect if user directly mentions one of the 14 audited misused verses
   */
  detectMisusedVerseQuery(input) {
    const lower = input.toLowerCase();
    const hits = [];
    // Direct reference scan in input text
    const refCandidates = input.match(/\b(?:[1-3]\s+)?(?:gen|exod|lev|num|deut|josh|judg|ruth|sam|kgs|chr|chronicles|ezra|neh|esth|job|ps|psalm|psalms|prov|proverbs|eccl|song|isa|isaiah|jer|jeremiah|lam|ezek|dan|hos|joel|amos|obad|jon|mic|nah|hab|zeph|hag|zech|mal|matt|matthew|mk|mark|lk|luke|jn|john|acts|rom|romans|cor|corinthians|gal|eph|ephesians|phil|philippians|col|thess|tim|tit|phlm|heb|jas|james|pet|jude|rev)\.?\s+\d+(?::\d+(?:[–-]\d+)?)?/gi) || [];
    for (const rawRef of refCandidates) {
      const parsed = parseReference(rawRef);
      if (!parsed) continue;
      for (const m of this.misused) {
        if (overlapsPassage(parsed, m.parsed) && !hits.includes(m)) {
          hits.push(m);
        }
      }
    }
    // Common misapplication phrasing triggers
    if (!hits.length) {
      if (/more than (?:i|you|we) can handle|more suffering than/i.test(lower)) {
        const m = this.misused.find(x => x.passage.includes('1 Corinthians 10:13'));
        if (m) hits.push(m);
      } else if (/win at everything|do all things through christ.*(?:exam|game|win|succeed)/i.test(lower)) {
        const m = this.misused.find(x => x.passage.includes('Philippians 4:13'));
        if (m) hits.push(m);
      } else if (/plans to prosper|guarantee.*(?:career|success|comfort)/i.test(lower)) {
        const m = this.misused.find(x => x.passage.includes('Jeremiah 29:11'));
        if (m) hits.push(m);
      }
    }
    return hits;
  }

  /**
   * Layer 0.5: Detect if user asks about a Hebrew/Greek/Puritan/KJV term from lexicon_bridge.json
   */
  detectLexiconQuery(input) {
    const lower = input.toLowerCase();
    const asksMeaning = /\b(what (?:does|is)|meaning of|define|hebrew|greek|word study|term)\b/i.test(lower) || input.trim().split(/\s+/).length <= 3;
    if (!asksMeaning) return [];
    const hits = [];
    for (const item of this.lexicon) {
      for (const term of item.terms) {
        const cleanTerm = term.replace(/\bvs\.?\b/g, '').trim();
        if (cleanTerm.length >= 4 && lower.includes(cleanTerm)) {
          hits.push(item);
          break;
        }
      }
    }
    return hits;
  }

  /**
   * Rank all 400 entries using Layer 1 (BM25 + phrase boost + trigram fallback)
   * and optional Layer 2 (MiniLM cosine similarity).
   */
  async rankEntries(userInput, topK = 5) {
    const expanded = this._expandQuery(userInput);
    const qTokens = [...new Set(tokenize(expanded))];
    const qLower = userInput.toLowerCase();
    const expLower = expanded.toLowerCase();
    const qTrigrams = charTrigrams(userInput);

    let qVec = null;
    if (this._embedFn && this._entryVectors) {
      try {
        qVec = await this._embedFn(userInput);
      } catch {
        qVec = null;
      }
    }

    const k1 = 1.4, b = 0.65;
    const rawResults = [];
    let maxBm25 = 0.0001;

    for (let i = 0; i < this.kb.length; i++) {
      const e = this.kb[i];
      const tf = this.docTf[i];
      const dl = this.docLen[i];
      let score = 0;

      for (const tok of qTokens) {
        const f = tf.get(tok);
        if (!f) continue;
        const idf = this.idf.get(tok) || 0;
        score += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + b * (dl / this.avgdl))));
      }

      // Exact title match boost
      const nameLower = e.name.toLowerCase();
      if (qLower === nameLower) score += 25;
      else if (qLower.includes(nameLower) || nameLower.includes(qLower) && qLower.length >= 4) score += 12;

      // Multi-word keyword phrase boost
      const kws = (e.search_keywords || '').split(',').map(k => k.trim().toLowerCase()).filter(Boolean);
      for (const kw of kws) {
        if (kw.length > 3 && (qLower.includes(kw) || expLower.includes(kw))) {
          score += kw.includes(' ') ? 6.0 : 3.5;
        }
      }

      // Small trigram fuzzy assist for typos (e.g. "scrupulosty", "anxity")
      const fuzzy = jaccard(qTrigrams, this.docTrigrams[i]);
      if (fuzzy > 0.14) score += fuzzy * 8.0;

      if (score > maxBm25) maxBm25 = score;
      rawResults.push({ entry: e, bm25: score, index: i });
    }

    const scored = rawResults
      .map(r => {
        let finalScore = r.bm25;
        if (qVec && this._entryVectors[r.index]) {
          const sem = Math.max(0, this._cosine(qVec, this._entryVectors[r.index]));
          const normLex = r.bm25 / maxBm25;
          finalScore = (0.55 * sem + 0.45 * normLex) * 30;
        }
        return { entry: r.entry, score: finalScore, bm25: r.bm25 };
      })
      .filter(r => r.score > 0.5)
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, topK);
  }

  /**
   * Main entry point: takes user message and returns a complete structured pastoral response.
   */
  async respond(userInput, options = {}) {
    const {
      langMode = 'bilingual',     // 'bilingual' | 'en' | 'te'
      enTranslation = 'BSB',      // 'BSB' | 'WEB' | 'KJV'
      forceEntryId = null,        // Used when user clicks a disambiguation or topic-browser item
      showAllVerses = false
    } = options;

    const trimmed = (userInput || '').trim();
    if (!trimmed && !forceEntryId) {
      return { type: 'empty', message: 'Tell me what is on your heart or ask about a situation, feeling, or Bible verse.' };
    }

    // 1) If user clicked a specific entry directly (disambiguation or topic browser)
    if (forceEntryId && this.kbById.has(Number(forceEntryId))) {
      const entry = this.kbById.get(Number(forceEntryId));
      return await this._composeEntryResponse(entry, {
        langMode, enTranslation, showAllVerses,
        crisisTier: entry.crisis_flag ? (CRISIS_FLAG_TIER[entry.crisis_flag] || 'clinical_care') : null,
        alternatives: [],
        directMisused: [],
        isFreshGrief: FRESH_GRIEF_IDS.has(entry.id)
      });
    }

    // 2) LAYER 0: Acute Crisis Pre-Scanner (safety ALWAYS runs first)
    for (const rule of ACUTE_CRISIS_RULES) {
      if (rule.rx.test(trimmed)) {
        const entry = this.kbById.get(rule.entryId);
        if (entry) {
          return await this._composeEntryResponse(entry, {
            langMode, enTranslation, showAllVerses,
            crisisTier: rule.tier,
            alternatives: [],
            directMisused: this.detectMisusedVerseQuery(trimmed),
            isFreshGrief: FRESH_GRIEF_IDS.has(entry.id)
          });
        }
      }
    }

    // 3) LAYER 0.5: Direct Misused-Verse Audit Question?
    const directMisused = this.detectMisusedVerseQuery(trimmed);
    const asksAboutVerse = directMisused.length > 0 && /\b(mean|context|misuse|really say|promise|guarantee|tell|told|quote|about|\?)\b/i.test(trimmed) || (directMisused.length > 0 && trimmed.split(/\s+/).length <= 5);
    if (asksAboutVerse) {
      const versesData = await this._resolveMisusedVerses(directMisused, { langMode, enTranslation });
      return {
        type: 'misused_audit',
        query: trimmed,
        audits: directMisused,
        passages: versesData,
        empathy: 'That is an important verse to read carefully in its real biblical context—many people have been hurt or misled when it is quoted out of context.',
        nextStep: 'If you are carrying a specific feeling or situation tied to this verse, share what you are walking through and I can point you to passages tailored to it.'
      };
    }

    // 4) LAYER 0.5: Direct Hebrew/Greek/Puritan Lexicon Question?
    const directLexicon = this.detectLexiconQuery(trimmed);
    if (directLexicon.length > 0) {
      const linkedEntries = directLexicon[0].mappedIds
        .map(id => this.kbById.get(id))
        .filter(Boolean);
      return {
        type: 'lexicon',
        query: trimmed,
        lexiconItems: directLexicon,
        linkedEntries,
        empathy: 'Original biblical and historic pastoral terms often carry richer nuance than a single modern English word.'
      };
    }

    // 5) LAYER 1 + 2: Rank all 400 entries
    const ranked = await this.rankEntries(trimmed, 5);

    // 6) LAYER 3: Honesty Gate (do not fake answers for out-of-scope theology/trivia/off-topic queries)
    const top = ranked[0];
    const isLikelyGeneralTrivia = /\b(who wrote|how many books|explain the trinity|filioque|predestination|council of nicaea|melchizedek|nephilim|book of enoch|capital of|weather|calculate|code for)\b/i.test(trimmed);
    if (!top || top.score < 3.5 || (isLikelyGeneralTrivia && top.score < 12)) {
      return {
        type: 'out_of_scope',
        query: trimmed,
        message: 'I want to be honest with you: my database is built specifically around 400 human emotions, life situations, and pastoral care topics—not general Bible trivia, systematic theology debates, or unrelated topics. I would rather tell you plainly than guess.',
        suggestions: ranked.slice(0, 3).map(r => ({ id: r.entry.id, name: r.entry.name, domain_name: r.entry.domain_name }))
      };
    }

    // Check if the matched entry carries a crisis_flag
    const crisisTier = top.entry.crisis_flag
      ? (CRISIS_FLAG_TIER[top.entry.crisis_flag] || 'clinical_care')
      : null;

    // Disambiguation check: if #2 is close to #1 (and not an urgent safety crisis)
    const second = ranked[1];
    const needsDisambiguation =
      !crisisTier &&
      second &&
      second.score / top.score >= 0.82 &&
      top.score < 22;

    const alternatives = ranked.slice(1, 4).map(r => ({
      id: r.entry.id,
      name: r.entry.name,
      domain_name: r.entry.domain_name
    }));

    return await this._composeEntryResponse(top.entry, {
      langMode,
      enTranslation,
      showAllVerses,
      crisisTier,
      alternatives,
      needsDisambiguation,
      disambiguationPair: needsDisambiguation ? [top.entry, second.entry] : null,
      directMisused,
      isFreshGrief: FRESH_GRIEF_IDS.has(top.entry.id) || /\b(fresh grief|just died|funeral|died today|died yesterday)\b/i.test(trimmed),
      confidence: top.score
    });
  }

  async _resolveMisusedVerses(audits, { langMode, enTranslation }) {
    if (!this.bibleProvider) return [];
    const out = [];
    for (const a of audits) {
      if (!a.parsed) continue;
      const p = await this.bibleProvider.getPassage(a.parsed, { langMode, enTranslation, maxVersesPerRef: 6 });
      if (p) out.push(p);
    }
    return out;
  }

  async _composeEntryResponse(entry, ctx) {
    const {
      langMode,
      enTranslation,
      showAllVerses,
      crisisTier,
      alternatives = [],
      needsDisambiguation = false,
      disambiguationPair = null,
      directMisused = [],
      isFreshGrief = false
    } = ctx;

    // Collect all verse references across scripture_links (deduplicated)
    const allRefs = [];
    const seenClean = new Set();
    for (const link of (entry.scripture_links || [])) {
      for (const parsed of splitReferences(link.verses)) {
        if (seenClean.has(parsed.clean)) continue;
        // Pastoral Guardrail #4: Never push Rom 8:28 onto someone fresh in grief
        if (isFreshGrief && parsed.usfm === 'ROM' && parsed.segments.some(s => s.chapter === 8 && s.start <= 28 && s.end >= 28)) {
          continue;
        }
        seenClean.add(parsed.clean);
        allRefs.push({ parsed, linkName: link.name });
      }
    }

    // Show 2 primary verses first so we never overwhelm someone in distress (all others expandable)
    const primaryCount = showAllVerses ? allRefs.length : Math.min(2, allRefs.length);
    const primaryRefs = allRefs.slice(0, primaryCount);
    const extraRefs = allRefs.slice(primaryCount);

    // Fetch real English + Telugu verse texts via BibleProvider (offline-cached in IndexedDB)
    const primaryPassages = [];
    if (this.bibleProvider) {
      const fetched = await Promise.all(
        primaryRefs.map(item =>
          this.bibleProvider.getPassage(item.parsed, { langMode, enTranslation, maxVersesPerRef: 6 })
        )
      );
      for (let i = 0; i < fetched.length; i++) {
        primaryPassages.push(fetched[i] || { ref: primaryRefs[i].parsed, en: null, te: null });
      }
    } else {
      for (const item of primaryRefs) {
        primaryPassages.push({ ref: item.parsed, en: null, te: null });
      }
    }

    // Automatically run the 14 Misused-Verses Guardrail on all linked references
    const triggeredAudits = [...directMisused];
    for (const item of allRefs) {
      for (const audit of this.misused) {
        if (overlapsPassage(item.parsed, audit.parsed) && !triggeredAudits.includes(audit)) {
          triggeredAudits.push(audit);
        }
      }
    }

    // Find linked Hebrew/Greek/Puritan Lexicon insights for this entry
    const lexiconMatches = this.lexicon.filter(l => l.mappedIds.includes(entry.id));

    // Find related entries via crosswalk.json
    const relatedEntries = [];
    if (this.crosswalk?.taxonomy_to_scripture && this.crosswalk?.scripture_to_taxonomy) {
      const sIds = this.crosswalk.taxonomy_to_scripture[String(entry.id)] || [];
      const relIds = new Set();
      for (const sid of sIds) {
        for (const tid of (this.crosswalk.scripture_to_taxonomy[String(sid)] || [])) {
          if (tid !== entry.id) relIds.add(tid);
        }
      }
      for (const rid of [...relIds].slice(0, 4)) {
        const rel = this.kbById.get(rid);
        if (rel) relatedEntries.push({ id: rel.id, name: rel.name });
      }
    }

    // Build warm empathy line, counsel points, and a short grounded prayer/next step
    const empathyFn = DOMAIN_EMPATHY[entry.domain] || ((n) => `Thank you for sharing honestly about ${n.toLowerCase()}.`);
    const empathy = empathyFn(entry.name);
    const counsels = (entry.scripture_links || []).map(l => ({
      title: l.name,
      text: l.counsel
    }));

    const prayer = this._buildGentlePrayer(entry, crisisTier);

    return {
      type: 'entry',
      entry,
      crisis: crisisTier ? { tier: crisisTier, flag: entry.crisis_flag, ...CRISIS_CARE_CARDS[crisisTier] } : null,
      needsDisambiguation,
      disambiguationPair: disambiguationPair
        ? disambiguationPair.map(e => ({ id: e.id, name: e.name, domain_name: e.domain_name }))
        : null,
      empathy,
      primaryPassages,
      extraRefs: extraRefs.map(x => x.parsed),
      misusedGuardrails: triggeredAudits,
      counsels,
      lexiconMatches,
      prayer,
      relatedEntries,
      alternatives
    };
  }

  _buildGentlePrayer(entry, crisisTier) {
    if (crisisTier === 'urgent_safety') {
      return 'Lord, hold me steady right now when my own strength is gone. Give me the courage to reach out to a safe person today, and remind me I do not have to carry this alone. Amen.';
    }
    if (crisisTier === 'abuse_safety') {
      return 'God of refuge and justice, give me clarity, protection, and wise allies today. Lead me toward genuine safety and surround me with people who will stand with me. Amen.';
    }
    if (entry.domain === 1 || entry.domain === 5) {
      return `Lord, thank You for meeting me in ${entry.name.toLowerCase()}. Keep my heart anchored in Your grace and teach me to share this goodness with others. Amen.`;
    }
    return `Lord, You see everything I am carrying around ${entry.name.toLowerCase()}. Meet me with Your nearness today, quiet my heart with Your truth, and show me one small faithful step to take next. Amen.`;
  }

  /**
   * Built-in Verification Suite: tests 400/400 reachability, 31/31 crisis flags,
   * 14/14 misused verses, 16/16 lexicon terms, and 100% of all verse references.
   */
  async runSelfAudit() {
    let top1 = 0, top3 = 0;
    const missedEntries = [];
    for (const e of this.kb) {
      const ranked = await this.rankEntries(e.name, 3);
      const ids = ranked.map(r => r.entry.id);
      if (ids[0] === e.id) top1++;
      if (ids.includes(e.id)) top3++;
      else missedEntries.push({ id: e.id, name: e.name, got: ranked.map(r => r.entry.name) });
    }

    let crisisTotal = 0, crisisMapped = 0;
    for (const e of this.kb) {
      if (e.crisis_flag) {
        crisisTotal++;
        if (CRISIS_FLAG_TIER[e.crisis_flag]) crisisMapped++;
      }
    }

    let totalRefs = 0, failedRefs = [];
    for (const e of this.kb) {
      for (const link of (e.scripture_links || [])) {
        for (const raw of link.verses.split(';').map(s => s.trim()).filter(Boolean)) {
          totalRefs++;
          if (!parseReference(raw)) failedRefs.push({ id: e.id, raw });
        }
      }
    }

    let misusedOk = 0;
    for (const m of this.misused) {
      const hits = this.detectMisusedVerseQuery(`What does ${m.passage} really mean?`);
      if (hits.some(h => h.passage === m.passage)) misusedOk++;
    }

    let lexiconOk = 0;
    for (const l of this.lexicon) {
      const sampleTerm = l.terms[0];
      const hits = this.detectLexiconQuery(`What does ${sampleTerm} mean?`);
      if (hits.some(h => h.term === l.term)) lexiconOk++;
    }

    return {
      totalEntries: this.kb.length,
      reachabilityTop1: top1,
      reachabilityTop3: top3,
      missedEntries,
      crisisTotal,
      crisisMapped,
      totalRefs,
      failedRefCount: failedRefs.length,
      failedRefs: failedRefs.slice(0, 10),
      misusedTotal: this.misused.length,
      misusedOk,
      lexiconTotal: this.lexicon.length,
      lexiconOk,
      passed:
        top3 === this.kb.length &&
        crisisMapped === crisisTotal &&
        failedRefs.length === 0 &&
        misusedOk === this.misused.length &&
        lexiconOk === this.lexicon.length
    };
  }
}

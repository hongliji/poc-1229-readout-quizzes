export type CollectionType = 'fillin' | 'single-choice';

export interface FillinQuestion {
  id: number;
  clue: string;
  answer: string;
  sentenceBefore: string;
  sentenceAfter: string;
  hint: string;
  translation?: string;
}

export interface RawFillinQuizFile {
  slug?: string;
  title: string;
  heading: string;
  subtitle?: string;
  footerText?: string;
  topic?: string;
  questions: FillinQuestion[];
}

export interface FillinQuizData {
  slug: string;
  setLabel: string;
  title: string;
  heading: string;
  subtitle: string;
  footerText: string;
  topic?: string;
  questions: FillinQuestion[];
}

export interface SingleChoiceQuestion {
  id: number;
  target: string;
  sentence: string;
  options: string[];
  answerIndex: number;
  hint: string;
  explanation: string;
  translation?: string;
}

export interface SingleChoiceMeta {
  lang: string;
  setLabel: string;
  pageTitle: string;
  title: string;
  subtitle: string;
  footer: string;
  category?: string;
  description?: string;
}

export interface SingleChoiceUI {
  backToHome: string;
  progressLabel: string;
  scoreLabel: string;
  showAllHintsBtn: string;
  hideAllHintsBtn: string;
  filterWrongBtn: string;
  submitSummaryBtn: string;
  resetBtn: string;
  summaryTitle: string;
  summaryScoreLabel: string;
  summaryCorrectLabel: string;
  summaryWrongLabel: string;
  summaryUnansweredLabel: string;
  summaryCompleteMsg: string;
  summaryIncompleteMsg: string;
  questionNumberFormat: string;
  showHintBtn: string;
  hideHintBtn: string;
  hintPrefix: string;
  explanationPrefix: string;
  correctStatus: string;
  wrongStatus: string;
  optionLetters: string[];
  blankPlaceholder: string;
  prevQuizLabel: string;
  nextQuizLabel: string;
  readOutBtn: string;
  stopReadOutBtn: string;
  closeReadOutBtn: string;
  readOutCompleteLabel: string;
  readOutTranslationLabel: string;
  speechControlsLabel: string;
  voiceLabel: string;
  speedLabel: string;
  readOutLoadingVoices: string;
  readOutNoVoices: string;
  readOutNoSupport: string;
  englishVoicesGroup: string;
  otherVoicesGroup: string;
}

export interface RawSingleChoiceQuizFile {
  meta: Partial<SingleChoiceMeta> & { title: string };
  ui?: Partial<SingleChoiceUI>;
  questions: SingleChoiceQuestion[];
}

export interface SingleChoiceQuizData {
  slug: string;
  quizNumber: string;
  meta: SingleChoiceMeta;
  ui: SingleChoiceUI;
  questions: SingleChoiceQuestion[];
}

export interface AdjacentQuizLink {
  slug: string;
  href: string;
  setLabel: string;
  title: string;
}

export interface FillinNavLink {
  href: string;
  label: string;
  title?: string;
}

export interface CollectionConfig {
  type?: CollectionType;
  title?: string;
  subtitle?: string;
  description?: string;
  footerText?: string;
  category?: string;
  eyebrow?: string;
  order?: number;
  showNotice?: boolean;
  noticeTitle?: string;
  noticeItems?: string[];
}

export interface BaseCollection {
  slug: string;
  type: CollectionType;
  typeLabel: string;
  typeBadgeEn: string;
  title: string;
  subtitle: string;
  description: string;
  footerText: string;
  category?: string;
  eyebrow?: string;
  order?: number;
  showNotice?: boolean;
  noticeTitle?: string;
  noticeItems?: string[];
  totalQuestions: number;
  setRangeLabel: string;
}

export interface FillinCollection extends BaseCollection {
  type: 'fillin';
  quizzes: FillinQuizData[];
}

export interface SingleChoiceCollection extends BaseCollection {
  type: 'single-choice';
  quizzes: SingleChoiceQuizData[];
}

export type QuizCollection = FillinCollection | SingleChoiceCollection;

export const DEFAULT_SINGLE_CHOICE_UI: SingleChoiceUI = {
  backToHome: '← 返回本集合列表',
  progressLabel: '已作答：{answered} / {total}',
  scoreLabel: '得分：{score} 分（答對 {correct} 題）',
  showAllHintsBtn: '顯示全部提示',
  hideAllHintsBtn: '隱藏全部提示',
  filterWrongBtn: '只看答錯題 ({wrong})',
  submitSummaryBtn: '結算成績',
  resetBtn: '重新作答',
  summaryTitle: '測驗成績結算',
  summaryScoreLabel: '總分（滿分 100）',
  summaryCorrectLabel: '答對題數',
  summaryWrongLabel: '答錯題數',
  summaryUnansweredLabel: '尚未作答',
  summaryCompleteMsg:
    '你已完成全部 {total} 題作答！共答對 {correct} 題、答錯 {wrong} 題，換算百分制得分為 {score} 分。',
  summaryIncompleteMsg:
    '目前已完成 {answered} / {total} 題（尚有 {unanswered} 題未作答）。答對 {correct} 題，目前得分 {score} 分。',
  questionNumberFormat: '第 {id} 題',
  showHintBtn: '💡 提示',
  hideHintBtn: '隱藏提示',
  hintPrefix: '提示：',
  explanationPrefix: '解析：',
  correctStatus: '✔ 答對了',
  wrongStatus: '✘ 答錯（正解：{letter}. {answer}）',
  optionLetters: ['A', 'B', 'C', 'D'],
  blankPlaceholder: '______',
  prevQuizLabel: '← 上一回 ({setLabel})',
  nextQuizLabel: '下一回 ({setLabel}) →',
  readOutBtn: '🔊 Read out',
  stopReadOutBtn: '⏹ Stop',
  closeReadOutBtn: '收合完整例句',
  readOutCompleteLabel: '完整例句',
  readOutTranslationLabel: '中文翻譯',
  speechControlsLabel: '朗讀語音與語速設定',
  voiceLabel: 'Voice',
  speedLabel: 'Speed',
  readOutLoadingVoices: 'Loading voices...',
  readOutNoVoices: 'Default browser voice',
  readOutNoSupport: '此瀏覽器不支援語音朗讀功能',
  englishVoicesGroup: 'English Voices',
  otherVoicesGroup: 'Other Voices',
};

export function getBaseUrl(): string {
  const raw = import.meta.env.BASE_URL || '/';
  return raw.endsWith('/') ? raw : `${raw}/`;
}

export function getHomeHref(): string {
  return getBaseUrl();
}

export function getCollectionHref(collectionSlug: string): string {
  return `${getBaseUrl()}${collectionSlug}/`;
}

export function getQuizHref(collectionSlug: string, quizSlug: string): string {
  return `${getBaseUrl()}${collectionSlug}/${quizSlug}/`;
}

function resolveTotalPlaceholder(text: string, total: number): string {
  return text.replace(/\{total\}/g, String(total));
}

function extractSortNumber(slug: string): number {
  const match = slug.match(/(\d+)(?!.*\d)/);
  return match ? Number.parseInt(match[1], 10) : Number.MAX_SAFE_INTEGER;
}

function extractDisplayNumber(slug: string): string {
  const match = slug.match(/(\d+)(?!.*\d)/);
  return match ? match[1] : slug;
}

function naturalCompare(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

function defaultSetLabel(slug: string, fallbackIndex: number): string {
  const num = extractSortNumber(slug);
  if (Number.isFinite(num) && num !== Number.MAX_SAFE_INTEGER) {
    return `Set ${String(num).padStart(2, '0')}`;
  }
  return `Set ${String(fallbackIndex + 1).padStart(2, '0')}`;
}

function extractFillinSetAndTopic(
  heading: string,
  slug: string,
  fallbackIndex: number,
  explicitTopic?: string
): { setLabel: string; topic: string } {
  const setMatch = heading.match(/\((Set\s*\d+)\)\s*$/i);
  const setLabel = setMatch ? setMatch[1] : defaultSetLabel(slug, fallbackIndex);
  const topic =
    explicitTopic?.trim() ||
    heading.replace(/[，,\s\-—–]*\(Set\s*\d+\)\s*$/i, '').trim() ||
    heading.trim();
  return { setLabel, topic };
}

function formatSetRange(setLabels: string[]): string {
  if (setLabels.length === 0) return '';
  if (setLabels.length === 1) return setLabels[0];
  return `${setLabels[0]} – ${setLabels[setLabels.length - 1]}`;
}

function validateFillinQuiz(
  collectionSlug: string,
  fileSlug: string,
  raw: RawFillinQuizFile
): void {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`[${collectionSlug}/${fileSlug}.json] Invalid JSON root object.`);
  }
  if (!Array.isArray(raw.questions) || raw.questions.length === 0) {
    throw new Error(
      `[${collectionSlug}/${fileSlug}.json] "questions" must be a non-empty array.`
    );
  }
  raw.questions.forEach((q, idx) => {
    if (
      typeof q.sentenceBefore !== 'string' ||
      typeof q.sentenceAfter !== 'string' ||
      typeof q.answer !== 'string'
    ) {
      throw new Error(
        `[${collectionSlug}/${fileSlug}.json] Question #${idx + 1} (id=${q.id}) is missing required fill-in fields.`
      );
    }
  });
}

function validateSingleChoiceQuiz(
  collectionSlug: string,
  fileSlug: string,
  raw: RawSingleChoiceQuizFile
): void {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`[${collectionSlug}/${fileSlug}.json] Invalid JSON root object.`);
  }
  if (!raw.meta || typeof raw.meta.title !== 'string' || !raw.meta.title.trim()) {
    throw new Error(
      `[${collectionSlug}/${fileSlug}.json] Missing required "meta.title" string.`
    );
  }
  if (!Array.isArray(raw.questions) || raw.questions.length === 0) {
    throw new Error(
      `[${collectionSlug}/${fileSlug}.json] "questions" must be a non-empty array.`
    );
  }
  raw.questions.forEach((q, idx) => {
    if (!Array.isArray(q.options) || q.options.length < 2) {
      throw new Error(
        `[${collectionSlug}/${fileSlug}.json] Question #${idx + 1} (id=${q.id}) must have at least 2 options.`
      );
    }
    if (
      typeof q.answerIndex !== 'number' ||
      q.answerIndex < 0 ||
      q.answerIndex >= q.options.length
    ) {
      throw new Error(
        `[${collectionSlug}/${fileSlug}.json] Question #${idx + 1} (id=${q.id}) has out-of-range answerIndex=${q.answerIndex}.`
      );
    }
  });
}

function detectCollectionType(
  collectionSlug: string,
  config: CollectionConfig | undefined,
  rawQuizzes: Array<{ fileSlug: string; raw: unknown }>
): CollectionType {
  if (config?.type === 'fillin' || config?.type === 'single-choice') {
    return config.type;
  }

  for (const { raw } of rawQuizzes) {
    if (!raw || typeof raw !== 'object') continue;
    const obj = raw as Record<string, unknown>;
    const questions = Array.isArray(obj.questions) ? obj.questions : [];
    const firstQ =
      questions.length > 0 && questions[0] && typeof questions[0] === 'object'
        ? (questions[0] as Record<string, unknown>)
        : null;

    if (
      obj.meta &&
      typeof obj.meta === 'object' &&
      firstQ &&
      Array.isArray(firstQ.options) &&
      typeof firstQ.answerIndex === 'number'
    ) {
      return 'single-choice';
    }

    if (
      firstQ &&
      typeof firstQ.sentenceBefore === 'string' &&
      typeof firstQ.answer === 'string'
    ) {
      return 'fillin';
    }
  }

  if (/single[-_]?choice/i.test(collectionSlug)) {
    return 'single-choice';
  }
  return 'fillin';
}

// Auto-discovers every collection folder and JSON file under `src/data/<collection>/*.json`.
// Adding `src/data/fillin-2/quiz-01.json`, `src/data/single-choice-2/quiz-001.json`, etc.
// works automatically with zero code changes.
const dataModules = import.meta.glob<{ default: unknown }>('../data/*/*.json', {
  eager: true,
});

let cachedCollections: QuizCollection[] | null = null;

export function loadAllCollections(): QuizCollection[] {
  if (cachedCollections) return cachedCollections;

  const grouped = new Map<
    string,
    {
      config?: CollectionConfig;
      rawQuizzes: Array<{ fileSlug: string; raw: unknown }>;
    }
  >();

  for (const [filePath, mod] of Object.entries(dataModules)) {
    const match = filePath.match(/\/data\/([^/]+)\/([^/]+)\.json$/i);
    if (!match) continue;

    const [, collectionSlug, fileSlug] = match;
    const entry = grouped.get(collectionSlug) ?? { rawQuizzes: [] };

    if (fileSlug.toLowerCase() === 'collection') {
      entry.config = (mod.default ?? {}) as CollectionConfig;
    } else {
      entry.rawQuizzes.push({ fileSlug, raw: mod.default });
    }

    grouped.set(collectionSlug, entry);
  }

  const collections: QuizCollection[] = [];

  for (const [collectionSlug, { config, rawQuizzes }] of grouped.entries()) {
    if (rawQuizzes.length === 0) continue;

    rawQuizzes.sort((a, b) => {
      const numDiff = extractSortNumber(a.fileSlug) - extractSortNumber(b.fileSlug);
      if (numDiff !== 0) return numDiff;
      return naturalCompare(a.fileSlug, b.fileSlug);
    });

    const type = detectCollectionType(collectionSlug, config, rawQuizzes);

    if (type === 'fillin') {
      const quizzes: FillinQuizData[] = rawQuizzes.map(({ fileSlug, raw }, idx) => {
        const typedRaw = raw as RawFillinQuizFile;
        validateFillinQuiz(collectionSlug, fileSlug, typedRaw);

        const heading = (typedRaw.heading || typedRaw.title || fileSlug).trim();
        const title = (typedRaw.title || heading).trim();
        const { setLabel, topic } = extractFillinSetAndTopic(
          heading,
          fileSlug,
          idx,
          typedRaw.topic
        );

        return {
          slug: fileSlug,
          setLabel,
          title,
          heading,
          subtitle: (typedRaw.subtitle ?? '英語字彙填充題練習').trim(),
          footerText: (
            typedRaw.footerText ?? '多作答、多練習，讓課文用到的英語單字加深印象。'
          ).trim(),
          topic,
          questions: typedRaw.questions,
        };
      });

      const first = quizzes[0];
      const totalQuestions = quizzes.reduce((sum, q) => sum + q.questions.length, 0);
      const setRangeLabel = formatSetRange(quizzes.map((q) => q.setLabel));
      const derivedTitle = first.topic || first.heading || collectionSlug;
      const derivedSubtitle = first.subtitle || '英語字彙填充題練習';

      collections.push({
        slug: collectionSlug,
        type: 'fillin',
        typeLabel: '填充題',
        typeBadgeEn: 'Fill-in',
        title: config?.title?.trim() || derivedTitle,
        subtitle: config?.subtitle?.trim() || derivedSubtitle,
        description:
          config?.description?.trim() ||
          `根據開頭與結尾字母拼寫單字並注意時態，共 ${quizzes.length} 回測驗、${totalQuestions} 題，附例句朗讀與中文翻譯。`,
        footerText:
          config?.footerText?.trim() ||
          first.footerText ||
          '多作答、多練習，讓課文用到的英語單字加深印象。',
        category: config?.category?.trim() || first.topic,
        eyebrow: config?.eyebrow?.trim(),
        order: config?.order,
        totalQuestions,
        setRangeLabel,
        quizzes,
      });
    } else {
      const quizzes: SingleChoiceQuizData[] = rawQuizzes.map(({ fileSlug, raw }, idx) => {
        const typedRaw = raw as RawSingleChoiceQuizFile;
        validateSingleChoiceQuiz(collectionSlug, fileSlug, typedRaw);

        const total = typedRaw.questions.length;
        const title = resolveTotalPlaceholder(typedRaw.meta.title, total);
        const pageTitle = resolveTotalPlaceholder(
          typedRaw.meta.pageTitle ?? typedRaw.meta.title,
          total
        );
        const setLabel =
          typedRaw.meta.setLabel?.trim() || defaultSetLabel(fileSlug, idx);

        const meta: SingleChoiceMeta = {
          lang: typedRaw.meta.lang ?? 'zh-Hant',
          setLabel,
          pageTitle,
          title,
          subtitle: typedRaw.meta.subtitle ?? '',
          footer: typedRaw.meta.footer ?? '',
          category: typedRaw.meta.category,
          description: typedRaw.meta.description,
        };

        const ui: SingleChoiceUI = {
          ...DEFAULT_SINGLE_CHOICE_UI,
          ...(typedRaw.ui ?? {}),
          optionLetters:
            typedRaw.ui?.optionLetters ?? DEFAULT_SINGLE_CHOICE_UI.optionLetters,
        };

        return {
          slug: fileSlug,
          quizNumber: extractDisplayNumber(fileSlug),
          meta,
          ui,
          questions: typedRaw.questions,
        };
      });

      const first = quizzes[0];
      const totalQuestions = quizzes.reduce((sum, q) => sum + q.questions.length, 0);
      const setRangeLabel = formatSetRange(quizzes.map((q) => q.meta.setLabel));
      const derivedTitle = first.meta.category
        ? `${first.meta.category} — 單選題互動練習`
        : first.meta.title.replace(/\s*\(Set\s*\d+\)\s*/i, ' ').trim();

      collections.push({
        slug: collectionSlug,
        type: 'single-choice',
        typeLabel: '單選題',
        typeBadgeEn: 'Single Choice',
        title: config?.title?.trim() || derivedTitle,
        subtitle:
          config?.subtitle?.trim() ||
          '點擊選項即可即時對答案與計分，附詞性提示、詳解、錯題篩選與例句朗讀翻譯。',
        description:
          config?.description?.trim() ||
          `互動單選題測驗，即時核對答案與自動計分，共 ${quizzes.length} 回測驗、${totalQuestions} 題，附詳解與例句朗讀。`,
        footerText:
          config?.footerText?.trim() ||
          first.meta.footer ||
          '多作答、多練習，累積字彙實力。',
        category: config?.category?.trim() || first.meta.category,
        eyebrow: config?.eyebrow?.trim() || 'English Vocabulary Practice',
        order: config?.order,
        showNotice: config?.showNotice ?? true,
        noticeTitle: config?.noticeTitle,
        noticeItems: config?.noticeItems,
        totalQuestions,
        setRangeLabel,
        quizzes,
      });
    }
  }

  collections.sort((a, b) => {
    const aOrder = a.order ?? Number.MAX_SAFE_INTEGER;
    const bOrder = b.order ?? Number.MAX_SAFE_INTEGER;
    if (aOrder !== bOrder) return aOrder - bOrder;
    return naturalCompare(a.slug, b.slug);
  });

  cachedCollections = collections;
  return collections;
}

export function getAdjacentFillinQuizzes(
  collection: FillinCollection,
  quizIndex: number
): { prevQuiz: FillinNavLink | null; nextQuiz: FillinNavLink | null } {
  const quizzes = collection.quizzes;
  const len = quizzes.length;
  let prevQuiz: FillinNavLink | null = null;
  let nextQuiz: FillinNavLink | null = null;

  if (len >= 3) {
    const prevItem = quizzes[(quizIndex - 1 + len) % len];
    const nextItem = quizzes[(quizIndex + 1) % len];
    prevQuiz = {
      href: getQuizHref(collection.slug, prevItem.slug),
      label: `上一回 (${prevItem.setLabel})`,
      title: prevItem.heading,
    };
    nextQuiz = {
      href: getQuizHref(collection.slug, nextItem.slug),
      label: `下一回 (${nextItem.setLabel})`,
      title: nextItem.heading,
    };
  } else if (len === 2) {
    if (quizIndex === 0) {
      const nextItem = quizzes[1];
      nextQuiz = {
        href: getQuizHref(collection.slug, nextItem.slug),
        label: `下一回 (${nextItem.setLabel})`,
        title: nextItem.heading,
      };
    } else {
      const prevItem = quizzes[0];
      prevQuiz = {
        href: getQuizHref(collection.slug, prevItem.slug),
        label: `上一回 (${prevItem.setLabel})`,
        title: prevItem.heading,
      };
    }
  }

  return { prevQuiz, nextQuiz };
}

export function getAdjacentSingleChoiceQuizzes(
  collection: SingleChoiceCollection,
  quizIndex: number
): { prevQuiz: AdjacentQuizLink | null; nextQuiz: AdjacentQuizLink | null } {
  const quizzes = collection.quizzes;
  const prev = quizIndex > 0 ? quizzes[quizIndex - 1] : null;
  const next = quizIndex < quizzes.length - 1 ? quizzes[quizIndex + 1] : null;

  return {
    prevQuiz: prev
      ? {
          slug: prev.slug,
          href: getQuizHref(collection.slug, prev.slug),
          setLabel: prev.meta.setLabel,
          title: prev.meta.title,
        }
      : null,
    nextQuiz: next
      ? {
          slug: next.slug,
          href: getQuizHref(collection.slug, next.slug),
          setLabel: next.meta.setLabel,
          title: next.meta.title,
        }
      : null,
  };
}

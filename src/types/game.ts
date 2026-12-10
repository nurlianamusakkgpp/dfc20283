export type AppView =
  | 'hub'
  | 'activity'
  | 'sql-sandbox'
  | 'blitz'
  | 'leaderboard'
  | 'lecturer'
  | 'guide';

export type SubtopicKey =
  | 's1_1'
  | 's1_2'
  | 's1_3'
  | 's2_1a'
  | 's2_1b'
  | 's2_2'
  | 's3_1'
  | 's3_2a'
  | 's3_2b'
  | 's4_1'
  | 's5_1a'
  | 's5_1b';

export type ActivityFormat =
  | 'drag-drop'
  | 'triage'
  | 'fill-blank'
  | 'crossword'
  | 'mcq'
  | 'erd'
  | 'normalization'
  | 'sql';

export type SubtopicScores = Record<SubtopicKey, number>;
export type SubtopicTimes = Record<SubtopicKey, number>;

export const SUBTOPIC_KEYS: SubtopicKey[] = [
  's1_1',
  's1_2',
  's1_3',
  's2_1a',
  's2_1b',
  's2_2',
  's3_1',
  's3_2a',
  's3_2b',
  's4_1',
  's5_1a',
  's5_1b',
];

export const MAX_SUBTOPIC_POINTS: Record<SubtopicKey, number> = {
  s1_1: 100,
  s1_2: 100,
  s1_3: 100,
  s2_1a: 100,
  s2_1b: 100,
  s2_2: 100,
  s3_1: 100,
  s3_2a: 100,
  s3_2b: 100,
  s4_1: 100,
  s5_1a: 100,
  s5_1b: 100,
};

export const TOTAL_MAX_COURSE_POINTS = 1200;

export const EMPTY_SUBTOPIC_SCORES: SubtopicScores = {
  s1_1: 0,
  s1_2: 0,
  s1_3: 0,
  s2_1a: 0,
  s2_1b: 0,
  s2_2: 0,
  s3_1: 0,
  s3_2a: 0,
  s3_2b: 0,
  s4_1: 0,
  s5_1a: 0,
  s5_1b: 0,
};

export const EMPTY_SUBTOPIC_TIMES: SubtopicTimes = {
  s1_1: 0,
  s1_2: 0,
  s1_3: 0,
  s2_1a: 0,
  s2_1b: 0,
  s2_2: 0,
  s3_1: 0,
  s3_2a: 0,
  s3_2b: 0,
  s4_1: 0,
  s5_1a: 0,
  s5_1b: 0,
};

export interface StudentRecord {
  uid: string;
  registrationNumber: string;
  nickname: string;
  email: string;
  subtopicScores: SubtopicScores;
  subtopicTimes: SubtopicTimes;
  totalPoints: number;
  totalTimeSeconds: number;
  completedSqlIds: string[];
  updatedAt?: unknown;
}

export interface LeaderboardEntry {
  uid: string;
  nickname: string;
  totalPoints: number;
  totalTimeSeconds: number;
  subtopicsCompleted: number;
  updatedAt?: unknown;
}

export interface SubtopicActivityMeta {
  key: SubtopicKey;
  code: string;
  shortLabel: string;
  title: string;
  topicId: string;
  topicTitle: string;
  format: ActivityFormat;
  formatLabel: string;
  maxPoints: number;
  summary: string;
  estimatedMinutes: number;
}

export interface TopicCurriculumGroup {
  id: string;
  numberLabel: string;
  title: string;
  clo: string;
  description: string;
  subtopicKeys: SubtopicKey[];
}

export interface DragDropBucket {
  id: string;
  label: string;
  hint: string;
}

export interface DragDropItem {
  id: string;
  text: string;
  detail?: string;
  correctBucketId: string;
  explanation: string;
}

export interface DragDropDeck {
  subtopicKey: SubtopicKey;
  code: string;
  title: string;
  subtitle: string;
  instructions: string;
  buckets: DragDropBucket[];
  items: DragDropItem[];
}

export interface ReferenceTableExhibit {
  title: string;
  caption?: string;
  columns: string[];
  rows: (string | number)[][];
}

export interface FillBlankQuestion {
  id: string;
  promptBefore: string;
  promptAfter: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  hint: string;
  explanation: string;
  sectionLabel?: string;
}

export interface FillBlankQuiz {
  subtopicKey: SubtopicKey;
  code: string;
  title: string;
  subtitle: string;
  instructions: string;
  wordBank: string[];
  exhibitTables?: ReferenceTableExhibit[];
  exhibitKind?: 'recovery-timeline';
  questions: FillBlankQuestion[];
}

export interface CrosswordClue {
  id: string;
  number: number;
  direction: 'across' | 'down';
  answer: string;
  row: number;
  col: number;
  clue: string;
  explanation: string;
}

export interface CrosswordPuzzleConfig {
  subtopicKey: SubtopicKey;
  code: string;
  title: string;
  subtitle: string;
  instructions: string;
  rows: number;
  cols: number;
  exhibitTable?: ReferenceTableExhibit;
  clues: CrosswordClue[];
}

export type ErdExhibitDiagramType =
  | 'none'
  | 'entity-rect'
  | 'weak-entity'
  | 'composite-attr'
  | 'derived-attr'
  | 'multivalue-attr'
  | 'relationship-attr'
  | 'diagram-student-study-course'
  | 'diagram-scientist-invention'
  | 'diagram-house-rooms';

export interface McqQuestion {
  id: string;
  tag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  diagramType?: ErdExhibitDiagramType;
  scenarioBox?: string;
}

export interface McqQuiz {
  subtopicKey: SubtopicKey;
  code: string;
  title: string;
  subtitle: string;
  instructions: string;
  questions: McqQuestion[];
}

export interface DbmsRound {
  id: string;
  type: 'triage' | 'component';
  scenario: string;
  prompt: string;
  correctCategory: string;
  categories: string[];
  correctSystemType?: 'file-pitfall' | 'dbms-advantage';
  explanation: string;
}

export interface DbmsTermMatchPair {
  id: string;
  term: string;
  description: string;
  explanation: string;
}

export interface DbmsTwoRoundConfig {
  subtopicKey: SubtopicKey;
  code: string;
  title: string;
  subtitle: string;
  wordBank: string[];
  round1Questions: FillBlankQuestion[];
  round2Pairs: DbmsTermMatchPair[];
  round2DescriptionOrder: string[];
}

export type KeyRole = 'none' | 'PK' | 'FK';

export interface ErdAttribute {
  name: string;
  sample: string;
  expectedRole: KeyRole;
}

export interface ErdEntity {
  name: string;
  attributes: ErdAttribute[];
}

export type CardinalityType = '1:1' | '1:M' | 'M:N';

export interface ErdScenario {
  id: string;
  title: string;
  businessRule: string;
  entityA: ErdEntity;
  entityB: ErdEntity;
  correctCardinality: CardinalityType;
  relationshipVerb: string;
  verbOptions: string[];
  mnResolutionNote: string;
  explanation: string;
}

export interface NormColumn {
  name: string;
  sampleValues: string[];
  stageTarget: 'key-1nf' | 'partial-a' | 'partial-b' | 'transitive' | 'fact';
}

export interface NormalizationScenario {
  id: string;
  title: string;
  context: string;
  unnormalizedTableName: string;
  repeatingGroupHint: string;
  columns: NormColumn[];
  compositeKeyCols: string[];
  partialGroupAName: string;
  partialGroupACols: string[];
  partialGroupBName: string;
  partialGroupBCols: string[];
  transitiveDeterminant: string;
  transitiveTableName: string;
  transitiveCols: string[];
  factTableName: string;
  explanation1NF: string;
  explanation2NF: string;
  explanation3NF: string;
}

export interface SqlChallenge {
  id: string;
  title: string;
  category: 'DML' | 'JOIN' | 'AGGREGATE' | 'DDL';
  subtopicKey: 's4_1';
  clo: string;
  brief: string;
  hint: string;
  starterSql: string;
  tokenBank: string[];
  expectedCheck: {
    type: 'select-match' | 'row-count-change' | 'ddl-create' | 'ddl-fk';
    referenceSql?: string;
    expectedTableName?: string;
    requiredColumns?: string[];
    requiredKeywords?: string[];
  };
  explanation: string;
}

export interface BlitzQuestion {
  id: string;
  topic: 'DBMS' | 'Rel. Algebra' | 'ERD' | 'Normalization' | 'SQL' | 'Transactions';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PlayerProgress {
  soundEnabled: boolean;
  blitzHighScore: number;
  blitzBestStreak: number;
}

export interface SqlRow {
  [column: string]: string | number | null;
}

export interface SqlTable {
  name: string;
  primaryKey: string[];
  foreignKeys?: { column: string; referencesTable: string; referencesColumn: string }[];
  columns: { name: string; type: string }[];
  rows: SqlRow[];
}

export interface SqlExecutionResult {
  success: boolean;
  columns: string[];
  rows: SqlRow[];
  message: string;
  affectedRows?: number;
  createdTable?: SqlTable;
}

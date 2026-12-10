import {
  BlitzQuestion,
  CrosswordPuzzleConfig,
  DbmsRound,
  DragDropDeck,
  ErdScenario,
  FillBlankQuiz,
  McqQuiz,
  NormalizationScenario,
  SqlChallenge,
  SqlTable,
  SubtopicActivityMeta,
  SubtopicKey,
  TopicCurriculumGroup,
} from '../types/game';

export const TOPICS_CURRICULUM: TopicCurriculumGroup[] = [
  {
    id: 'topic-1',
    numberLabel: 'Topic 1',
    title: 'Fundamentals of Database Management System',
    clo: 'CLO 1',
    description:
      'Data vs. information, database properties, file-based pitfalls vs. DBMS architecture, data models, and three-schema design.',
    subtopicKeys: ['s1_1', 's1_2', 's1_3'],
  },
  {
    id: 'topic-2',
    numberLabel: 'Topic 2',
    title: 'Relational Data Model',
    clo: 'CLO 1',
    description:
      'Relations, tuples, attributes, domains, candidate/primary/foreign keys, referential integrity, and relational algebra operators.',
    subtopicKeys: ['s2_1a', 's2_1b', 's2_2'],
  },
  {
    id: 'topic-3',
    numberLabel: 'Topic 3',
    title: 'Normalization and Entity Relationship Diagram',
    clo: 'CLO 1',
    description:
      '1NF–3NF decomposition, Peter Chen entity & attribute notation, Crow’s Foot cardinality, and M:N bridge resolution.',
    subtopicKeys: ['s3_1', 's3_2a', 's3_2b'],
  },
  {
    id: 'topic-4',
    numberLabel: 'Topic 4',
    title: 'Structured Query Language (SQL)',
    clo: 'CLO 2 & CLO 3',
    description:
      'Execute live DDL (CREATE, ALTER) and DML (SELECT, JOIN, GROUP BY, UPDATE) statements against Polytechnic tables.',
    subtopicKeys: ['s4_1'],
  },
  {
    id: 'topic-5',
    numberLabel: 'Topic 5',
    title: 'Database Transaction Management',
    clo: 'CLO 1',
    description:
      'ACID properties, concurrency control anomalies, 2PL locking, deadlocks, Write-Ahead Logging, and UNDO/REDO crash recovery.',
    subtopicKeys: ['s5_1a', 's5_1b'],
  },
];

export const SUBTOPIC_ACTIVITIES: Record<SubtopicKey, SubtopicActivityMeta> = {
  s1_1: {
    key: 's1_1',
    code: '1.1',
    shortLabel: '1.1 DB Concept',
    title: 'Topic 1.1 Concept of Database',
    topicId: 'topic-1',
    topicTitle: 'Topic 1 · Fundamentals of DBMS',
    format: 'drag-drop',
    formatLabel: 'Drag & Drop',
    maxPoints: 100,
    summary:
      'Sort real-world campus records into Data vs. Information, DB Development steps, Sharing concepts, and Database Properties.',
    estimatedMinutes: 5,
  },
  s1_2: {
    key: 's1_2',
    code: '1.2',
    shortLabel: '1.2 DBMS',
    title: 'Topic 1.2 DBMS Concept',
    topicId: 'topic-1',
    topicTitle: 'Topic 1 · Fundamentals of DBMS',
    format: 'triage',
    formatLabel: 'System Triage',
    maxPoints: 100,
    summary:
      'Diagnose traditional file-based system pitfalls versus DBMS advantages and route operations to core DBMS modules.',
    estimatedMinutes: 6,
  },
  s1_3: {
    key: 's1_3',
    code: '1.3',
    shortLabel: '1.3 Data Model',
    title: 'Topic 1.3 Data Model & Architecture of DBMS',
    topicId: 'topic-1',
    topicTitle: 'Topic 1 · Fundamentals of DBMS',
    format: 'fill-blank',
    formatLabel: 'Fill in the Blank',
    maxPoints: 100,
    summary:
      'Complete prompts on Hierarchical/Network/Relational/NoSQL models, Three-Schema levels, Client-Server tiers, and DBMS users.',
    estimatedMinutes: 6,
  },
  s2_1a: {
    key: 's2_1a',
    code: '2.1a',
    shortLabel: '2.1a Rel. DB (P1)',
    title: 'Topic 2.1 Relational Database Concept (Part 1)',
    topicId: 'topic-2',
    topicTitle: 'Topic 2 · Relational Data Model',
    format: 'crossword',
    formatLabel: 'Crossword Puzzle',
    maxPoints: 100,
    summary:
      'Solve the Customer relation crossword puzzle covering degree, domain, tuple, unique primary keys, and relational vocabulary.',
    estimatedMinutes: 7,
  },
  s2_1b: {
    key: 's2_1b',
    code: '2.1b',
    shortLabel: '2.1b Rel. DB (P2)',
    title: 'Topic 2.1 Relational Database Concept (Part 2)',
    topicId: 'topic-2',
    topicTitle: 'Topic 2 · Relational Data Model',
    format: 'drag-drop',
    formatLabel: 'Drag & Drop',
    maxPoints: 100,
    summary:
      'Classify the 6 relational table properties, Candidate/Primary/Foreign/Composite keys, and Referential Integrity delete rules.',
    estimatedMinutes: 6,
  },
  s2_2: {
    key: 's2_2',
    code: '2.2',
    shortLabel: '2.2 Rel. Algebra',
    title: 'Topic 2.2 Operators of Relational Algebra',
    topicId: 'topic-2',
    topicTitle: 'Topic 2 · Relational Data Model',
    format: 'fill-blank',
    formatLabel: 'Fill in the Blank',
    maxPoints: 100,
    summary:
      'Write and evaluate Relational Algebra expressions using σ, π, ∪, ∩, −, ×, and ⋈ against the Sailors S1/S2 & Reserves R1 tables.',
    estimatedMinutes: 8,
  },
  s3_1: {
    key: 's3_1',
    code: '3.1',
    shortLabel: '3.1 Norm.',
    title: 'Topic 3.1 Normalization Concept',
    topicId: 'topic-3',
    topicTitle: 'Topic 3 · Normalization & ERD',
    format: 'normalization',
    formatLabel: 'Schema Lab (1NF–3NF)',
    maxPoints: 100,
    summary:
      'Flatten repeating groups into 1NF, strip partial dependencies for 2NF, and isolate transitive dependencies into 3NF.',
    estimatedMinutes: 8,
  },
  s3_2a: {
    key: 's3_2a',
    code: '3.2a',
    shortLabel: '3.2a ERD Basics',
    title: 'Topic 3.2 ERD in Database Development',
    topicId: 'topic-3',
    topicTitle: 'Topic 3 · Normalization & ERD',
    format: 'mcq',
    formatLabel: 'Multiple Choice',
    maxPoints: 100,
    summary:
      'Identify Weak Entities, Composite, Derived, Multi-valued, and Descriptive Relationship attributes using live ERD diagram exhibits.',
    estimatedMinutes: 6,
  },
  s3_2b: {
    key: 's3_2b',
    code: '3.2b',
    shortLabel: '3.2b Cardinality',
    title: 'Topic 3.2 ERD in Database Development (Cardinality)',
    topicId: 'topic-3',
    topicTitle: 'Topic 3 · Normalization & ERD',
    format: 'erd',
    formatLabel: 'ERD Studio',
    maxPoints: 100,
    summary:
      'Assign PK/FK roles, configure Crow’s Foot cardinality (1:1, 1:M, M:N), and select relationship verbs for campus business rules.',
    estimatedMinutes: 7,
  },
  s4_1: {
    key: 's4_1',
    code: '4.1',
    shortLabel: '4.1 SQL',
    title: 'Topic 4.1 SQL Command',
    topicId: 'topic-4',
    topicTitle: 'Topic 4 · Structured Query Language',
    format: 'sql',
    formatLabel: 'SQL Query Forge',
    maxPoints: 100,
    summary:
      'Write and run real SELECT, GROUP BY, JOIN, UPDATE, CREATE TABLE, and ALTER TABLE queries with instant result verification.',
    estimatedMinutes: 10,
  },
  s5_1a: {
    key: 's5_1a',
    code: '5.1a',
    shortLabel: '5.1a Trans.',
    title: 'Topic 5.1 Database Transaction Management',
    topicId: 'topic-5',
    topicTitle: 'Topic 5 · Transaction Management',
    format: 'mcq',
    formatLabel: 'Multiple Choice',
    maxPoints: 100,
    summary:
      'Diagnose ACID properties, TPS types, Lost Update vs. Dirty Read vs. Inconsistent Retrieval, Lock Granularity, 2PL, and Deadlocks.',
    estimatedMinutes: 7,
  },
  s5_1b: {
    key: 's5_1b',
    code: '5.1b',
    shortLabel: '5.1b Recovery',
    title: 'Topic 5.1 Database Transaction Management (Backup & Recovery)',
    topicId: 'topic-5',
    topicTitle: 'Topic 5 · Transaction Management',
    format: 'fill-blank',
    formatLabel: 'Crash Timeline Lab',
    maxPoints: 100,
    summary:
      'Apply Write-Ahead Logging (WAL), Checkpoints, and UNDO/REDO recovery actions across transactions T1–T5 after a system crash.',
    estimatedMinutes: 7,
  },
};

export const SUBTOPIC_LIST: SubtopicActivityMeta[] = [
  SUBTOPIC_ACTIVITIES.s1_1,
  SUBTOPIC_ACTIVITIES.s1_2,
  SUBTOPIC_ACTIVITIES.s1_3,
  SUBTOPIC_ACTIVITIES.s2_1a,
  SUBTOPIC_ACTIVITIES.s2_1b,
  SUBTOPIC_ACTIVITIES.s2_2,
  SUBTOPIC_ACTIVITIES.s3_1,
  SUBTOPIC_ACTIVITIES.s3_2a,
  SUBTOPIC_ACTIVITIES.s3_2b,
  SUBTOPIC_ACTIVITIES.s4_1,
  SUBTOPIC_ACTIVITIES.s5_1a,
  SUBTOPIC_ACTIVITIES.s5_1b,
];

// ============================================================================
// TOPIC 1.1: Concept of Database (Drag & Drop)
// ============================================================================
export const DRAG_DROP_S1_1: DragDropDeck = {
  subtopicKey: 's1_1',
  code: '1.1',
  title: 'Topic 1.1 Concept of Database',
  subtitle: 'Drag & Drop Sorting Challenge · 10 Items (100 pts)',
  instructions:
    'Drag each concept card into the matching category bucket (or click a card and then click a bucket). Each correct placement earns 10 points.',
  buckets: [
    {
      id: 'data-info',
      label: 'Data vs. Information',
      hint: 'Raw unprocessed facts vs. processed meaningful output (e.g. IC number → Age/Gender)',
    },
    {
      id: 'dev-process',
      label: 'Database Development Process',
      hint: 'Stages: Requirement Analysis, Conceptual/Logical/Physical Design, Implementation',
    },
    {
      id: 'data-sharing',
      label: 'Concept of Data Sharing',
      hint: 'Consistency, Efficiency, Security, and Collaboration across departments',
    },
    {
      id: 'db-properties',
      label: 'Properties of a Database',
      hint: 'Completeness, Integrity, Flexibility, Efficiency, and Usability',
    },
  ],
  items: [
    {
      id: 's11-1',
      text: 'Raw IC string "980124-08-6271" before processing',
      detail: 'Unprocessed raw fact waiting to be interpreted',
      correctBucketId: 'data-info',
      explanation:
        'A raw IC number like 980124-08-6271 is Data; extracting Date of Birth, State (08 = Perak), and Gender produces Information.',
    },
    {
      id: 's11-2',
      text: 'Processed summary showing "Age: 28, Birth State: Perak, Gender: Male"',
      detail: 'Meaningful output derived from organizing raw facts',
      correctBucketId: 'data-info',
      explanation:
        'When raw data is processed and placed in context to support decisions, it becomes Information.',
    },
    {
      id: 's11-3',
      text: 'Conceptual, Logical & Physical Design stages',
      detail: 'Translating user needs into ERD, relational tables, and storage indexes',
      correctBucketId: 'dev-process',
      explanation:
        'The Database Development Process progresses from Requirement Analysis through Conceptual, Logical, and Physical Design to Implementation.',
    },
    {
      id: 's11-4',
      text: 'Requirement Analysis with stakeholders before drawing an ERD',
      detail: 'Identifying scope, data items, and business rules first',
      correctBucketId: 'dev-process',
      explanation:
        'Requirement Analysis is the opening phase of the Database Development Process so designers know what entities and rules to model.',
    },
    {
      id: 's11-5',
      text: 'Collaboration: Library & Finance read from the same updated student repository',
      detail: 'Controlled multi-user access to one shared source of truth',
      correctBucketId: 'data-sharing',
      explanation:
        'Data sharing enables collaboration and consistency across teams using role-based security instead of isolated departmental files.',
    },
    {
      id: 's11-6',
      text: 'Security & Consistency in shared access without duplicating spreadsheets',
      detail: 'Multiple departments access synchronized records with permission rules',
      correctBucketId: 'data-sharing',
      explanation:
        'Centralized data sharing preserves consistency, efficiency, and access security across organizational users.',
    },
    {
      id: 's11-7',
      text: 'Completeness: Database stores all data required by user applications',
      detail: 'No essential business entities or attributes are missing',
      correctBucketId: 'db-properties',
      explanation:
        'Completeness is a core Database Property ensuring the system holds every fact required to support organizational tasks.',
    },
    {
      id: 's11-8',
      text: 'Integrity: Stored data values remain accurate, valid, and consistent',
      detail: 'Constraints block impossible values such as negative credit hours',
      correctBucketId: 'db-properties',
      explanation:
        'Data Integrity ensures accuracy and validity over the database lifecycle.',
    },
    {
      id: 's11-9',
      text: 'Flexibility & Usability: Schema adapts cleanly and users retrieve data easily',
      detail: 'Supports evolving requirements with clear interfaces',
      correctBucketId: 'db-properties',
      explanation:
        'Alongside Completeness, Integrity, and Efficiency, Flexibility and Usability define a well-engineered database.',
    },
    {
      id: 's11-10',
      text: 'Implementation & Maintenance: Creating tables and tuning performance after design',
      detail: 'Final rollout stage of the database lifecycle',
      correctBucketId: 'dev-process',
      explanation:
        'Implementation and Maintenance follow Conceptual, Logical, and Physical Design in the Database Development Process.',
    },
  ],
};

// ============================================================================
// TOPIC 1.2: DBMS Concept (10 Triage & Component Rounds = 100 pts)
// ============================================================================
export const DBMS_ROUNDS: DbmsRound[] = [
  {
    id: 'dbms-1',
    type: 'triage',
    scenario:
      'HEP updated Aina’s phone number in their spreadsheet, but the Library borrowing system still texts her old number.',
    prompt: 'Classify the system state and identify the database issue.',
    correctSystemType: 'file-pitfall',
    correctCategory: 'Data Redundancy & Inconsistency',
    categories: [
      'Data Redundancy & Inconsistency',
      'Data Independence',
      'Concurrent Access Control',
      'Data Dictionary Enforcement',
    ],
    explanation:
      'Traditional file systems duplicate data across departments. Updating one file without updating others causes inconsistent records.',
  },
  {
    id: 'dbms-2',
    type: 'triage',
    scenario:
      'Two registration clerks attempt to book the last seat in DFC20283 Lab B at the exact same millisecond; the system locks the record so only one succeeds.',
    prompt: 'Classify the system behavior and identify the DBMS feature.',
    correctSystemType: 'dbms-advantage',
    correctCategory: 'Concurrent Access Control',
    categories: [
      'Data Isolation',
      'Concurrent Access Control',
      'Program-Data Dependence',
      'Metadata Corruption',
    ],
    explanation:
      'A DBMS uses concurrency control (locking/transactions) so simultaneous users never corrupt shared records or double-book resources.',
  },
  {
    id: 'dbms-3',
    type: 'triage',
    scenario:
      'Exam marks are stored in a custom binary file inside the Exam Unit, while attendance is in a separate CSV file, making combined reports require new custom code.',
    prompt: 'Classify the system state and identify the file-system limitation.',
    correctSystemType: 'file-pitfall',
    correctCategory: 'Data Isolation',
    categories: [
      'Data Isolation',
      'Atomicity of Transactions',
      'Centralized Backup & Recovery',
      'Schema Independence',
    ],
    explanation:
      'Data isolation occurs in file-based systems when data is scattered across incompatible formats, making cross-file retrieval difficult.',
  },
  {
    id: 'dbms-4',
    type: 'triage',
    scenario:
      'A developer increases the StudentName column from VARCHAR(40) to VARCHAR(80) in the schema without rewriting existing attendance scripts.',
    prompt: 'Classify the system behavior and identify the DBMS advantage.',
    correctSystemType: 'dbms-advantage',
    correctCategory: 'Data Independence',
    categories: [
      'Program-Data Dependence',
      'Data Independence',
      'Data Redundancy',
      'Uncontrolled Access',
    ],
    explanation:
      'Logical and physical data independence allows schema or storage changes in a DBMS without breaking application programs.',
  },
  {
    id: 'dbms-5',
    type: 'triage',
    scenario:
      'Changing a date format from DD/MM/YY to YYYY-MM-DD in a flat payroll file crashes three legacy COBOL reporting programs.',
    prompt: 'Classify the system behavior and identify the file-system drawback.',
    correctSystemType: 'file-pitfall',
    correctCategory: 'Program-Data Dependence',
    categories: [
      'Program-Data Dependence',
      'Query Optimization',
      'Referential Integrity',
      'Centralized Security',
    ],
    explanation:
      'In file-based systems, file structure is hardcoded inside every application program (program-data dependence), so structural edits break programs.',
  },
  {
    id: 'dbms-6',
    type: 'component',
    scenario:
      'A database administrator executes CREATE TABLE STUDENTS (StudentID CHAR(12) PRIMARY KEY, Name VARCHAR(60));',
    prompt: 'Which DBMS component parses this definition and stores its metadata?',
    correctCategory: 'DDL Compiler & Data Dictionary',
    categories: [
      'DDL Compiler & Data Dictionary',
      'DML Query Optimizer',
      'Backup & Recovery Manager',
      'Buffer Pool Flusher',
    ],
    explanation:
      'The DDL Compiler translates Data Definition Language commands and records table metadata inside the Data Dictionary (System Catalog).',
  },
  {
    id: 'dbms-7',
    type: 'component',
    scenario:
      'Power fails halfway through transferring RM150 from Account A to Account B. Upon restart, the partial debit is undone.',
    prompt: 'Which DBMS component guarantees transaction atomicity and durability?',
    correctCategory: 'Transaction & Recovery Manager',
    categories: [
      'DDL Compiler & Data Dictionary',
      'Transaction & Recovery Manager',
      'Report Generator',
      'File Allocation Table',
    ],
    explanation:
      'The Transaction & Recovery Manager enforces ACID properties, rolling back incomplete transactions using the transaction log.',
  },
  {
    id: 'dbms-8',
    type: 'component',
    scenario:
      'A lecturer runs SELECT * FROM STUDENTS WHERE CGPA >= 3.75 ORDER BY Name; and wants the fastest execution plan using available indexes.',
    prompt: 'Which DBMS component chooses the optimal retrieval path?',
    correctCategory: 'Query Processor / Optimizer',
    categories: [
      'Query Processor / Optimizer',
      'Data Dictionary Writer',
      'Authorization Matrix',
      'Schema Decomposer',
    ],
    explanation:
      'The Query Processor parses DML queries and its optimizer evaluates indexes and join strategies to execute the query efficiently.',
  },
  {
    id: 'dbms-9',
    type: 'component',
    scenario:
      'A junior technician tries to run DROP TABLE ENROLLMENTS; but is blocked because their role only has SELECT permission.',
    prompt: 'Which DBMS mechanism enforces role-based access rules?',
    correctCategory: 'Security & Integrity Manager',
    categories: [
      'Security & Integrity Manager',
      'DDL Compiler & Data Dictionary',
      'Storage Defragmenter',
      'Tuple Formatter',
    ],
    explanation:
      'The Security & Integrity Manager verifies user privileges (GRANT/REVOKE) and integrity constraints before allowing table changes.',
  },
  {
    id: 'dbms-10',
    type: 'component',
    scenario:
      'The DBMS allocates disk blocks, manages B-tree index files, and coordinates OS read/write buffers for database pages.',
    prompt: 'Which DBMS component handles low-level physical data storage on disk?',
    correctCategory: 'Storage / File Manager',
    categories: [
      'Storage / File Manager',
      'External View Renderer',
      'DDL Compiler & Data Dictionary',
      'End-User Form Builder',
    ],
    explanation:
      'The Storage (File) Manager manages allocation of disk space and data structures used to store information on physical media.',
  },
];

// ============================================================================
// TOPIC 1.3: Data Model & Architecture of DBMS (Fill in the Blank)
// ============================================================================
export const FILL_BLANK_S1_3: FillBlankQuiz = {
  subtopicKey: 's1_3',
  code: '1.3',
  title: 'Topic 1.3 Data Model & Architecture of DBMS',
  subtitle: 'Fill in the Blank · 10 Prompts (100 pts)',
  instructions:
    'Complete each statement from Topic 1.3 using exact DBMS terminology. You can type your answer or click a chip from the Word Bank to fill the active blank.',
  wordBank: [
    'Hierarchical',
    'Network',
    'Relational',
    'NoSQL',
    'External',
    'Conceptual',
    'Internal',
    'Three-Tier',
    'Desktop',
    'DBA',
  ],
  questions: [
    {
      id: 's13-1',
      sectionLabel: 'Logical Data Models',
      promptBefore: 'The ',
      promptAfter: ' data model organizes records into an upside-down tree structure where every child has only one parent.',
      acceptedAnswers: ['hierarchical', 'hierarchical model', 'hierarchical data model'],
      displayAnswer: 'Hierarchical',
      hint: 'Think of a family tree with a single root/parent per record.',
      explanation:
        'The Hierarchical model uses a strict parent-child tree where each child record has a single parent.',
    },
    {
      id: 's13-2',
      sectionLabel: 'Logical Data Models',
      promptBefore: 'Unlike the hierarchical model, the ',
      promptAfter: ' data model allows many-to-many relationships where a member record can belong to multiple owners.',
      acceptedAnswers: ['network', 'network model', 'network data model'],
      displayAnswer: 'Network',
      hint: 'Built on sets of owners and members allowing multiple parents.',
      explanation:
        'The Network data model extends hierarchy by allowing child/member records to link to multiple parent/owner records.',
    },
    {
      id: 's13-3',
      sectionLabel: 'Logical Data Models',
      promptBefore: 'The most widely used model today, the ',
      promptAfter: ' data model stores data in two-dimensional tables (relations) queried via SQL.',
      acceptedAnswers: ['relational', 'relational model', 'relational data model'],
      displayAnswer: 'Relational',
      hint: 'Proposed by E.F. Codd using rows, columns, and SQL.',
      explanation:
        'The Relational Data Model represents entities and relationships as tables (relations) manipulated with SQL.',
    },
    {
      id: 's13-4',
      sectionLabel: 'Logical Data Models',
      promptBefore: 'To handle unstructured JSON documents, key-value pairs, or graphs in non-tabular form, developers use a ',
      promptAfter: ' data model.',
      acceptedAnswers: ['nosql', 'no sql', 'nosql data model'],
      displayAnswer: 'NoSQL',
      hint: 'Non-tabular database family supporting JSON documents and key-value stores.',
      explanation:
        'NoSQL databases store non-tabular data using document (JSON), key-value, graph, or wide-column structures.',
    },
    {
      id: 's13-5',
      sectionLabel: 'Three-Schema Architecture',
      promptBefore: 'In the Three-Schema Architecture, the ',
      promptAfter: ' schema describes customized user views so different users see only the data they need.',
      acceptedAnswers: ['external', 'external level', 'external schema', 'view'],
      displayAnswer: 'External',
      hint: 'The highest level closest to database end-users.',
      explanation:
        'The External Level (User View) tailors customized views of the database for different user groups.',
    },
    {
      id: 's13-6',
      sectionLabel: 'Three-Schema Architecture',
      promptBefore: 'The middle layer, the ',
      promptAfter: ' schema, defines the logical structure, entities, relationships, and constraints of the entire database.',
      acceptedAnswers: ['conceptual', 'conceptual level', 'conceptual schema', 'logical'],
      displayAnswer: 'Conceptual',
      hint: 'Middle layer seen by database designers and the DBA.',
      explanation:
        'The Conceptual Schema represents the complete logical structure and integrity constraints across the organization.',
    },
    {
      id: 's13-7',
      sectionLabel: 'Three-Schema Architecture',
      promptBefore: 'The lowest layer, the ',
      promptAfter: ' schema, defines physical storage structures, file organization, and disk access paths.',
      acceptedAnswers: ['internal', 'internal level', 'internal schema', 'physical'],
      displayAnswer: 'Internal',
      hint: 'Lowest, most technical layer describing physical storage.',
      explanation:
        'The Internal Schema (Physical Schema) specifies exactly how bytes, indexes, and records are stored on disk.',
    },
    {
      id: 's13-8',
      sectionLabel: 'Client-Server Architecture',
      promptBefore: 'A web application architecture with a Client Tier, Application Server (Middle Tier), and Database Server is called ',
      promptAfter: ' architecture.',
      acceptedAnswers: ['three-tier', 'three tier', '3-tier', '3 tier'],
      displayAnswer: 'Three-Tier',
      hint: 'Client ↔ Application Server ↔ Database Server.',
      explanation:
        'Three-Tier Client-Server architecture separates UI (Client), business logic (Application Server), and data storage (Database Server).',
    },
    {
      id: 's13-9',
      sectionLabel: 'Categories of DBMS',
      promptBefore: 'Microsoft Access, FileMaker, and Visual FoxPro are examples of ',
      promptAfter: ' databases designed for single-user or small-scale local computers.',
      acceptedAnswers: ['desktop', 'desktop database', 'desktop databases'],
      displayAnswer: 'Desktop',
      hint: 'Low-cost, easy-to-use category contrasted with Server Databases like Oracle.',
      explanation:
        'Desktop Databases run locally on desktop PCs for simpler workloads, whereas Server Databases (Oracle, SQL Server, DB2) scale to enterprise multi-user loads.',
    },
    {
      id: 's13-10',
      sectionLabel: 'Users of DBMS',
      promptBefore: 'Among End Users, Application Programmers, and administrators, the ',
      promptAfter: ' is responsible for managing schemas, security, backups, and database performance.',
      acceptedAnswers: ['dba', 'database administrator', 'database system administrator'],
      displayAnswer: 'DBA',
      hint: 'Three-letter acronym for Database Administrator.',
      explanation:
        'The Database Administrator (DBA) oversees schema definition, access control, backup/recovery, and tuning.',
    },
  ],
};

// ============================================================================
// TOPIC 2.1 (Part 1): Relational Database Concept — Slide 27 Crossword Puzzle
// ============================================================================
export const CROSSWORD_S2_1A: CrosswordPuzzleConfig = {
  subtopicKey: 's2_1a',
  code: '2.1a',
  title: 'Topic 2.1 Relational Database Concept (Part 1)',
  subtitle: 'Interactive Crossword Puzzle · Figure 1 Customer Relation (100 pts)',
  instructions:
    'Inspect Figure 1 (Customer) from Topic 2.1 and complete all 10 interlocking Across and Down clues. Click any grid cell or clue to type letters (use Tab or arrow keys to navigate).',
  rows: 14,
  cols: 12,
  exhibitTable: {
    title: 'Figure 1 · Relation: Customer',
    caption: 'Topic 2.1 Slide 27 Reference Table · Attributes = 6 · Tuples = 9',
    columns: ['CustID', 'FirstName', 'LastName', 'Address', 'City', 'Age'],
    rows: [
      ['A01', 'Eric', 'Martin', '224 Main St', 'New York', 28],
      ['A02', 'Paul', 'White', '41 Oak Ave', 'Boston', 34],
      ['A03', 'Sara', 'Adams', '19 Pine Rd', 'Chicago', 22],
      ['A04', 'Liam', 'Baker', '88 Elm St', 'Austin', 31],
      ['A05', 'Nora', 'Clark', '12 Cedar Ln', 'Seattle', 27],
      ['A06', 'Zain', 'Malik', '77 Maple Dr', 'Denver', 25],
      ['A07', 'Hana', 'Lee', '54 Birch Ct', 'Miami', 29],
      ['A08', 'Farah', 'Noor', '90 Spruce Way', 'Dallas', 24],
      ['A09', 'Daniel', 'Tan', '105 Willow Pl', 'Portland', 33],
    ],
  },
  clues: [
    {
      id: 'cw-1d',
      number: 1,
      direction: 'down',
      answer: 'LASTNAME',
      row: 0,
      col: 11,
      clue: 'One of the example attributes listed in Figure 1 (Customer table).',
      explanation: 'LastName is column 3 in the Customer relation.',
    },
    {
      id: 'cw-2d',
      number: 2,
      direction: 'down',
      answer: 'UNIQUE',
      row: 5,
      col: 2,
      clue: 'The primary key exists to allow a _______ identifier between data.',
      explanation: 'A Primary Key guarantees a unique identifier (e.g., CustID) for each tuple.',
    },
    {
      id: 'cw-3a',
      number: 3,
      direction: 'across',
      answer: 'NINE',
      row: 6,
      col: 0,
      clue: 'The total number of tuples (rows A01–A09) in Figure 1, spelled as a word.',
      explanation: 'Figure 1 has 9 customer rows (cardinality = 9).',
    },
    {
      id: 'cw-4a',
      number: 4,
      direction: 'across',
      answer: 'DEGREE',
      row: 7,
      col: 6,
      clue: 'The number of columns (attributes) in one relation is known as its _______.',
      explanation: 'Degree is the number of attributes/columns in a relation (6 for Customer).',
    },
    {
      id: 'cw-4d',
      number: 4,
      direction: 'down',
      answer: 'DOMAIN',
      row: 7,
      col: 6,
      clue: 'Simply a data type specifying the pool of valid attribute values in a relation.',
      explanation: 'A Domain defines the permitted values/data type for an attribute (e.g., Age is an integer).',
    },
    {
      id: 'cw-5a',
      number: 5,
      direction: 'across',
      answer: 'CUSTOMER',
      row: 9,
      col: 1,
      clue: 'The relation name for Figure 1.',
      explanation: 'The table in Figure 1 models the Customer relation.',
    },
    {
      id: 'cw-6d',
      number: 6,
      direction: 'down',
      answer: 'TUPLE',
      row: 9,
      col: 4,
      clue: 'A single row (record) in a relational table is formally called a _______.',
      explanation: 'Each row of a relation is called a tuple.',
    },
    {
      id: 'cw-7a',
      number: 7,
      direction: 'across',
      answer: 'RELATION',
      row: 4,
      col: 4,
      clue: 'Formal term for a 2D table of rows and columns in E.F. Codd’s model.',
      explanation: 'In the relational model, a table is formally termed a relation.',
    },
    {
      id: 'cw-8d',
      number: 8,
      direction: 'down',
      answer: 'KEY',
      row: 3,
      col: 5,
      clue: 'An attribute like CustID chosen to identify rows or connect relations.',
      explanation: 'Keys (Candidate, Primary, Foreign) uniquely identify tuples and link relations.',
    },
    {
      id: 'cw-9a',
      number: 9,
      direction: 'across',
      answer: 'TABLE',
      row: 13,
      col: 0,
      clue: 'Everyday database term synonymous with a relation.',
      explanation: 'A relation is commonly implemented as a database table.',
    },
  ],
};

// ============================================================================
// TOPIC 2.1 (Part 2): Relational Database Concept (Part 2) — Drag & Drop
// ============================================================================
export const DRAG_DROP_S2_1B: DragDropDeck = {
  subtopicKey: 's2_1b',
  code: '2.1b',
  title: 'Topic 2.1 Relational Database Concept (Part 2)',
  subtitle: 'Drag & Drop · Properties, Keys & Referential Integrity (100 pts)',
  instructions:
    'Sort all 10 relational model concepts into the correct category: Table Properties, Relation Keys, Entity Integrity, or Referential Integrity Delete Rules.',
  buckets: [
    {
      id: 'table-props',
      label: '6 Properties of a Relation',
      hint: 'Atomic cells, unique column names, no duplicate rows, order-insignificant',
    },
    {
      id: 'relation-keys',
      label: 'Types of Relation Keys',
      hint: 'Superkey, Candidate Key, Primary Key, Composite Key, Foreign Key',
    },
    {
      id: 'entity-integrity',
      label: 'Entity Integrity Rule',
      hint: 'Primary Key must be unique and NOT NULL',
    },
    {
      id: 'ref-integrity',
      label: 'Referential Integrity Enforcement',
      hint: 'Restriction, Nullification, Cascading, Default Value when parent rows change',
    },
  ],
  items: [
    {
      id: 's21b-1',
      text: 'Every cell holds a single atomic value and each column has a distinct name',
      detail: 'Core structural rule of a valid relational table',
      correctBucketId: 'table-props',
      explanation:
        'A valid relation requires single-valued (atomic) cells, distinct column names, and no duplicate tuples.',
    },
    {
      id: 's21b-2',
      text: 'Row and column ordering is insignificant; no two tuples can be identical',
      detail: 'Set semantics of relational tables',
      correctBucketId: 'table-props',
      explanation:
        'Relational theory treats a table as an unordered set of distinct tuples with distinct column names.',
    },
    {
      id: 's21b-3',
      text: 'Candidate Key: Any minimal attribute set that can uniquely identify a row',
      detail: 'Waitlist of eligible identifiers before picking the Primary Key',
      correctBucketId: 'relation-keys',
      explanation:
        'A Candidate Key is a minimal superkey; the designer picks one Candidate Key to serve as the Primary Key.',
    },
    {
      id: 's21b-4',
      text: 'Composite Key: Combining (StudentID, CourseCode) to uniquely identify an enrollment',
      detail: 'Primary key made from two or more attributes',
      correctBucketId: 'relation-keys',
      explanation:
        'When no single column uniquely identifies a tuple, multiple columns form a Composite Key.',
    },
    {
      id: 's21b-5',
      text: 'Foreign Key: An attribute in a child table referencing a Primary Key in a parent table',
      detail: 'Links related tables (e.g., DeptID in LECTURER → DEPARTMENT)',
      correctBucketId: 'relation-keys',
      explanation:
        'A Foreign Key creates the relational link between parent and child tables.',
    },
    {
      id: 's21b-6',
      text: 'Primary Key cannot contain NULL in any row (Entity Integrity)',
      detail: 'Prevents an unidentified tuple from entering the table',
      correctBucketId: 'entity-integrity',
      explanation:
        'Entity Integrity states that no attribute of a Primary Key may ever be NULL.',
    },
    {
      id: 's21b-7',
      text: 'Restriction (ON DELETE RESTRICT): Block deleting a Department if Lecturers still belong to it',
      detail: 'Protects child rows by rejecting unsafe parent deletion',
      correctBucketId: 'ref-integrity',
      explanation:
        'Restriction refuses deletion/update of a parent key while matching child Foreign Keys exist.',
    },
    {
      id: 's21b-8',
      text: 'Cascading (ON DELETE CASCADE): Deleting an Order automatically deletes its OrderLines',
      detail: 'Propagates parent deletion down to dependent child tuples',
      correctBucketId: 'ref-integrity',
      explanation:
        'Cascading propagates the parent delete/update operation automatically to matching child records.',
    },
    {
      id: 's21b-9',
      text: 'Nullification (ON DELETE SET NULL): Set Staff.BranchID to NULL when a Branch closes',
      detail: 'Clears the child FK reference without deleting the employee',
      correctBucketId: 'ref-integrity',
      explanation:
        'Nullification sets child Foreign Key values to NULL when the referenced parent row is deleted.',
    },
    {
      id: 's21b-10',
      text: 'Every value in a Foreign Key must either match an existing parent PK or be NULL',
      detail: 'Prevents orphan records across linked tables',
      correctBucketId: 'ref-integrity',
      explanation:
        'Referential Integrity guarantees no orphan child Foreign Keys point to nonexistent parent rows.',
    },
  ],
};

// ============================================================================
// TOPIC 2.2: Operators of Relational Algebra (Fill in the Blank + Sailors Tables)
// ============================================================================
export const FILL_BLANK_S2_2: FillBlankQuiz = {
  subtopicKey: 's2_2',
  code: '2.2',
  title: 'Topic 2.2 Operators of Relational Algebra',
  subtitle: 'Relational Algebra Expression & Output Lab · 10 Prompts (100 pts)',
  instructions:
    'Study the Sailors (S1, S2) and Reserves (R1) relations from Topic 2.2. Complete each Relational Algebra expression or evaluate its exact output using the operator chips or keyboard.',
  wordBank: ['σ', 'π', '∪', '∩', '−', '×', '⋈', 'rating > 8', 'sid', '2'],
  exhibitTables: [
    {
      title: 'Sailors S1',
      columns: ['sid', 'sname', 'rating', 'age'],
      rows: [
        [22, 'Dustin', 7, 45.0],
        [31, 'Lubber', 8, 55.5],
        [58, 'Rusty', 10, 35.0],
      ],
    },
    {
      title: 'Sailors S2',
      columns: ['sid', 'sname', 'rating', 'age'],
      rows: [
        [28, 'Yuppy', 9, 35.0],
        [31, 'Lubber', 8, 55.5],
        [44, 'Guppy', 5, 35.0],
        [58, 'Rusty', 10, 35.0],
      ],
    },
    {
      title: 'Reserves R1',
      columns: ['sid', 'bid', 'day'],
      rows: [
        [22, 101, '10/10/96'],
        [58, 103, '11/12/96'],
      ],
    },
  ],
  questions: [
    {
      id: 's22-1',
      sectionLabel: 'Unary Operators (σ, π)',
      promptBefore: 'To filter rows (horizontal subset) of S2 where rating > 8, write the Selection operator symbol: ',
      promptAfter: '_{rating > 8}(S2)',
      acceptedAnswers: ['σ', 'sigma', 'select'],
      displayAnswer: 'σ',
      hint: 'Greek letter sigma (σ) denotes Selection (row filter).',
      explanation:
        'Selection (σ) extracts tuples from a relation that satisfy a predicate condition (e.g., σ_{rating > 8}(S2) returns Yuppy and Rusty).',
    },
    {
      id: 's22-2',
      sectionLabel: 'Unary Operators (σ, π)',
      promptBefore: 'To extract only the columns sname and rating (vertical subset) from S1, write the Projection symbol: ',
      promptAfter: '_{sname, rating}(S1)',
      acceptedAnswers: ['π', 'pi', 'project'],
      displayAnswer: 'π',
      hint: 'Greek letter pi (π) denotes Projection (column filter).',
      explanation:
        'Projection (π) picks specified attributes (columns) and removes duplicate tuples from the result.',
    },
    {
      id: 's22-3',
      sectionLabel: 'Evaluate Unary Output',
      promptBefore: 'How many tuples (rows) are returned by σ_{rating > 8}(S2)? Enter a number: ',
      promptAfter: ' rows',
      acceptedAnswers: ['2', 'two'],
      displayAnswer: '2',
      hint: 'Check S2 ratings: Yuppy (9), Lubber (8), Guppy (5), Rusty (10). Only strictly > 8 count!',
      explanation:
        'In S2, only sid 28 (Yuppy, rating 9) and sid 58 (Rusty, rating 10) satisfy rating > 8, giving 2 rows.',
    },
    {
      id: 's22-4',
      sectionLabel: 'Set Operators (∪, ∩, −)',
      promptBefore: 'S1 ',
      promptAfter: ' S2 returns all sailors appearing in EITHER S1 or S2 (5 distinct sailors: 22, 28, 31, 44, 58).',
      acceptedAnswers: ['∪', 'union', 'u'],
      displayAnswer: '∪',
      hint: 'Union combines tuples from both union-compatible relations without duplicates.',
      explanation:
        'Union (∪) combines rows from S1 and S2 into a single set of 5 unique sailors.',
    },
    {
      id: 's22-5',
      sectionLabel: 'Set Operators (∪, ∩, −)',
      promptBefore: 'S1 ',
      promptAfter: ' S2 returns ONLY the sailors present in BOTH S1 and S2 (sid 31 Lubber and sid 58 Rusty).',
      acceptedAnswers: ['∩', 'intersect', 'intersection'],
      displayAnswer: '∩',
      hint: 'Set Intersection operator (∩).',
      explanation:
        'Intersection (∩) returns tuples common to both S1 and S2: Lubber (31) and Rusty (58).',
    },
    {
      id: 's22-6',
      sectionLabel: 'Set Operators (∪, ∩, −)',
      promptBefore: 'S1 ',
      promptAfter: ' S2 (Set Difference) returns only sailors in S1 who are NOT in S2 (sid 22 Dustin).',
      acceptedAnswers: ['−', '-', 'minus', 'difference'],
      displayAnswer: '−',
      hint: 'Minus / Set Difference symbol (−).',
      explanation:
        'Set Difference (S1 − S2) removes tuples found in S2 from S1, leaving only sid 22 Dustin.',
    },
    {
      id: 's22-7',
      sectionLabel: 'Cartesian Product & Join',
      promptBefore: 'The Cartesian Product operator S1 ',
      promptAfter: ' R1 pairs every row of S1 (3 rows) with every row of R1 (2 rows), producing 6 rows.',
      acceptedAnswers: ['×', 'x', 'cross', 'cartesian'],
      displayAnswer: '×',
      hint: 'Cross-product symbol (×).',
      explanation:
        'Cartesian Product (×) combines every tuple of the first relation with every tuple of the second (3 × 2 = 6 rows).',
    },
    {
      id: 's22-8',
      sectionLabel: 'Cartesian Product & Join',
      promptBefore: 'Natural Join S1 ',
      promptAfter: ' R1 automatically matches rows where the common attribute sid is equal.',
      acceptedAnswers: ['⋈', 'join', 'natural join'],
      displayAnswer: '⋈',
      hint: 'Bowtie symbol (⋈) for Natural Join.',
      explanation:
        'Natural Join (⋈) equates attributes with identical names (here sid) and omits duplicate join columns.',
    },
    {
      id: 's22-9',
      sectionLabel: 'Evaluate Join Output',
      promptBefore: 'In S1 ⋈ R1, the common attribute matched across both tables is ',
      promptAfter: ' (Dustin 22 and Rusty 58 match Reserves R1).',
      acceptedAnswers: ['sid'],
      displayAnswer: 'sid',
      hint: 'Compare columns of S1 (sid, sname, rating, age) and R1 (sid, bid, day).',
      explanation:
        'sid is the shared attribute between S1 and R1, so S1 ⋈ R1 yields 2 joined rows (sid 22 and sid 58).',
    },
    {
      id: 's22-10',
      sectionLabel: 'Outer Join Concept',
      promptBefore: 'Which Outer Join variant preserves ALL tuples from S1 plus matching rows from R1 (and pads unmatched rows with NULL)? ',
      promptAfter: ' Outer Join.',
      acceptedAnswers: ['left', 'left outer', '⋈_l'],
      displayAnswer: 'Left',
      hint: 'Left, Right, or Full?',
      explanation:
        'A Left Outer Join keeps every tuple from the left table (S1, including Lubber sid 31 with NULL bid/day) even without a match in R1.',
    },
  ],
};

// ============================================================================
// TOPIC 3.1: Normalization Concept (Existing Lab, 100 pts max)
// ============================================================================
export const NORMALIZATION_SCENARIOS: NormalizationScenario[] = [
  {
    id: 'norm-1',
    title: 'Student Course & Lecturer Grade Sheet',
    context:
      'The JTMK academic clerk keeps all registration records in one flat spreadsheet. Normalize it step by step from UNF to 3NF.',
    unnormalizedTableName: 'UNF_STUDENT_GRADE',
    repeatingGroupHint:
      'Student 01DDT24F01 has multiple courses ("DFC20283, DFC10103") packed inside a single CourseCode cell!',
    columns: [
      { name: 'StudentID', sampleValues: ['01DDT24F01', '01DDT24F01', '01DDT24F02'], stageTarget: 'key-1nf' },
      { name: 'StudentName', sampleValues: ['Aiman Zaki', 'Aiman Zaki', 'Siti Sarah'], stageTarget: 'partial-a' },
      { name: 'CourseCode', sampleValues: ['DFC20283', 'DFC10103', 'DFC20283'], stageTarget: 'key-1nf' },
      { name: 'CourseTitle', sampleValues: ['Database Fund.', 'Problem Solving', 'Database Fund.'], stageTarget: 'partial-b' },
      { name: 'LecturerID', sampleValues: ['L01', 'L02', 'L01'], stageTarget: 'partial-b' },
      { name: 'LecturerRoom', sampleValues: ['C-204', 'C-108', 'C-204'], stageTarget: 'transitive' },
      { name: 'Grade', sampleValues: ['A', 'B+', 'A-'], stageTarget: 'fact' },
    ],
    compositeKeyCols: ['StudentID', 'CourseCode'],
    partialGroupAName: 'STUDENTS',
    partialGroupACols: ['StudentID', 'StudentName'],
    partialGroupBName: 'COURSES',
    partialGroupBCols: ['CourseCode', 'CourseTitle', 'LecturerID'],
    transitiveDeterminant: 'LecturerID',
    transitiveTableName: 'LECTURERS',
    transitiveCols: ['LecturerID', 'LecturerRoom'],
    factTableName: 'ENROLLMENTS',
    explanation1NF:
      '1NF requires atomic values (one value per cell) and a unique key. Flattening repeating courses gives the composite primary key (StudentID, CourseCode).',
    explanation2NF:
      'In 2NF, remove partial dependencies: StudentName depends only on StudentID, while CourseTitle and LecturerID depend only on CourseCode. Grade depends on BOTH keys and stays in ENROLLMENTS.',
    explanation3NF:
      'In 3NF, remove transitive dependencies: LecturerRoom depends on LecturerID (a non-key attribute in COURSES), not directly on CourseCode. Move LecturerRoom into LECTURERS.',
  },
  {
    id: 'norm-2',
    title: 'Campus Lab Equipment Booking',
    context:
      'Lab technicians log equipment loans in a flat sheet where lab rooms depend on the lab code and items have repeating entries.',
    unnormalizedTableName: 'UNF_LAB_BOOKING',
    repeatingGroupHint:
      'Booking B-101 lists two EquipmentIDs ("EQ-04, EQ-09") inside one row!',
    columns: [
      { name: 'BookingID', sampleValues: ['B-101', 'B-101', 'B-102'], stageTarget: 'key-1nf' },
      { name: 'BookingDate', sampleValues: ['2026-10-02', '2026-10-02', '2026-10-03'], stageTarget: 'partial-a' },
      { name: 'EquipmentID', sampleValues: ['EQ-04', 'EQ-09', 'EQ-04'], stageTarget: 'key-1nf' },
      { name: 'EquipmentName', sampleValues: ['Cisco Switch', 'Crimping Kit', 'Cisco Switch'], stageTarget: 'partial-b' },
      { name: 'LabCode', sampleValues: ['LAB-NET', 'LAB-NET', 'LAB-NET'], stageTarget: 'partial-b' },
      { name: 'LabSupervisor', sampleValues: ['En. Razak', 'En. Razak', 'En. Razak'], stageTarget: 'transitive' },
      { name: 'QtyBorrowed', sampleValues: ['2', '5', '1'], stageTarget: 'fact' },
    ],
    compositeKeyCols: ['BookingID', 'EquipmentID'],
    partialGroupAName: 'BOOKINGS',
    partialGroupACols: ['BookingID', 'BookingDate'],
    partialGroupBName: 'EQUIPMENT',
    partialGroupBCols: ['EquipmentID', 'EquipmentName', 'LabCode'],
    transitiveDeterminant: 'LabCode',
    transitiveTableName: 'LABS',
    transitiveCols: ['LabCode', 'LabSupervisor'],
    factTableName: 'BOOKING_ITEMS',
    explanation1NF:
      '1NF splits multi-valued EquipmentID cells into atomic rows keyed by (BookingID, EquipmentID).',
    explanation2NF:
      '2NF separates BookingDate (depends only on BookingID) and EquipmentName + LabCode (depend only on EquipmentID), leaving QtyBorrowed in BOOKING_ITEMS.',
    explanation3NF:
      '3NF isolates LabSupervisor because LabCode -> LabSupervisor is a transitive dependency through a non-key column.',
  },
];

// ============================================================================
// TOPIC 3.2 (Part 1): ERD in Database Development (Visual MCQ Quiz)
// ============================================================================
export const MCQ_S3_2A: McqQuiz = {
  subtopicKey: 's3_2a',
  code: '3.2a',
  title: 'Topic 3.2 ERD in Database Development',
  subtitle: 'Visual ERD Notation & Attribute Quiz · 10 Questions (100 pts)',
  instructions:
    'Inspect each Peter Chen ERD notation exhibit from Topic 3.2 and choose the accurate classification.',
  questions: [
    {
      id: 's32a-1',
      tag: 'Peter Chen Shapes',
      diagramType: 'entity-rect',
      question:
        'In a standard Peter Chen Entity-Relationship Diagram, what does a single solid rectangle represent?',
      options: [
        'A Strong Entity (an object or concept with independent existence)',
        'A Derived Attribute calculated at runtime',
        'A Relationship Verb connecting two tables',
        'A Multi-valued Attribute such as PhoneNo',
      ],
      correctIndex: 0,
      explanation:
        'In Peter Chen notation, rectangles represent Entities, diamonds represent Relationships, and ovals/ellipses represent Attributes.',
    },
    {
      id: 's32a-2',
      tag: 'Entity Classification',
      question:
        'Topic 3.2 distinguishes Physical Entities from Conceptual Entities. Which pair are examples of Conceptual Entities (abstract concepts rather than physical objects)?',
      options: [
        'Student and Lecturer',
        'Course, Registration, and Subject',
        'Room, Building, and Car',
        'Printer and Textbook',
      ],
      correctIndex: 1,
      explanation:
        'Physical entities (Person, Building, Car) have physical existence, whereas Conceptual entities (Course, Subject, Registration, Flight) represent abstract concepts or events.',
    },
    {
      id: 's32a-3',
      tag: 'Weak Entity',
      diagramType: 'weak-entity',
      question:
        'Look at the double-bordered rectangle for ROOM connected to HOUSE. Why is ROOM modeled as a Weak Entity?',
      options: [
        'Because ROOM cannot have any attributes of its own',
        'Because ROOM depends on HOUSE (HouseID) for its identification and existence',
        'Because ROOM always has a 1:1 relationship with HOUSE',
        'Because ROOM is a derived calculation from HOUSE.Area',
      ],
      correctIndex: 1,
      explanation:
        'A Weak Entity depends on an identifying Strong Entity (e.g., RoomNo alone is ambiguous across houses without HouseID) and is drawn with a double rectangle.',
    },
    {
      id: 's32a-4',
      tag: 'Composite Attribute',
      diagramType: 'composite-attr',
      question:
        'In the exhibit, StudentName branches into FirstName and LastName. What type of attribute is StudentName?',
      options: [
        'Simple (Atomic) Attribute',
        'Composite Attribute',
        'Derived Attribute',
        'Primary Key Constraint',
      ],
      correctIndex: 1,
      explanation:
        'A Composite Attribute can be subdivided into smaller independent component attributes (e.g., Name → FirstName + LastName, or Address → Street + City + Postcode).',
    },
    {
      id: 's32a-5',
      tag: 'Derived Attribute',
      diagramType: 'derived-attr',
      question:
        'Notice the dashed/dotted ellipse labeled Age linked to BirthDate. What does a dashed oval indicate in an ERD?',
      options: [
        'A Primary Key that can be NULL',
        'A Derived Attribute whose value is computed from another stored attribute',
        'A Multi-valued Attribute storing an array of values',
        'An optional Foreign Key',
      ],
      correctIndex: 1,
      explanation:
        'Derived Attributes (drawn as dashed ovals) are calculated from stored data (such as calculating Age from BirthDate and the current date).',
    },
    {
      id: 's32a-6',
      tag: 'Multi-valued Attribute',
      diagramType: 'multivalue-attr',
      question:
        'What does the double-bordered oval around PhoneNo / RArea signify in Peter Chen ERD notation?',
      options: [
        'Multi-valued Attribute (an entity instance can have multiple values for this attribute)',
        'Weak Entity Primary Key',
        'Foreign Key pointing to another entity',
        'Derived total computed from another table',
      ],
      correctIndex: 0,
      explanation:
        'A Double Oval denotes a Multi-valued Attribute—for instance, one Student or Customer can have multiple PhoneNo values.',
    },
    {
      id: 's32a-7',
      tag: 'Simple Attribute',
      question:
        'Which attribute of a STUDENT entity is a Simple (Atomic) attribute that cannot be meaningfully subdivided further?',
      options: [
        'FullAddress (Street, City, Postcode)',
        'FullName (FirstName, LastName)',
        'Gender or CreditHour',
        'EmergencyContacts (multiple phone numbers)',
      ],
      correctIndex: 2,
      explanation:
        'Simple attributes like Gender, Age, or CreditHour hold a single indivisible value and are not split into sub-attributes.',
    },
    {
      id: 's32a-8',
      tag: 'Relationship Attribute',
      diagramType: 'relationship-attr',
      question:
        'In the exhibit, Student "enrolls in" Course, and Enroll_Date is attached to the diamond. What is Enroll_Date called?',
      options: [
        'A Weak Entity',
        'A Descriptive Attribute (attribute of a Relationship)',
        'A Transitive Key',
        'A Superkey',
      ],
      correctIndex: 1,
      explanation:
        'Relationships—especially M:N relationships—can carry descriptive attributes (such as Enroll_Date or Grade) describing the interaction between entities.',
    },
    {
      id: 's32a-9',
      tag: 'Slide Diagram Analysis',
      diagramType: 'diagram-student-study-course',
      question:
        'Inspect Diagram 4 (Student — Study — Course). Which item acts as the Relationship connecting the two entities?',
      options: [
        'Student',
        'Course',
        'Study (the diamond)',
        'Stu_Id (the underlined oval)',
      ],
      correctIndex: 2,
      explanation:
        'In Diagram 4, Student and Course are Entities (rectangles), Stu_Id is the underlined Key Attribute, and Study is the Relationship diamond.',
    },
    {
      id: 's32a-10',
      tag: 'ER Modeling Process',
      question:
        'According to Topic 3.2, what is the recommended order of steps when building an ERD from a business scenario?',
      options: [
        'Write SQL INSERT statements first, then draw ovals',
        'Identify Entities → Identify Relationships → Identify Attributes & Keys → Determine Cardinality',
        'Determine Cardinality first before naming any entities',
        'Create Physical disk indexes before Conceptual design',
      ],
      correctIndex: 1,
      explanation:
        'Topic 3.2 outlines identifying Entities, then Relationships, then Attributes & Primary Keys, and finally refining Cardinality constraints.',
    },
  ],
};

// ============================================================================
// TOPIC 3.2 (Part 2): ERD Cardinality Studio (Existing Lab, 4 * 25 = 100 pts)
// ============================================================================
export const ERD_SCENARIOS: ErdScenario[] = [
  {
    id: 'erd-1',
    title: 'Department & Lecturer Assignment',
    businessRule:
      'Each academic department (e.g., JTMK) employs many lecturers, while each lecturer belongs to exactly one department.',
    entityA: {
      name: 'DEPARTMENT',
      attributes: [
        { name: 'DeptID', sample: 'JTMK', expectedRole: 'PK' },
        { name: 'DeptName', sample: 'Info Tech & Comm', expectedRole: 'none' },
        { name: 'BuildingBlock', sample: 'Blok C', expectedRole: 'none' },
      ],
    },
    entityB: {
      name: 'LECTURER',
      attributes: [
        { name: 'LecturerID', sample: 'L104', expectedRole: 'PK' },
        { name: 'LecturerName', sample: 'Pn. Nurliana', expectedRole: 'none' },
        { name: 'DeptID', sample: 'JTMK', expectedRole: 'FK' },
      ],
    },
    correctCardinality: '1:M',
    relationshipVerb: 'employs',
    verbOptions: ['employs', 'enrolls in', 'borrows'],
    mnResolutionNote: 'Direct 1:M link: Primary Key DeptID migrates to LECTURER as a Foreign Key.',
    explanation:
      'One DEPARTMENT has many LECTURERs (1:M). Therefore, DeptID (PK of DEPARTMENT) becomes the Foreign Key inside LECTURER.',
  },
  {
    id: 'erd-2',
    title: 'Student & Course Enrollment',
    businessRule:
      'A student can register for many courses in a semester, and each course can be taken by many students with a recorded grade.',
    entityA: {
      name: 'STUDENT',
      attributes: [
        { name: 'StudentID', sample: '01DDT24F1001', expectedRole: 'PK' },
        { name: 'FullName', sample: 'Amirul Hakim', expectedRole: 'none' },
        { name: 'Programme', sample: 'DDT', expectedRole: 'none' },
      ],
    },
    entityB: {
      name: 'COURSE',
      attributes: [
        { name: 'CourseCode', sample: 'DFC20283', expectedRole: 'PK' },
        { name: 'CourseName', sample: 'Database Fundamentals', expectedRole: 'none' },
        { name: 'CreditHour', sample: '3', expectedRole: 'none' },
      ],
    },
    correctCardinality: 'M:N',
    relationshipVerb: 'registers for',
    verbOptions: ['registers for', 'supervises', 'issues'],
    mnResolutionNote:
      'M:N relationships cannot be implemented directly in relational tables—resolve with an associative bridge entity ENROLLMENT (StudentID FK, CourseCode FK, Grade).',
    explanation:
      'Because one student takes many courses and one course has many students (M:N), neither table holds the other’s FK directly; an associative entity ENROLLMENT resolves it.',
  },
  {
    id: 'erd-3',
    title: 'Student & Polytechnic Smart Card',
    businessRule:
      'Every registered student is issued exactly one active Polytechnic Smart Card, and each Smart Card belongs to one unique student.',
    entityA: {
      name: 'STUDENT',
      attributes: [
        { name: 'StudentID', sample: '01DDT24F1002', expectedRole: 'PK' },
        { name: 'StudentName', sample: 'Nurul Izzah', expectedRole: 'none' },
        { name: 'Intake', sample: 'Dec 2025', expectedRole: 'none' },
      ],
    },
    entityB: {
      name: 'SMART_CARD',
      attributes: [
        { name: 'CardSerial', sample: 'SC-88219', expectedRole: 'PK' },
        { name: 'IssueDate', sample: '2026-01-12', expectedRole: 'none' },
        { name: 'StudentID', sample: '01DDT24F1002', expectedRole: 'FK' },
      ],
    },
    correctCardinality: '1:1',
    relationshipVerb: 'is issued',
    verbOptions: ['is issued', 'manufactures', 'teaches'],
    mnResolutionNote: '1:1 relationship: StudentID is placed as a unique Foreign Key inside SMART_CARD.',
    explanation:
      'Each student holds one card and each card identifies one student (1:1). Placing StudentID as FK in SMART_CARD enforces the link.',
  },
  {
    id: 'erd-4',
    title: 'Library Member & Book Loan',
    businessRule:
      'One library member may make many book loan transactions over time, while each loan receipt belongs to a single member.',
    entityA: {
      name: 'MEMBER',
      attributes: [
        { name: 'MemberID', sample: 'M-4012', expectedRole: 'PK' },
        { name: 'MemberName', sample: 'Hafizuddin', expectedRole: 'none' },
        { name: 'Email', sample: 'hafiz@puo.edu.my', expectedRole: 'none' },
      ],
    },
    entityB: {
      name: 'LOAN',
      attributes: [
        { name: 'LoanID', sample: 'LN-904', expectedRole: 'PK' },
        { name: 'LoanDate', sample: '2026-11-10', expectedRole: 'none' },
        { name: 'MemberID', sample: 'M-4012', expectedRole: 'FK' },
      ],
    },
    correctCardinality: '1:M',
    relationshipVerb: 'makes',
    verbOptions: ['makes', 'owns', 'merges'],
    mnResolutionNote: 'Direct 1:M link: MemberID (1-side PK) becomes the Foreign Key in LOAN (M-side).',
    explanation:
      'One MEMBER makes many LOANs (1:M). The Foreign Key always goes into the "Many" side table (LOAN).',
  },
];

// ============================================================================
// TOPIC 4.1: SQL Command (Live SQL Database & 6 Challenges = 100 pts max)
// ============================================================================
export const INITIAL_SQL_DATABASE: Record<string, SqlTable> = {
  STUDENTS: {
    name: 'STUDENTS',
    primaryKey: ['StudentID'],
    columns: [
      { name: 'StudentID', type: 'VARCHAR(12)' },
      { name: 'Name', type: 'VARCHAR(60)' },
      { name: 'Programme', type: 'VARCHAR(10)' },
      { name: 'Semester', type: 'INT' },
      { name: 'CGPA', type: 'DECIMAL(3,2)' },
    ],
    rows: [
      { StudentID: '01DDT24F001', Name: 'Aina Sofea', Programme: 'DDT', Semester: 2, CGPA: 3.85 },
      { StudentID: '01DDT24F002', Name: 'Danial Harith', Programme: 'DDT', Semester: 2, CGPA: 3.42 },
      { StudentID: '01DDT24F003', Name: 'Kavitha Devi', Programme: 'DDT', Semester: 4, CGPA: 3.91 },
      { StudentID: '01DNS24F004', Name: 'Faris Imran', Programme: 'DNS', Semester: 2, CGPA: 3.18 },
      { StudentID: '01DNS24F005', Name: 'Mei Ling Tan', Programme: 'DNS', Semester: 4, CGPA: 3.74 },
      { StudentID: '01DDT24F006', Name: 'Zulhilmi Azmi', Programme: 'DDT', Semester: 2, CGPA: 3.55 },
    ],
  },
  COURSES: {
    name: 'COURSES',
    primaryKey: ['CourseCode'],
    columns: [
      { name: 'CourseCode', type: 'VARCHAR(10)' },
      { name: 'CourseName', type: 'VARCHAR(60)' },
      { name: 'Credit', type: 'INT' },
      { name: 'LecturerID', type: 'VARCHAR(8)' },
    ],
    rows: [
      { CourseCode: 'DFC20283', CourseName: 'Database Fundamentals', Credit: 3, LecturerID: 'L01' },
      { CourseCode: 'DFC10103', CourseName: 'Problem Solving & Program Design', Credit: 3, LecturerID: 'L02' },
      { CourseCode: 'DFC20143', CourseName: 'Web Design Technologies', Credit: 3, LecturerID: 'L03' },
    ],
  },
  ENROLLMENTS: {
    name: 'ENROLLMENTS',
    primaryKey: ['EnrollID'],
    foreignKeys: [
      { column: 'StudentID', referencesTable: 'STUDENTS', referencesColumn: 'StudentID' },
      { column: 'CourseCode', referencesTable: 'COURSES', referencesColumn: 'CourseCode' },
    ],
    columns: [
      { name: 'EnrollID', type: 'INT' },
      { name: 'StudentID', type: 'VARCHAR(12)' },
      { name: 'CourseCode', type: 'VARCHAR(10)' },
      { name: 'Grade', type: 'VARCHAR(3)' },
    ],
    rows: [
      { EnrollID: 1, StudentID: '01DDT24F001', CourseCode: 'DFC20283', Grade: 'A' },
      { EnrollID: 2, StudentID: '01DDT24F002', CourseCode: 'DFC20283', Grade: 'B+' },
      { EnrollID: 3, StudentID: '01DDT24F003', CourseCode: 'DFC20283', Grade: 'A' },
      { EnrollID: 4, StudentID: '01DNS24F004', CourseCode: 'DFC10103', Grade: 'B' },
      { EnrollID: 5, StudentID: '01DDT24F006', CourseCode: 'DFC20283', Grade: 'B-' },
      { EnrollID: 6, StudentID: '01DNS24F005', CourseCode: 'DFC20143', Grade: 'A-' },
    ],
  },
  LECTURERS: {
    name: 'LECTURERS',
    primaryKey: ['LecturerID'],
    columns: [
      { name: 'LecturerID', type: 'VARCHAR(8)' },
      { name: 'LecturerName', type: 'VARCHAR(60)' },
      { name: 'Room', type: 'VARCHAR(12)' },
    ],
    rows: [
      { LecturerID: 'L01', LecturerName: 'Pn. Nurliana Musa', Room: 'JTMK-204' },
      { LecturerID: 'L02', LecturerName: 'En. Hafiz Rahman', Room: 'JTMK-108' },
      { LecturerID: 'L03', LecturerName: 'Pn. Salmah Aziz', Room: 'JTMK-211' },
    ],
  },
};

export const SQL_CHALLENGES: SqlChallenge[] = [
  {
    id: 'sql-1',
    title: 'High-Achieving DDT Students',
    category: 'DML',
    subtopicKey: 's4_1',
    clo: 'CLO 2',
    brief:
      'Retrieve StudentID, Name, and CGPA from STUDENTS where Programme is "DDT" and CGPA >= 3.50, sorted by CGPA highest first.',
    hint: "SELECT StudentID, Name, CGPA FROM STUDENTS WHERE Programme = 'DDT' AND CGPA >= 3.50 ORDER BY CGPA DESC;",
    starterSql: 'SELECT StudentID, Name, CGPA\nFROM STUDENTS\nWHERE ',
    tokenBank: [
      'SELECT',
      'StudentID,',
      'Name,',
      'CGPA',
      'FROM STUDENTS',
      "WHERE Programme = 'DDT'",
      'AND CGPA >= 3.50',
      'ORDER BY CGPA DESC;',
    ],
    expectedCheck: {
      type: 'select-match',
      referenceSql:
        "SELECT StudentID, Name, CGPA FROM STUDENTS WHERE Programme = 'DDT' AND CGPA >= 3.50 ORDER BY CGPA DESC",
    },
    explanation:
      'WHERE filters rows using AND for multiple conditions, while ORDER BY ... DESC sorts results from highest to lowest CGPA.',
  },
  {
    id: 'sql-2',
    title: 'Programme Headcount Summary',
    category: 'AGGREGATE',
    subtopicKey: 's4_1',
    clo: 'CLO 2',
    brief:
      'Count the number of students in each Programme from STUDENTS. Return Programme and COUNT(*) AS TotalStudents.',
    hint: 'SELECT Programme, COUNT(*) AS TotalStudents FROM STUDENTS GROUP BY Programme;',
    starterSql: 'SELECT Programme, COUNT(*) AS TotalStudents\nFROM STUDENTS\n',
    tokenBank: ['SELECT', 'Programme,', 'COUNT(*) AS TotalStudents', 'FROM STUDENTS', 'GROUP BY Programme;'],
    expectedCheck: {
      type: 'select-match',
      referenceSql: 'SELECT Programme, COUNT(*) AS TotalStudents FROM STUDENTS GROUP BY Programme',
    },
    explanation:
      'Aggregate functions like COUNT(*) collapse rows into summary counts per distinct value specified in GROUP BY.',
  },
  {
    id: 'sql-3',
    title: 'DFC20283 Grade Roster (JOIN)',
    category: 'JOIN',
    subtopicKey: 's4_1',
    clo: 'CLO 2',
    brief:
      'Join STUDENTS and ENROLLMENTS on StudentID to show Name and Grade for students enrolled in CourseCode "DFC20283", ordered by Name ASC.',
    hint: "SELECT STUDENTS.Name, ENROLLMENTS.Grade FROM STUDENTS JOIN ENROLLMENTS ON STUDENTS.StudentID = ENROLLMENTS.StudentID WHERE CourseCode = 'DFC20283' ORDER BY Name ASC;",
    starterSql: 'SELECT STUDENTS.Name, ENROLLMENTS.Grade\nFROM STUDENTS\nJOIN ENROLLMENTS ON ',
    tokenBank: [
      'STUDENTS.StudentID = ENROLLMENTS.StudentID',
      "WHERE CourseCode = 'DFC20283'",
      'ORDER BY Name ASC;',
    ],
    expectedCheck: {
      type: 'select-match',
      referenceSql:
        "SELECT STUDENTS.Name, ENROLLMENTS.Grade FROM STUDENTS JOIN ENROLLMENTS ON STUDENTS.StudentID = ENROLLMENTS.StudentID WHERE CourseCode = 'DFC20283' ORDER BY Name ASC",
    },
    explanation:
      'INNER JOIN connects two normalized tables by matching the Foreign Key (ENROLLMENTS.StudentID) with the Primary Key (STUDENTS.StudentID).',
  },
  {
    id: 'sql-4',
    title: 'Update Student Grade (DML)',
    category: 'DML',
    subtopicKey: 's4_1',
    clo: 'CLO 2',
    brief:
      'Zulhilmi Azmi (StudentID "01DDT24F006") completed his bonus lab! Update his Grade in ENROLLMENTS to "A-" where StudentID = "01DDT24F006" AND CourseCode = "DFC20283".',
    hint: "UPDATE ENROLLMENTS SET Grade = 'A-' WHERE StudentID = '01DDT24F006' AND CourseCode = 'DFC20283';",
    starterSql: "UPDATE ENROLLMENTS\nSET Grade = 'A-'\nWHERE ",
    tokenBank: [
      'UPDATE ENROLLMENTS',
      "SET Grade = 'A-'",
      "WHERE StudentID = '01DDT24F006'",
      "AND CourseCode = 'DFC20283';",
    ],
    expectedCheck: {
      type: 'row-count-change',
      expectedTableName: 'ENROLLMENTS',
      requiredKeywords: ['UPDATE', 'ENROLLMENTS', 'SET', 'WHERE'],
    },
    explanation:
      'Always include a precise WHERE clause in UPDATE statements so you modify only the intended row rather than the entire table.',
  },
  {
    id: 'sql-5',
    title: 'Create CLUBS Table (DDL)',
    category: 'DDL',
    subtopicKey: 's4_1',
    clo: 'CLO 2 & CLO 3',
    brief:
      'Create a new table named CLUBS with columns: ClubID INT PRIMARY KEY, ClubName VARCHAR(50), and AdvisorID VARCHAR(8).',
    hint: 'CREATE TABLE CLUBS (ClubID INT PRIMARY KEY, ClubName VARCHAR(50), AdvisorID VARCHAR(8));',
    starterSql: 'CREATE TABLE CLUBS (\n  ',
    tokenBank: [
      'CREATE TABLE CLUBS (',
      'ClubID INT PRIMARY KEY,',
      'ClubName VARCHAR(50),',
      'AdvisorID VARCHAR(8)',
      ');',
    ],
    expectedCheck: {
      type: 'ddl-create',
      expectedTableName: 'CLUBS',
      requiredColumns: ['ClubID', 'ClubName', 'AdvisorID'],
    },
    explanation:
      'CREATE TABLE defines schema metadata—column names, data types, and entity integrity constraints like PRIMARY KEY.',
  },
  {
    id: 'sql-6',
    title: 'Link CLUBS to LECTURERS (FK)',
    category: 'DDL',
    subtopicKey: 's4_1',
    clo: 'CLO 3',
    brief:
      'Use ALTER TABLE on CLUBS to add a FOREIGN KEY constraint on AdvisorID referencing LECTURERS(LecturerID).',
    hint: 'ALTER TABLE CLUBS ADD FOREIGN KEY (AdvisorID) REFERENCES LECTURERS(LecturerID);',
    starterSql: 'ALTER TABLE CLUBS\n',
    tokenBank: [
      'ALTER TABLE CLUBS',
      'ADD FOREIGN KEY (AdvisorID)',
      'REFERENCES LECTURERS(LecturerID);',
    ],
    expectedCheck: {
      type: 'ddl-fk',
      expectedTableName: 'CLUBS',
      requiredKeywords: ['ALTER', 'FOREIGN KEY', 'REFERENCES', 'LECTURERS'],
    },
    explanation:
      'Foreign key constraints enforce referential integrity so every AdvisorID in CLUBS must correspond to a valid LecturerID in LECTURERS.',
  },
];

// ============================================================================
// TOPIC 5.1 (Part 1): Database Transaction Management (MCQ & Concurrency Quiz)
// ============================================================================
export const MCQ_S5_1A: McqQuiz = {
  subtopicKey: 's5_1a',
  code: '5.1a',
  title: 'Topic 5.1 Database Transaction Management',
  subtitle: 'ACID, Concurrency Control & Locking Quiz · 10 Questions (100 pts)',
  instructions:
    'Analyze each transaction scenario from Topic 5 and select the accurate concurrency, ACID, or locking solution.',
  questions: [
    {
      id: 's51a-1',
      tag: 'ACID Properties',
      question:
        'A money transfer debits RM200 from Account A and crashes before crediting Account B. Which ACID property ensures the transaction is completely rolled back ("all-or-nothing")?',
      options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
      correctIndex: 0,
      explanation:
        'Atomicity requires that either all operations of a transaction are completed and committed, or none are applied.',
    },
    {
      id: 's51a-2',
      tag: 'ACID Properties',
      question:
        'Once a transaction reaches COMMIT, its updates survive any subsequent power outage or disk crash. Which ACID property guarantees this?',
      options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
      correctIndex: 3,
      explanation:
        'Durability ensures committed changes are permanently recorded in non-volatile storage via transaction logs.',
    },
    {
      id: 's51a-3',
      tag: 'TPS Classification',
      question:
        'A bank settles thousands of overnight cheque clearings at 2:00 AM without interactive user intervention. Which Transaction Processing System (TPS) type is this?',
      options: [
        'Batch Processing System',
        'Real-Time Interactive Processing',
        'Distributed Locking Engine',
        'OLAP Data Cube',
      ],
      correctIndex: 0,
      explanation:
        'Batch Processing collects transactions over time and executes them together as a scheduled batch (e.g., payroll or overnight bank clearing).',
    },
    {
      id: 's51a-4',
      tag: 'SQL Transaction Control',
      question:
        'Which SQL command permanently saves all modifications made since START TRANSACTION?',
      options: ['SAVEPOINT', 'ROLLBACK', 'COMMIT', 'CHECKPOINT'],
      correctIndex: 2,
      explanation:
        'COMMIT finalizes the transaction and makes all changes permanent, whereas ROLLBACK undoes uncommitted changes.',
    },
    {
      id: 's51a-5',
      tag: 'Concurrency Problem',
      scenarioBox:
        'T1 reads Balance = RM500 and adds RM100 (RM600). Before T1 writes, T2 reads RM500 and adds RM50 (RM550). T1 writes RM600, then T2 writes RM550 — overwriting T1’s deposit!',
      question: 'Identify this concurrency anomaly.',
      options: [
        'Lost Update Problem',
        'Uncommitted Data (Dirty Read)',
        'Inconsistent Retrieval',
        'Serializability Guarantee',
      ],
      correctIndex: 0,
      explanation:
        'A Lost Update happens when two concurrent transactions read the same initial value and one overwrites the other’s update.',
    },
    {
      id: 's51a-6',
      tag: 'Concurrency Problem',
      scenarioBox:
        'T1 updates Inventory = 90, then T2 reads Inventory = 90 to generate an invoice. Immediately after, T1 fails and executes ROLLBACK back to 100!',
      question: 'Which concurrency anomaly just occurred?',
      options: [
        'Lost Update',
        'Uncommitted Data (Dirty Read)',
        'Deadlock Starvation',
        'Two-Phase Locking Violation',
      ],
      correctIndex: 1,
      explanation:
        'Uncommitted Data (Dirty Read) occurs when T2 reads intermediate data modified by T1 before T1 commits, and T1 later rolls back.',
    },
    {
      id: 's51a-7',
      tag: 'Concurrency Problem',
      scenarioBox:
        'T1 calculates SUM(Balance) across accounts A, B, and C. After T1 reads Account A, T2 transfers RM100 from Account C to Account A and commits. T1 then reads C and gets an understated total!',
      question: 'Which concurrency anomaly does this describe?',
      options: [
        'Inconsistent Retrieval (Non-repeatable / Phantom Summary)',
        'Binary Lock Starvation',
        'Checkpoint Failure',
        'Media Failure',
      ],
      correctIndex: 0,
      explanation:
        'Inconsistent Retrieval occurs when a read-only aggregation reads some items before a concurrent update commits and other items afterward.',
    },
    {
      id: 's51a-8',
      tag: 'Lock Granularity',
      question:
        'Order the DBMS lock granularity levels from COARSEST (fewest locks, least concurrency) to FINEST (most locks, highest concurrency):',
      options: [
        'Field → Row → Page → Table → Database',
        'Database → Table → Page → Row → Field',
        'Row → Table → Database → Field → Page',
        'Page → Database → Row → Table → Field',
      ],
      correctIndex: 1,
      explanation:
        'Database-level locking is the coarsest granularity, narrowing down through Table, Page, Row (tuple), and Field (attribute).',
    },
    {
      id: 's51a-9',
      tag: 'Shared vs Exclusive Locks',
      question:
        'Why do modern DBMS engines use Shared (S) and Exclusive (X) locks instead of simple Binary (0/1) locks?',
      options: [
        'Shared locks allow multiple concurrent readers to read the same item simultaneously without blocking each other',
        'Exclusive locks allow two writers to overwrite the same row simultaneously',
        'Binary locks automatically prevent all deadlocks',
        'Shared locks disable ACID Atomicity',
      ],
      correctIndex: 0,
      explanation:
        'Multiple transactions can hold Shared (Read) locks at once, while an Exclusive (Write) lock blocks all other reads and writes.',
    },
    {
      id: 's51a-10',
      tag: 'Two-Phase Locking & Deadlock',
      question:
        'In Two-Phase Locking (2PL), what rule governs the Growing Phase and Shrinking Phase, and what risk can 2PL still introduce?',
      options: [
        'A transaction acquires locks only in the Growing Phase and releases them only in the Shrinking Phase; it still risks Deadlock (e.g. T1 waits on T2 while T2 waits on T1)',
        'A transaction releases locks before acquiring new ones; it prevents all deadlocks automatically',
        'Locks are only held during COMMIT; it causes Dirty Reads',
        'Only Table-level locks are allowed in 2PL',
      ],
      correctIndex: 0,
      explanation:
        '2PL guarantees serializability via Growing (acquire only) and Shrinking (release only) phases, though mutual circular waits can create a Deadlock resolved by aborting one victim transaction.',
    },
  ],
};

// ============================================================================
// TOPIC 5.1 (Part 2): Backup & Recovery (Crash Timeline & Fill in the Blank Lab)
// ============================================================================
export const FILL_BLANK_S5_1B: FillBlankQuiz = {
  subtopicKey: 's5_1b',
  code: '5.1b',
  title: 'Topic 5.1 Database Transaction Management (Backup & Recovery)',
  subtitle: 'Crash Timeline & Recovery Lab · 10 Prompts (100 pts)',
  instructions:
    'Inspect the Crash Recovery Timeline (T1–T5) adapted from Topic 5 Additional Notes. Determine the correct recovery concepts and whether each transaction requires NO RECOVERY, REDO, or UNDO.',
  wordBank: ['WAL', 'Transaction Log', 'Checkpoint', 'NO RECOVERY', 'REDO', 'UNDO', 'Media', 'Cold', 'Warm', 'Differential'],
  exhibitKind: 'recovery-timeline',
  questions: [
    {
      id: 's51b-1',
      sectionLabel: 'Logging & Checkpoints',
      promptBefore: 'The sequential file recording BEFORE and AFTER images plus BEGIN, COMMIT, and ABORT entries for every transaction is the ',
      promptAfter: '.',
      acceptedAnswers: ['transaction log', 'log', 'redo log'],
      displayAnswer: 'Transaction Log',
      hint: 'Two-word term: records every database modification before disk writes.',
      explanation:
        'The Transaction Log tracks transaction boundaries and before/after data values so the DBMS can UNDO or REDO work after failure.',
    },
    {
      id: 's51b-2',
      sectionLabel: 'Logging & Checkpoints',
      promptBefore: 'Under the Write-Ahead Log (',
      promptAfter: ') protocol, log records MUST be flushed to stable storage BEFORE modified data pages are written to disk.',
      acceptedAnswers: ['wal', 'write-ahead log', 'write ahead log'],
      displayAnswer: 'WAL',
      hint: 'Three-letter abbreviation for Write-Ahead Log.',
      explanation:
        'WAL guarantees recovery is always possible because the log record exists on disk before any dirty data page overwrites disk blocks.',
    },
    {
      id: 's51b-3',
      sectionLabel: 'Logging & Checkpoints',
      promptBefore: 'A ',
      promptAfter: ' periodically flushes all dirty buffer pages to disk and writes a sync marker to the log so recovery does not scan from the beginning of time.',
      acceptedAnswers: ['checkpoint'],
      displayAnswer: 'Checkpoint',
      hint: 'Look at the vertical line marked "Last Checkpoint" on the timeline.',
      explanation:
        'A Checkpoint forces modified buffers to disk and marks a recovery boundary so transactions committed earlier need no replay.',
    },
    {
      id: 's51b-4',
      sectionLabel: 'Timeline T1–T5 Analysis',
      promptBefore: 'Transaction T1 committed BEFORE the Last Checkpoint. At system failure, T1 needs ',
      promptAfter: '.',
      acceptedAnswers: ['no recovery', 'none', 'nothing'],
      displayAnswer: 'NO RECOVERY',
      hint: 'All of T1’s changes were already flushed to disk at the Last Checkpoint!',
      explanation:
        'Because T1 committed prior to the Last Checkpoint, its updates are already safely stored on disk (No Recovery required).',
    },
    {
      id: 's51b-5',
      sectionLabel: 'Timeline T1–T5 Analysis',
      promptBefore: 'Transaction T2 started before the Checkpoint and committed AFTER the Checkpoint (before System Failure). It requires ',
      promptAfter: '.',
      acceptedAnswers: ['redo', 'roll forward'],
      displayAnswer: 'REDO',
      hint: 'T2 committed, so its post-checkpoint updates must be re-applied from the log.',
      explanation:
        'Committed transactions whose writes happened after the last checkpoint (T2) must be REDOne using after-images.',
    },
    {
      id: 's51b-6',
      sectionLabel: 'Timeline T1–T5 Analysis',
      promptBefore: 'Transaction T3 started before the Checkpoint and was STILL RUNNING (uncommitted) when System Failure struck. It requires ',
      promptAfter: '.',
      acceptedAnswers: ['undo', 'rollback', 'roll back'],
      displayAnswer: 'UNDO',
      hint: 'T3 never committed, so Atomicity requires rolling back its partial writes.',
      explanation:
        'Uncommitted transactions active at the instant of crash (T3) must be UNDOne using before-images and restarted.',
    },
    {
      id: 's51b-7',
      sectionLabel: 'Timeline T1–T5 Analysis',
      promptBefore: 'Transaction T4 started AFTER the Checkpoint and COMMITTED before System Failure. Recovery action for T4 is ',
      promptAfter: '.',
      acceptedAnswers: ['redo', 'roll forward'],
      displayAnswer: 'REDO',
      hint: 'T4 committed after the checkpoint, just before the crash.',
      explanation:
        'T4 committed after the checkpoint so its committed durability must be guaranteed by REDOing its log entries.',
    },
    {
      id: 's51b-8',
      sectionLabel: 'Timeline T1–T5 Analysis',
      promptBefore: 'Transaction T5 started AFTER the Checkpoint and was still active (uncommitted) at System Failure. Recovery action for T5 is ',
      promptAfter: '.',
      acceptedAnswers: ['undo', 'rollback', 'roll back'],
      displayAnswer: 'UNDO',
      hint: 'Uncommitted work at crash time must always be undone.',
      explanation:
        'T5 never reached COMMIT before the crash, so its partial updates are rolled back via UNDO.',
    },
    {
      id: 's51b-9',
      sectionLabel: 'Backup & Failure Types',
      promptBefore: 'Hard disk head crashes or corrupted storage sectors that destroy the physical database files are classified as ',
      promptAfter: ' Failure.',
      acceptedAnswers: ['media', 'media failure'],
      displayAnswer: 'Media',
      hint: 'Requires restoring from a physical Database Backup + Transaction Log.',
      explanation:
        'Media Failure damages disk hardware or storage files, requiring restoration from a Database Backup followed by replaying the log.',
    },
    {
      id: 's51b-10',
      sectionLabel: 'Backup & Failure Types',
      promptBefore: 'A ',
      promptAfter: ' backup backs up the database while it is shut down / offline, whereas a Hot backup runs while the database remains online.',
      acceptedAnswers: ['cold', 'cold backup', 'offline'],
      displayAnswer: 'Cold',
      hint: 'Opposite of a Hot backup.',
      explanation:
        'Cold backups occur with the DBMS offline for guaranteed consistency; Hot backups occur online using transaction logs.',
    },
  ],
};

// ============================================================================
// BLITZ ARENA REVIEW DECK (Practice / Warm-up across all 5 Topics)
// ============================================================================
export const BLITZ_QUESTIONS: BlitzQuestion[] = [
  {
    id: 'bz-1',
    topic: 'DBMS',
    question: 'Which problem happens when the same student address is stored in 3 files and only 1 is updated?',
    options: ['Data Inconsistency', 'Data Independence', 'Referential Integrity', 'Query Optimization'],
    correctIndex: 0,
    explanation: 'Duplicate copies that disagree produce data inconsistency.',
  },
  {
    id: 'bz-2',
    topic: 'DBMS',
    question: 'Which Three-Schema level describes how data is physically stored on disk with indexes?',
    options: ['External Level', 'Conceptual Level', 'Internal Level', 'Application Tier'],
    correctIndex: 2,
    explanation: 'The Internal Schema defines physical storage structures and access paths.',
  },
  {
    id: 'bz-3',
    topic: 'Rel. Algebra',
    question: 'In Relational Algebra, which operator extracts specific columns from a relation?',
    options: ['Selection (σ)', 'Projection (π)', 'Cartesian Product (×)', 'Set Difference (−)'],
    correctIndex: 1,
    explanation: 'Projection (π) picks vertical columns from a relation.',
  },
  {
    id: 'bz-4',
    topic: 'Rel. Algebra',
    question: 'What is the "Degree" of a Customer table with 6 columns and 9 rows?',
    options: ['9', '6', '15', '54'],
    correctIndex: 1,
    explanation: 'Degree = number of attributes (columns) = 6; Cardinality = number of tuples (rows) = 9.',
  },
  {
    id: 'bz-5',
    topic: 'ERD',
    question: 'In Peter Chen ERD notation, what does a double-bordered oval represent?',
    options: ['Derived Attribute', 'Composite Attribute', 'Multi-valued Attribute', 'Weak Entity'],
    correctIndex: 2,
    explanation: 'A double oval denotes a multi-valued attribute (e.g., PhoneNo).',
  },
  {
    id: 'bz-6',
    topic: 'ERD',
    question: 'How is a Many-to-Many (M:N) relationship implemented in a relational database?',
    options: [
      'Duplicate columns in one table',
      'Create an associative (bridge) table with both PKs as FKs',
      'Delete one of the entities',
      'Use a 1:1 relationship instead',
    ],
    correctIndex: 1,
    explanation: 'An associative entity converts M:N into two 1:M relationships.',
  },
  {
    id: 'bz-7',
    topic: 'Normalization',
    question: 'Which dependency must be eliminated to achieve Second Normal Form (2NF)?',
    options: ['Transitive dependency', 'Partial dependency', 'Multi-valued dependency', 'Cyclic dependency'],
    correctIndex: 1,
    explanation: '2NF removes partial dependencies where a non-key attribute depends on only part of a composite PK.',
  },
  {
    id: 'bz-8',
    topic: 'Normalization',
    question: 'In 3NF, if CourseCode -> LecturerID and LecturerID -> LecturerRoom, what dependency is CourseCode -> LecturerRoom?',
    options: ['Partial dependency', 'Transitive dependency', 'Atomic dependency', 'Candidate dependency'],
    correctIndex: 1,
    explanation: 'A non-key attribute determining another non-key attribute is a transitive dependency.',
  },
  {
    id: 'bz-9',
    topic: 'SQL',
    question: 'Which SQL subset includes CREATE TABLE, ALTER TABLE, and DROP TABLE?',
    options: ['DML', 'DDL', 'DCL', 'TCL'],
    correctIndex: 1,
    explanation: 'Data Definition Language (DDL) defines and alters database structures.',
  },
  {
    id: 'bz-10',
    topic: 'SQL',
    question: 'Which clause filters grouped rows AFTER GROUP BY is computed?',
    options: ['WHERE', 'ORDER BY', 'HAVING', 'DISTINCT'],
    correctIndex: 2,
    explanation: 'WHERE filters individual rows before grouping; HAVING filters groups after aggregation.',
  },
  {
    id: 'bz-11',
    topic: 'Transactions',
    question: 'Two concurrent clerks overwrite each other’s balance update because neither waits for a lock. Which anomaly is this?',
    options: ['Lost Update', 'Inconsistent Retrieval', 'Checkpoint Sync', 'Write-Ahead Log'],
    correctIndex: 0,
    explanation: 'A Lost Update occurs when two transactions read the same value and the second write overwrites the first.',
  },
  {
    id: 'bz-12',
    topic: 'Transactions',
    question: 'After a crash, a transaction that started BEFORE the checkpoint and COMMITTED after the checkpoint needs:',
    options: ['NO RECOVERY', 'UNDO', 'REDO', 'DROP TABLE'],
    correctIndex: 2,
    explanation: 'Committed transactions completed after the last checkpoint are re-applied via REDO.',
  },
];

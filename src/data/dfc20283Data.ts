import {
  BlitzQuestion,
  CrosswordPuzzleConfig,
  DbmsTwoRoundConfig,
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
    format: 'crossword',
    formatLabel: 'Crossword Puzzle',
    maxPoints: 100,
    summary:
      'Solve the Concept of Database crossword covering Data, Information, Sharing, Security, Backup, Integrity, Efficiency, and Usability.',
    estimatedMinutes: 6,
  },
  s1_2: {
    key: 's1_2',
    code: '1.2',
    shortLabel: '1.2 DBMS',
    title: 'Topic 1.2 DBMS Concept',
    topicId: 'topic-1',
    topicTitle: 'Topic 1 · Fundamentals of DBMS',
    format: 'triage',
    formatLabel: 'Blanks + Matching',
    maxPoints: 100,
    summary:
      'Complete Round 1 (Fill in the Blanks) and Round 2 (Drag & Drop Term Matching) covering DBMS fundamentals, file pitfalls, and architectures.',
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
      'Classify the 6 relation properties, Candidate/Primary/Composite/Foreign keys, Integrity Rules, and Referential Integrity enforcement.',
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
      'Write and evaluate Relational Algebra expressions using σ, π, ∪, ∩, −, ×, and ⋈ against Sailors S1/S2 & Reserves R1.',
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
      'Identify Weak Entities, Weak Relationships, Composite, Derived, Multi-valued, and Relationship attributes from Topic 3.2 diagrams.',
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
      'Assign PK/FK roles, configure Crow’s Foot cardinality (1:1, 1:M, M:N), and select relationship verbs for database business rules.',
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
      'Diagnose ACID properties, TPS types, Lost Update vs. Uncommitted Data vs. Inconsistent Retrieval, Lock Granularity, 2PL, and Deadlocks.',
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
      'Apply Transaction Logs, Write-Ahead Log rule, Checkpoints, Backwards/Forwards (UNDO/REDO) recovery across T1–T5, and Media failure backups.',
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
// TOPIC 1.1: Concept of Database (Crossword Puzzle)
// ============================================================================
export const CROSSWORD_S1_1: CrosswordPuzzleConfig = {
  subtopicKey: 's1_1',
  code: '1.1',
  title: 'Topic 1.1 Concept of Database',
  subtitle: 'Crossword Puzzle · 10 Clues (100 pts)',
  instructions:
    'Click any square or clue to type your answer. Click an intersecting square twice to toggle between Across and Down. Each solved clue earns 10 points.',
  rows: 14,
  cols: 13,
  clues: [
    {
      id: 's11-3a',
      number: 3,
      direction: 'across',
      answer: 'INFORMATION',
      row: 1,
      col: 0,
      clue: 'Processed and organized data that can be used to make decisions.',
      explanation:
        'Information is raw data processed and organized into a form useful for decision making.',
    },
    {
      id: 's11-4a',
      number: 4,
      direction: 'across',
      answer: 'DATA',
      row: 3,
      col: 5,
      clue: 'A raw fact or value.',
      explanation:
        'Data are unprocessed raw facts or values about an object, person, event, or entity.',
    },
    {
      id: 's11-5a',
      number: 5,
      direction: 'across',
      answer: 'ACCESS',
      row: 5,
      col: 6,
      clue: 'Better _____ to data is a benefit of databases.',
      explanation:
        'Centralized databases provide faster, better, and controlled access to data across authorized users.',
    },
    {
      id: 's11-6a',
      number: 6,
      direction: 'across',
      answer: 'SECURITY',
      row: 7,
      col: 5,
      clue: 'Protection of data from unauthorized use; data _____.',
      explanation:
        'Data security ensures only authorized users can view or modify protected records.',
    },
    {
      id: 's11-7a',
      number: 7,
      direction: 'across',
      answer: 'BACKUP',
      row: 9,
      col: 4,
      clue: 'A saved copy of data that supports recovery.',
      explanation:
        'Databases provide backup and recovery mechanisms to restore lost or damaged data.',
    },
    {
      id: 's11-8a',
      number: 8,
      direction: 'across',
      answer: 'USABILITY',
      row: 11,
      col: 1,
      clue: 'Property that makes data usable in ways matching user needs.',
      explanation:
        'Usability (ease of use) ensures data can be accessed and manipulated in ways matching user requirements.',
    },
    {
      id: 's11-1d',
      number: 1,
      direction: 'down',
      answer: 'EFFICIENCY',
      row: 0,
      col: 2,
      clue: 'Property that avoids unduly long response times.',
      explanation:
        'Efficiency ensures users do not experience unduly long response times when accessing data.',
    },
    {
      id: 's11-2d',
      number: 2,
      direction: 'down',
      answer: 'DATABASE',
      row: 0,
      col: 6,
      clue: 'A collection of related data shared to meet information needs.',
      explanation:
        'A database is a shared collection of logically related data meeting an organization’s information needs.',
    },
    {
      id: 's11-3d',
      number: 3,
      direction: 'down',
      answer: 'INTEGRITY',
      row: 1,
      col: 0,
      clue: 'Property ensuring data is correct and consistent.',
      explanation:
        'Integrity ensures stored data is both consistent (no contradictions) and correct (valid values).',
    },
    {
      id: 's11-6d',
      number: 6,
      direction: 'down',
      answer: 'SHARING',
      row: 7,
      col: 5,
      clue: 'Using related data among different users; data _____.',
      explanation:
        'Data sharing allows multiple authorized users and departments to access the same centralized data.',
    },
  ],
};

// ============================================================================
// TOPIC 1.2: DBMS Concept (2 Rounds: Fill in the Blanks + Drag & Drop Matching)
// ============================================================================
export const DBMS_S1_2_CONFIG: DbmsTwoRoundConfig = {
  subtopicKey: 's1_2',
  code: '1.2',
  title: 'Topic 1.2 DBMS Concept',
  subtitle: '2-Round Activity · Fill in the Blanks & Drag-and-Drop Matching (100 pts)',
  wordBank: [
    'DBMS',
    'backup',
    'centralized',
    'database',
    'distributed',
    'flexibility',
    'inconsistency',
    'interface',
    'isolation',
    'protect',
    'recovery',
    'redundancy',
    'retrieve',
  ],
  round1Questions: [
    {
      id: 's12-r1-q1',
      promptBefore: '1. A software system that defines, creates, and maintains databases is a ______.',
      promptAfter: '',
      acceptedAnswers: ['DBMS', 'database management system'],
      displayAnswer: 'DBMS',
      hint: 'Four-letter acronym for Database Management System.',
      explanation:
        'A DBMS (Database Management System) is the software system used to define, create, maintain, and control access to databases.',
    },
    {
      id: 's12-r1-q2',
      promptBefore: '2. A DBMS provides an ______ between a database and its users.',
      promptAfter: '',
      acceptedAnswers: ['interface'],
      displayAnswer: 'interface',
      hint: 'Users and application programs interact through this boundary.',
      explanation:
        'A DBMS acts as an interface between the stored database and end users or application programs.',
    },
    {
      id: 's12-r1-q3',
      promptBefore: '3. The container that stores data is a ______.',
      promptAfter: '',
      acceptedAnswers: ['database'],
      displayAnswer: 'database',
      hint: 'Structured collection of related data.',
      explanation:
        'A database is the shared collection/container that holds interrelated data.',
    },
    {
      id: 's12-r1-q4',
      promptBefore: '4. A DBMS can store, modify, ______, and protect data.',
      promptAfter: '',
      acceptedAnswers: ['retrieve'],
      displayAnswer: 'retrieve',
      hint: 'Fetching or querying stored records.',
      explanation:
        'Core DBMS operations allow users to store, modify, retrieve (query), and protect data.',
    },
    {
      id: 's12-r1-q5',
      promptBefore: '5. A DBMS helps retrieve and ______ data.',
      promptAfter: '',
      acceptedAnswers: ['protect'],
      displayAnswer: 'protect',
      hint: 'Safeguarding data from unauthorized access or loss.',
      explanation:
        'A DBMS enforces security and integrity rules to protect stored data while enabling fast retrieval.',
    },
    {
      id: 's12-r1-q6',
      promptBefore: '6. Repeated data in separate files is data ______.',
      promptAfter: '',
      acceptedAnswers: ['redundancy'],
      displayAnswer: 'redundancy',
      hint: 'Duplication across multiple file systems.',
      explanation:
        'Data redundancy occurs in traditional file-based systems when multiple departments store duplicate copies of the same data.',
    },
    {
      id: 's12-r1-q7',
      promptBefore: '7. Departments updating copies differently can cause data ______.',
      promptAfter: '',
      acceptedAnswers: ['inconsistency'],
      displayAnswer: 'inconsistency',
      hint: 'Copies no longer match one another.',
      explanation:
        'Data inconsistency happens when duplicate copies are updated in one department file but left stale in another.',
    },
    {
      id: 's12-r1-q8',
      promptBefore: '8. Files serving only a specific purpose can cause data ______.',
      promptAfter: '',
      acceptedAnswers: ['isolation'],
      displayAnswer: 'isolation',
      hint: 'Data is trapped in separate, incompatible silos.',
      explanation:
        'Data isolation means data scattered across separate single-purpose files is hard to combine into unified reports.',
    },
    {
      id: 's12-r1-q9',
      promptBefore: '9. A DBMS provides ______ and recovery when data is lost.',
      promptAfter: '',
      acceptedAnswers: ['backup'],
      displayAnswer: 'backup',
      hint: 'Creating restorable copies before failures occur.',
      explanation:
        'Backup and recovery subsystems restore a database to a consistent state after hardware or software failures.',
    },
    {
      id: 's12-r1-q10',
      promptBefore: '10. One logical database spread across multiple locations has a ______ architecture.',
      promptAfter: '',
      acceptedAnswers: ['distributed'],
      displayAnswer: 'distributed',
      hint: 'Opposite of centralized.',
      explanation:
        'In a distributed DBMS architecture, a single logical database is physically stored across multiple networked locations.',
    },
  ],
  round2Pairs: [
    {
      id: 'pair-dbms',
      term: 'DBMS',
      description: 'Software that manages a database and provides controlled access.',
      explanation: 'A DBMS manages storage, queries, concurrency, and controlled user access.',
    },
    {
      id: 'pair-database',
      term: 'Database',
      description: 'A container that stores data.',
      explanation: 'The database itself is the structured container holding related records.',
    },
    {
      id: 'pair-redundancy',
      term: 'Redundancy',
      description: 'Separate departments keep copies of the same data.',
      explanation: 'File-based systems often duplicate records across separate departmental files.',
    },
    {
      id: 'pair-inconsistency',
      term: 'Inconsistency',
      description: 'Departments update the same data differently.',
      explanation: 'When copies diverge after partial updates, data becomes inconsistent.',
    },
    {
      id: 'pair-isolation',
      term: 'Isolation',
      description: 'A file organization serves only a specific purpose.',
      explanation: 'Single-purpose files isolate data and complicate cross-department reporting.',
    },
    {
      id: 'pair-backup',
      term: 'Backup and recovery',
      description: 'A DBMS service for responding when data is lost.',
      explanation: 'Backup and recovery protect against crashes and restore lost records.',
    },
    {
      id: 'pair-centralized',
      term: 'Centralized architecture',
      description: 'All data is at one computer or site, accessible to multiple users.',
      explanation: 'A centralized architecture stores the entire database at a single physical site.',
    },
    {
      id: 'pair-distributed',
      term: 'Distributed architecture',
      description: 'One logical database is physically spread across multiple locations.',
      explanation: 'A distributed architecture spreads one logical database across multiple sites.',
    },
  ],
  round2DescriptionOrder: [
    'pair-redundancy',
    'pair-distributed',
    'pair-dbms',
    'pair-backup',
    'pair-inconsistency',
    'pair-database',
    'pair-centralized',
    'pair-isolation',
  ],
};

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
// TOPIC 2.1 (Part 1): Relational Database Concept — Slide 26–27 Crossword Puzzle
// ============================================================================
export const CROSSWORD_S2_1A: CrosswordPuzzleConfig = {
  subtopicKey: 's2_1a',
  code: '2.1a',
  title: 'Topic 2.1 Relational Database Concept (Part 1)',
  subtitle: 'Interactive Crossword Puzzle · Figure 1 Customer Relation (100 pts)',
  instructions:
    'Inspect Figure 1 (Customer) from Topic 2.1 Slide 26–27 and complete all 10 interlocking Across and Down clues. Click any grid cell or clue to type letters.',
  rows: 15,
  cols: 15,
  exhibitTable: {
    title: 'Figure 1 · Relation: Customer',
    caption: 'Topic 2.1 Slide 26 Reference Table · Attributes = 6 · Tuples = 9',
    columns: ['CustID', 'FirstName', 'LastName', 'Address', 'City', 'Age'],
    rows: [
      ['A01', 'Mickey', 'Mouse', '123 Fantasy Way', 'Anaheim', 73],
      ['A02', 'Bat', 'Man', '321 Cavern Ave', 'Gotham', 54],
      ['A03', 'Wonder', 'Woman', '987 Truth Way', 'Paradise', 36],
      ['A04', 'Donald', 'Duck', '111 Quack Street', 'Mallard', 37],
      ['A05', 'Bugs', 'Bunny', '444 Carrot Street', 'Rascall', 28],
      ['A06', 'Wiley', 'Cayote', '999 Acme Way', 'Canyon', 52],
      ['A07', 'Cat', 'woman', '12 Purrrfect Street', 'hairball', 69],
      ['A08', 'Tweety', 'Bird', '767 High Age', 'Itotlaw', 48],
      ['A09', 'Tazmanian', 'Devil', '899 Dark Road', 'Rascall', 33],
    ],
  },
  clues: [
    {
      id: 'cw-1d',
      number: 1,
      direction: 'down',
      answer: 'FIRSTNAME',
      row: 0,
      col: 11,
      clue: 'Is one of the examples of an attribute listed in Figure 1.',
      explanation: 'FirstName is one of the 6 attributes (columns) in the Customer relation.',
    },
    {
      id: 'cw-2d',
      number: 2,
      direction: 'down',
      answer: 'UNIQUE',
      row: 6,
      col: 2,
      clue: 'The primary key exists to allow a _________ identifier between data.',
      explanation: 'A Primary Key guarantees a unique identifier (e.g., CustID) for each tuple.',
    },
    {
      id: 'cw-3a',
      number: 3,
      direction: 'across',
      answer: 'NINE',
      row: 7,
      col: 0,
      clue: 'There is ______ cardinality for Figure 1 (number of rows A01–A09 spelled out).',
      explanation: 'Figure 1 has 9 customer rows (cardinality = 9).',
    },
    {
      id: 'cw-4a',
      number: 4,
      direction: 'across',
      answer: 'DEGREE',
      row: 8,
      col: 6,
      clue: 'The number of columns in one relation is known as ______?',
      explanation: 'Degree is the number of attributes/columns in a relation (6 for Customer).',
    },
    {
      id: 'cw-4d',
      number: 4,
      direction: 'down',
      answer: 'DOMAIN',
      row: 8,
      col: 6,
      clue: 'Is simply a data type to define a pool of specific attribute values in a relation.',
      explanation: 'A Domain defines the permitted pool/data type of values for an attribute.',
    },
    {
      id: 'cw-5a',
      number: 5,
      direction: 'across',
      answer: 'CUSTOMER',
      row: 10,
      col: 1,
      clue: 'The relation name for Figure 1.',
      explanation: 'The table in Figure 1 models the Customer relation.',
    },
    {
      id: 'cw-6d',
      number: 6,
      direction: 'down',
      answer: 'TUPLE',
      row: 10,
      col: 4,
      clue: '________________ is a row of record in a relation.',
      explanation: 'Each row of a relation is formally called a tuple.',
    },
    {
      id: 'cw-7a',
      number: 7,
      direction: 'across',
      answer: 'RELATION',
      row: 4,
      col: 7,
      clue: 'In Codd’s model, a table of records (not a linkage between records) is called a ________.',
      explanation: 'A relational table is formally known as a relation (a table of records).',
    },
    {
      id: 'cw-8d',
      number: 8,
      direction: 'down',
      answer: 'COLUMN',
      row: 3,
      col: 13,
      clue: 'Each attribute of a relation appears vertically as a ______.',
      explanation: 'Attributes are represented vertically as columns in a relational table.',
    },
    {
      id: 'cw-9a',
      number: 9,
      direction: 'across',
      answer: 'TABLE',
      row: 14,
      col: 0,
      clue: 'In a relational database, every relation is stored as a two-dimensional _____.',
      explanation: 'Relational databases organize data into two-dimensional tables of rows and columns.',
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
  subtitle: 'Drag & Drop · Properties, Keys & Integrity Rules (100 pts)',
  instructions:
    'Sort all 10 relational concepts from Topic 2.1 Part 2 into the correct category: 6 Properties of a Relation, 4 Types of Relation Keys, Integrity Rules, or Referential Integrity Enforcement.',
  buckets: [
    {
      id: 'table-props',
      label: '6 Properties of a Relation',
      hint: 'Atomic values, same-kind columns, unique column names, unique rows, order-insignificant',
    },
    {
      id: 'relation-keys',
      label: '4 Types of Relation Keys',
      hint: 'Candidate Key, Primary Key, Composite Key, Foreign Key',
    },
    {
      id: 'entity-integrity',
      label: 'Integrity Rules (Entity & Referential)',
      hint: 'Primary Key must not be NULL; Foreign Key must match parent PK or be NULL',
    },
    {
      id: 'ref-integrity',
      label: 'Referential Integrity Enforcement',
      hint: 'Restriction, Cascading, Nullification, Default value',
    },
  ],
  items: [
    {
      id: 's21b-1',
      text: 'Values are atomic, column values are of the same kind, and each column has a unique name',
      detail: 'Properties 1, 2 & 6 of a valid relational table',
      correctBucketId: 'table-props',
      explanation:
        'A relational table requires atomic cell values, uniform column data types, and distinct column names.',
    },
    {
      id: 's21b-2',
      text: 'Each row is unique, and both sequence of columns and sequence of rows are insignificant',
      detail: 'Properties 3, 4 & 5 of a valid relational table',
      correctBucketId: 'table-props',
      explanation:
        'No two tuples may be identical, and neither row ordering nor column ordering alters the relation.',
    },
    {
      id: 's21b-3',
      text: 'Candidate Key: An attribute (or minimal set) that can uniquely identify every row in a table',
      detail: 'Eligible unique identifiers before one is chosen as the Primary Key',
      correctBucketId: 'relation-keys',
      explanation:
        'A Candidate Key uniquely identifies rows; from the candidate keys, one is selected as the Primary Key.',
    },
    {
      id: 's21b-4',
      text: 'Composite Key: Combining two or more attributes (e.g. StudentID + CourseCode) to form a unique key',
      detail: 'Used when no single attribute alone uniquely identifies each tuple',
      correctBucketId: 'relation-keys',
      explanation:
        'A Composite Key combines multiple attributes together to uniquely identify each row.',
    },
    {
      id: 's21b-5',
      text: 'Primary Key & Foreign Key: Chosen unique row identifier, and a matching column linking two tables',
      detail: 'Primary Key identifies rows; Foreign Key links a child table to a parent table',
      correctBucketId: 'relation-keys',
      explanation:
        'The Primary Key uniquely identifies each record, while a Foreign Key links to a Primary Key in another table.',
    },
    {
      id: 's21b-6',
      text: 'Entity Integrity: No Primary Key attribute value in a relation may ever be NULL',
      detail: 'Guarantees every tuple in a table has a non-null unique identity',
      correctBucketId: 'entity-integrity',
      explanation:
        'Entity Integrity requires that Primary Key values cannot be NULL so every entity instance stays identifiable.',
    },
    {
      id: 's21b-7',
      text: 'Referential Integrity: A Foreign Key value must match a parent Primary Key value or be wholly NULL',
      detail: 'Maintains valid cross-table links and prevents orphan child records',
      correctBucketId: 'entity-integrity',
      explanation:
        'Referential Integrity states that a Foreign Key must either reference an existing Primary Key in the parent table or be NULL.',
    },
    {
      id: 's21b-8',
      text: 'Restriction: Prohibit deleting or updating a parent row while matching child rows exist',
      detail: 'Enforcement option 1 — blocks unsafe parent modification',
      correctBucketId: 'ref-integrity',
      explanation:
        'Restriction stops deletion or update of a parent key if dependent child Foreign Keys still reference it.',
    },
    {
      id: 's21b-9',
      text: 'Cascading: Propagate a parent delete or key update automatically to all matching child rows',
      detail: 'Enforcement option 3 — deletes/updates ripple down to dependent rows',
      correctBucketId: 'ref-integrity',
      explanation:
        'Cascading automatically propagates the deletion or Primary Key update of a parent row to matching child records.',
    },
    {
      id: 's21b-10',
      text: 'Nullification & Default Value: Set child Foreign Key to NULL or a preset default when parent row is deleted',
      detail: 'Enforcement options 2 & 4 — keeps child rows while clearing broken links',
      correctBucketId: 'ref-integrity',
      explanation:
        'Nullification sets child Foreign Keys to NULL (if allowed), whereas Default Value assigns a valid default parent key.',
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
    'Study the Sailors (S1, S2) and Reserves (R1) relations from Topic 2.2 In-Class Activity 1. Complete each Relational Algebra expression or evaluate its exact output.',
  wordBank: ['σ', 'π', '∪', '∩', '−', '×', '⋈', 'sid', '2', 'Left'],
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
        ['NULL', 105, '05/01/97'],
      ],
    },
  ],
  questions: [
    {
      id: 's22-1',
      sectionLabel: 'Selection & Projection (σ, π)',
      promptBefore: 'To filter rows (horizontal subset) of S2 where rating > 8, write the Selection operator symbol: ',
      promptAfter: '_{rating > 8}(S2)',
      acceptedAnswers: ['σ', 'sigma', 'select'],
      displayAnswer: 'σ',
      hint: 'Greek letter sigma (σ) denotes Selection (selects a subset of rows).',
      explanation:
        'Selection (σ) extracts tuples from a relation that satisfy a selection condition (e.g., σ_{rating > 8}(S2) returns Yuppy and Rusty).',
    },
    {
      id: 's22-2',
      sectionLabel: 'Selection & Projection (σ, π)',
      promptBefore: 'To extract only columns sname and rating (vertical subset) from S1, write the Projection symbol: ',
      promptAfter: '_{sname, rating}(S1)',
      acceptedAnswers: ['π', 'pi', 'project'],
      displayAnswer: 'π',
      hint: 'Greek letter pi (π) denotes Projection (deletes attributes not in the projection list).',
      explanation:
        'Projection (π) keeps only the listed attributes and eliminates any resulting duplicate tuples.',
    },
    {
      id: 's22-3',
      sectionLabel: 'Evaluate Selection Output',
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
      hint: 'Union combines tuples from two union-compatible relations without duplicates.',
      explanation:
        'Union (∪) combines rows from S1 and S2 into one relation of 5 unique sailors.',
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
        'Set Difference (S1 − S2) keeps tuples in S1 that do not appear in S2, leaving only sid 22 Dustin.',
    },
    {
      id: 's22-7',
      sectionLabel: 'Cross Product & Join',
      promptBefore: 'The Cross Product operator S1 ',
      promptAfter: ' R1 pairs every row of S1 (3 rows) with every row of R1 (3 rows), producing 9 rows.',
      acceptedAnswers: ['×', 'x', 'cross', 'cartesian'],
      displayAnswer: '×',
      hint: 'Cross-product symbol (×).',
      explanation:
        'Cross Product (×) combines every tuple of the first relation with every tuple of the second (3 × 3 = 9 rows).',
    },
    {
      id: 's22-8',
      sectionLabel: 'Cross Product & Join',
      promptBefore: 'Natural Join S1 ',
      promptAfter: ' R1 automatically matches rows where the common attribute sid is equal.',
      acceptedAnswers: ['⋈', 'join', 'natural join'],
      displayAnswer: '⋈',
      hint: 'Bowtie symbol (⋈) for Join / Natural Join.',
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
      sectionLabel: 'Outer Join Subtypes',
      promptBefore: 'Which Outer Join variant preserves ALL tuples from S1 (including Lubber 31 with NULL bid/day) while omitting unmatched NULL row 105 from R1? ',
      promptAfter: ' Outer Join.',
      acceptedAnswers: ['left', 'left outer'],
      displayAnswer: 'Left',
      hint: 'Topic 2.2 covers Left, Right, and Full Outer Joins.',
      explanation:
        'A Left Outer Join preserves every row from the left relation (S1) and pads unmatched right columns with NULL, whereas Right Outer Join preserves unmatched R1 rows like bid 105.',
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
      'Topic 3.1 teaches reducing data redundancy and avoiding Modification (Update), Insert, and Delete anomalies. Normalize this student grade sheet from UNF → 1NF → 2NF → 3NF.',
    unnormalizedTableName: 'UNF_STUDENT_GRADE',
    repeatingGroupHint:
      'Student 01DDT24F01 had repeating courses ("DFC20283, DFC10103") flattened into separate rows—select the 1NF composite key.',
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
      '1NF removes repeating groups so every cell holds a single atomic value and every row is uniquely identified by the composite primary key (StudentID, CourseCode).',
    explanation2NF:
      '2NF eliminates partial dependencies: StudentID → StudentName belongs in STUDENTS, CourseCode → (CourseTitle, LecturerID) belongs in COURSES, and (StudentID, CourseCode) → Grade stays in ENROLLMENTS.',
    explanation3NF:
      '3NF eliminates transitive dependencies: CourseCode → LecturerID → LecturerRoom means LecturerRoom depends on non-key determinant LecturerID, so move it into LECTURERS to prevent update/delete anomalies.',
  },
  {
    id: 'norm-2',
    title: 'Campus Lab Equipment Booking',
    context:
      'Apply Functional Dependencies to eliminate partial and transitive dependencies in the lab equipment booking sheet so insertions, updates, and deletions remain anomaly-free.',
    unnormalizedTableName: 'UNF_LAB_BOOKING',
    repeatingGroupHint:
      'Booking B-101 had repeating EquipmentIDs ("EQ-04, EQ-09") flattened into rows—identify the 1NF composite key.',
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
      '2NF separates BookingID → BookingDate and EquipmentID → (EquipmentName, LabCode), leaving (BookingID, EquipmentID) → QtyBorrowed in BOOKING_ITEMS.',
    explanation3NF:
      '3NF isolates LabSupervisor because EquipmentID → LabCode → LabSupervisor is a transitive dependency through a non-key attribute.',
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
    'Inspect each Peter Chen ERD notation exhibit from Topic 3.2 slides and choose the accurate classification.',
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
        'A Multi-valued Attribute such as RArea',
      ],
      correctIndex: 0,
      explanation:
        'In Peter Chen notation, rectangles represent Entities, diamonds represent Relationships, and ovals/ellipses represent Attributes.',
    },
    {
      id: 's32a-2',
      tag: 'Entity Classification',
      question:
        'Topic 3.2 Slide 8 distinguishes Physical Existence entities (Person, Car, House, Employees) from Conceptual Existence entities. Which list shows ONLY Conceptual Existence entities?',
      options: [
        'House, Car, and Employee',
        'Job, Course, and Event',
        'Person, Building, and Car',
        'House and Room',
      ],
      correctIndex: 1,
      explanation:
        'Physical entities (Person, Car, House, Employees) have physical existence, whereas Conceptual entities (Job, Course, Event) represent abstract concepts.',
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
        'Because ROOM is a derived calculation from HOUSE',
      ],
      correctIndex: 1,
      explanation:
        'A Weak Entity depends on an identifying Strong Entity (e.g., RoomNo alone cannot identify a room without HouseID) and is drawn with a double rectangle.',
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
        'A Composite Attribute can be divided into smaller independent component attributes (e.g., Name → FirstName + LastName, or Address → Street + City + State + PostalCode).',
    },
    {
      id: 's32a-5',
      tag: 'Derived Attribute',
      diagramType: 'derived-attr',
      question:
        'Notice the dashed ellipse labeled Age linked beside BirthDate. What does a dashed oval indicate in an ERD?',
      options: [
        'A Primary Key that can be NULL',
        'A Derived Attribute whose value is calculated from another stored attribute',
        'A Multi-valued Attribute storing a list of values',
        'An optional Foreign Key',
      ],
      correctIndex: 1,
      explanation:
        'Derived Attributes (drawn as dashed ovals) are computed from stored data (such as Age derived from BirthDate, or P_age/C_age in Diagram 5).',
    },
    {
      id: 's32a-6',
      tag: 'Multi-valued Attribute',
      diagramType: 'multivalue-attr',
      question:
        'What does the double-bordered oval around RArea (Research Area) on SCIENTIST signify in Peter Chen ERD notation?',
      options: [
        'Multi-valued Attribute (one Scientist can specialize in multiple research areas)',
        'Weak Entity Primary Key',
        'Foreign Key pointing to Invention',
        'Derived total computed from another entity',
      ],
      correctIndex: 0,
      explanation:
        'A Double Oval denotes a Multi-valued Attribute—in Diagram 4 of Topic 3.2, one Scientist can have multiple Research Areas (RArea).',
    },
    {
      id: 's32a-7',
      tag: 'Simple Attribute',
      question:
        'Which attribute of an entity is a Simple (Single-valued / Atomic) attribute that cannot be meaningfully subdivided further?',
      options: [
        'Address (Street, City, State, PostalCode)',
        'FullName (FirstName, LastName)',
        'Gender or Country',
        'RArea (multiple research specializations)',
      ],
      correctIndex: 2,
      explanation:
        'Simple attributes hold a single indivisible value and are not split into smaller component ovals.',
    },
    {
      id: 's32a-8',
      tag: 'Relationship Attributes',
      diagramType: 'relationship-attr',
      question:
        'In the exhibit from Topic 3.2 Slide 25, STUDENT "Enrolls" COURSE carries Enroll_ID and Date on the diamond. What are Enroll_ID and Date here?',
      options: [
        'Weak Entities',
        'Attributes attached to a Relationship',
        'Transitive Keys',
        'Composite Attributes of STUDENT',
      ],
      correctIndex: 1,
      explanation:
        'Relationships—especially M:N relationships like Student enrolls Course—can hold their own descriptive attributes such as Enroll_ID and Date.',
    },
    {
      id: 's32a-9',
      tag: 'Slide Diagram 4 Analysis',
      diagramType: 'diagram-scientist-invention',
      question:
        'Inspect Diagram 4 from Topic 3.2 (Scientist — Invents — Invention). Which element is a Composite Attribute?',
      options: [
        'SID (underlined oval)',
        'Invents (the diamond)',
        'SNam (branching into FName and LName)',
        'Invention (the rectangle)',
      ],
      correctIndex: 2,
      explanation:
        'In Diagram 4, Scientist and Invention are Entities, Invents is the Relationship diamond, SID and IID are Key Attributes, and SNam is a Composite Attribute divided into FName and LName.',
    },
    {
      id: 's32a-10',
      tag: 'Peter Chen Symbols',
      question:
        'According to the Peter Chen ERD symbols summary in Topic 3.2 Slide 40, what does a DOUBLE-BORDERED DIAMOND represent?',
      options: [
        'Derived Attribute',
        'Weak (Identifying) Relationship',
        'Composite Attribute',
        'Multi-valued Attribute',
      ],
      correctIndex: 1,
      explanation:
        'Topic 3.2 Slide 40 summarizes Peter Chen symbols: Weak Entity (double rectangle), Weak Relationship (double diamond), Multivalued Attribute (double oval), and Derived Attribute (dashed oval).',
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
      'M:N relationships are resolved by breaking M:N into two 1:M relationships via a composite / associative bridge entity ENROLLMENT (StudentID FK, CourseCode FK).',
    explanation:
      'Because one student takes many courses and one course has many students (M:N), neither table holds the other’s FK directly; a composite entity ENROLLMENT splits it into two 1:M links.',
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
    title: 'Customer & Order (Slide Case Study)',
    businessRule:
      'One customer may place many orders over time, while each order belongs to exactly one customer.',
    entityA: {
      name: 'CUSTOMER',
      attributes: [
        { name: 'CustID', sample: 'C-4012', expectedRole: 'PK' },
        { name: 'CustName', sample: 'Hafizuddin', expectedRole: 'none' },
        { name: 'CustCity', sample: 'Ipoh', expectedRole: 'none' },
      ],
    },
    entityB: {
      name: 'ORDER',
      attributes: [
        { name: 'OrderID', sample: 'ORD-904', expectedRole: 'PK' },
        { name: 'OrderDate', sample: '2026-11-10', expectedRole: 'none' },
        { name: 'CustID', sample: 'C-4012', expectedRole: 'FK' },
      ],
    },
    correctCardinality: '1:M',
    relationshipVerb: 'places',
    verbOptions: ['places', 'owns', 'merges'],
    mnResolutionNote: 'Direct 1:M link: CustID (1-side PK) becomes the Foreign Key in ORDER (M-side).',
    explanation:
      'One CUSTOMER places many ORDERs (1:M). The Foreign Key always goes into the "Many" side table (ORDER).',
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
    title: 'Link COURSES to LECTURERS (FK)',
    category: 'DDL',
    subtopicKey: 's4_1',
    clo: 'CLO 3',
    brief:
      'Use ALTER TABLE on COURSES to add a FOREIGN KEY constraint on LecturerID referencing LECTURERS(LecturerID).',
    hint: 'ALTER TABLE COURSES ADD FOREIGN KEY (LecturerID) REFERENCES LECTURERS(LecturerID);',
    starterSql: 'ALTER TABLE COURSES\n',
    tokenBank: [
      'ALTER TABLE COURSES',
      'ADD FOREIGN KEY (LecturerID)',
      'REFERENCES LECTURERS(LecturerID);',
    ],
    expectedCheck: {
      type: 'ddl-fk',
      expectedTableName: 'COURSES',
      requiredColumns: ['LecturerID'],
      requiredKeywords: ['ALTER', 'FOREIGN KEY', 'REFERENCES', 'LECTURERS'],
    },
    explanation:
      'Foreign key constraints enforce referential integrity so every LecturerID in COURSES must correspond to a valid LecturerID in LECTURERS.',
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
        'Durability ensures committed changes are permanently recorded in non-volatile storage and survive system failures.',
    },
    {
      id: 's51a-3',
      tag: 'TPS Classification',
      question:
        'A bank settles thousands of overnight cheque clearings at 2:00 AM without interactive user intervention. Which Transaction Processing System (TPS) type is this?',
      options: [
        'Batch Processing System',
        'Real-Time Interactive Processing (OLTP)',
        'Distributed Locking Engine',
        'OLAP Data Cube',
      ],
      correctIndex: 0,
      explanation:
        'Batch Processing collects transactions over time and executes them together as a scheduled batch, whereas Real-Time (OLTP) responds immediately (e.g., ATM, online shopping).',
    },
    {
      id: 's51a-4',
      tag: 'SQL Transaction Control',
      question:
        'Which SQL command permanently saves all modifications made since START TRANSACTION?',
      options: ['SAVEPOINT', 'ROLLBACK', 'COMMIT', 'CHECKPOINT'],
      correctIndex: 2,
      explanation:
        'COMMIT ends the transaction and makes all changes permanent, whereas ROLLBACK undoes uncommitted changes.',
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
        'Uncommitted Data occurs when T2 accesses data modified by T1 before T1 commits, and T1 later rolls back.',
    },
    {
      id: 's51a-7',
      tag: 'Concurrency Problem',
      scenarioBox:
        'T1 calculates SUM(Balance) across accounts A, B, and C. After T1 reads Account A, T2 transfers RM100 from Account C to Account A and commits. T1 then reads C and gets an understated total!',
      question: 'Which concurrency anomaly does this describe?',
      options: [
        'Inconsistent Retrieval',
        'Binary Lock Starvation',
        'Checkpoint Failure',
        'Media Failure',
      ],
      correctIndex: 0,
      explanation:
        'Inconsistent Retrieval occurs when a transaction calculates summary/aggregate functions over a set of data while other transactions concurrently update parts of that data.',
    },
    {
      id: 's51a-8',
      tag: 'Lock Granularity',
      question:
        'Order the 5 DBMS lock granularity levels from COARSEST (fewest locks, least concurrency) to FINEST (most locks, highest concurrency):',
      options: [
        'Field → Row → Page → Table → Database',
        'Database → Table → Page → Row → Field',
        'Row → Table → Database → Field → Page',
        'Page → Database → Row → Table → Field',
      ],
      correctIndex: 1,
      explanation:
        'Database-level locking is the coarsest granularity, narrowing down through Table, Page (most frequently used in multi-user DBMS), Row, and Field.',
    },
    {
      id: 's51a-9',
      tag: 'Shared vs Exclusive Locks',
      question:
        'Why do multi-user DBMS engines use Shared (S) and Exclusive (X) locks instead of simple Binary (0/1) locks?',
      options: [
        'Shared locks allow multiple concurrent transactions to read the same data item simultaneously without blocking each other',
        'Exclusive locks allow two writers to overwrite the same row simultaneously',
        'Binary locks automatically prevent all deadlocks',
        'Shared locks disable ACID Atomicity',
      ],
      correctIndex: 0,
      explanation:
        'Under the Mutual Exclusive Rule, multiple transactions can hold Shared (read-only) locks at once, while an Exclusive (X) lock permits only one transaction for writing.',
    },
    {
      id: 's51a-10',
      tag: 'Two-Phase Locking & Deadlock',
      question:
        'In Two-Phase Locking (2PL), what rule governs the Growing Phase and Shrinking Phase, and what risk does 2PL NOT prevent?',
      options: [
        'A transaction acquires locks only in the Growing Phase and releases them only in the Shrinking Phase; it does NOT prevent Deadlocks (wait for exclusive locks)',
        'A transaction releases locks before acquiring new ones; it prevents all deadlocks automatically',
        'Locks are only held during COMMIT; it causes Dirty Reads',
        'Only Table-level locks are allowed in 2PL',
      ],
      correctIndex: 0,
      explanation:
        '2PL guarantees serializability via Growing (acquire only) and Shrinking (release only) phases, though circular waits for exclusive locks can cause a Deadlock ("deadly embrace").',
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
    'Inspect the Crash Recovery Timeline (T1–T5) from Topic 5 Additional Notes. Complete each prompt covering Transaction Log, Write-Ahead Log rule, Checkpoints, Backwards/Forwards recovery, and Media Failures.',
  wordBank: [
    'Transaction Log',
    'WAL',
    'Checkpoint',
    'NO RECOVERY',
    'REDO',
    'UNDO',
    'Media',
    'Backwards',
    'System',
    'Database Backup',
  ],
  exhibitKind: 'recovery-timeline',
  questions: [
    {
      id: 's51b-1',
      sectionLabel: 'Logging & Checkpoints',
      promptBefore: 'The sequential file stored on disk that records every transaction’s updates (before/after images, COMMIT, etc.) is the ',
      promptAfter: '.',
      acceptedAnswers: ['transaction log', 'log'],
      displayAnswer: 'Transaction Log',
      hint: 'Two-word term: records every database modification to enable recovery.',
      explanation:
        'The Transaction Log stores transaction events and before/after values so the DBMS can perform UNDO or REDO recovery.',
    },
    {
      id: 's51b-2',
      sectionLabel: 'Logging & Checkpoints',
      promptBefore: 'According to the Write-Ahead Log (',
      promptAfter: ') rule, when a transaction commits, its log entry MUST be written to the transaction log BEFORE COMMIT is completed.',
      acceptedAnswers: ['wal', 'write-ahead log', 'write ahead log'],
      displayAnswer: 'WAL',
      hint: 'Three-letter abbreviation for Write-Ahead Log.',
      explanation:
        'The Write-Ahead Log (WAL) rule guarantees a committed transaction’s updates exist in the transaction log before COMMIT completes.',
    },
    {
      id: 's51b-3',
      sectionLabel: 'Logging & Checkpoints',
      promptBefore: 'Periodically, the DBMS performs a ',
      promptAfter: ' by writing all updated buffers/committed transactions to disk and recording currently active transactions in the log.',
      acceptedAnswers: ['checkpoint'],
      displayAnswer: 'Checkpoint',
      hint: 'Look at the dashed vertical marker "Last Checkpoint" on the timeline.',
      explanation:
        'A Checkpoint flushes committed updates to disk and notes active transactions so recovery only scans work since the checkpoint.',
    },
    {
      id: 's51b-4',
      sectionLabel: 'Timeline T1–T5 Analysis',
      promptBefore: 'Transaction T1 committed BEFORE the Last Checkpoint. At system failure, T1 requires ',
      promptAfter: '.',
      acceptedAnswers: ['no recovery', 'none', 'nothing'],
      displayAnswer: 'NO RECOVERY',
      hint: 'All of T1’s committed changes were already written to disk at the Last Checkpoint.',
      explanation:
        'Because T1 committed prior to the Last Checkpoint, its changes are safely stored on disk (No Recovery needed).',
    },
    {
      id: 's51b-5',
      sectionLabel: 'Timeline T1–T5 Analysis',
      promptBefore: 'Transaction T2 started before the Checkpoint and committed AFTER the Checkpoint (before System Failure). It requires ',
      promptAfter: '.',
      acceptedAnswers: ['redo', 'roll forward'],
      displayAnswer: 'REDO',
      hint: 'T2 committed after the checkpoint, so its updates must be re-applied from the log.',
      explanation:
        'Committed transactions that finished after the last checkpoint (T2) must be REDOne using after-images.',
    },
    {
      id: 's51b-6',
      sectionLabel: 'Timeline T1–T5 Analysis',
      promptBefore: 'Transaction T3 started before the Checkpoint and was STILL ACTIVE (uncommitted) when System Failure occurred. It requires ',
      promptAfter: ' and restart.',
      acceptedAnswers: ['undo', 'rollback', 'roll back'],
      displayAnswer: 'UNDO',
      hint: 'T3 never committed before the crash, so Atomicity requires rolling it back.',
      explanation:
        'Incomplete transactions active at failure time (T3) must be UNDOne and restarted.',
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
        'T4 committed after the checkpoint, so its updates must be REDOne to preserve Durability.',
    },
    {
      id: 's51b-8',
      sectionLabel: 'Timeline T1–T5 Analysis',
      promptBefore: 'Transaction T5 started AFTER the Checkpoint and was still active (uncommitted) at System Failure. Recovery action for T5 is ',
      promptAfter: ' and restart.',
      acceptedAnswers: ['undo', 'rollback', 'roll back'],
      displayAnswer: 'UNDO',
      hint: 'Uncommitted work at crash time must always be undone.',
      explanation:
        'T5 never committed before the failure, so its partial updates are rolled back via UNDO and restarted.',
    },
    {
      id: 's51b-9',
      sectionLabel: 'System vs Media Failures',
      promptBefore: 'Disk crashes that damage physical database files or the transaction log on disk are classified as ',
      promptAfter: ' failures (requiring restoration from a Database Backup).',
      acceptedAnswers: ['media', 'media failure'],
      displayAnswer: 'Media',
      hint: 'Contrasted with System failures (software/power crashes where disks remain undamaged).',
      explanation:
        'Media failures occur when disk hardware fails and damages stored data or logs, whereas System failures leave disk storage intact.',
    },
    {
      id: 's51b-10',
      sectionLabel: 'Transaction Recovery',
      promptBefore: 'In Transaction Recovery, using UNDO to roll back incomplete transactions is called ',
      promptAfter: ' recovery (while REDO is called forwards recovery).',
      acceptedAnswers: ['backwards', 'backward', 'backwards recovery'],
      displayAnswer: 'Backwards',
      hint: 'Opposite of forwards recovery.',
      explanation:
        'Topic 5 Additional Notes define UNDO as backwards recovery (undoing incomplete transactions) and REDO as forwards recovery (re-applying committed updates).',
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

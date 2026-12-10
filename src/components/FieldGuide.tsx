import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface FieldGuideProps {
  onBack: () => void;
}

export const FieldGuide: React.FC<FieldGuideProps> = ({ onBack }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onBack();
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Activities</span>
        </button>
        <span className="text-xs font-medium text-slate-500">
          DFC20283 Quick Reference
        </span>
      </div>

      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-slate-900">
          DFC20283 Course Field Guide
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          Concise revision notes covering all five syllabus topics of Database Fundamentals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <p className="text-xs font-mono font-semibold text-blue-700">
            Topic 1 · Fundamentals of DBMS
          </p>
          <h2 className="font-display text-lg font-bold text-slate-900">
            File Systems vs. DBMS & Three-Schema Architecture
          </h2>
          <ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong className="text-slate-900">Data vs. Information:</strong> Data are raw unprocessed facts; information is processed, organized data ready for decision making.
            </li>
            <li>
              <strong className="text-slate-900">File System Pitfalls:</strong> Data redundancy, inconsistency, data isolation, program-data dependence, and poor concurrency control.
            </li>
            <li>
              <strong className="text-slate-900">Three-Schema Levels:</strong> External (user views), Conceptual (logical schema & constraints), Internal (physical file storage).
            </li>
          </ul>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <p className="text-xs font-mono font-semibold text-blue-700">
            Topic 2 · Relational Data Model
          </p>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Keys, Integrity & Relational Algebra
          </h2>
          <ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong className="text-slate-900">Terminology:</strong> Relation = table, Tuple = row, Attribute = column, Degree = attribute count, Cardinality = row count, Domain = legal values.
            </li>
            <li>
              <strong className="text-slate-900">Referential Integrity:</strong> A Foreign Key value must match a Primary Key in the parent table or be NULL (enforced via Restriction, Cascading, Nullification, or Default Value).
            </li>
            <li>
              <strong className="text-slate-900">Operators:</strong> Selection (σ) filters rows; Projection (π) picks columns; Set ops (∪, ∩, −); Join (⋈) pairs matching keys.
            </li>
          </ul>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <p className="text-xs font-mono font-semibold text-blue-700">
            Topic 3 · Normalization & ERD
          </p>
          <h2 className="font-display text-lg font-bold text-slate-900">
            1NF → 3NF & Peter Chen / Crow’s Foot Notation
          </h2>
          <ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong className="text-slate-900">1NF → 2NF → 3NF:</strong> Atomic values & PK (1NF) → remove partial dependencies on a composite PK (2NF) → remove transitive non-key dependencies (3NF).
            </li>
            <li>
              <strong className="text-slate-900">ERD Symbols:</strong> Weak Entity (double rectangle), Weak Relationship (double diamond), Multi-valued attribute (double oval), Derived attribute (dashed oval), Composite attribute (sub-ovals).
            </li>
            <li>
              <strong className="text-slate-900">Cardinality:</strong> 1:M puts the 1-side PK into the Many-side as FK; M:N decomposes into a bridge entity with two FKs.
            </li>
          </ul>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <p className="text-xs font-mono font-semibold text-blue-700">
            Topic 4 · Structured Query Language
          </p>
          <h2 className="font-display text-lg font-bold text-slate-900">
            DDL & DML Patterns
          </h2>
          <pre className="bg-slate-900 text-emerald-300 rounded-xl p-4 text-xs font-mono overflow-x-auto leading-relaxed">
{`-- DDL Structure
ALTER TABLE COURSES
ADD FOREIGN KEY (LecturerID)
REFERENCES LECTURERS(LecturerID);

-- DML Query & Join
SELECT S.Name, E.Grade
FROM STUDENTS S
JOIN ENROLLMENTS E
  ON S.StudentID = E.StudentID
WHERE E.CourseCode = 'DFC20283';`}
          </pre>
        </section>

        <section className="md:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <p className="text-xs font-mono font-semibold text-blue-700">
            Topic 5 · Transaction Management & Recovery
          </p>
          <h2 className="font-display text-lg font-bold text-slate-900">
            ACID, Concurrency Control, WAL & UNDO/REDO Recovery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600 leading-relaxed">
            <ul className="space-y-2">
              <li>
                <strong className="text-slate-900">ACID:</strong> Atomicity (all or nothing), Consistency (valid state), Isolation (no interference), Durability (survives crashes).
              </li>
              <li>
                <strong className="text-slate-900">Anomalies & Locks:</strong> Lost Update, Uncommitted Data (Dirty Read), and Inconsistent Retrieval are prevented using Two-Phase Locking (2PL: growing & shrinking phases).
              </li>
            </ul>
            <ul className="space-y-2">
              <li>
                <strong className="text-slate-900">Write-Ahead Log Rule:</strong> When a transaction commits, its log entry must be written to the transaction log before COMMIT completes.
              </li>
              <li>
                <strong className="text-slate-900">Crash Recovery:</strong> Committed after last checkpoint → REDO (forwards recovery). Active/uncommitted at failure → UNDO (backwards recovery) & restart.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

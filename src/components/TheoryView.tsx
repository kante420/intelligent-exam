import React from 'react';
import {
  BookOpen,
  AlertTriangle,
  Sigma,
  ListOrdered,
  Lightbulb,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { ProblemCollection, TheoryUnit } from '../types';
import { DisplayFormula, MathText } from './MathText';
import { TableView } from './TableView';

interface TheoryViewProps {
  unit: TheoryUnit;
  collections: ProblemCollection[];
  onNavigateProblem: (collectionId: string, problemId: string) => void;
}

export const TheoryView: React.FC<TheoryViewProps> = ({
  unit,
  collections,
  onNavigateProblem,
}) => {
  // Gather all problems across exams and exercises linked to this unit
  const linkedProblems = collections.flatMap((col) =>
    col.problems
      .filter((p) => p.unitIds.includes(unit.id))
      .map((p) => ({
        collectionId: col.id,
        collectionTitle: col.title,
        kind: col.kind,
        problem: p,
      }))
  );

  return (
    <div className="theory-view">
      <header className="view-hero theory-hero">
        <div className="hero-eyebrow">
          <BookOpen size={15} /> Unit {unit.number} · Theory & Course Methods
        </div>
        <h1>{unit.title}</h1>
        <div className="hero-subtitle">
          <MathText text={unit.summary} />
        </div>
        <div className="hero-meta">
          <span className="meta-chip">
            <FileText size={13} /> Source: {unit.sourceFile}
          </span>
          <span className="meta-chip">{unit.sections.length} Sections</span>
          <span className="meta-chip">{linkedProblems.length} Related Exam & Exercise Problems</span>
        </div>
      </header>

      {unit.keyConventions.length > 0 && (
        <section className="conventions-box conventions-lg">
          <div className="conventions-title">
            <AlertTriangle size={16} /> Crucial Course Conventions & Rules (Used in Exams)
          </div>
          <ul>
            {unit.keyConventions.map((c, idx) => (
              <li key={idx}>
                <MathText text={c} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav className="toc-strip">
        <span className="toc-label">Jump to section:</span>
        {unit.sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="toc-chip">
            {s.title}
          </a>
        ))}
      </nav>

      <div className="theory-sections">
        {unit.sections.map((sec, idx) => (
          <section key={sec.id} id={sec.id} className="theory-section-card">
            <div className="theory-sec-header">
              <span className="sec-index">
                {unit.number}.{idx + 1}
              </span>
              <h2>{sec.title}</h2>
            </div>

            <div className="theory-sec-content">
              <MathText text={sec.content} />
            </div>

            {sec.formulas && sec.formulas.length > 0 && (
              <div className="formula-grid">
                {sec.formulas.map((f, fIdx) => (
                  <div key={fIdx} className="formula-card">
                    <div className="formula-name">
                      <Sigma size={14} /> {f.name}
                    </div>
                    <DisplayFormula latex={f.latex} />
                    <div className="formula-meaning">
                      <MathText text={f.meaning} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {sec.algorithm && (
              <div className="algo-box">
                <div className="algo-title">
                  <ListOrdered size={15} /> {sec.algorithm.name}
                </div>
                <ol>
                  {sec.algorithm.steps.map((step, sIdx) => (
                    <li key={sIdx}>
                      <MathText text={step} />
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {sec.table && <TableView table={sec.table} />}

            {sec.examTips && sec.examTips.length > 0 && (
              <div className="exam-tips-box">
                <div className="exam-tips-title">
                  <Lightbulb size={15} /> Exam Tips & Common Pitfalls
                </div>
                <ul>
                  {sec.examTips.map((tip, tIdx) => (
                    <li key={tIdx}>
                      <MathText text={tip} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </div>

      {linkedProblems.length > 0 && (
        <section className="linked-problems-section">
          <h2>Practice Problems Applying Unit {unit.number}</h2>
          <div className="linked-problems-grid">
            {linkedProblems.map((lp) => (
              <button
                key={`${lp.collectionId}-${lp.problem.id}`}
                className="linked-problem-card"
                onClick={() => onNavigateProblem(lp.collectionId, lp.problem.id)}
              >
                <div className="lp-top">
                  <span className={`kind-badge kind-${lp.kind}`}>
                    {lp.kind === 'exam' ? 'Exam' : 'Exercise'}
                  </span>
                  <span className="lp-col">{lp.collectionTitle}</span>
                </div>
                <div className="lp-title">
                  {lp.problem.number}: {lp.problem.title}
                </div>
                <div className="lp-footer">
                  <span>{lp.problem.subQuestions.length} parts</span>
                  <ArrowRight size={14} />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

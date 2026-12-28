import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Sigma,
  Sparkles,
  Link2,
  ZoomIn,
  X,
} from 'lucide-react';
import { ProblemItem, SubQuestion, TheoryUnit } from '../types';
import { DisplayFormula, MathText } from './MathText';
import { TableView } from './TableView';
import { VisualDiagram } from './VisualDiagram';
import { parseAsciiDiagram } from '../utils/parseAsciiDiagram';
import { CUSTOM_VISUALS } from '../data/visuals';

interface ProblemCardProps {
  collectionId: string;
  problem: ProblemItem;
  studyMode: 'all' | 'step';
  isMastered: boolean;
  onToggleMastered: (problemId: string) => void;
  onOpenUnitDrawer: (unitId: string) => void;
  unitsById: Record<string, TheoryUnit>;
}

const SubQuestionBlock: React.FC<{
  collectionId: string;
  problemId: string;
  sq: SubQuestion;
  studyMode: 'all' | 'step';
  onOpenUnitDrawer: (unitId: string) => void;
  unitsById: Record<string, TheoryUnit>;
}> = ({ collectionId, problemId, sq, studyMode, onOpenUnitDrawer, unitsById }) => {
  const [revealedCount, setRevealedCount] = useState<number>(0);
  const [showFinal, setShowFinal] = useState<boolean>(false);
  const [collapsed, setCollapsed] = useState<boolean>(false);

  const totalSteps = sq.steps.length;
  const visibleSteps =
    studyMode === 'all' ? sq.steps : sq.steps.slice(0, revealedCount);
  const isFinalVisible = studyMode === 'all' || showFinal;

  return (
    <div className="subquestion-block">
      <div
        className="subquestion-header"
        onClick={() => setCollapsed((c) => !c)}
        role="button"
        tabIndex={0}
      >
        <div className="subquestion-title-row">
          {collapsed ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
          <span className="subquestion-label">{sq.label}</span>
          <span className="step-count-pill">{totalSteps} steps</span>
        </div>
      </div>

      {!collapsed && (
        <div className="subquestion-body">
          {sq.prompt && (
            <div className="subquestion-prompt">
              <MathText text={sq.prompt} />
            </div>
          )}

          {studyMode === 'step' && (
            <div className="step-controls-bar">
              <button
                className="btn-primary btn-sm"
                onClick={() => {
                  if (revealedCount < totalSteps) {
                    setRevealedCount((c) => c + 1);
                  } else {
                    setShowFinal(true);
                  }
                }}
                disabled={revealedCount >= totalSteps && showFinal}
              >
                <Eye size={14} />
                {revealedCount < totalSteps
                  ? `Reveal Step ${revealedCount + 1} of ${totalSteps}`
                  : showFinal
                  ? 'All Steps Revealed'
                  : 'Reveal Final Answer'}
              </button>
              <button
                className="btn-secondary btn-sm"
                onClick={() => {
                  setRevealedCount(totalSteps);
                  setShowFinal(true);
                }}
              >
                Show All
              </button>
              {(revealedCount > 0 || showFinal) && (
                <button
                  className="btn-ghost btn-sm"
                  onClick={() => {
                    setRevealedCount(0);
                    setShowFinal(false);
                  }}
                >
                  <EyeOff size={14} /> Reset
                </button>
              )}
            </div>
          )}

          <div className="steps-timeline">
            {visibleSteps.map((step, idx) => {
              const unit = step.unitRef ? unitsById[step.unitRef] : undefined;
              return (
                <div key={idx} className="step-card">
                  <div className="step-card-header">
                    <div className="step-number-badge">Step {idx + 1}</div>
                    <h4 className="step-title">{step.title}</h4>
                    <div className="step-badges">
                      {step.methodUsed && (
                        <span className="method-badge">{step.methodUsed}</span>
                      )}
                      {unit && (
                        <button
                          className="unit-link-pill"
                          onClick={() => onOpenUnitDrawer(unit.id)}
                          title={`Open quick theory for Unit ${unit.number}: ${unit.title}`}
                        >
                          <BookOpen size={12} /> Unit {unit.number}
                        </button>
                      )}
                    </div>
                  </div>

                  {step.formula && (
                    <div className="step-formula-box">
                      <div className="step-formula-label">
                        <Sigma size={13} /> Formula / Rule Used
                      </div>
                      <DisplayFormula latex={step.formula} />
                    </div>
                  )}

                  <div className="step-explanation">
                    <div className="step-section-label label-why">Why &amp; How</div>
                    <MathText text={step.explanation} />
                  </div>

                  {step.calculation && (
                    <div className="step-calculation">
                      <div className="step-calc-label">Step-by-Step Computation</div>
                      <MathText text={step.calculation} />
                    </div>
                  )}

                  {step.table && <TableView table={step.table} />}

                  {(() => {
                    const vKey = `${collectionId}|${problemId}|${sq.id}|${idx}`;
                    const visual =
                      step.visual ||
                      CUSTOM_VISUALS[vKey] ||
                      (step.diagram
                        ? parseAsciiDiagram(step.diagram, step.unitRef, step.title)
                        : null);
                    if (visual) {
                      return <VisualDiagram data={visual} rawFallback={step.diagram} />;
                    }
                    if (step.diagram) {
                      return (
                        <div className="step-diagram">
                          <pre>{step.diagram}</pre>
                        </div>
                      );
                    }
                    return null;
                  })()}

                  {step.result && (
                    <div className="step-result-pill">
                      <Sparkles size={14} />
                      <div>
                        <MathText text={step.result} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {isFinalVisible && (
            <div className="final-answer-box">
              <div className="final-answer-label">
                <CheckCircle2 size={16} /> Final Answer
              </div>
              <div className="final-answer-content">
                <MathText text={sq.finalAnswer} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const ProblemCard: React.FC<ProblemCardProps> = ({
  collectionId,
  problem,
  studyMode,
  isMastered,
  onToggleMastered,
  onOpenUnitDrawer,
  unitsById,
}) => {
  const [zoomedImg, setZoomedImg] = useState<{ src: string; caption: string } | null>(
    null
  );

  return (
    <article className="problem-card" id={problem.id}>
      <header className="problem-card-header">
        <div className="problem-header-left">
          <span className="problem-num-badge">{problem.number}</span>
          <div>
            <h3 className="problem-title">{problem.title}</h3>
            <div className="problem-meta-row">
              {problem.points && <span className="points-pill">{problem.points}</span>}
              {problem.unitIds.map((uid) => {
                const u = unitsById[uid];
                if (!u) return null;
                return (
                  <button
                    key={uid}
                    className="unit-link-pill"
                    onClick={() => onOpenUnitDrawer(uid)}
                  >
                    <BookOpen size={12} /> Unit {u.number}: {u.shortTitle}
                  </button>
                );
              })}
              {problem.topics.map((t) => (
                <span key={t} className="topic-pill">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          className={`mastered-btn ${isMastered ? 'is-mastered' : ''}`}
          onClick={() => onToggleMastered(problem.id)}
        >
          {isMastered ? <CheckCircle2 size={16} /> : <Circle size={16} />}
          <span>{isMastered ? 'Mastered' : 'Mark Studied'}</span>
        </button>
      </header>

      {problem.crossRef && (
        <div className="crossref-banner">
          <Link2 size={14} /> {problem.crossRef}
        </div>
      )}

      <div className="problem-statement">
        <div className="statement-label">Problem Statement</div>
        <MathText text={problem.statement} />

        {problem.dataTables &&
          problem.dataTables.map((tbl, idx) => <TableView key={idx} table={tbl} />)}

        {problem.figures && problem.figures.length > 0 && (
          <div className="figures-grid">
            {problem.figures.map((fig, idx) => (
              <figure key={idx} className="problem-figure">
                <div
                  className="figure-img-wrap"
                  onClick={() => setZoomedImg(fig)}
                  title="Click to enlarge diagram"
                >
                  <img src={fig.src} alt={fig.caption} loading="lazy" />
                </div>
                <figcaption>
                  <span>{fig.caption}</span>
                  <button
                    type="button"
                    className="figure-zoom-btn"
                    onClick={() => setZoomedImg(fig)}
                  >
                    <ZoomIn size={13} /> Zoom
                  </button>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      <div className="subquestions-list">
        {problem.subQuestions.map((sq) => (
          <SubQuestionBlock
            key={sq.id}
            collectionId={collectionId}
            problemId={problem.id}
            sq={sq}
            studyMode={studyMode}
            onOpenUnitDrawer={onOpenUnitDrawer}
            unitsById={unitsById}
          />
        ))}
      </div>

      {zoomedImg && (
        <div className="lightbox-backdrop" onClick={() => setZoomedImg(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-close"
              onClick={() => setZoomedImg(null)}
              aria-label="Close zoom"
            >
              <X size={20} />
            </button>
            <img src={zoomedImg.src} alt={zoomedImg.caption} />
            <div className="lightbox-caption">{zoomedImg.caption}</div>
          </div>
        </div>
      )}
    </article>
  );
};

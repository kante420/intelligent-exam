import React, { useState } from 'react';
import { FileText, Layers, Eye, GraduationCap, Languages } from 'lucide-react';
import { ProblemCollection, TheoryUnit } from '../types';
import { ProblemCard } from './ProblemCard';

interface CollectionViewProps {
  collection: ProblemCollection;
  studyMode: 'all' | 'step';
  onChangeStudyMode: (mode: 'all' | 'step') => void;
  masteredIds: Set<string>;
  onToggleMastered: (problemId: string) => void;
  onOpenUnitDrawer: (unitId: string) => void;
  unitsById: Record<string, TheoryUnit>;
  selectedProblemId?: string | null;
}

export const CollectionView: React.FC<CollectionViewProps> = ({
  collection,
  studyMode,
  onChangeStudyMode,
  masteredIds,
  onToggleMastered,
  onOpenUnitDrawer,
  unitsById,
  selectedProblemId,
}) => {
  const [activeTab, setActiveTab] = useState<string>('all');

  React.useEffect(() => {
    setActiveTab('all');
  }, [collection.id]);

  React.useEffect(() => {
    if (selectedProblemId) {
      setActiveTab('all');
      setTimeout(() => {
        const el = document.getElementById(selectedProblemId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [selectedProblemId, collection.id]);

  const masteredCount = collection.problems.filter((p) =>
    masteredIds.has(p.id)
  ).length;

  const displayedProblems =
    activeTab === 'all'
      ? collection.problems
      : collection.problems.filter((p) => p.id === activeTab);

  return (
    <div className="collection-view">
      <header className="view-hero">
        <div className="hero-eyebrow">
          {collection.kind === 'exam' ? (
            <>
              <GraduationCap size={15} /> Official Exam · {collection.year}
            </>
          ) : (
            <>
              <Layers size={15} /> Exercise Collection · {collection.year}
            </>
          )}
        </div>
        <h1>{collection.title}</h1>
        <p className="hero-subtitle">{collection.description}</p>

        <div className="hero-controls-row">
          <div className="hero-meta">
            <span className="meta-chip">
              <FileText size={13} /> {collection.sourceFile}
            </span>
            <span className="meta-chip">
              {masteredCount} / {collection.problems.length} Mastered
            </span>
            {collection.languageNote && (
              <span className="meta-chip meta-lang">
                <Languages size={13} /> {collection.languageNote}
              </span>
            )}
          </div>

          <div className="study-mode-toggle" role="group" aria-label="Study mode">
            <button
              className={studyMode === 'all' ? 'active' : ''}
              onClick={() => onChangeStudyMode('all')}
            >
              <Eye size={14} /> Show All Steps
            </button>
            <button
              className={studyMode === 'step' ? 'active' : ''}
              onClick={() => onChangeStudyMode('step')}
            >
              Step-by-Step Reveal
            </button>
          </div>
        </div>
      </header>

      <div className="problem-tabs">
        <button
          className={`problem-tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All ({collection.problems.length})
        </button>
        {collection.problems.map((p) => {
          const done = masteredIds.has(p.id);
          return (
            <button
              key={p.id}
              className={`problem-tab ${activeTab === p.id ? 'active' : ''} ${
                done ? 'tab-done' : ''
              }`}
              onClick={() => setActiveTab(p.id)}
            >
              {p.number}
              {done && <span className="tab-dot" />}
            </button>
          );
        })}
      </div>

      <div className="problems-stack">
        {displayedProblems.map((problem) => (
          <ProblemCard
            key={problem.id}
            collectionId={collection.id}
            problem={problem}
            studyMode={studyMode}
            isMastered={masteredIds.has(problem.id)}
            onToggleMastered={onToggleMastered}
            onOpenUnitDrawer={onOpenUnitDrawer}
            unitsById={unitsById}
          />
        ))}
      </div>
    </div>
  );
};

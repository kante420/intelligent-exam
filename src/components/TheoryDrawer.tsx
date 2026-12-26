import React from 'react';
import { X, BookOpen, ExternalLink, AlertTriangle, Sigma } from 'lucide-react';
import { TheoryUnit } from '../types';
import { DisplayFormula, MathText } from './MathText';
import { TableView } from './TableView';

interface TheoryDrawerProps {
  unit: TheoryUnit | null;
  onClose: () => void;
  onOpenFullUnit: (unitId: string) => void;
}

export const TheoryDrawer: React.FC<TheoryDrawerProps> = ({
  unit,
  onClose,
  onOpenFullUnit,
}) => {
  if (!unit) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="theory-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <span className="drawer-eyebrow">Quick Theory Reference · Unit {unit.number}</span>
            <h2 className="drawer-title">{unit.title}</h2>
          </div>
          <div className="drawer-actions">
            <button
              className="btn-secondary btn-sm"
              onClick={() => {
                onOpenFullUnit(unit.id);
                onClose();
              }}
            >
              <ExternalLink size={14} /> Full Unit
            </button>
            <button className="btn-icon" onClick={onClose} aria-label="Close theory drawer">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="drawer-body">
          <div className="drawer-summary">
            <MathText text={unit.summary} />
          </div>

          {unit.keyConventions.length > 0 && (
            <div className="conventions-box">
              <div className="conventions-title">
                <AlertTriangle size={15} /> Course Conventions (UCLM SSII)
              </div>
              <ul>
                {unit.keyConventions.map((conv, i) => (
                  <li key={i}>
                    <MathText text={conv} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {unit.sections.map((sec) => (
            <div key={sec.id} className="drawer-section">
              <h3>
                <BookOpen size={15} /> {sec.title}
              </h3>
              <MathText text={sec.content} />

              {sec.formulas && sec.formulas.length > 0 && (
                <div className="formula-list">
                  {sec.formulas.map((f, idx) => (
                    <div key={idx} className="formula-card">
                      <div className="formula-name">
                        <Sigma size={13} /> {f.name}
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
                  <div className="algo-title">{sec.algorithm.name}</div>
                  <ol>
                    {sec.algorithm.steps.map((s, i) => (
                      <li key={i}>
                        <MathText text={s} />
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {sec.table && <TableView table={sec.table} />}
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
};

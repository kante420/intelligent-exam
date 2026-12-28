import React, { useMemo, useState, useEffect } from 'react';
import {
  BookOpen,
  GraduationCap,
  Layers,
  Search,
  Moon,
  Sun,
  Menu,
  X,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Sigma,
  Home,
} from 'lucide-react';
import { ALL_EXAMS } from './data/exams';
import { ALL_EXERCISES } from './data/exercises';
import { THEORY_UNITS } from './data/theory';
import { ProblemCollection, TheoryUnit } from './types';
import { CollectionView } from './components/CollectionView';
import { TheoryView } from './components/TheoryView';
import { TheoryDrawer } from './components/TheoryDrawer';
import { MathText } from './components/MathText';

type ViewState =
  | { type: 'home' }
  | { type: 'collection'; id: string; problemId?: string | null }
  | { type: 'theory'; id: string }
  | { type: 'search'; query: string };

const STORAGE_MASTERED = 'ssii_study_mastered_v1';
const STORAGE_THEME = 'ssii_study_theme_v1';

export default function App() {
  const [view, setView] = useState<ViewState>({ type: 'home' });
  const [searchInput, setSearchInput] = useState('');
  const [studyMode, setStudyMode] = useState<'all' | 'step'>('all');
  const [drawerUnitId, setDrawerUnitId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [topicFilter, setTopicFilter] = useState<string | null>(null);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME);
      return saved ? saved === 'dark' : true; // Default to sleek dark mode
    } catch {
      return true;
    }
  });

  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_MASTERED);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    try {
      localStorage.setItem(STORAGE_THEME, darkMode ? 'dark' : 'light');
    } catch {}
  }, [darkMode]);

  const toggleMastered = (problemId: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(problemId)) next.delete(problemId);
      else next.add(problemId);
      try {
        localStorage.setItem(STORAGE_MASTERED, JSON.stringify([...next]));
      } catch {}
      return next;
    });
  };

  const allCollections: ProblemCollection[] = useMemo(
    () => [...ALL_EXAMS, ...ALL_EXERCISES],
    []
  );

  const collectionsById = useMemo(() => {
    const map: Record<string, ProblemCollection> = {};
    allCollections.forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, [allCollections]);

  const unitsById = useMemo(() => {
    const map: Record<string, TheoryUnit> = {};
    THEORY_UNITS.forEach((u) => {
      map[u.id] = u;
    });
    return map;
  }, []);

  const stats = useMemo(() => {
    const totalProblems = allCollections.reduce((acc, c) => acc + c.problems.length, 0);
    const examProblems = ALL_EXAMS.reduce((acc, c) => acc + c.problems.length, 0);
    const exerciseProblems = ALL_EXERCISES.reduce((acc, c) => acc + c.problems.length, 0);
    const masteredCount = allCollections.reduce(
      (acc, c) => acc + c.problems.filter((p) => masteredIds.has(p.id)).length,
      0
    );
    return { totalProblems, examProblems, exerciseProblems, masteredCount };
  }, [allCollections, masteredIds]);

  const allTopics = useMemo(() => {
    const counts: Record<string, number> = {};
    allCollections.forEach((c) =>
      c.problems.forEach((p) =>
        p.topics.forEach((t) => {
          counts[t] = (counts[t] || 0) + 1;
        })
      )
    );
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 18);
  }, [allCollections]);

  const searchResults = useMemo(() => {
    const q = (view.type === 'search' ? view.query : searchInput).trim().toLowerCase();
    if (!q) return { problems: [], units: [] };

    const matchedProblems: {
      col: ProblemCollection;
      problem: ProblemCollection['problems'][number];
    }[] = [];

    allCollections.forEach((col) => {
      col.problems.forEach((p) => {
        const hay = [
          col.title,
          p.title,
          p.statement,
          ...p.topics,
          ...p.subQuestions.map((s) => s.label + ' ' + s.prompt + ' ' + s.finalAnswer),
        ]
          .join(' ')
          .toLowerCase();
        if (hay.includes(q)) {
          matchedProblems.push({ col, problem: p });
        }
      });
    });

    const matchedUnits = THEORY_UNITS.filter((u) => {
      const hay = [
        u.title,
        u.summary,
        ...u.keyConventions,
        ...u.sections.map((s) => s.title + ' ' + s.content),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    return { problems: matchedProblems, units: matchedUnits };
  }, [view, searchInput, allCollections]);

  const navigateCollection = (id: string, problemId?: string) => {
    setView({ type: 'collection', id, problemId: problemId || null });
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTheory = (id: string) => {
    setView({ type: 'theory', id });
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setView({ type: 'search', query: searchInput.trim() });
      setSidebarOpen(false);
    }
  };

  const pctMastered =
    stats.totalProblems > 0
      ? Math.round((stats.masteredCount / stats.totalProblems) * 100)
      : 0;

  return (
    <div className="app-shell">
      {/* Mobile top bar */}
      <div className="mobile-header">
        <button
          className="btn-icon"
          onClick={() => setSidebarOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <span className="mobile-brand">Intelligent Systems · SSII</span>
        <button
          className="btn-icon"
          onClick={() => setDarkMode((d) => !d)}
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-top">
            <button
              className="brand-btn"
              onClick={() => {
                setView({ type: 'home' });
                setSidebarOpen(false);
              }}
            >
              <span className="brand-icon">
                <Sigma size={18} />
              </span>
              <div>
                <div className="brand-title">Intelligent Systems</div>
                <div className="brand-sub">UCLM · Step-by-Step Guide</div>
              </div>
            </button>
            <button
              className="btn-icon theme-btn"
              onClick={() => setDarkMode((d) => !d)}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          <form className="sidebar-search" onSubmit={handleSearchSubmit}>
            <Search size={14} className="search-icon" />
            <input
              type="text"
              placeholder="Search A*, Alpha-Beta, Q-learning..."
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                if (e.target.value.trim().length >= 2) {
                  setView({ type: 'search', query: e.target.value });
                } else if (view.type === 'search' && e.target.value.trim() === '') {
                  setView({ type: 'home' });
                }
              }}
            />
          </form>

          <div className="progress-widget">
            <div className="progress-row">
              <span>Study Progress</span>
              <strong>
                {stats.masteredCount}/{stats.totalProblems} ({pctMastered}%)
              </strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${pctMastered}%` }} />
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item nav-home ${view.type === 'home' ? 'active' : ''}`}
            onClick={() => {
              setView({ type: 'home' });
              setSidebarOpen(false);
            }}
          >
            <Home size={15} />
            <span>Overview & Topic Explorer</span>
          </button>

          <div className="nav-group">
            <div className="nav-group-label">
              <GraduationCap size={14} /> Official Exams ({ALL_EXAMS.length})
            </div>
            {ALL_EXAMS.map((exam) => {
              const done = exam.problems.filter((p) => masteredIds.has(p.id)).length;
              const isActive = view.type === 'collection' && view.id === exam.id;
              return (
                <button
                  key={exam.id}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => navigateCollection(exam.id)}
                >
                  <span className="nav-label">{exam.title}</span>
                  <span className={`nav-badge ${done === exam.problems.length && done > 0 ? 'done' : ''}`}>
                    {done}/{exam.problems.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="nav-group">
            <div className="nav-group-label">
              <Layers size={14} /> Exercise Sets ({ALL_EXERCISES.length})
            </div>
            {ALL_EXERCISES.map((ex) => {
              const done = ex.problems.filter((p) => masteredIds.has(p.id)).length;
              const isActive = view.type === 'collection' && view.id === ex.id;
              return (
                <button
                  key={ex.id}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => navigateCollection(ex.id)}
                >
                  <span className="nav-label">{ex.title}</span>
                  <span className={`nav-badge ${done === ex.problems.length && done > 0 ? 'done' : ''}`}>
                    {done}/{ex.problems.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="nav-group">
            <div className="nav-group-label">
              <BookOpen size={14} /> Theory Units ({THEORY_UNITS.length})
            </div>
            {THEORY_UNITS.map((unit) => {
              const isActive = view.type === 'theory' && view.id === unit.id;
              return (
                <button
                  key={unit.id}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => navigateTheory(unit.id)}
                >
                  <span className="unit-num-tag">U{unit.number}</span>
                  <span className="nav-label">{unit.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </aside>

      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <main className="main-content">
        {view.type === 'home' && (
          <div className="home-view">
            <header className="home-hero">
              <div className="hero-eyebrow">
                <Sparkles size={15} /> Complete Step-by-Step Study Companion · UCLM SSII
              </div>
              <h1>Intelligent Systems — Solved Exams, Exercises & Theory</h1>
              <p className="hero-subtitle">
                Every exam and exercise sheet in the course folder solved rigorously step by
                step using the exact methods, conventions, tie-breaking rules, and formulas
                taught in Units 1–10. Click any <strong>Unit</strong> badge inside a solution
                step to inspect the theory & formulas without losing your place.
              </p>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-value">{ALL_EXAMS.length}</div>
                  <div className="stat-label">
                    Solved Exams ({stats.examProblems} problems)
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{ALL_EXERCISES.length}</div>
                  <div className="stat-label">
                    Exercise Collections ({stats.exerciseProblems} problems)
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{THEORY_UNITS.length}</div>
                  <div className="stat-label">Theory Units & Exact Formulas</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{pctMastered}%</div>
                  <div className="stat-label">
                    Mastered ({stats.masteredCount}/{stats.totalProblems})
                  </div>
                </div>
              </div>
            </header>

            <section className="home-section">
              <div className="section-heading-row">
                <h2>Explore by Topic</h2>
                {topicFilter && (
                  <button className="btn-ghost btn-sm" onClick={() => setTopicFilter(null)}>
                    Clear filter
                  </button>
                )}
              </div>
              <div className="topic-cloud">
                {allTopics.map(([topic, count]) => (
                  <button
                    key={topic}
                    className={`topic-filter-chip ${topicFilter === topic ? 'active' : ''}`}
                    onClick={() => setTopicFilter(topicFilter === topic ? null : topic)}
                  >
                    {topic} <span>{count}</span>
                  </button>
                ))}
              </div>

              {topicFilter && (
                <div className="filtered-results-grid">
                  {allCollections.flatMap((col) =>
                    col.problems
                      .filter((p) => p.topics.includes(topicFilter))
                      .map((p) => (
                        <button
                          key={`${col.id}-${p.id}`}
                          className="linked-problem-card"
                          onClick={() => navigateCollection(col.id, p.id)}
                        >
                          <div className="lp-top">
                            <span className={`kind-badge kind-${col.kind}`}>
                              {col.kind === 'exam' ? 'Exam' : 'Exercise'}
                            </span>
                            <span className="lp-col">{col.title}</span>
                          </div>
                          <div className="lp-title">
                            {p.number}: {p.title}
                          </div>
                          <div className="lp-footer">
                            <span>{p.subQuestions.length} parts</span>
                            <ArrowRight size={14} />
                          </div>
                        </button>
                      ))
                  )}
                </div>
              )}
            </section>

            <section className="home-section">
              <h2>Official Exams (2019–2026)</h2>
              <div className="cards-grid">
                {ALL_EXAMS.map((exam) => {
                  const done = exam.problems.filter((p) => masteredIds.has(p.id)).length;
                  return (
                    <button
                      key={exam.id}
                      className="overview-card"
                      onClick={() => navigateCollection(exam.id)}
                    >
                      <div className="oc-top">
                        <span className="kind-badge kind-exam">{exam.year}</span>
                        <span className="oc-progress">
                          {done === exam.problems.length && done > 0 && (
                            <CheckCircle2 size={14} />
                          )}
                          {done}/{exam.problems.length}
                        </span>
                      </div>
                      <h3>{exam.title}</h3>
                      <p>{exam.subtitle}</p>
                      <div className="oc-footer">
                        <span>{exam.sourceFile}</span>
                        <ArrowRight size={15} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="home-section">
              <h2>Exercise Collections</h2>
              <div className="cards-grid">
                {ALL_EXERCISES.map((ex) => {
                  const done = ex.problems.filter((p) => masteredIds.has(p.id)).length;
                  return (
                    <button
                      key={ex.id}
                      className="overview-card"
                      onClick={() => navigateCollection(ex.id)}
                    >
                      <div className="oc-top">
                        <span className="kind-badge kind-exercise">{ex.year}</span>
                        <span className="oc-progress">
                          {done}/{ex.problems.length}
                        </span>
                      </div>
                      <h3>{ex.title}</h3>
                      <p>{ex.subtitle}</p>
                      <div className="oc-footer">
                        <span>{ex.sourceFile}</span>
                        <ArrowRight size={15} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="home-section">
              <h2>Theory Reference (Units 1–10)</h2>
              <div className="units-grid">
                {THEORY_UNITS.map((u) => (
                  <button
                    key={u.id}
                    className="unit-overview-card"
                    onClick={() => navigateTheory(u.id)}
                  >
                    <span className="uoc-num">Unit {u.number}</span>
                    <h3>{u.title}</h3>
                    <div className="unit-card-summary">
                      <MathText text={u.summary} />
                    </div>
                    <div className="oc-footer">
                      <span>{u.sections.length} topics</span>
                      <ArrowRight size={14} />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {view.type === 'collection' && collectionsById[view.id] && (
          <CollectionView
            collection={collectionsById[view.id]}
            studyMode={studyMode}
            onChangeStudyMode={setStudyMode}
            masteredIds={masteredIds}
            onToggleMastered={toggleMastered}
            onOpenUnitDrawer={(uid) => setDrawerUnitId(uid)}
            unitsById={unitsById}
            selectedProblemId={view.problemId}
          />
        )}

        {view.type === 'theory' && unitsById[view.id] && (
          <TheoryView
            unit={unitsById[view.id]}
            collections={allCollections}
            onNavigateProblem={(colId, probId) => navigateCollection(colId, probId)}
          />
        )}

        {view.type === 'search' && (
          <div className="search-view">
            <header className="view-hero">
              <div className="hero-eyebrow">
                <Search size={15} /> Global Search Results
              </div>
              <h1>Results for “{view.query}”</h1>
              <p className="hero-subtitle">
                Found {searchResults.problems.length} matching problems and{' '}
                {searchResults.units.length} theory units.
              </p>
            </header>

            {searchResults.units.length > 0 && (
              <section className="home-section">
                <h2>Matching Theory Units</h2>
                <div className="units-grid">
                  {searchResults.units.map((u) => (
                    <button
                      key={u.id}
                      className="unit-overview-card"
                      onClick={() => navigateTheory(u.id)}
                    >
                      <span className="uoc-num">Unit {u.number}</span>
                      <h3>{u.title}</h3>
                      <div className="unit-card-summary">
                        <MathText text={u.summary} />
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            <section className="home-section">
              <h2>Matching Exam & Exercise Problems</h2>
              {searchResults.problems.length === 0 ? (
                <p className="empty-state">
                  No problems matched that query. Try terms like <code>A*</code>,{' '}
                  <code>Alpha-Beta</code>, <code>Value Iteration</code>,{' '}
                  <code>Q-Learning</code>, <code>PMX</code>, <code>ID3</code>, or{' '}
                  <code>Naive Bayes</code>.
                </p>
              ) : (
                <div className="filtered-results-grid">
                  {searchResults.problems.map(({ col, problem }) => (
                    <button
                      key={`${col.id}-${problem.id}`}
                      className="linked-problem-card"
                      onClick={() => navigateCollection(col.id, problem.id)}
                    >
                      <div className="lp-top">
                        <span className={`kind-badge kind-${col.kind}`}>
                          {col.kind === 'exam' ? 'Exam' : 'Exercise'}
                        </span>
                        <span className="lp-col">{col.title}</span>
                      </div>
                      <div className="lp-title">
                        {problem.number}: {problem.title}
                      </div>
                      <div className="lp-footer">
                        <span>{problem.topics.slice(0, 3).join(' · ')}</span>
                        <ArrowRight size={14} />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      <TheoryDrawer
        unit={drawerUnitId ? unitsById[drawerUnitId] || null : null}
        onClose={() => setDrawerUnitId(null)}
        onOpenFullUnit={(uid) => navigateTheory(uid)}
      />
    </div>
  );
}

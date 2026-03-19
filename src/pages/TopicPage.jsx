import { useState } from 'react';
import LatexRenderer from '../components/LatexRenderer';
import MoleculeViewer from '../components/MoleculeViewer';
import { molecules, periodicElements } from '../data/content';
import './TopicPage.css';

export default function TopicPage({ topic, onBack }) {
  const [tab, setTab] = useState('articles');
  const isMath    = topic.category === 'math';
  const isPhysics = topic.id === 'physics';
  const isChem    = topic.id === 'chemistry';
  const isBio     = topic.id === 'biology';

  const tabs = [
    { id: 'articles', label: 'Articles' },
    { id: 'tools',    label: isMath ? 'Math Tools' : '3D / Viewer' },
    { id: 'problems', label: 'Practice' },
  ];

  return (
    <div className="topic-page lagoon-bg">
      <div className="container">
        <div className="tp-header fade-up">
          <button className="tp-back" onClick={onBack}>← Back</button>
          <div className="tp-title-row">
            <div className="tp-icon-wrap" style={{ background: `linear-gradient(135deg, ${topic.color}, ${topic.accent})` }}>
              <span className="tp-icon">{topic.icon}</span>
            </div>
            <div>
              <p className="tp-category">{topic.category === 'math' ? 'Mathematics' : 'Natural Sciences'}</p>
              <h1 className="tp-title">{topic.label}</h1>
              <p className="tp-desc">{topic.description}</p>
            </div>
          </div>
          <div className="tp-tabs">
            {tabs.map(t => (
              <button key={t.id} className={`tp-tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}
                style={{ '--tab-color': topic.accent }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="tp-content fade-in" key={tab}>
          {tab === 'articles' && <ArticlesTab topic={topic} />}
          {tab === 'tools'    && (
            isMath    ? <MathToolsTab topic={topic} /> :
            isChem    ? <ChemToolsTab /> :
            isPhysics ? <PhysicsToolsTab topic={topic} /> :
                        <ScienceToolsTab topic={topic} />
          )}
          {tab === 'problems' && <ProblemsTab topic={topic} />}
        </div>
      </div>
    </div>
  );
}

/* ---- Articles Tab ---- */
function ArticlesTab({ topic }) {
  const [selected, setSelected] = useState(topic.articles[0]);

  return (
    <div className="articles-layout">
      <aside className="articles-sidebar">
        {topic.articles.map(a => (
          <button key={a.id} className={`article-item ${selected.id === a.id ? 'active' : ''}`}
            onClick={() => setSelected(a)}>
            <strong>{a.title}</strong>
            <span>{a.readTime} read</span>
          </button>
        ))}
      </aside>

      <article className="article-body">
        <h2 className="article-title">{selected.title}</h2>
        <p className="article-time">{selected.readTime} read</p>
        <div className="article-text">
          {selected.content.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        {selected.equations?.length > 0 && (
          <div className="article-equations">
            <h3 className="eq-header">Key Equations</h3>
            <div className="eq-grid">
              {selected.equations.map((eq, i) => (
                <div key={i} className="eq-card">
                  <p className="eq-label">{eq.label}</p>
                  <div className="eq-display">
                    <LatexRenderer tex={eq.tex} display />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

/* ---- Math Tools Tab ---- */
function MathToolsTab({ topic }) {
  const [input, setInput] = useState('\\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}');
  const [rendered, setRendered] = useState(input);
  const [a, setA] = useState('1');
  const [b, setB] = useState('-5');
  const [c, setC] = useState('6');
  const [result, setResult] = useState(null);

  const solve = () => {
    const av = parseFloat(a), bv = parseFloat(b), cv = parseFloat(c);
    if (isNaN(av) || isNaN(bv) || isNaN(cv) || av === 0) {
      setResult({ error: 'Enter valid values. a must be non-zero.' }); return;
    }
    const disc = bv * bv - 4 * av * cv;
    if (disc > 0) {
      const x1 = ((-bv + Math.sqrt(disc)) / (2 * av)).toFixed(4);
      const x2 = ((-bv - Math.sqrt(disc)) / (2 * av)).toFixed(4);
      setResult({ type: 'two', x1, x2, disc: disc.toFixed(4) });
    } else if (disc === 0) {
      const x = (-bv / (2 * av)).toFixed(4);
      setResult({ type: 'one', x, disc: 0 });
    } else {
      const re = (-bv / (2 * av)).toFixed(4);
      const im = (Math.sqrt(-disc) / (2 * av)).toFixed(4);
      setResult({ type: 'complex', re, im, disc: disc.toFixed(4) });
    }
  };

  const presets = [
    { label: 'Quadratic Formula', tex: '\\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}' },
    { label: "Euler's Identity",  tex: 'e^{i\\pi} + 1 = 0' },
    { label: "Maxwell's 1st",     tex: '\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}' },
    { label: 'Fourier Transform',  tex: '\\hat{f}(\\xi) = \\int_{-\\infty}^{\\infty} f(x)e^{-2\\pi ix\\xi}\\,dx' },
    { label: "Schrödinger Eq.",   tex: 'i\\hbar\\frac{\\partial}{\\partial t}\\Psi = \\hat{H}\\Psi' },
  ];

  return (
    <div className="tools-grid">
      <div className="tool-card">
        <h3 className="tool-title">LaTeX Equation Renderer</h3>
        <p className="tool-desc">Type any LaTeX expression to render it beautifully.</p>
        <div className="latex-presets">
          {presets.map(p => (
            <button key={p.label} className="preset-btn" onClick={() => { setInput(p.tex); setRendered(p.tex); }}>
              {p.label}
            </button>
          ))}
        </div>
        <textarea
          className="latex-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter LaTeX..."
          rows={3}
        />
        <button className="tool-btn" onClick={() => setRendered(input)}>Render Equation</button>
        <div className="latex-output">
          {rendered ? <LatexRenderer tex={rendered} display /> : <span className="muted">Your equation will appear here</span>}
        </div>
      </div>

      <div className="tool-card">
        <h3 className="tool-title">Quadratic Equation Solver</h3>
        <p className="tool-desc">Solve ax² + bx + c = 0 instantly.</p>
        <div className="solver-inputs">
          {[['a', a, setA], ['b', b, setB], ['c', c, setC]].map(([lbl, val, set]) => (
            <div key={lbl} className="solver-field">
              <label className="solver-label">{lbl}</label>
              <input className="solver-input" type="number" value={val} onChange={e => set(e.target.value)} />
            </div>
          ))}
        </div>
        <button className="tool-btn" onClick={solve}>Solve</button>
        {result && (
          <div className={`solver-result ${result.error ? 'error' : ''}`}>
            {result.error ? result.error : (
              <>
                <p className="res-label">Discriminant: <strong>{result.disc}</strong></p>
                {result.type === 'two'     && <p>x₁ = <strong>{result.x1}</strong>, x₂ = <strong>{result.x2}</strong></p>}
                {result.type === 'one'     && <p>x = <strong>{result.x}</strong> (repeated root)</p>}
                {result.type === 'complex' && <p>x = {result.re} ± {result.im}i (complex roots)</p>}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---- Chemistry Tools ---- */
function ChemToolsTab() {
  const [selMol, setSelMol] = useState(molecules[0]);
  const [selEl, setSelEl]   = useState(null);

  return (
    <div className="tools-grid">
      <div className="tool-card">
        <h3 className="tool-title">3D Molecular Viewer</h3>
        <p className="tool-desc">Drag to rotate. Select a molecule below.</p>
        <div className="mol-selector">
          {molecules.map(m => (
            <button key={m.id} className={`mol-btn ${selMol.id === m.id ? 'active' : ''}`}
              style={{ '--m-color': m.color }} onClick={() => setSelMol(m)}>
              <span className="mol-formula">{m.formula}</span>
              <span className="mol-name">{m.name}</span>
            </button>
          ))}
        </div>
        <div className="mol-viewer-wrap">
          <MoleculeViewer molecule={selMol} height={260} />
        </div>
        <p className="mol-info"><strong>{selMol.name}</strong> — {selMol.formula} — {selMol.atoms.length} atoms, {selMol.bonds.length} bonds</p>
      </div>

      <div className="tool-card">
        <h3 className="tool-title">Element Explorer</h3>
        <p className="tool-desc">Click any element to view its properties.</p>
        <div className="element-grid">
          {periodicElements.map(el => (
            <button key={el.symbol} className={`el-tile ${selEl?.symbol === el.symbol ? 'active' : ''}`}
              style={{ '--el-color': el.color }} onClick={() => setSelEl(el)}>
              <span className="el-num">{el.num}</span>
              <span className="el-sym">{el.symbol}</span>
            </button>
          ))}
        </div>
        {selEl && (
          <div className="el-detail">
            <div className="el-detail-badge" style={{ background: selEl.color }}>{selEl.symbol}</div>
            <div className="el-detail-info">
              <h4>{selEl.name}</h4>
              <p>Atomic Number: <strong>{selEl.num}</strong></p>
              <p>Atomic Mass: <strong>{selEl.mass} u</strong></p>
              <p>Classification: <strong>{selEl.group}</strong></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---- Physics Tools ---- */
function PhysicsToolsTab({ topic }) {
  const [mass, setMass]   = useState('10');
  const [vel, setVel]     = useState('0');
  const [time, setTime]   = useState('5');
  const [gResult, setGR]  = useState(null);

  const calcFreefall = () => {
    const m = parseFloat(mass), v0 = parseFloat(vel), t = parseFloat(time);
    if (isNaN(m) || isNaN(v0) || isNaN(t)) return;
    const g = 9.81;
    const vf = v0 + g * t;
    const dist = v0 * t + 0.5 * g * t * t;
    const ke = 0.5 * m * vf * vf;
    setGR({ vf: vf.toFixed(2), dist: dist.toFixed(2), ke: ke.toFixed(2) });
  };

  return (
    <div className="tools-grid">
      <div className="tool-card">
        <h3 className="tool-title">Freefall Calculator</h3>
        <p className="tool-desc">Calculate motion under gravity (g = 9.81 m/s²).</p>
        <div className="solver-inputs" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
          {[['Mass (kg)', mass, setMass], ['Initial v (m/s)', vel, setVel], ['Time (s)', time, setTime]].map(([lbl, val, set]) => (
            <div key={lbl} className="solver-field">
              <label className="solver-label">{lbl}</label>
              <input className="solver-input" type="number" value={val} onChange={e => set(e.target.value)} />
            </div>
          ))}
        </div>
        <button className="tool-btn" onClick={calcFreefall}>Calculate</button>
        {gResult && (
          <div className="solver-result">
            <p>Final velocity: <strong>{gResult.vf} m/s</strong></p>
            <p>Distance fallen: <strong>{gResult.dist} m</strong></p>
            <p>Kinetic energy: <strong>{gResult.ke} J</strong></p>
          </div>
        )}
      </div>

      <div className="tool-card">
        <h3 className="tool-title">Key Equations</h3>
        <p className="tool-desc">Fundamental physics relationships rendered in LaTeX.</p>
        <div className="eq-grid">
          {topic.articles.flatMap(a => a.equations || []).map((eq, i) => (
            <div key={i} className="eq-card">
              <p className="eq-label">{eq.label}</p>
              <div className="eq-display"><LatexRenderer tex={eq.tex} display /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---- Generic Science Tools ---- */
function ScienceToolsTab({ topic }) {
  return (
    <div className="tools-grid">
      <div className="tool-card" style={{ gridColumn: '1 / -1' }}>
        <h3 className="tool-title">Key Equations for {topic.label}</h3>
        <p className="tool-desc">Core formulas for this subject, rendered with LaTeX.</p>
        <div className="eq-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
          {topic.articles.flatMap(a => a.equations || []).map((eq, i) => (
            <div key={i} className="eq-card">
              <p className="eq-label">{eq.label}</p>
              <div className="eq-display"><LatexRenderer tex={eq.tex} display /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---- Problems Tab ---- */
function ProblemsTab({ topic }) {
  const [shown, setShown] = useState({});
  const [answered, setAnswered] = useState({});

  const diffColor = { Easy: '#52B788', Medium: '#C9A84C', Hard: '#E07A5F' };

  return (
    <div className="problems-list">
      <div className="problems-header">
        <h2 className="tool-title">Practice Problems</h2>
        <p className="tool-desc">{topic.problems.length} problems for {topic.label}. Try each before revealing the answer.</p>
      </div>
      {topic.problems.map((p, i) => (
        <div key={i} className={`problem-card ${answered[i] ? 'answered' : ''}`}>
          <div className="problem-top">
            <span className="problem-num">Problem {i + 1}</span>
            <span className="problem-diff" style={{ color: diffColor[p.difficulty], background: `${diffColor[p.difficulty]}18` }}>{p.difficulty}</span>
          </div>
          <p className="problem-q">{p.q}</p>
          {shown[i] && (
            <div className="problem-answer fade-in">
              <div className="answer-hint"><strong>Hint:</strong> {p.hint}</div>
              <div className="answer-val"><strong>Answer:</strong> {p.a}</div>
            </div>
          )}
          <div className="problem-actions">
            {!shown[i] && (
              <button className="tool-btn secondary" onClick={() => setShown({ ...shown, [i]: true })}>
                Show Hint & Answer
              </button>
            )}
            <button
              className={`tool-btn ${answered[i] ? 'done' : 'secondary'}`}
              onClick={() => setAnswered({ ...answered, [i]: !answered[i] })}>
              {answered[i] ? 'Unmark' : 'Mark as Done'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

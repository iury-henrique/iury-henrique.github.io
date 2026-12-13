import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icon from '../icons.jsx';
import { profile } from '../data.js';
import { useReducedMotion } from '../hooks.js';

// Posições no "canvas" (unidades virtuais). "wide" = telas largas, "tall" = celular.
const LAYOUTS = {
  wide: {
    W: 600, H: 530, dir: 'h',
    note: { x: 0, y: 0, w: 214 },
    trig: { cx: 54, cy: 232, s: 72 },
    agent: { cx: 282, cy: 232, w: 252 },
    subs: [{ cx: 206, cy: 380 }, { cx: 282, cy: 380 }, { cx: 358, cy: 380 }],
    subS: 52,
    outs: [{ cx: 548, cy: 142 }, { cx: 548, cy: 312 }],
    outS: 72,
    panel: { x: 404, y: 398, w: 196 },
    labelW: 104,
  },
  tall: {
    W: 340, H: 730, dir: 'v',
    note: { x: 0, y: 0, w: 340 },
    trig: { cx: 120, cy: 140, s: 64 },
    agent: { cx: 132, cy: 318, w: 248 },
    subs: [{ cx: 308, cy: 258 }, { cx: 308, cy: 318 }, { cx: 308, cy: 378 }],
    subS: 46,
    outs: [{ cx: 90, cy: 498 }, { cx: 250, cy: 498 }],
    outS: 64,
    panel: { x: 0, y: 600, w: 340 },
    labelW: 130,
  },
};

const SUBS = [
  { icon: 'spark', short: 'IA', label: 'Modelo de IA' },
  { icon: 'workflow', short: 'n8n', label: 'n8n' },
  { icon: 'plug', short: 'API', label: 'Integrações' },
];

const OUTS = [
  { icon: 'send', label: 'Processo automatizado' },
  { icon: 'users', label: 'Equipe no que importa' },
];

// 0 parado · 1 gatilho · 2 agente pensando · 3 saídas · 4 sucesso
const PHASE_MS = [1700, 1100, 2200, 1100, 4800];
const STATUS = ['Aguardando', 'Recebendo dados', 'Executando…', 'Enviando…', 'Concluído'];

const OUTPUT = [
  [['{', 'p']],
  [['  "status"', 'k'], [': ', 'p'], ['"automatizado"', 's'], [',', 'p']],
  [['  "trabalho_manual"', 'k'], [': ', 'p'], ['0', 'n'], [',', 'p']],
  [['  "equipe"', 'k'], [': ', 'p'], ['"no que importa"', 's']],
  [['}', 'p']],
];
const OUT_LEN = OUTPUT.reduce((n, line) => n + line.reduce((m, [t]) => m + t.length, 0), 0);

function curveH(x1, y1, x2, y2) {
  const dx = Math.max(24, (x2 - x1) / 2);
  const c1 = [x1 + dx, y1];
  const c2 = [x2 - dx, y2];
  return {
    d: `M${x1} ${y1} C${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${x2} ${y2}`,
    mid: [(x1 + 3 * c1[0] + 3 * c2[0] + x2) / 8, (y1 + 3 * c1[1] + 3 * c2[1] + y2) / 8],
  };
}

function curveV(x1, y1, x2, y2) {
  const dy = Math.max(24, (y2 - y1) / 2);
  const c1 = [x1, y1 + dy];
  const c2 = [x2, y2 - dy];
  return {
    d: `M${x1} ${y1} C${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${x2} ${y2}`,
    mid: [(x1 + 3 * c1[0] + 3 * c2[0] + x2) / 8, (y1 + 3 * c1[1] + 3 * c2[1] + y2) / 8],
  };
}

function Typed({ count }) {
  let left = count;
  return OUTPUT.map((line, i) => (
    <div className="ol" key={i}>
      {line.map(([text, cls], j) => {
        if (left <= 0) return null;
        const part = text.slice(0, left);
        left -= text.length;
        return (
          <span key={j} className={`t-${cls}`}>
            {part}
          </span>
        );
      })}
      {'​'}
    </div>
  ));
}

export default function WorkflowCanvas() {
  const reduced = useReducedMotion();
  const outerRef = useRef(null);
  const boardRef = useRef(null);
  const refs = useRef({});
  const [tall, setTall] = useState(false);
  const [phase, setPhase] = useState(reduced ? 4 : 0);
  const [runs, setRuns] = useState(reduced ? 1 : 0);
  const [typed, setTyped] = useState(reduced ? OUT_LEN : 0);
  const [geo, setGeo] = useState({ w: 0, h: 0, edges: [] });

  const L = tall ? LAYOUTS.tall : LAYOUTS.wide;
  const h = L.dir === 'h';
  const ref = (key) => (el) => {
    refs.current[key] = el;
  };

  // Escolhe o layout pela largura disponível
  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => setTall(entry.contentRect.width < 440));
    ro.observe(outerRef.current);
    return () => ro.disconnect();
  }, []);

  // Desenha as conexões a partir da posição real de cada nó
  useLayoutEffect(() => {
    const board = boardRef.current;
    const measure = () => {
      const b = board.getBoundingClientRect();
      const R = (key) => {
        const r = refs.current[key].getBoundingClientRect();
        const l = r.left - b.left;
        const t = r.top - b.top;
        return { l, t, r: l + r.width, b: t + r.height, cx: l + r.width / 2, cy: t + r.height / 2, w: r.width, h: r.height };
      };
      const T = R('trig');
      const A = R('agent');
      const S = [0, 1, 2].map((i) => R(`sub${i}`));
      const O = [0, 1].map((i) => R(`out${i}`));
      const main = (p, q) => (h ? curveH(p.r, p.cy, q.l, q.cy) : curveV(p.cx, p.b, q.cx, q.t));
      const edges = [
        { id: 'in', kind: 'in', ...main(T, A) },
        ...O.map((o, i) => ({ id: `out${i}`, kind: 'out', ...main(A, o) })),
        ...S.map((s, i) => {
          const f = 0.25 + i * 0.25;
          const c = h ? curveV(A.l + A.w * f, A.b, s.cx, s.t) : curveH(A.r, A.t + A.h * f, s.l, s.cy);
          return { id: `sub${i}`, kind: 'sub', ...c };
        }),
      ];
      setGeo({ w: b.width, h: b.height, edges });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(board);
    Object.values(refs.current).forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, [L, h]);

  // Ciclo automático de execução
  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => {
      if (phase === 4) setPhase(0);
      else {
        if (phase === 0) setRuns((r) => r + 1);
        setPhase(phase + 1);
      }
    }, PHASE_MS[phase]);
    return () => clearTimeout(t);
  }, [phase, reduced]);

  // Saída "digitando" quando a execução termina
  useEffect(() => {
    if (phase !== 4) {
      setTyped(0);
      return;
    }
    if (reduced) {
      setTyped(OUT_LEN);
      return;
    }
    const t = setInterval(() => setTyped((n) => Math.min(OUT_LEN, n + 2)), 22);
    return () => clearInterval(t);
  }, [phase, reduced]);

  const run = () => {
    setRuns((r) => r + 1);
    setPhase(reduced ? 4 : 1);
  };

  const pct = (v, total) => `${(v / total) * 100}%`;
  const rect = (p) => ({ left: pct(p.x, L.W), top: pct(p.y, L.H), width: pct(p.w, L.W) });
  // posiciona um nó pelo centro da caixa; o texto fica embaixo (ou ao lado)
  const boxAt = (p, s, labelW) => ({
    left: pct(labelW ? p.cx - labelW / 2 : p.cx - s / 2, L.W),
    top: pct(p.cy - s / 2, L.H),
    width: labelW ? pct(labelW, L.W) : undefined,
    '--s': s,
  });

  const st = (activeAt, doneFrom, doneOnlyAtEnd) => {
    if (phase === activeAt) return 'is-active';
    if (doneOnlyAtEnd ? phase === 4 : phase >= doneFrom) return 'is-done';
    return '';
  };
  const trigState = st(1, 2);
  const agentState = st(2, 3);
  const subState = st(2, 3);
  const outState = st(3, 4, true);
  const edgeState = (kind) => {
    const at = kind === 'in' ? 1 : kind === 'sub' ? 2 : 3;
    if (phase === at) return 'on';
    if (kind === 'out' ? phase === 4 : phase > at) return 'ok';
    return '';
  };

  const log =
    phase === 0 && runs === 0
      ? 'Pronto para executar'
      : phase === 4
        ? `Execução #${runs} · sucesso`
        : phase === 0
          ? 'Aguardando o próximo gatilho'
          : `Execução #${runs} em andamento…`;

  return (
    <div className="flow-frame">
      <div className="flow-top">
        <span className="flow-name">
          <Icon name="workflow" size={16} /> Workflow · {profile.name}
        </span>
        <span className="flow-active">
          <i /> Ativo
        </span>
      </div>

      <div className="flow" ref={outerRef}>
        <div className={`flow-fit fit-${L.dir}`}>
          <div
            className={`flow-board dir-${L.dir}`}
            ref={boardRef}
            style={{ '--W': L.W, aspectRatio: `${L.W} / ${L.H}` }}
            role="img"
            aria-label="Ilustração de um workflow: uma nova demanda chega, o agente Iury Henrique usa IA, n8n e integrações, e entrega um processo automatizado e uma equipe livre para o que importa."
          >
            <svg className="flow-edges" viewBox={`0 0 ${geo.w || 1} ${geo.h || 1}`} aria-hidden="true">
              {geo.edges.map((e) => {
                const s = edgeState(e.kind);
                return (
                  <g key={e.id}>
                    <path d={e.d} className={`edge ${e.kind === 'sub' ? 'sub' : ''} ${s}`} />
                    {s === 'on' && !reduced && e.kind !== 'sub' && (
                      <g className="packet">
                        <circle r="10" className="halo" />
                        <circle r="4.5" />
                        <animateMotion dur="0.85s" repeatCount="indefinite" path={e.d} />
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            {geo.edges
              .filter((e) => e.kind !== 'sub' && edgeState(e.kind) === 'ok')
              .map((e) => (
                <span key={`l-${e.id}`} className="eitem" style={{ left: e.mid[0], top: e.mid[1] }}>
                  1 item
                </span>
              ))}

            <div className="note" style={rect(L.note)}>
              <b>Oi, eu sou o Iury!</b>
              <span>
                Clique em <em>Executar workflow</em> e veja como eu transformo trabalho manual em automação.
              </span>
            </div>

            <div className={`wn trig ${h ? '' : 'side'} ${trigState}`} style={boxAt(L.trig, L.trig.s, h ? L.labelW : null)}>
              <div className="wn-box p-out" ref={ref('trig')}>
                <span className="tick">
                  <Icon name="check" />
                </span>
                <Icon name="bolt" className="wn-ic" />
              </div>
              <div className="wn-label">
                <b>Nova demanda</b>
                <span>Gatilho</span>
              </div>
            </div>

            <div
              className={`agent p-in p-out ${agentState}`}
              ref={ref('agent')}
              style={{ left: pct(L.agent.cx - L.agent.w / 2, L.W), top: pct(L.agent.cy, L.H), width: pct(L.agent.w, L.W) }}
            >
              <span className="tick">
                <Icon name="check" />
              </span>
              <div className="agent-av">
                <img src={profile.avatar} alt="" />
              </div>
              <div className="agent-tx">
                <span className="agent-k">
                  <Icon name="bot" /> Agente de automação
                </span>
                <b>{profile.name}</b>
                <span className={`agent-st ${phase === 4 ? 'ok' : phase > 0 ? 'run' : ''}`}>
                  <Icon name={phase === 4 ? 'check' : phase > 0 ? 'loader' : 'clock'} className={phase > 0 && phase < 4 ? 'spin' : ''} />
                  {STATUS[phase]}
                </span>
              </div>
              <span className="dport d1" />
              <span className="dport d2" />
              <span className="dport d3" />
            </div>

            {SUBS.map((s, i) => (
              <div key={s.label} className={`wn sub ${subState}`} style={boxAt(L.subs[i], L.subS, h ? 76 : null)}>
                <div className="wn-box round" ref={ref(`sub${i}`)} style={{ transitionDelay: `${i * 0.35}s` }}>
                  {h ? <Icon name={s.icon} className="wn-ic" /> : <span className="wn-short">{s.short}</span>}
                </div>
                {h && (
                  <div className="wn-label">
                    <span>{s.label}</span>
                  </div>
                )}
              </div>
            ))}

            {OUTS.map((o, i) => (
              <div key={o.label} className={`wn out ${outState}`} style={boxAt(L.outs[i], L.outS, L.labelW)}>
                <div className="wn-box p-in" ref={ref(`out${i}`)}>
                  <span className="tick">
                    <Icon name="check" />
                  </span>
                  <Icon name={o.icon} className="wn-ic" />
                </div>
                <div className="wn-label">
                  <b>{o.label}</b>
                </div>
              </div>
            ))}

            <div className={`opanel ${phase === 4 ? 'ok' : ''}`} style={rect(L.panel)}>
              <div className="op-head">
                <span>Saída</span>
                <span className="op-badge">{phase === 4 ? '1 item' : '—'}</span>
              </div>
              <div className="op-code">
                {phase === 4 ? <Typed count={typed} /> : <div className="ol t-c">// aguardando execução</div>}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flow-bottom">
        <button type="button" className="btn-run" onClick={run}>
          <Icon name="play" size={16} /> Executar workflow
        </button>
        <span className="flow-log">{log}</span>
      </div>
    </div>
  );
}

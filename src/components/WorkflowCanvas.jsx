import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icon from '../icons.jsx';
import { profile } from '../data.js';
import { useReducedMotion } from '../hooks.js';

// Posição de cada nó (cx/cy = centro). "wide" para telas largas, "tall" para celular.
const LAYOUTS = {
  wide: {
    W: 560, H: 410, dir: 'h',
    nodes: {
      in1: { cx: 68, cy: 80, w: 136 },
      in2: { cx: 68, cy: 330, w: 136 },
      core: { cx: 280, cy: 205, w: 172 },
      out1: { cx: 492, cy: 80, w: 136 },
      out2: { cx: 492, cy: 330, w: 136 },
    },
  },
  tall: {
    W: 320, H: 620, dir: 'v',
    nodes: {
      in1: { cx: 76, cy: 44, w: 148 },
      in2: { cx: 244, cy: 44, w: 148 },
      core: { cx: 160, cy: 310, w: 186 },
      out1: { cx: 76, cy: 576, w: 148 },
      out2: { cx: 244, cy: 576, w: 148 },
    },
  },
};

const SIDE_NODES = [
  { id: 'in1', kicker: 'Gatilho', title: 'Tarefa repetitiva', icon: 'bolt', type: 'in' },
  { id: 'in2', kicker: 'Entrada', title: 'Dados espalhados', icon: 'database', type: 'in' },
  { id: 'out1', kicker: 'Saída', title: 'Processo automático', icon: 'workflow', type: 'out' },
  { id: 'out2', kicker: 'Resultado', title: 'Equipe no que importa', icon: 'users', type: 'out' },
];

const EDGES = [
  ['in1', 'core', 'in'],
  ['in2', 'core', 'in'],
  ['core', 'out1', 'out'],
  ['core', 'out2', 'out'],
];

// Fases da execução: 0 parado, 1 entradas, 2 processando, 3 saídas, 4 sucesso
const PHASE_MS = [900, 1300, 1500, 1200, 2800];

const STATUS = [
  { text: 'Aguardando gatilho', icon: 'clock', cls: '' },
  { text: 'Recebendo dados…', icon: 'loader', cls: 'run', spin: true },
  { text: 'Executando…', icon: 'loader', cls: 'run', spin: true },
  { text: 'Enviando resultados…', icon: 'loader', cls: 'run', spin: true },
  { text: 'Sucesso', icon: 'check', cls: 'ok' },
];

export default function WorkflowCanvas() {
  const reduced = useReducedMotion();
  const outerRef = useRef(null);
  const boardRef = useRef(null);
  const nodeRefs = useRef({});
  const [tall, setTall] = useState(false);
  const [phase, setPhase] = useState(reduced ? 4 : 0);
  const [runs, setRuns] = useState(reduced ? 1 : 0);
  const [geo, setGeo] = useState({ w: 0, h: 0, edges: [] });

  const L = tall ? LAYOUTS.tall : LAYOUTS.wide;

  // Escolhe o layout pela largura disponível
  useEffect(() => {
    const el = outerRef.current;
    const ro = new ResizeObserver(([entry]) => setTall(entry.contentRect.width < 460));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Desenha as conexões a partir da posição real dos nós
  useLayoutEffect(() => {
    const board = boardRef.current;
    const measure = () => {
      const b = board.getBoundingClientRect();
      const edges = EDGES.map(([from, to, kind]) => {
        const ra = nodeRefs.current[from].getBoundingClientRect();
        const rb = nodeRefs.current[to].getBoundingClientRect();
        let d;
        if (L.dir === 'h') {
          const x1 = ra.right - b.left, y1 = ra.top + ra.height / 2 - b.top;
          const x2 = rb.left - b.left, y2 = rb.top + rb.height / 2 - b.top;
          const dx = (x2 - x1) / 2;
          d = `M${x1} ${y1} C${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
        } else {
          const x1 = ra.left + ra.width / 2 - b.left, y1 = ra.bottom - b.top;
          const x2 = rb.left + rb.width / 2 - b.left, y2 = rb.top - b.top;
          const dy = (y2 - y1) / 2;
          d = `M${x1} ${y1} C${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
        }
        return { id: `${from}-${to}`, d, kind };
      });
      setGeo({ w: b.width, h: b.height, edges });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(board);
    Object.values(nodeRefs.current).forEach((n) => n && ro.observe(n));
    return () => ro.disconnect();
  }, [L]);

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

  const run = () => {
    setRuns((r) => r + 1);
    setPhase(reduced ? 4 : 1);
  };

  const pos = (id) => {
    const p = L.nodes[id];
    return {
      left: `${((p.cx - p.w / 2) / L.W) * 100}%`,
      top: `${(p.cy / L.H) * 100}%`,
      width: `${(p.w / L.W) * 100}%`,
    };
  };

  const sideState = (type) => {
    const activeAt = type === 'in' ? 1 : 3;
    if (phase === activeAt) return 'is-active';
    if (type === 'in' ? phase >= 2 : phase === 4) return 'is-done';
    return '';
  };
  const coreState = phase === 2 ? 'is-active' : phase >= 3 ? 'is-done' : '';
  const edgeState = (kind) => {
    const activeAt = kind === 'in' ? 1 : 3;
    if (phase === activeAt) return 'on';
    if (kind === 'in' ? phase >= 2 : phase === 4) return 'ok';
    return '';
  };

  const st = STATUS[phase];
  const log =
    phase === 0 && runs === 0
      ? 'Pronto para executar'
      : phase === 4
        ? `Execução #${runs} concluída com sucesso`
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
          aria-label="Ilustração de um workflow de automação: uma tarefa repetitiva e dados espalhados entram no nó do Iury e saem como um processo automático e uma equipe livre para o que importa."
        >
          <svg className="flow-edges" viewBox={`0 0 ${geo.w || 1} ${geo.h || 1}`} aria-hidden="true">
            {geo.edges.map((e) => {
              const s = edgeState(e.kind);
              return (
                <g key={e.id}>
                  <path d={e.d} className={`edge ${s}`} />
                  {s === 'on' && !reduced && (
                    <circle r="4.5" className="pulse">
                      <animateMotion dur="0.9s" repeatCount="indefinite" path={e.d} />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {SIDE_NODES.map((n) => (
            <div
              key={n.id}
              ref={(el) => (nodeRefs.current[n.id] = el)}
              className={`node ${n.type === 'in' ? 'p-out' : 'p-in'} ${sideState(n.type)}`}
              style={pos(n.id)}
              aria-hidden="true"
            >
              <span className="tick">
                <Icon name="check" />
              </span>
              <div className="node-k">
                <span className="node-ic">
                  <Icon name={n.icon} />
                </span>
                {n.kicker}
              </div>
              <div className="node-t">{n.title}</div>
            </div>
          ))}

          <div
            ref={(el) => (nodeRefs.current.core = el)}
            className={`node core p-in p-out ${coreState}`}
            style={pos('core')}
            aria-hidden="true"
          >
            <span className="tick">
              <Icon name="check" />
            </span>
            <div className="core-photo">
              <img src={profile.avatar} alt="" />
            </div>
            <div className="core-name">{profile.name}</div>
            <div className="core-role">Automação & IA</div>
            <div className={`core-status ${st.cls}`}>
              <Icon name={st.icon} className={st.spin ? 'spin' : ''} />
              {st.text}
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

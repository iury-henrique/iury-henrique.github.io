import { useEffect, useRef, useState } from 'react';
import Icon from '../icons.jsx';
import { certs, journeyTypes, site } from '../data.js';
import { journey, whenText } from '../journey.js';
import { useEditMode, useReducedMotion } from '../hooks.js';
import JourneyForm from './JourneyForm.jsx';

const STEP_MS = 1500;
const typeOf = (item) => journeyTypes[item?.type] || journeyTypes.trabalho;
const ghUrl = (action, file) => `https://github.com/${site.repo}/${action}/${site.branch}/content/journey/${file}`;

export default function Journey() {
  const reduced = useReducedMotion();
  const [edit, exitEdit] = useEditMode();
  const n = journey.length;
  const [sel, setSel] = useState(n - 1);
  // at: -2 nunca executou · -1 gatilho · 0..n-1 etapa em execução · n concluído
  const [at, setAt] = useState(-2);
  const [running, setRunning] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const trackRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(
      () => {
        if (at >= n - 1) {
          setRunning(false);
          setAt(n);
        } else {
          setAt(at + 1);
          setSel(at + 1);
        }
      },
      at < 0 ? 700 : STEP_MS
    );
    return () => clearTimeout(t);
  }, [running, at, n]);

  // Mantém a etapa selecionada à vista: rola a trilha (horizontal)
  // ou, no celular, a página enquanto o workflow está executando.
  useEffect(() => {
    const track = trackRef.current;
    const node = itemRefs.current[sel];
    if (!track || !node) return;
    if (!running) return;
    const behavior = reduced ? 'auto' : 'smooth';
    const vertical = getComputedStyle(track.firstElementChild).flexDirection === 'column';
    if (vertical) {
      node.scrollIntoView({ block: 'nearest', behavior });
    } else if (track.scrollWidth > track.clientWidth + 2) {
      track.scrollTo({ left: node.offsetLeft - (track.clientWidth - node.offsetWidth) / 2, behavior });
    }
  }, [sel, reduced, running]);

  const start = () => {
    if (!n) return;
    if (reduced) {
      setAt(n);
      setSel(n - 1);
      return;
    }
    setAt(-1);
    setRunning(true);
  };

  const pick = (i) => {
    setRunning(false);
    setSel(i);
  };

  const trigState = running && at === -1 ? 'on' : at >= 0 ? 'done' : '';
  const nodeState = (i) => (running && at === i ? 'on' : at > i ? 'done' : '');
  const linkState = (i) => (running && at === i ? 'run' : at > i || (at === i && !running) ? 'ok' : '');

  const status =
    at === -2
      ? `${n} etapas · clique em executar`
      : running
        ? at < 0
          ? 'Iniciando…'
          : `Executando etapa ${at + 1} de ${n}…`
        : at >= n
          ? `Trajetória executada · ${n} etapas`
          : `Pausado na etapa ${sel + 1} de ${n}`;

  const item = journey[sel];
  const type = typeOf(item);

  return (
    <section id="trajetoria" className="band">
      <div className="wrap">
        <div className="jt-head">
          <div className="sec-head">
            <h2>Trajetória</h2>
            <p>Ficou curioso sobre o caminho até aqui? Execute o workflow e acompanhe etapa por etapa.</p>
          </div>
          <div className="jt-run">
            <button type="button" className="btn btn-accent" onClick={start} disabled={running || !n}>
              <Icon name="play" size={16} className="fill" /> {at >= n ? 'Executar de novo' : 'Executar trajetória'}
            </button>
            <span className={`jt-status ${at >= n ? 'ok' : running ? 'run' : ''}`}>{status}</span>
          </div>
        </div>

        {edit && (
          <div className="edit-bar">
            <span>
              <b>Modo edição</b> · só aparece neste navegador.
            </span>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setFormOpen(true)}>
              <Icon name="plus" size={16} /> Adicionar etapa
            </button>
            <button type="button" className="linkbtn" onClick={exitEdit}>
              Sair do modo edição
            </button>
          </div>
        )}

        <div className={`jt-canvas ${edit ? 'editing' : ''}`}>
          <div className="jt-track" ref={trackRef}>
            <ol className="jt">
              <li className={`jt-trig ${trigState}`}>
                <button
                  type="button"
                  className="jt-trig-btn"
                  onClick={start}
                  disabled={running || !n}
                  aria-label="Executar o workflow da trajetória"
                >
                  <Icon name={trigState === 'done' ? 'check' : 'play'} size={22} className={trigState === 'done' ? '' : 'fill'} />
                </button>
                <span className="jt-trig-lbl">Início</span>
              </li>

              {journey.map((j, i) => {
                const t = typeOf(j);
                return (
                  <li key={j.file} ref={(el) => (itemRefs.current[i] = el)} className={`jt-item ${nodeState(i)}`}>
                    <span className={`jt-link ${linkState(i)}`} aria-hidden="true">
                      <i />
                    </span>
                    <button
                      type="button"
                      className={`jt-node ${sel === i ? 'sel' : ''}`}
                      aria-pressed={sel === i}
                      onClick={() => pick(i)}
                    >
                      <span className="tick" aria-hidden="true">
                        <Icon name="check" size={12} strokeWidth="3" />
                      </span>
                      <span className="jt-top">
                        <span className="jt-ic" aria-hidden="true">
                          <Icon name={t.icon} size={19} />
                        </span>
                        <span className="jt-when">{whenText(j)}</span>
                      </span>
                      <span className="jt-title">{j.title}</span>
                      <span className="jt-org">{j.org}</span>
                      {j.text && <span className="jt-text">{j.text}</span>}
                    </button>
                  </li>
                );
              })}

              {edit && (
                <li className="jt-item jt-add-li">
                  <span className="jt-link" aria-hidden="true">
                    <i />
                  </span>
                  <button type="button" className="jt-add" onClick={() => setFormOpen(true)}>
                    <span className="jt-add-plus">
                      <Icon name="plus" size={22} />
                    </span>
                    Adicionar etapa
                  </button>
                </li>
              )}
            </ol>
          </div>

          {item && (
            <div className="jt-panel">
              <span className="jt-panel-ic" aria-hidden="true">
                <Icon name={type.icon} size={24} />
              </span>
              <div className="jt-panel-body">
                <div className="jt-panel-meta">
                  <span className="jt-pill">{type.label}</span>
                  <span>{whenText(item)}</span>
                  <span>
                    Etapa {sel + 1} de {n}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p className="jt-panel-org">{item.org}</p>
                {item.text && <p className="jt-panel-text">{item.text}</p>}
                {edit && (
                  <div className="jt-edit">
                    <a href={ghUrl('edit', item.file)} target="_blank" rel="noreferrer">
                      <Icon name="pencil" size={16} /> Editar no GitHub
                    </a>
                    <a href={ghUrl('delete', item.file)} target="_blank" rel="noreferrer">
                      <Icon name="trash" size={16} /> Remover
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="certs">
          <h3>
            Certificações <span className="count">{certs.length}</span>
          </h3>
          <ul className="cert-grid">
            {certs.map((c) => (
              <li key={c.name}>
                <span className="ck">
                  <Icon name="check" size={13} strokeWidth="2.6" />
                </span>
                <span>
                  <span className="cn">{c.name}</span>
                  <span className="cb">{c.by}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {formOpen && <JourneyForm onClose={() => setFormOpen(false)} />}
    </section>
  );
}

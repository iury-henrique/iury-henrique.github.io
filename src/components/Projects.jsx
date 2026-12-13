import { useEffect, useState } from 'react';
import Icon from '../icons.jsx';
import { featured, projects } from '../data.js';
import { useReducedMotion } from '../hooks.js';

export default function Projects() {
  const reduced = useReducedMotion();
  const total = featured.steps.length;
  // passo atual da animação; depois do último, fica tudo verde por um tempo
  const [step, setStep] = useState(reduced ? total : 0);

  useEffect(() => {
    if (reduced) {
      setStep(total);
      return;
    }
    const t = setInterval(() => setStep((s) => (s + 1) % (total + 3)), 1200);
    return () => clearInterval(t);
  }, [reduced, total]);

  return (
    <section id="projetos" className="band projects">
      <div className="wrap">
        <div className="sec-head">
          <h2>Projetos</h2>
          <p>Automações reais, rodando no dia a dia de quem usa.</p>
        </div>

        <article className="case">
          <div className="case-top">
            <div>
              <span className="case-label">
                <Icon name="spark" size={16} /> Projeto em destaque · {featured.context}
              </span>
              <h3>{featured.title}</h3>
              <p className="case-sum">{featured.summary}</p>
            </div>
            <div className="ba">
              <div className="before">
                <b>
                  <Icon name="clock" size={16} /> Antes
                </b>
                <p>{featured.before}</p>
              </div>
              <div className="after">
                <b>
                  <Icon name="check" size={16} /> Depois
                </b>
                <p>{featured.after}</p>
              </div>
            </div>
          </div>

          <ol className="pipe" aria-label="Etapas do fluxo">
            {featured.steps.map((s, i) => {
              const cls = i < step ? 'done' : i === step ? 'on' : '';
              return (
                <li key={s.title} className={`step ${cls}`}>
                  <span className="tick">
                    <Icon name="check" size={12} strokeWidth="3" />
                  </span>
                  <span className="step-ic">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </li>
              );
            })}
          </ol>

          <div className="chips case-tags">
            {featured.tags.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
        </article>

        <div className="more">
          {projects.map((p) => (
            <article className="proj" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              {p.tags?.length > 0 && (
                <div className="chips">
                  {p.tags.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              )}
              {p.link && (
                <a className="proj-link" href={p.link} target="_blank" rel="noreferrer">
                  Ver projeto <Icon name="arrow" size={16} />
                </a>
              )}
            </article>
          ))}
          <a className="slot" href="#contato">
            <span className="slot-plus">
              <Icon name="plus" size={22} />
            </span>
            <span>
              <strong>Seu processo pode ser o próximo</strong>
              <span className="slot-text">
                Novos projetos chegando. Tem uma tarefa repetitiva que poderia virar um fluxo automático? Me conta.
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

import Icon from '../icons.jsx';
import { howItWorks, services } from '../data.js';

export default function Services() {
  return (
    <section id="servicos" className="band band-alt">
      <div className="wrap">
        <div className="sec-head">
          <h2>Serviços</h2>
          <p>Para empresas e profissionais que querem parar de perder tempo com trabalho repetitivo.</p>
        </div>
        <div className="svc-grid">
          {services.map((s) => (
            <article className="svc" key={s.title}>
              <span className="skill-ic">
                <Icon name={s.icon} size={22} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>

        <div className="how">
          <h3>Como funciona</h3>
          <ol>
            {howItWorks.map((h) => (
              <li key={h.title}>
                <span className="how-ic">
                  <Icon name={h.icon} size={20} />
                </span>
                <span>
                  <b>{h.title}</b>
                  <span>{h.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

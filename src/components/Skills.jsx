import Icon from '../icons.jsx';
import { skills } from '../data.js';

export default function Skills() {
  return (
    <section id="competencias" className="band band-alt">
      <div className="wrap">
        <div className="sec-head">
          <h2>Competências</h2>
          <p>As peças que eu conecto para tirar o trabalho manual do caminho.</p>
        </div>
        <div className="skills">
          {skills.map((s) => (
            <article className="skill" key={s.title}>
              <span className="skill-ic">
                <Icon name={s.icon} size={24} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="chips">
                {s.tags.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

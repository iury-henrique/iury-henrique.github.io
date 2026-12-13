import Icon from '../icons.jsx';
import { certs, journey } from '../data.js';

export default function Journey() {
  return (
    <section id="trajetoria" className="band">
      <div className="wrap">
        <div className="sec-head">
          <h2>Trajetória</h2>
          <p>Onde venho aplicando e aprendendo automação, dados e inteligência artificial.</p>
        </div>
        <div className="jgrid">
          <ol className="tl">
            {journey.map((j) => (
              <li key={j.title}>
                <span className="tl-dot">
                  <Icon name={j.icon} size={19} />
                </span>
                <span className="tl-when">{j.when}</span>
                <h3>{j.title}</h3>
                <span className="tl-org">{j.org}</span>
                <p>{j.text}</p>
              </li>
            ))}
          </ol>

          <aside className="certs" aria-labelledby="certs-title">
            <h3 id="certs-title">
              Certificações <span className="count">{certs.length}</span>
            </h3>
            <ul>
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
          </aside>
        </div>
      </div>
    </section>
  );
}

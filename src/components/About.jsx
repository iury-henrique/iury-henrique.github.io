import Icon from '../icons.jsx';
import { about, facts, profile, quote } from '../data.js';

export default function About() {
  return (
    <section id="sobre" className="band">
      <div className="wrap about-grid">
        <figure className="about-photo">
          <img src={profile.photo} alt={`Foto de ${profile.name}`} loading="lazy" />
          <figcaption className="photo-tag">
            <span className="photo-dot" />
            <span>
              <b>{profile.name}</b>
              <small>
                <Icon name="pin" size={14} /> {profile.location}
              </small>
            </span>
          </figcaption>
        </figure>

        <div className="about-text">
          <h2>Sobre mim</h2>
          {about.map((p, i) => (
            <p key={i} className={i === 0 ? 'first' : ''}>
              {p}
            </p>
          ))}
          <blockquote className="quote">
            <p>{quote}</p>
          </blockquote>
          <div className="facts">
            {facts.map((f) => (
              <div className="fact" key={f.label}>
                <b>{f.value}</b>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

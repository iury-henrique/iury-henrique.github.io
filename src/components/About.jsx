import Icon from '../icons.jsx';
import { about, profile } from '../data.js';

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
        </div>
      </div>
    </section>
  );
}

import Icon from '../icons.jsx';
import { profile } from '../data.js';
import WorkflowCanvas from './WorkflowCanvas.jsx';

export default function Hero() {
  return (
    <section id="inicio" className="hero band">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <span className="status">
            <i /> Disponível para projetos de automação
          </span>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="lead">{profile.lead}</p>
          <div className="hero-cta">
            <a className="btn btn-accent" href="#projetos">
              Ver projetos <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn-ghost" href="#contato">
              <Icon name="mail" size={18} /> Falar comigo
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <Icon name="pin" size={17} /> {profile.location}
            </span>
            <span>
              <Icon name="cap" size={17} /> {profile.study}
            </span>
          </div>
        </div>
        <WorkflowCanvas />
      </div>
    </section>
  );
}

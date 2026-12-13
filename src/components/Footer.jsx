import Icon, { LogoMark } from '../icons.jsx';
import { profile } from '../data.js';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <span className="foot-brand">
          <LogoMark size={26} /> © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Feito em React, com um pouco de automação.</span>
        <a href="#inicio" className="foot-top">
          Voltar ao topo <Icon name="up" size={16} />
        </a>
      </div>
    </footer>
  );
}

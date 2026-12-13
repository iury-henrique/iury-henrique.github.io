import Icon from '../icons.jsx';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <a href="#inicio" className="foot-top">
          Voltar ao topo <Icon name="up" size={16} />
        </a>
      </div>
    </footer>
  );
}

import Icon from '../icons.jsx';
import { SECTIONS } from '../data.js';

// Linha de "execução" na lateral: cada seção vira um nó que fica verde
// conforme a pessoa desce a página, como um workflow rodando.
export default function ExecutionRail({ active }) {
  return (
    <nav className="rail" aria-label="Progresso da página">
      <div className="rail-track" style={{ '--p': active / (SECTIONS.length - 1) }}>
        <span className="rail-fill" aria-hidden="true" />
        <ol>
          {SECTIONS.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={i < active ? 'done' : i === active ? 'on' : ''}
                aria-current={i === active ? 'true' : undefined}
              >
                <span className="dot">{i < active && <Icon name="check" size={9} strokeWidth="3.5" />}</span>
                <span className="lbl">{s.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

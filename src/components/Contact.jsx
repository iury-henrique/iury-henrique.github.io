import { useEffect, useState } from 'react';
import Icon from '../icons.jsx';
import { profile } from '../data.js';

const subject = encodeURIComponent('Quero automatizar um processo');

export default function Contact() {
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    if (copied === null) return;
    const t = setTimeout(() => setCopied(null), 2400);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contato" className="band contact">
      <div className="wrap contact-in">
        <div>
          <h2>Tem uma tarefa que se repete todo dia? Vamos automatizar.</h2>
          <p>
            Me conta qual processo está tomando o tempo da sua equipe e vamos ver juntos como automatizar. Também estou
            aberto a oportunidades em automação, dados e IA.
          </p>
        </div>

        <div className="mail-card">
          <span className="mail-k">E-mail para contato</span>
          <a className="mail-addr" href={`mailto:${profile.email}?subject=${subject}`}>
            {profile.email}
          </a>
          <div className="mail-actions">
            <a className="btn btn-accent" href={`mailto:${profile.email}?subject=${subject}`}>
              <Icon name="send" size={18} /> Enviar e-mail
            </a>
            <button type="button" className="btn btn-line" onClick={copy}>
              <Icon name={copied ? 'check' : 'copy'} size={18} /> {copied ? 'Copiado!' : 'Copiar e-mail'}
            </button>
          </div>
          <span className="mail-msg" role="status">
            {copied === false ? 'Não deu para copiar automaticamente. Selecione o e-mail acima.' : ''}
          </span>
          <div className="socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Icon name="linkedin" size={18} /> LinkedIn
            </a>
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Icon name="github" size={18} /> GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

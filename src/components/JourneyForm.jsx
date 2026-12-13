import { useEffect, useRef, useState } from 'react';
import Icon from '../icons.jsx';
import { journeyTypes, site } from '../data.js';
import { slugify } from '../journey.js';

// Formulário para adicionar uma etapa da trajetória.
// Ele monta o arquivo da etapa e abre o GitHub já preenchido:
// basta clicar em "Commit changes" e o site se atualiza sozinho.
export default function JourneyForm({ onClose }) {
  const ref = useRef(null);
  const [f, setF] = useState({ title: '', org: '', type: 'trabalho', start: '', end: '', current: false, text: '' });
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const close = () => ref.current?.close();
  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setF((s) => ({ ...s, [key]: value }));
  };
  const valid = f.title.trim() && f.org.trim() && /^\d{4}-\d{2}$/.test(f.start);

  const submit = (e) => {
    e.preventDefault();
    if (!valid) return;
    const data = { title: f.title.trim(), org: f.org.trim(), type: f.type, start: f.start };
    if (f.current) data.end = 'atual';
    else if (/^\d{4}-\d{2}$/.test(f.end)) data.end = f.end;
    if (f.text.trim()) data.text = f.text.trim();
    const file = `${f.start}-${slugify(f.title)}.json`;
    const json = `${JSON.stringify(data, null, 2)}\n`;
    const url =
      `https://github.com/${site.repo}/new/${site.branch}/content/journey` +
      `?filename=${encodeURIComponent(file)}` +
      `&value=${encodeURIComponent(json)}` +
      `&message=${encodeURIComponent(`Trajetória: ${data.title}`)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setResult({ file, json, url });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.json);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog ref={ref} className="modal" onClose={onClose} aria-labelledby="jf-h">
      <div className="modal-head">
        <h3 id="jf-h">{result ? 'Quase lá!' : 'Nova etapa da trajetória'}</h3>
        <button type="button" className="icon-btn" aria-label="Fechar" onClick={close}>
          <Icon name="close" size={20} />
        </button>
      </div>

      {!result ? (
        <form className="modal-body" onSubmit={submit}>
          <div className="field">
            <label htmlFor="jf-title">Título</label>
            <input id="jf-title" required value={f.title} onChange={set('title')} placeholder="Ex.: Desenvolvedor de Automação" />
          </div>
          <div className="field">
            <label htmlFor="jf-org">Onde</label>
            <input id="jf-org" required value={f.org} onChange={set('org')} placeholder="Empresa, instituição ou evento" />
          </div>
          <div className="row2">
            <div className="field">
              <label htmlFor="jf-type">Tipo</label>
              <select id="jf-type" value={f.type} onChange={set('type')}>
                {Object.entries(journeyTypes).map(([key, t]) => (
                  <option key={key} value={key}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="jf-start">Início</label>
              <input id="jf-start" type="month" required value={f.start} onChange={set('start')} placeholder="2027-01" />
            </div>
          </div>
          <div className="row2">
            <div className="field">
              <label htmlFor="jf-end">Fim</label>
              <input id="jf-end" type="month" value={f.end} onChange={set('end')} disabled={f.current} placeholder="2027-06" />
            </div>
            <label className="check" htmlFor="jf-current">
              <input id="jf-current" type="checkbox" checked={f.current} onChange={set('current')} />
              Ainda estou nessa etapa
            </label>
          </div>
          <div className="field">
            <label htmlFor="jf-text">Resumo</label>
            <textarea
              id="jf-text"
              rows={3}
              maxLength={160}
              value={f.text}
              onChange={set('text')}
              placeholder="Uma frase curta sobre o que você fez ou aprendeu."
            />
            <span className="hint">{f.text.length}/160</span>
          </div>
          <p className="hint">
            Ao publicar, o GitHub abre em outra aba com a etapa pronta. Clique em <b>Commit changes</b> e, em cerca de 1
            minuto, ela aparece aqui.
          </p>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={close}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-accent" disabled={!valid}>
              <Icon name="send" size={17} /> Publicar no GitHub
            </button>
          </div>
        </form>
      ) : (
        <div className="modal-body">
          <ol className="steps">
            <li>
              Na aba do GitHub que abriu, clique em <b>Commit changes</b>.
            </li>
            <li>Espere cerca de 1 minuto e recarregue esta página.</li>
          </ol>
          <p className="hint">
            A aba não abriu?{' '}
            <a href={result.url} target="_blank" rel="noreferrer">
              Abrir o GitHub
            </a>
            . Se o conteúdo não vier preenchido, crie o arquivo <code>content/journey/{result.file}</code> com este texto:
          </p>
          <pre className="json">{result.json}</pre>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={copy}>
              <Icon name={copied ? 'check' : 'copy'} size={17} /> {copied ? 'Copiado!' : 'Copiar texto'}
            </button>
            <button type="button" className="btn btn-primary" onClick={close}>
              Fechar
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

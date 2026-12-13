// Lê todas as etapas da pasta content/journey (um .json por etapa)
// e ordena da mais antiga para a mais recente.
const files = import.meta.glob('../content/journey/*.json', { eager: true, import: 'default' });

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

export function fmtMonth(ym) {
  const [y, m] = String(ym || '').split('-');
  if (!y) return '';
  return m ? `${MONTHS[Number(m) - 1] || ''} ${y}`.trim() : y;
}

export function whenText(item) {
  if (item.when) return item.when;
  const start = fmtMonth(item.start);
  if (!item.end) return start;
  return `${start} – ${item.end === 'atual' ? 'atual' : fmtMonth(item.end)}`;
}

export function slugify(text) {
  return (
    String(text)
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'etapa'
  );
}

export const journey = Object.entries(files)
  .map(([path, data]) => ({ ...data, file: path.split('/').pop() }))
  .sort((a, b) => String(a.start).localeCompare(String(b.start)) || a.file.localeCompare(b.file));

import { useEffect, useState } from 'react';

const query = '(prefers-reduced-motion: reduce)';

// Respeita quem pediu ao sistema para reduzir animações.
export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const onChange = () => setReduced(m.matches);
    m.addEventListener('change', onChange);
    return () => m.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

// Modo edição: abra o site com ?editar para ligar e ?editar=0 para desligar.
// Fica salvo só neste navegador; visitantes não veem os botões de edição.
const EDIT_KEY = 'portfolio-modo-edicao';

export function useEditMode() {
  const [on, setOn] = useState(() => {
    const q = new URLSearchParams(window.location.search);
    try {
      if (q.has('editar')) {
        const value = q.get('editar') !== '0';
        if (value) localStorage.setItem(EDIT_KEY, '1');
        else localStorage.removeItem(EDIT_KEY);
        return value;
      }
      return localStorage.getItem(EDIT_KEY) === '1';
    } catch {
      return q.has('editar') && q.get('editar') !== '0';
    }
  });
  const exit = () => {
    try {
      localStorage.removeItem(EDIT_KEY);
    } catch {
      /* sem armazenamento local */
    }
    setOn(false);
  };
  return [on, exit];
}

// Descobre em qual seção da página a pessoa está.
export function useActiveSection(ids) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let idx = 0;
      ids.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) idx = i;
      });
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atBottom ? ids.length - 1 : idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ids]);
  return active;
}

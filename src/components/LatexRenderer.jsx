import { useEffect, useRef } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export default function LatexRenderer({ tex, display = false, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || !tex) return;
    try {
      katex.render(tex, ref.current, {
        displayMode: display,
        throwOnError: false,
        errorColor: '#E07A5F',
        trust: false,
      });
    } catch (e) {
      ref.current.textContent = tex;
    }
  }, [tex, display]);

  return <span ref={ref} className={className} />;
}

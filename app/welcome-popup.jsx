'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'lvt-portfolio-welcomed-v1';

export default function WelcomePopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setOpen(true);
    } catch {
      // private browsing / storage disabled — just don't show
    }
  }, []);

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {}
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') dismiss();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="welcome-overlay" onClick={dismiss} role="dialog" aria-modal="true">
      <div className="welcome-card" onClick={(e) => e.stopPropagation()}>
        <div className="welcome-eyebrow">— A small note</div>
        <h2>Built with <em>AI</em>.</h2>
        <p>
          The paintings here are mine — but this site was scaffolded with an AI
          assistant. If anything reads or behaves oddly, please reach out rather
          than assume it’s intentional.
        </p>
        <a href="mailto:leviettrung@proton.me" className="welcome-mail">
          leviettrung@proton.me
        </a>
        <button type="button" onClick={dismiss} className="welcome-close">
          Enter the studio
        </button>
      </div>
    </div>
  );
}

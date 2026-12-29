'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The yellow tag on the crab's claw.
 *
 * The life walk ends on one and says "Now you know where to look." This is
 * where to look. It is not announced anywhere else.
 */
export default function Tag() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null),
    link = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    link.current?.focus({ preventScroll: true });
    const shut = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    addEventListener('keydown', shut);
    return () => removeEventListener('keydown', shut);
  }, [open]);

  return (
    <>
      <button ref={button} type="button" className="tag" aria-label="The yellow tag" aria-expanded={open} onClick={() => setOpen(true)}>
        <img src="/walk/tag.webp" alt="" width={206} height={417} loading="lazy" />
      </button>
      {open && (
        <div className="deep" role="dialog" aria-label="The yellow tag" onClick={() => setOpen(false)}>
          <a ref={link} href="/becoming/">
            mera dil patthar ho gaya.
          </a>
          <span>my heart became stone.</span>
        </div>
      )}
    </>
  );
}

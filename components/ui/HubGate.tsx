'use client';

import { useEffect, useState } from 'react';
import { beenIn, HUB, oldList, oldListSaved, rememberMe } from '@/lib/hub';

/** The buttons on /panchal. Whoever has gone in from this browser before is taken straight there. */
export default function HubGate() {
  const [old, setOld] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const list = oldList();
    setOld(list);
    if (beenIn() && !list) location.replace(HUB);
  }, []);

  function save() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([old!], { type: 'application/json' }));
    a.download = 'old-crm-list.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    oldListSaved();
    setOld(null);
    setSaved(true);
  }

  return (
    <>
      <a className="go red" href={HUB} rel="nofollow" onClick={rememberMe}>
        It’s me
      </a>
      <a className="go" href="/">
        Back to the sentence
      </a>
      {old && (
        <button type="button" className="go" onClick={save}>
          Save my old CRM list first
        </button>
      )}
      {saved && (
        <p className="lead" role="status">
          <span className="a">
            <span className="b">Saved. On the hill, open the gate with the old list and press “Bring in a saved list”.</span>
          </span>
        </p>
      )}
    </>
  );
}

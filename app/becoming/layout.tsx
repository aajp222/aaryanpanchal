import '@/components/walk/look.css';
import './becoming.css';

/** The long story. Same paper and lettering as the rest of the site, with each chapter's own colour underneath. */
export default function BecomingLayout({ children }: { children: React.ReactNode }) {
  return <div className="long">{children}</div>;
}

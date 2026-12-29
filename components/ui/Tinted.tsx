import { paletteFor, paletteVars } from '@/lib/palette';

/** Puts a page of the long story inside one of the palette's settings, the way a chapter is. */
export default function Tinted({
  as: Tag = 'div',
  palette,
  children,
  className = '',
}: {
  as?: 'div' | 'section' | 'article';
  /** Key into PALETTE, "01-stone" and so on. */
  palette: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Tag className={`chapter ${className}`} style={paletteVars(paletteFor(palette))}>
      {children}
    </Tag>
  );
}

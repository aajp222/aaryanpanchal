export function Wrap({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[92rem] px-[clamp(1.25rem,4vw,3.5rem)] ${className}`}>{children}</div>;
}

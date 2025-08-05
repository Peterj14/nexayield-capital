export function Button({ children, variant }) {
  return <button className={`px-4 py-2 rounded ${variant === 'secondary' ? 'bg-white/10 hover:bg-white/20' : ''}`}>{children}</button>;
}
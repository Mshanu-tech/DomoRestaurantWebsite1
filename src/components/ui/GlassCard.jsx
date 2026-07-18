export default function GlassCard({ children, className = '', ...props }) {
  return (
    <div
      className={`glass rounded-card shadow-soft ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

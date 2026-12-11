/** Main content column: max 1200px, centered. */
export default function Container({ children, className = "" }) {
  return <div className={`container ${className}`}>{children}</div>;
}

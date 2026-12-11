export default function Button({ variant = "ghost", icon, children, ...props }) {
  return (
    <a className={`btn btn--${variant}`} {...props}>
      {children}
      {icon && <span className="btn__icon">{icon}</span>}
    </a>
  );
}

import useInView from "../../hooks/useInView.js";

/** Scroll-triggered entrance. variant: up | down | left | right | zoom | blur | flip | rotate */
export default function Reveal({ as: Tag = "div", variant = "up", delay = 0, className = "", style, children, ...rest }) {
  const [ref, seen] = useInView("-8% 0px");
  return (
    <Tag ref={ref} className={`rv rv--${variant} ${seen ? "is-in" : ""} ${className}`} style={{ "--rd": `${delay}s`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

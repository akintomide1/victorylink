import { useReveal } from "../../hooks/useReveal";
export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  ...props
}) {
  const ref = useReveal();
  return (
    <Tag
      ref={ref}
      data-reveal
      style={{ "--reveal-delay": `${delay}ms` }}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  );
}

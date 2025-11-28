export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base = "btn";

  const variants = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    outline: "btn-outline",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
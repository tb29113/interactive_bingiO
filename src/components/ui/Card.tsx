export function Card({ children, variant, className }: any) {
  const base = "p-6 rounded-xl";
  const styles = {
    light: "bg-white border border-gray-200",
    dark: "bg-slate-800",
  };
  return <div className={`${base} ${styles[variant]}  ${className}`}>{children}</div>;
}

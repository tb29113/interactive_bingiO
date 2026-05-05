export function Section({ id, children, className = "" }: any) {
  return (
    <section id={id} className={`py-20 px-4 ${className}`}>
      {children}
    </section>
  );
}


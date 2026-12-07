export const SectionLabel = ({ children, as: Tag = "h2", className = "" }) => (
  <Tag className={`flex text-sm sm:text-base items-center gap-2 font-semibold ${className}`}>
    <span aria-hidden="true" className="w-2 h-2 bg-primary rounded-[2px] rotate-45" />
    {children}
  </Tag>
);

export const Section = ({ label, children, className = "", id }) => (
  <section id={id} className={`p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 border-b-2 border-muted ${className}`}>
    {label && <SectionLabel>{label}</SectionLabel>}
    {children}
  </section>
);

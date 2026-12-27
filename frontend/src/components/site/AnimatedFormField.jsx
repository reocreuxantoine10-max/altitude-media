export default function AnimatedFormField({ multiline = false, className = "", fieldClassName = "", value, placeholder, ...props }) {
  const Field = multiline ? "textarea" : "input";

  return <div className={`group relative ${className}`}>
    <Field {...props} value={value} placeholder={placeholder} className={`${fieldClassName} placeholder:text-transparent`} />
    {!value && <span className="field-typewriter pointer-events-none absolute left-0 top-4 text-sm text-foreground/50 transition-[left] duration-500 ease-in-out group-hover:left-3 group-focus-within:left-3" aria-hidden="true">{placeholder}</span>}
  </div>;
}
import { Link } from "react-router-dom";

const columns = [
{ title: "Explore", items: [["Home", "/"], ["Projects", "/projects"], ["Pricing", "/pricing"], ["Contact", "/contact"]] },
{ title: "Assistance", items: [["Privacy", "/privacy"], ["Terms", "/terms"], ["Accessibility", "/accessibility-statement"]] }];


export default function Footer() {
  return <footer className="relative z-40 bg-surface px-4 pb-6 pt-12 font-editorial text-foreground md:px-10">
    <div className="w-full">
      <div className="grid border-b border-foreground/10 md:grid-cols-2 lg:grid-cols-3">
        <div className="py-3 md:col-start-1 md:row-start-1 lg:col-start-auto lg:row-start-auto lg:border-r lg:border-foreground/10 lg:pr-10">
          <p className="mb-3 text-xs font-medium">Request a Quote</p>
          <Link to="/contact?type=quote" className="group relative flex items-center justify-between overflow-hidden pb-2 text-sm text-foreground/40 transition-colors hover:text-foreground">
            <span className="relative">
              <span className="transition-opacity duration-200 group-hover:opacity-0">Tell us about your project</span>
              <span className="absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100" aria-hidden="true"><span className="quote-typewriter">Tell us about your project</span></span>
            </span>
            <span className="transition-colors duration-300" aria-hidden="true">→</span>
            <span className="absolute bottom-0 left-0 h-px w-full bg-foreground/10 transition-transform duration-500 ease-in-out group-hover:translate-x-full" aria-hidden="true" />
            <span className="absolute bottom-0 left-0 h-px w-full -translate-x-full bg-foreground transition-transform duration-500 ease-in-out group-hover:translate-x-0" aria-hidden="true" />
          </Link>
          
        </div>

        {columns.map((column) => <div key={column.title} className="py-3 md:px-6 lg:px-10">
          <p className="mb-3 text-xs font-medium">{column.title}</p>
          <div className="grid text-sm leading-snug text-foreground/40">
            {column.items.map(([label, path]) => path ?
            <Link key={label} to={path} className="w-fit transition-colors hover:text-foreground">{label}</Link> :
            <span key={label}>{label}</span>)}
          </div>
        </div>)}
      </div>

      <div className="flex items-end justify-between pt-3">
        <Link to="/" aria-label="Altitude Media home" className="text-base font-bold uppercase leading-none tracking-[-0.05em]">Altitude Media</Link>
        <span className="text-right text-xs text-foreground/40">Copyright Altitude Media 2026</span>
      </div>
    </div>
  </footer>;
}

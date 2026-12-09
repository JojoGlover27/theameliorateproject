import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import ameliorateLogo from "@/assets/ameliorate-logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const primaryLinks = [
  { label: "About Us", href: "/#about" },
  { label: "Synapse", href: "/synapse" },
  { label: "Orenta", href: "https://orenta-ai-prototype.lovable.app", external: true },
  { label: "DigiHub", href: "/digihub" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/#contact" },
];

const moreLinks: { label: string; href: string; external?: boolean }[] = [
  { label: "Events & Workshops", href: "/events-workshops" },
  { label: "TRANSform", href: "/transform" },
  { label: "Our Story", href: "/our-story" },
  { label: "Blog / Updates", href: "/blog" },
  { label: "Research & Publications", href: "/research" },
  { label: "Resources & Information", href: "/resources" },
  { label: "Media", href: "/media" },
  { label: "Privacy Policy", href: "/privacy" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-3 px-4 md:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src={ameliorateLogo} alt="The Ameliorate Project" className="h-10 md:h-12 rounded-full ring-2 ring-primary/20 object-cover" />
          <span className="font-serif text-lg md:text-xl font-bold text-foreground leading-tight hidden sm:block">
            The Ameliorate<br />Project
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {primaryLinks.map((l) => (
            <li key={l.href}>
              {l.external ? (
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  {l.label}
                </a>
              ) : l.href.includes("#") ? (
                <a href={l.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  {l.label}
                </a>
              ) : (
                <Link to={l.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  {l.label}
                </Link>
              )}
            </li>
          ))}
          <li>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors outline-none">
                More <ChevronDown size={14} />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-background border-border">
                {moreLinks.map((l) => (
                  <DropdownMenuItem key={l.href} asChild>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="cursor-pointer">{l.label}</a>
                    ) : (
                      <Link to={l.href} className="cursor-pointer">{l.label}</Link>
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
        </ul>

        <button onClick={() => setOpen(!open)} className="lg:hidden text-foreground" aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-background border-b border-border px-6 pb-6">
          <ul className="flex flex-col gap-4">
            {primaryLinks.map((l) => (
              <li key={l.href}>
                {l.external ? (
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    {l.label}
                  </a>
                ) : l.href.includes("#") ? (
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    {l.label}
                  </a>
                ) : (
                  <Link
                    to={l.href}
                    onClick={() => setOpen(false)}
                    className="text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
            <li className="pt-2 mt-2 border-t border-border">
              <p className="text-xs uppercase tracking-wider text-muted-foreground/70 mb-2">More</p>
              <ul className="flex flex-col gap-3 pl-2">
                {moreLinks.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className="text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        to={l.href}
                        onClick={() => setOpen(false)}
                        className="text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

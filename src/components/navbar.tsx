import { Link as RouterLink } from "react-router-dom";



interface Link {
  label: string;
  href: string;
}

interface NavbarProps {
  logo: React.ReactNode;
  links?: Link[];
  ctaLabel?: string;
  onCtaClik?: () => void;
  userActions?: React.ReactNode;
}

export default function Navbar({
  logo,
  links = [],
  ctaLabel = "Home",
  onCtaClik = () => {},
  userActions,
}: NavbarProps) {
  return (
    <header className="w-full flex items-center justify-between px-6 py-4 border-b border-neutral-200">
      
      
      <div className="flex items-center">
        {logo}
      </div>

      
      <nav className="hidden md:flex items-center gap-10">
        {links.map((link, index) => {
          const isHome = link.label.toLowerCase() === "home";

          return (
                <RouterLink
              key={index}
              to={link.href}
              className={
                isHome
                  ? "bg-black text-white px-6 py-2 rounded-full text-sm font-semibold tracking-wide hover:bg-neutral-800 transition"
                  : "text-sm font-medium tracking-wide text-black"
              }
            >
              {link.label}
            </RouterLink>
          );
        })}
      </nav>

      
      <div className="flex items-center gap-4">
        {userActions}

        <button className="md:hidden flex flex-col gap-1.5">
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
        </button>
      </div>

    </header>
  );
}







import { Link, useLocation } from "react-router-dom";
import { Shield, Lock, Unlock, BarChart3, Home } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home", icon: Home },
  { to: "/app", label: "Encode", icon: Lock },
  { to: "/app/decode", label: "Decode", icon: Unlock },
  { to: "/app/analyze", label: "Analyze", icon: BarChart3 },
];

export const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/app" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span className="font-bold text-foreground text-lg leading-none">
                StegoCrypt
              </span>
              <span className="block text-[10px] text-muted-foreground tracking-widest uppercase">
                Digital Steganography
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => {
              const active = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

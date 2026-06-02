import { useState } from "react";
import { Menu, X, Satellite } from "lucide-react";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { id: "home", label: "Home" },
    { id: "monitoring", label: "Monitoramento" },
    { id: "carbon", label: "Carbono" },
    { id: "about", label: "Sobre" },
  ];

  return (
    <nav
      style={{
        background: "rgba(15, 23, 42, 0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(56, 189, 248, 0.15)",
      }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 group"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #38BDF8, #22C55E)" }}
          >
            <Satellite size={16} color="#0F172A" strokeWidth={2.5} />
          </div>
          <span
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "1.1rem",
              fontWeight: 700,
              background: "linear-gradient(90deg, #38BDF8, #22C55E)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "0.05em",
            }}
          >
            AETHER AI
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                fontWeight: 500,
                color: currentPage === link.id ? "#38BDF8" : "#94A3B8",
                borderBottom:
                  currentPage === link.id
                    ? "2px solid #38BDF8"
                    : "2px solid transparent",
                paddingBottom: "2px",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#F1F5F9")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color =
                  currentPage === link.id ? "#38BDF8" : "#94A3B8")
              }
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.875rem",
              fontWeight: 600,
              background: "linear-gradient(135deg, #38BDF8, #0EA5E9)",
              color: "#0F172A",
              padding: "0.5rem 1.25rem",
              borderRadius: "8px",
              transition: "all 0.2s",
              boxShadow: "0 0 20px rgba(56,189,248,0.3)",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.boxShadow =
                "0 0 30px rgba(56,189,248,0.5)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.boxShadow =
                "0 0 20px rgba(56,189,248,0.3)")
            }
          >
            Entrar
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-slate-400"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{ background: "#1E293B", borderTop: "1px solid rgba(56,189,248,0.15)" }}
          className="md:hidden px-6 py-4 flex flex-col gap-4"
        >
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onNavigate(link.id);
                setMenuOpen(false);
              }}
              style={{
                fontFamily: "'Inter', sans-serif",
                color: currentPage === link.id ? "#38BDF8" : "#94A3B8",
                textAlign: "left",
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.875rem",
              fontWeight: 600,
              background: "linear-gradient(135deg, #38BDF8, #0EA5E9)",
              color: "#0F172A",
              padding: "0.6rem 1.25rem",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            Entrar
          </button>
        </div>
      )}
    </nav>
  );
}

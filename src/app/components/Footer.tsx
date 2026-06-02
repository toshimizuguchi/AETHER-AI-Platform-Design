import { Satellite, Twitter, Github, Linkedin, Instagram } from "lucide-react";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      style={{
        background: "#070E1A",
        borderTop: "1px solid rgba(56, 189, 248, 0.15)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #38BDF8, #22C55E)",
                }}
              >
                <Satellite size={18} color="#0F172A" strokeWidth={2.5} />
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
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", color: "#64748B", fontSize: "0.9rem", lineHeight: 1.7 }}>
              Transformando Dados Espaciais em Valor Ambiental.
            </p>
          </div>

          {/* Links */}
          <div>
            <p style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.75rem", color: "#38BDF8", letterSpacing: "0.1em", marginBottom: "1rem" }}>
              NAVEGAÇÃO
            </p>
            <div className="flex flex-col gap-2">
              {[
                { id: "home", label: "Home" },
                { id: "monitoring", label: "Monitoramento" },
                { id: "carbon", label: "Carbono" },
                { id: "about", label: "Sobre" },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: "#64748B",
                    fontSize: "0.9rem",
                    textAlign: "left",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#38BDF8")}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#64748B")}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.75rem", color: "#38BDF8", letterSpacing: "0.1em", marginBottom: "1rem" }}>
              REDES SOCIAIS
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Twitter, label: "Twitter" },
                { Icon: Github, label: "GitHub" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Instagram, label: "Instagram" },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "8px",
                    border: "1px solid rgba(56,189,248,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#64748B",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.color = "#38BDF8";
                    el.style.borderColor = "#38BDF8";
                    el.style.background = "rgba(56,189,248,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.color = "#64748B";
                    el.style.borderColor = "rgba(56,189,248,0.2)";
                    el.style.background = "transparent";
                  }}
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{ borderTop: "1px solid rgba(56,189,248,0.1)", paddingTop: "1.5rem" }}
          className="flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p style={{ fontFamily: "'Inter', sans-serif", color: "#334155", fontSize: "0.8rem" }}>
            © 2026 AETHER AI. Plataforma educacional para TCC.
          </p>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", color: "#334155", fontSize: "0.75rem" }}>
            v1.0.0 · Dados simulados · Fins educacionais
          </p>
        </div>
      </div>
    </footer>
  );
}

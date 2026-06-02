import {
  Globe,
  Shield,
  Leaf,
  Brain,
  Satellite,
  BarChart2,
  AlertTriangle,
  Zap,
} from "lucide-react";

const TECHNOLOGIES = [
  { name: "HTML", icon: "🌐", color: "#F59E0B", desc: "Estrutura e semântica" },
  { name: "CSS", icon: "🎨", color: "#38BDF8", desc: "Estilização e layout" },
  { name: "JavaScript", icon: "⚡", color: "#EAB308", desc: "Interatividade e lógica" },
  { name: "Python", icon: "🐍", color: "#22C55E", desc: "Backend e IA" },
  { name: "SQL", icon: "🗄️", color: "#A78BFA", desc: "Banco de dados" },
  { name: "React", icon: "⚛️", color: "#38BDF8", desc: "Interface moderna" },
];

const BENEFITS = [
  { icon: Satellite, title: "Dados de Satélite", desc: "Imagens multiespectrais de alta resolução processadas em tempo real para análise ambiental.", color: "#38BDF8" },
  { icon: AlertTriangle, title: "Prevenção de Desastres", desc: "Alertas antecipados para enchentes, queimadas e eventos climáticos extremos.", color: "#F59E0B" },
  { icon: Leaf, title: "Sustentabilidade", desc: "Promoção de práticas sustentáveis através de dados concretos e metas mensuráveis.", color: "#22C55E" },
  { icon: BarChart2, title: "Créditos de Carbono", desc: "Cálculo automatizado de créditos de carbono para propriedades rurais e urbanas.", color: "#A78BFA" },
  { icon: Brain, title: "Inteligência Artificial", desc: "Modelos de deep learning para classificação de uso do solo e previsão de riscos.", color: "#FB7185" },
  { icon: Globe, title: "Monitoramento Ambiental", desc: "Cobertura de todo o território brasileiro com atualização contínua de dados.", color: "#0EA5E9" },
];

const ODS = [
  {
    number: "9",
    title: "Indústria, Inovação e Infraestrutura",
    desc: "Promovendo tecnologias espaciais e IA para infraestrutura sustentável.",
    color: "#F59E0B",
    icon: Zap,
  },
  {
    number: "11",
    title: "Cidades e Comunidades Sustentáveis",
    desc: "Ferramentas para planejamento urbano e prevenção de desastres em cidades.",
    color: "#38BDF8",
    icon: Shield,
  },
  {
    number: "13",
    title: "Ação Contra a Mudança Global do Clima",
    desc: "Monitoramento e quantificação de sequestro de carbono em escala nacional.",
    color: "#22C55E",
    icon: Leaf,
  },
  {
    number: "15",
    title: "Vida Terrestre",
    desc: "Proteção de ecossistemas e biodiversidade através de monitoramento por satélite.",
    color: "#A78BFA",
    icon: Globe,
  },
];

export function About() {
  return (
    <div style={{ background: "#0F172A", minHeight: "100vh", paddingTop: "4rem" }}>
      {/* Header */}
      <div
        style={{
          background: "#080F1C",
          borderBottom: "1px solid rgba(56,189,248,0.15)",
          padding: "4rem 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "600px",
            height: "300px",
            background: "radial-gradient(ellipse, rgba(56,189,248,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 text-center" style={{ position: "relative" }}>
          <h1
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "#F1F5F9",
              marginBottom: "1.25rem",
            }}
          >
            Sobre o{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #38BDF8, #22C55E)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              AETHER AI
            </span>
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "#94A3B8",
              fontSize: "1rem",
              lineHeight: 1.8,
              maxWidth: "680px",
              margin: "0 auto",
            }}
          >
            O Aether AI é uma plataforma educacional desenvolvida para demonstrar como tecnologias espaciais podem
            contribuir para a preservação ambiental, prevenção de desastres e geração de créditos de carbono.
          </p>
        </div>
      </div>

      {/* Technologies */}
      <section style={{ padding: "5rem 0", background: "#0F172A" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "rgba(56,189,248,0.1)",
                border: "1px solid rgba(56,189,248,0.3)",
                borderRadius: "999px",
                padding: "0.35rem 1rem",
                marginBottom: "1rem",
              }}
            >
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#38BDF8" }}>
                Stack Tecnológico
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(1.4rem, 3vw, 2rem)",
                fontWeight: 700,
                color: "#F1F5F9",
              }}
            >
              Tecnologias Utilizadas
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TECHNOLOGIES.map((tech, i) => (
              <div
                key={i}
                style={{
                  background: "#1E293B",
                  border: "1px solid rgba(56,189,248,0.1)",
                  borderRadius: "14px",
                  padding: "1.5rem 1rem",
                  textAlign: "center",
                  transition: "all 0.3s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(-4px)";
                  el.style.borderColor = tech.color;
                  el.style.boxShadow = `0 12px 30px ${tech.color}25`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(0)";
                  el.style.borderColor = "rgba(56,189,248,0.1)";
                  el.style.boxShadow = "none";
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{tech.icon}</div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.8rem", fontWeight: 700, color: tech.color, marginBottom: "0.25rem" }}>
                  {tech.name}
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: "#475569" }}>{tech.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section style={{ padding: "5rem 0", background: "#080F1C" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "rgba(34,197,94,0.1)",
                border: "1px solid rgba(34,197,94,0.3)",
                borderRadius: "999px",
                padding: "0.35rem 1rem",
                marginBottom: "1rem",
              }}
            >
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#22C55E" }}>
                Impacto & Benefícios
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(1.4rem, 3vw, 2rem)",
                fontWeight: 700,
                color: "#F1F5F9",
              }}
            >
              Benefícios da Plataforma
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b, i) => (
              <div
                key={i}
                style={{
                  background: "#1E293B",
                  border: "1px solid rgba(56,189,248,0.1)",
                  borderRadius: "16px",
                  padding: "1.75rem",
                  transition: "all 0.3s",
                  cursor: "default",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = b.color;
                  el.style.boxShadow = `0 0 30px ${b.color}20`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(56,189,248,0.1)";
                  el.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: `${b.color}20`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <b.icon size={22} color={b.color} />
                </div>
                <h3
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    color: "#F1F5F9",
                    marginBottom: "0.5rem",
                  }}
                >
                  {b.title}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", color: "#64748B", fontSize: "0.85rem", lineHeight: 1.7 }}>
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ODS */}
      <section style={{ padding: "5rem 0", background: "#0F172A" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "rgba(167,139,250,0.1)",
                border: "1px solid rgba(167,139,250,0.3)",
                borderRadius: "999px",
                padding: "0.35rem 1rem",
                marginBottom: "1rem",
              }}
            >
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#A78BFA" }}>
                ODS · Objetivos de Desenvolvimento Sustentável
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(1.4rem, 3vw, 2rem)",
                fontWeight: 700,
                color: "#F1F5F9",
              }}
            >
              ODS Relacionados
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", color: "#64748B", fontSize: "0.9rem", marginTop: "0.75rem" }}>
              Alinhados com a Agenda 2030 da ONU
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ODS.map((ods, i) => (
              <div
                key={i}
                style={{
                  background: "#1E293B",
                  border: `1px solid ${ods.color}30`,
                  borderRadius: "16px",
                  overflow: "hidden",
                  transition: "all 0.3s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(-4px)";
                  el.style.borderColor = ods.color;
                  el.style.boxShadow = `0 16px 40px ${ods.color}20`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(0)";
                  el.style.borderColor = `${ods.color}30`;
                  el.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    background: `linear-gradient(135deg, ${ods.color}20, ${ods.color}05)`,
                    padding: "1.5rem",
                    borderBottom: `1px solid ${ods.color}20`,
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Orbitron', sans-serif",
                      fontSize: "2rem",
                      fontWeight: 900,
                      color: ods.color,
                      lineHeight: 1,
                    }}
                  >
                    {ods.number}
                  </div>
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "8px",
                      background: `${ods.color}20`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ods.icon size={18} color={ods.color} />
                  </div>
                </div>
                <div style={{ padding: "1.25rem" }}>
                  <div
                    style={{
                      fontFamily: "'Orbitron', sans-serif",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: ods.color,
                      marginBottom: "0.5rem",
                      lineHeight: 1.4,
                    }}
                  >
                    {ods.title}
                  </div>
                  <p style={{ fontFamily: "'Inter', sans-serif", color: "#64748B", fontSize: "0.8rem", lineHeight: 1.7 }}>
                    {ods.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section
        style={{
          padding: "5rem 0",
          background: "linear-gradient(135deg, #080F1C 0%, #0C1929 50%, #071A0F 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "700px",
            height: "400px",
            background: "radial-gradient(ellipse, rgba(34,197,94,0.05) 0%, rgba(56,189,248,0.03) 50%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div className="max-w-4xl mx-auto px-6 text-center" style={{ position: "relative" }}>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              fontWeight: 700,
              color: "#F1F5F9",
              marginBottom: "1.5rem",
            }}
          >
            Nossa Missão
          </h2>
          <blockquote
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              color: "#94A3B8",
              lineHeight: 1.9,
              fontStyle: "italic",
              borderLeft: "3px solid #38BDF8",
              paddingLeft: "1.5rem",
              textAlign: "left",
              maxWidth: "600px",
              margin: "0 auto 2rem",
            }}
          >
            "Democratizar o acesso a dados ambientais de alta qualidade, tornando a ciência espacial uma
            ferramenta acessível para a preservação do planeta e a criação de valor econômico sustentável."
          </blockquote>
          <div className="flex flex-wrap justify-center gap-4">
            <div
              style={{
                background: "rgba(56,189,248,0.1)",
                border: "1px solid rgba(56,189,248,0.25)",
                borderRadius: "10px",
                padding: "0.75rem 1.5rem",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.8rem",
                color: "#38BDF8",
              }}
            >
              Projeto Educacional TCC
            </div>
            <div
              style={{
                background: "rgba(34,197,94,0.1)",
                border: "1px solid rgba(34,197,94,0.25)",
                borderRadius: "10px",
                padding: "0.75rem 1.5rem",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.8rem",
                color: "#22C55E",
              }}
            >
              Dados Simulados
            </div>
            <div
              style={{
                background: "rgba(167,139,250,0.1)",
                border: "1px solid rgba(167,139,250,0.25)",
                borderRadius: "10px",
                padding: "0.75rem 1.5rem",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.8rem",
                color: "#A78BFA",
              }}
            >
              Open Source
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

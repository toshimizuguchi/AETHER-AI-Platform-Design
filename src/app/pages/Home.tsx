import { useState, useEffect } from "react";
import {
  Satellite,
  Database,
  Brain,
  Leaf,
  Bell,
  ArrowRight,
  MapPin,
  AlertTriangle,
  Wind,
  Globe,
  ChevronRight,
} from "lucide-react";

interface HomeProps {
  onNavigate: (page: string) => void;
}

const STATS = [
  { value: 26, label: "Estados Monitorados", suffix: "", icon: MapPin, color: "#38BDF8" },
  { value: 184, label: "Alertas Emitidos", suffix: "", icon: Bell, color: "#F59E0B" },
  { value: 75000, label: "Créditos de Carbono", suffix: "", icon: Leaf, color: "#22C55E" },
  { value: 98, label: "Cobertura Ambiental", suffix: "%", icon: Globe, color: "#A78BFA" },
];

const PROBLEMS = [
  {
    icon: "🌊",
    title: "Enchentes",
    description:
      "Monitoramento preditivo de bacias hidrográficas com alertas antecipados de até 72h para prevenção de desastres.",
    color: "#38BDF8",
    glow: "rgba(56,189,248,0.2)",
  },
  {
    icon: "🔥",
    title: "Queimadas",
    description:
      "Detecção por infravermelho via satélite com mapeamento em tempo real de focos de incêndio em todo território.",
    color: "#EF4444",
    glow: "rgba(239,68,68,0.2)",
  },
  {
    icon: "☀️",
    title: "Secas",
    description:
      "Análise de índices de vegetação NDVI e dados pluviométricos para identificar regiões em estresse hídrico.",
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.2)",
  },
  {
    icon: "🌎",
    title: "Mudanças Climáticas",
    description:
      "Correlação de dados históricos e projeções de IA para acompanhar a evolução climática regional.",
    color: "#22C55E",
    glow: "rgba(34,197,94,0.2)",
  },
];

const FLOW_STEPS = [
  { icon: Satellite, label: "Satélites", desc: "Coleta de imagens multiespectrais", color: "#38BDF8" },
  { icon: Database, label: "Coleta de Dados", desc: "Processamento de petabytes de dados", color: "#0EA5E9" },
  { icon: Brain, label: "Inteligência Artificial", desc: "Modelos de deep learning", color: "#A78BFA" },
  { icon: Leaf, label: "Análise Ambiental", desc: "Correlação de variáveis ambientais", color: "#22C55E" },
  { icon: Bell, label: "Alertas & Créditos", desc: "Notificações e cálculo de créditos", color: "#F59E0B" },
];

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCard({ stat, animate }: { stat: typeof STATS[0]; animate: boolean }) {
  const count = useCountUp(stat.value, 2000, animate);
  return (
    <div
      style={{
        background: "#1E293B",
        border: `1px solid rgba(${stat.color === "#38BDF8" ? "56,189,248" : stat.color === "#F59E0B" ? "245,158,11" : stat.color === "#22C55E" ? "34,197,94" : "167,139,250"},0.2)`,
        borderRadius: "16px",
        padding: "2rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0, height: "3px",
          background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)`,
        }}
      />
      <div
        style={{
          width: "52px",
          height: "52px",
          borderRadius: "12px",
          background: `${stat.color}20`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 1rem",
        }}
      >
        <stat.icon size={24} color={stat.color} />
      </div>
      <div
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "2.5rem",
          fontWeight: 800,
          color: stat.color,
          lineHeight: 1,
          marginBottom: "0.5rem",
        }}
      >
        {count.toLocaleString("pt-BR")}
        {stat.suffix}
      </div>
      <div style={{ fontFamily: "'Inter', sans-serif", color: "#94A3B8", fontSize: "0.9rem" }}>
        {stat.label}
      </div>
    </div>
  );
}

export function Home({ onNavigate }: HomeProps) {
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStatsVisible(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ background: "#0F172A", minHeight: "100vh" }}>
      {/* Hero */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          paddingTop: "4rem",
        }}
      >
        {/* Background grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(56,189,248,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(56,189,248,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Glow orbs */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            right: "10%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "20%",
            left: "5%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "rgba(56,189,248,0.1)",
                  border: "1px solid rgba(56,189,248,0.3)",
                  borderRadius: "999px",
                  padding: "0.35rem 1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#22C55E", animation: "pulse 2s infinite" }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#38BDF8" }}>
                  Sistema Operacional · Dados em Tempo Real
                </span>
              </div>

              <h1
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  fontWeight: 900,
                  lineHeight: 1.1,
                  marginBottom: "1rem",
                  background: "linear-gradient(135deg, #F1F5F9 30%, #38BDF8 70%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  letterSpacing: "0.02em",
                }}
              >
                AETHER AI
              </h1>

              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                  color: "#38BDF8",
                  fontWeight: 500,
                  marginBottom: "1.5rem",
                }}
              >
                Do Espaço para a Sustentabilidade da Terra
              </p>

              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1rem",
                  color: "#94A3B8",
                  lineHeight: 1.8,
                  marginBottom: "2.5rem",
                  maxWidth: "520px",
                }}
              >
                O Aether AI utiliza dados de satélites e inteligência artificial para monitorar riscos
                ambientais e calcular créditos de carbono, transformando informações espaciais em
                soluções sustentáveis para a sociedade.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate("monitoring")}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    background: "linear-gradient(135deg, #38BDF8, #0EA5E9)",
                    color: "#0F172A",
                    padding: "0.85rem 2rem",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    boxShadow: "0 0 30px rgba(56,189,248,0.35)",
                    transition: "all 0.2s",
                  }}
                >
                  Explorar Plataforma
                  <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => onNavigate("about")}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    background: "transparent",
                    color: "#94A3B8",
                    padding: "0.85rem 2rem",
                    borderRadius: "10px",
                    border: "1px solid rgba(148,163,184,0.3)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    transition: "all 0.2s",
                  }}
                >
                  Saiba Mais
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Hero illustration */}
            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  width: "420px",
                  height: "420px",
                  borderRadius: "50%",
                  border: "1px solid rgba(56,189,248,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                {/* Orbit rings */}
                <div
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    border: "1px dashed rgba(56,189,248,0.15)",
                    animation: "spin 20s linear infinite",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    width: "70%",
                    height: "70%",
                    borderRadius: "50%",
                    border: "1px dashed rgba(34,197,94,0.2)",
                    animation: "spin 12s linear infinite reverse",
                  }}
                />

                {/* Earth */}
                <div
                  style={{
                    width: "160px",
                    height: "160px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #0EA5E9, #22C55E 50%, #0F172A)",
                    boxShadow: "0 0 60px rgba(14,165,233,0.4), inset -20px -20px 40px rgba(0,0,0,0.4)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: "20%",
                      left: "15%",
                      width: "40%",
                      height: "30%",
                      background: "rgba(34,197,94,0.6)",
                      borderRadius: "50% 40% 60% 40%",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: "25%",
                      right: "20%",
                      width: "30%",
                      height: "25%",
                      background: "rgba(34,197,94,0.5)",
                      borderRadius: "40% 60% 40% 60%",
                    }}
                  />
                </div>

                {/* Satellites */}
                {[0, 120, 240].map((deg, i) => (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      width: "100%",
                      height: "100%",
                      transform: `rotate(${deg}deg)`,
                      animation: `spin ${16 + i * 4}s linear infinite`,
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: "-10px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "20px",
                        height: "20px",
                        background: i === 0 ? "#38BDF8" : i === 1 ? "#22C55E" : "#A78BFA",
                        borderRadius: "4px",
                        boxShadow: `0 0 10px ${i === 0 ? "#38BDF8" : i === 1 ? "#22C55E" : "#A78BFA"}`,
                      }}
                    />
                  </div>
                ))}

                {/* Data cards floating */}
                <div
                  style={{
                    position: "absolute",
                    top: "10%",
                    right: "-60px",
                    background: "#1E293B",
                    border: "1px solid rgba(56,189,248,0.3)",
                    borderRadius: "10px",
                    padding: "0.75rem 1rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "#38BDF8" }}>CO₂ Monitor</div>
                  <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1rem", color: "#22C55E", fontWeight: 700 }}>-2.3t</div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "15%",
                    left: "-70px",
                    background: "#1E293B",
                    border: "1px solid rgba(34,197,94,0.3)",
                    borderRadius: "10px",
                    padding: "0.75rem 1rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "#22C55E" }}>Alertas Ativos</div>
                  <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1rem", color: "#F59E0B", fontWeight: 700 }}>12</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section style={{ padding: "6rem 0", background: "#080F1C" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.3)",
                borderRadius: "999px",
                padding: "0.35rem 1rem",
                marginBottom: "1rem",
              }}
            >
              <AlertTriangle size={12} color="#EF4444" />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#EF4444" }}>
                Problemas que Resolvemos
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                fontWeight: 700,
                color: "#F1F5F9",
              }}
            >
              Desafios Ambientais Críticos
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROBLEMS.map((p, i) => (
              <div
                key={i}
                style={{
                  background: "#1E293B",
                  border: `1px solid rgba(56,189,248,0.1)`,
                  borderRadius: "16px",
                  padding: "2rem 1.5rem",
                  cursor: "default",
                  transition: "all 0.3s",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(-6px)";
                  el.style.borderColor = p.color;
                  el.style.boxShadow = `0 20px 40px ${p.glow}`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(0)";
                  el.style.borderColor = "rgba(56,189,248,0.1)";
                  el.style.boxShadow = "none";
                }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{p.icon}</div>
                <h3
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: p.color,
                    marginBottom: "0.75rem",
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", color: "#64748B", fontSize: "0.875rem", lineHeight: 1.7 }}>
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section style={{ padding: "6rem 0", background: "#0F172A" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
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
              <Wind size={12} color="#38BDF8" />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#38BDF8" }}>
                Fluxo de Processamento
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                fontWeight: 700,
                color: "#F1F5F9",
              }}
            >
              Como Funciona
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-4">
            {FLOW_STEPS.map((step, i) => (
              <div key={i} className="flex flex-col lg:flex-row items-center gap-4 flex-1">
                <div
                  style={{
                    background: "#1E293B",
                    border: `1px solid ${step.color}40`,
                    borderRadius: "16px",
                    padding: "1.5rem",
                    textAlign: "center",
                    flex: 1,
                    width: "100%",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = step.color;
                    el.style.boxShadow = `0 0 30px ${step.color}25`;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = `${step.color}40`;
                    el.style.boxShadow = "none";
                  }}
                >
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "12px",
                      background: `${step.color}20`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 1rem",
                    }}
                  >
                    <step.icon size={24} color={step.color} />
                  </div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.65rem",
                      color: step.color,
                      marginBottom: "0.25rem",
                      letterSpacing: "0.1em",
                    }}
                  >
                    ETAPA {i + 1}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Orbitron', sans-serif",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: "#F1F5F9",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {step.label}
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#64748B" }}>
                    {step.desc}
                  </div>
                </div>

                {i < FLOW_STEPS.length - 1 && (
                  <div
                    className="hidden lg:flex items-center"
                    style={{ color: "#334155", flexShrink: 0 }}
                  >
                    <div
                      style={{
                        width: "40px",
                        height: "2px",
                        background: `linear-gradient(90deg, ${step.color}, ${FLOW_STEPS[i + 1].color})`,
                        position: "relative",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          right: "-6px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          width: "0",
                          height: "0",
                          borderLeft: `8px solid ${FLOW_STEPS[i + 1].color}`,
                          borderTop: "4px solid transparent",
                          borderBottom: "4px solid transparent",
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "6rem 0", background: "#080F1C" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <h2
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                fontWeight: 700,
                color: "#F1F5F9",
                marginBottom: "1rem",
              }}
            >
              Impacto em Números
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", color: "#64748B", fontSize: "1rem" }}>
              Dados consolidados da plataforma AETHER AI
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <StatCard key={i} stat={stat} animate={statsVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "6rem 0",
          background: "linear-gradient(135deg, #0F172A 0%, #0C1929 50%, #071A0F 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: "600px",
            height: "300px",
            background: "radial-gradient(ellipse, rgba(56,189,248,0.07) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
              fontWeight: 700,
              color: "#F1F5F9",
              marginBottom: "1.25rem",
            }}
          >
            Pronto para Monitorar o Planeta?
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", color: "#94A3B8", fontSize: "1rem", marginBottom: "2rem" }}>
            Acesse dados ambientais em tempo real e calcule créditos de carbono da sua propriedade.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onNavigate("monitoring")}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                background: "linear-gradient(135deg, #38BDF8, #0EA5E9)",
                color: "#0F172A",
                padding: "0.9rem 2.5rem",
                borderRadius: "10px",
                fontSize: "0.95rem",
                boxShadow: "0 0 30px rgba(56,189,248,0.35)",
              }}
            >
              Ver Monitoramento
            </button>
            <button
              onClick={() => onNavigate("carbon")}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                background: "rgba(34,197,94,0.15)",
                color: "#22C55E",
                padding: "0.9rem 2.5rem",
                borderRadius: "10px",
                fontSize: "0.95rem",
                border: "1px solid rgba(34,197,94,0.4)",
              }}
            >
              Calcular Créditos de Carbono
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>
    </div>
  );
}

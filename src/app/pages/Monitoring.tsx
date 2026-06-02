import { useState } from "react";
import { Flame, Bell, Map, Sun, AlertTriangle, RefreshCw, Thermometer, Droplets, Wind, Clock } from "lucide-react";

const BRAZIL_STATES: Record<string, {
  name: string;
  floodRisk: string;
  fireRisk: string;
  temp: number;
  humidity: number;
  x: number;
  y: number;
  region: string;
}> = {
  AC: { name: "Acre", floodRisk: "Alto", fireRisk: "Médio", temp: 29, humidity: 82, x: 10, y: 52, region: "Norte" },
  AM: { name: "Amazonas", floodRisk: "Alto", fireRisk: "Baixo", temp: 30, humidity: 85, x: 20, y: 42, region: "Norte" },
  RR: { name: "Roraima", floodRisk: "Baixo", fireRisk: "Médio", temp: 31, humidity: 68, x: 22, y: 20, region: "Norte" },
  PA: { name: "Pará", floodRisk: "Médio", fireRisk: "Alto", temp: 32, humidity: 78, x: 38, y: 38, region: "Norte" },
  AP: { name: "Amapá", floodRisk: "Médio", fireRisk: "Baixo", temp: 29, humidity: 80, x: 43, y: 22, region: "Norte" },
  TO: { name: "Tocantins", floodRisk: "Médio", fireRisk: "Alto", temp: 33, humidity: 62, x: 42, y: 52, region: "Norte" },
  MA: { name: "Maranhão", floodRisk: "Médio", fireRisk: "Alto", temp: 33, humidity: 70, x: 50, y: 34, region: "Nordeste" },
  PI: { name: "Piauí", floodRisk: "Baixo", fireRisk: "Alto", temp: 35, humidity: 55, x: 55, y: 40, region: "Nordeste" },
  CE: { name: "Ceará", floodRisk: "Baixo", fireRisk: "Médio", temp: 34, humidity: 60, x: 62, y: 32, region: "Nordeste" },
  RN: { name: "Rio Grande do Norte", floodRisk: "Baixo", fireRisk: "Baixo", temp: 33, humidity: 65, x: 68, y: 30, region: "Nordeste" },
  PB: { name: "Paraíba", floodRisk: "Baixo", fireRisk: "Médio", temp: 33, humidity: 62, x: 68, y: 36, region: "Nordeste" },
  PE: { name: "Pernambuco", floodRisk: "Alto", fireRisk: "Médio", temp: 32, humidity: 68, x: 65, y: 42, region: "Nordeste" },
  AL: { name: "Alagoas", floodRisk: "Alto", fireRisk: "Baixo", temp: 31, humidity: 72, x: 68, y: 46, region: "Nordeste" },
  SE: { name: "Sergipe", floodRisk: "Médio", fireRisk: "Baixo", temp: 30, humidity: 70, x: 68, y: 50, region: "Nordeste" },
  BA: { name: "Bahia", floodRisk: "Médio", fireRisk: "Alto", temp: 33, humidity: 60, x: 60, y: 54, region: "Nordeste" },
  MG: { name: "Minas Gerais", floodRisk: "Médio", fireRisk: "Médio", temp: 29, humidity: 65, x: 55, y: 64, region: "Sudeste" },
  ES: { name: "Espírito Santo", floodRisk: "Alto", fireRisk: "Baixo", temp: 28, humidity: 73, x: 66, y: 62, region: "Sudeste" },
  RJ: { name: "Rio de Janeiro", floodRisk: "Alto", fireRisk: "Baixo", temp: 30, humidity: 72, x: 62, y: 70, region: "Sudeste" },
  SP: { name: "São Paulo", floodRisk: "Médio", fireRisk: "Baixo", temp: 31, humidity: 65, x: 54, y: 72, region: "Sudeste" },
  PR: { name: "Paraná", floodRisk: "Alto", fireRisk: "Baixo", temp: 24, humidity: 68, x: 50, y: 80, region: "Sul" },
  SC: { name: "Santa Catarina", floodRisk: "Alto", fireRisk: "Baixo", temp: 22, humidity: 72, x: 50, y: 86, region: "Sul" },
  RS: { name: "Rio Grande do Sul", floodRisk: "Alto", fireRisk: "Baixo", temp: 20, humidity: 70, x: 46, y: 92, region: "Sul" },
  MS: { name: "Mato Grosso do Sul", floodRisk: "Médio", fireRisk: "Alto", temp: 32, humidity: 60, x: 40, y: 72, region: "Centro-Oeste" },
  MT: { name: "Mato Grosso", floodRisk: "Médio", fireRisk: "Alto", temp: 33, humidity: 62, x: 32, y: 60, region: "Centro-Oeste" },
  GO: { name: "Goiás", floodRisk: "Médio", fireRisk: "Alto", temp: 32, humidity: 58, x: 46, y: 64, region: "Centro-Oeste" },
  DF: { name: "Distrito Federal", floodRisk: "Baixo", fireRisk: "Médio", temp: 28, humidity: 55, x: 50, y: 62, region: "Centro-Oeste" },
  RO: { name: "Rondônia", floodRisk: "Alto", fireRisk: "Alto", temp: 31, humidity: 78, x: 20, y: 58, region: "Norte" },
};

const RISK_COLOR: Record<string, string> = {
  Alto: "#EF4444",
  Médio: "#F59E0B",
  Baixo: "#22C55E",
};

const ENV_STATS = [
  { icon: Flame, label: "Queimadas Detectadas", value: "47", unit: "focos", color: "#EF4444", delta: "+3 hoje" },
  { icon: Bell, label: "Alertas Emitidos", value: "184", unit: "alertas", color: "#F59E0B", delta: "+12 semana" },
  { icon: Map, label: "Regiões Monitoradas", value: "5.570", unit: "municípios", color: "#38BDF8", delta: "100% coberto" },
  { icon: Sun, label: "Áreas de Seca", value: "31%", unit: "do território", color: "#A78BFA", delta: "Nível crítico" },
];

function RiskBadge({ level }: { level: string }) {
  return (
    <span
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "0.7rem",
        fontWeight: 600,
        color: RISK_COLOR[level],
        background: `${RISK_COLOR[level]}20`,
        border: `1px solid ${RISK_COLOR[level]}50`,
        borderRadius: "6px",
        padding: "0.2rem 0.6rem",
      }}
    >
      {level}
    </span>
  );
}

export function Monitoring() {
  const [selected, setSelected] = useState<string>("SP");
  const state = BRAZIL_STATES[selected];

  const stateList = Object.entries(BRAZIL_STATES).sort((a, b) => a[1].name.localeCompare(b[1].name));

  return (
    <div style={{ background: "#0F172A", minHeight: "100vh", paddingTop: "4rem" }}>
      {/* Header */}
      <div style={{ background: "#080F1C", borderBottom: "1px solid rgba(56,189,248,0.15)", padding: "2rem 0" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "0.75rem",
                }}
              >
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22C55E", animation: "pulse 2s infinite" }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#22C55E" }}>
                  SISTEMA OPERACIONAL · TEMPO REAL
                </span>
              </div>
              <h1
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: "clamp(1.5rem, 3vw, 2rem)",
                  fontWeight: 700,
                  color: "#F1F5F9",
                  marginBottom: "0.5rem",
                }}
              >
                Monitoramento Ambiental
              </h1>
              <p style={{ fontFamily: "'Inter', sans-serif", color: "#64748B", fontSize: "0.9rem" }}>
                Dados simulados coletados por satélites e processados por inteligência artificial.
              </p>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "#1E293B",
                border: "1px solid rgba(56,189,248,0.2)",
                borderRadius: "10px",
                padding: "0.6rem 1rem",
              }}
            >
              <RefreshCw size={14} color="#38BDF8" />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#38BDF8" }}>
                Atualizado há 2 min
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Env Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {ENV_STATS.map((s, i) => (
            <div
              key={i}
              style={{
                background: "#1E293B",
                border: "1px solid rgba(56,189,248,0.1)",
                borderRadius: "14px",
                padding: "1.25rem",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <div
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "10px",
                  background: `${s.color}20`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <s.icon size={20} color={s.color} />
              </div>
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.3rem", fontWeight: 700, color: s.color }}>
                  {s.value}
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#64748B", marginBottom: "0.2rem" }}>
                  {s.label}
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#334155" }}>
                  {s.delta}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <div
            style={{
              background: "#1E293B",
              border: "1px solid rgba(56,189,248,0.15)",
              borderRadius: "16px",
              overflow: "hidden",
              gridColumn: "1 / span 2",
            }}
          >
            <div
              style={{
                padding: "1rem 1.25rem",
                borderBottom: "1px solid rgba(56,189,248,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.85rem", fontWeight: 700, color: "#F1F5F9" }}>
                Mapa do Brasil
              </span>
              <div className="flex items-center gap-4">
                {["Alto", "Médio", "Baixo"].map((level) => (
                  <div key={level} className="flex items-center gap-1.5">
                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: RISK_COLOR[level] }} />
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#64748B" }}>
                      Risco {level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ padding: "1.5rem", position: "relative" }}>
              {/* Simplified Brazil map using SVG grid */}
              <div
                style={{
                  background: "rgba(15,23,42,0.6)",
                  borderRadius: "12px",
                  padding: "1.5rem",
                  position: "relative",
                  minHeight: "380px",
                  backgroundImage: `
                    linear-gradient(rgba(56,189,248,0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(56,189,248,0.03) 1px, transparent 1px)
                  `,
                  backgroundSize: "30px 30px",
                }}
              >
                {/* State dots */}
                {stateList.map(([code, data]) => {
                  const isSelected = selected === code;
                  const riskColor = RISK_COLOR[data.floodRisk];
                  return (
                    <button
                      key={code}
                      onClick={() => setSelected(code)}
                      title={data.name}
                      style={{
                        position: "absolute",
                        left: `${data.x}%`,
                        top: `${data.y}%`,
                        transform: "translate(-50%, -50%)",
                        width: isSelected ? "40px" : "32px",
                        height: isSelected ? "40px" : "32px",
                        borderRadius: "8px",
                        background: isSelected
                          ? `linear-gradient(135deg, ${riskColor}, ${riskColor}cc)`
                          : `${riskColor}30`,
                        border: `${isSelected ? "2px" : "1px"} solid ${riskColor}${isSelected ? "ff" : "80"}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.2s",
                        zIndex: isSelected ? 10 : 1,
                        boxShadow: isSelected ? `0 0 20px ${riskColor}60` : "none",
                        cursor: "pointer",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: isSelected ? "0.6rem" : "0.55rem",
                          fontWeight: 700,
                          color: isSelected ? "#0F172A" : riskColor,
                        }}
                      >
                        {code}
                      </span>
                    </button>
                  );
                })}

                {/* Brazil outline label */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "12px",
                    right: "12px",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.65rem",
                    color: "#1E3A5F",
                    letterSpacing: "0.1em",
                  }}
                >
                  BRASIL · 26 ESTADOS + DF
                </div>
              </div>

              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#475569", marginTop: "0.75rem", textAlign: "center" }}>
                Clique em um estado para ver detalhes
              </p>
            </div>
          </div>

          {/* Side Panel */}
          <div className="flex flex-col gap-4">
            {/* State Detail */}
            <div
              style={{
                background: "#1E293B",
                border: "1px solid rgba(56,189,248,0.2)",
                borderRadius: "16px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "1rem 1.25rem",
                  borderBottom: "1px solid rgba(56,189,248,0.1)",
                  background: "linear-gradient(135deg, rgba(56,189,248,0.1), transparent)",
                }}
              >
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#38BDF8", marginBottom: "0.25rem", letterSpacing: "0.1em" }}>
                  ESTADO SELECIONADO
                </div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "#F1F5F9" }}>
                  {state.name}
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#64748B" }}>
                  Região {state.region}
                </div>
              </div>

              <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Droplets size={14} color="#38BDF8" />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#94A3B8" }}>
                      Risco de Enchente
                    </span>
                  </div>
                  <RiskBadge level={state.floodRisk} />
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Flame size={14} color="#EF4444" />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#94A3B8" }}>
                      Risco de Queimada
                    </span>
                  </div>
                  <RiskBadge level={state.fireRisk} />
                </div>
                <div
                  style={{ height: "1px", background: "rgba(56,189,248,0.1)" }}
                />
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Thermometer size={14} color="#F59E0B" />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#94A3B8" }}>
                      Temperatura Média
                    </span>
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.875rem", color: "#F59E0B", fontWeight: 600 }}>
                    {state.temp}°C
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Wind size={14} color="#A78BFA" />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#94A3B8" }}>
                      Umidade Relativa
                    </span>
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.875rem", color: "#A78BFA", fontWeight: 600 }}>
                    {state.humidity}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Clock size={14} color="#38BDF8" />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#94A3B8" }}>
                      Última Atualização
                    </span>
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#38BDF8" }}>
                    Hoje
                  </span>
                </div>
              </div>
            </div>

            {/* Alert Card */}
            <div
              style={{
                background: "linear-gradient(135deg, rgba(245,158,11,0.1), rgba(239,68,68,0.1))",
                border: "1px solid rgba(245,158,11,0.4)",
                borderRadius: "16px",
                padding: "1.25rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0,
                  height: "3px",
                  background: "linear-gradient(90deg, #F59E0B, #EF4444)",
                }}
              />
              <div className="flex items-start gap-3">
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    background: "rgba(245,158,11,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <AlertTriangle size={18} color="#F59E0B" />
                </div>
                <div>
                  <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.8rem", fontWeight: 700, color: "#F59E0B", marginBottom: "0.5rem" }}>
                    Alerta Ambiental
                  </div>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#94A3B8", lineHeight: 1.6 }}>
                    Possibilidade de aumento de queimadas devido à alta temperatura e baixa umidade nas regiões Norte e Centro-Oeste.
                  </p>
                </div>
              </div>
            </div>

            {/* State selector */}
            <div
              style={{
                background: "#1E293B",
                border: "1px solid rgba(56,189,248,0.1)",
                borderRadius: "16px",
                padding: "1rem",
              }}
            >
              <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.75rem", color: "#38BDF8", marginBottom: "0.75rem", letterSpacing: "0.05em" }}>
                SELECIONAR ESTADO
              </div>
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                style={{
                  width: "100%",
                  background: "#0F172A",
                  border: "1px solid rgba(56,189,248,0.2)",
                  borderRadius: "8px",
                  color: "#F1F5F9",
                  padding: "0.6rem 0.75rem",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.875rem",
                  outline: "none",
                  cursor: "pointer",
                }}
              >
                {stateList.map(([code, data]) => (
                  <option key={code} value={code}>{data.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }`}</style>
    </div>
  );
}

import { useState } from "react";
import { Leaf, Calculator, Brain, CheckCircle, TreePine, Zap } from "lucide-react";

const VEGETATION_TYPES = [
  { value: "mata_atlantica", label: "Mata Atlântica", factor: 200 },
  { value: "cerrado", label: "Cerrado", factor: 120 },
  { value: "amazonia", label: "Floresta Amazônica", factor: 250 },
  { value: "pantanal", label: "Pantanal", factor: 90 },
  { value: "caatinga", label: "Caatinga", factor: 60 },
  { value: "pampa", label: "Pampa", factor: 75 },
];

const LOCATIONS = [
  "Acre", "Alagoas", "Amapá", "Amazonas", "Bahia", "Ceará", "Espírito Santo",
  "Goiás", "Maranhão", "Mato Grosso", "Mato Grosso do Sul", "Minas Gerais",
  "Pará", "Paraíba", "Paraná", "Pernambuco", "Piauí", "Rio de Janeiro",
  "Rio Grande do Norte", "Rio Grande do Sul", "Rondônia", "Roraima",
  "Santa Catarina", "São Paulo", "Sergipe", "Tocantins",
];

function getClassification(credits: number): { label: string; color: string; stars: number } {
  if (credits >= 50000) return { label: "Excelente", color: "#22C55E", stars: 5 };
  if (credits >= 20000) return { label: "Muito Bom", color: "#38BDF8", stars: 4 };
  if (credits >= 10000) return { label: "Bom", color: "#A78BFA", stars: 3 };
  if (credits >= 3000) return { label: "Regular", color: "#F59E0B", stars: 2 };
  return { label: "Inicial", color: "#64748B", stars: 1 };
}

function getAIRecommendation(credits: number, vegType: string, area: number): string {
  const veg = VEGETATION_TYPES.find((v) => v.value === vegType);
  if (credits >= 50000) {
    return `Sua propriedade apresenta excelente potencial para geração de créditos de carbono e preservação ambiental. Com ${area} hectares de ${veg?.label || "vegetação"}, você está contribuindo significativamente para o sequestro de CO₂. Recomendamos cadastro imediato no mercado voluntário de carbono para monetizar sua preservação.`;
  }
  if (credits >= 20000) {
    return `Sua propriedade possui ótimo potencial ambiental. A expansão da área preservada em mais 20% poderia elevar sua classificação para Excelente, aumentando consideravelmente a geração de créditos de carbono e o valor da sua propriedade no mercado verde.`;
  }
  if (credits >= 5000) {
    return `Boa performance ambiental detectada. Sugerimos implementar corredores ecológicos e expandir a cobertura vegetal nativa. A recuperação de áreas degradadas pode triplicar o potencial de créditos de carbono nos próximos 5 anos.`;
  }
  return `Há oportunidade de crescimento significativo. Recomendamos iniciar um programa de reflorestamento com espécies nativas e eliminar atividades de alto impacto ambiental. O potencial de melhoria é de até 400% com as práticas corretas.`;
}

export function Carbon() {
  const [form, setForm] = useState({
    farmName: "",
    area: "",
    vegType: "mata_atlantica",
    location: "São Paulo",
  });
  const [result, setResult] = useState<{
    credits: number;
    co2: number;
    classification: { label: string; color: string; stars: number };
    recommendation: string;
  } | null>(null);
  const [calculating, setCalculating] = useState(false);

  const handleCalculate = () => {
    if (!form.farmName || !form.area) return;
    setCalculating(true);
    setTimeout(() => {
      const veg = VEGETATION_TYPES.find((v) => v.value === form.vegType)!;
      const area = parseFloat(form.area) || 0;
      const co2 = Math.round(area * veg.factor);
      const credits = co2;
      const classification = getClassification(credits);
      const recommendation = getAIRecommendation(credits, form.vegType, area);
      setResult({ credits, co2, classification, recommendation });
      setCalculating(false);
    }, 1800);
  };

  const canCalculate = form.farmName.trim() && form.area && parseFloat(form.area) > 0;

  return (
    <div style={{ background: "#0F172A", minHeight: "100vh", paddingTop: "4rem" }}>
      {/* Header */}
      <div style={{ background: "#080F1C", borderBottom: "1px solid rgba(56,189,248,0.15)", padding: "2.5rem 0" }}>
        <div className="max-w-7xl mx-auto px-6">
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
            <Leaf size={12} color="#22C55E" />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#22C55E" }}>
              Calculadora de Carbono · IA Integrada
            </span>
          </div>
          <h1
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
              fontWeight: 700,
              color: "#F1F5F9",
              marginBottom: "0.5rem",
            }}
          >
            Calculadora de Créditos de Carbono
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", color: "#64748B", fontSize: "0.95rem" }}>
            Estime o potencial ambiental da sua propriedade com dados de satélite e IA.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div>
            <div
              style={{
                background: "#1E293B",
                border: "1px solid rgba(56,189,248,0.15)",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "1.5rem",
                  borderBottom: "1px solid rgba(56,189,248,0.1)",
                  background: "linear-gradient(135deg, rgba(56,189,248,0.05), transparent)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "10px",
                      background: "rgba(56,189,248,0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Calculator size={20} color="#38BDF8" />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#F1F5F9" }}>
                      Dados da Propriedade
                    </div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#64748B" }}>
                      Preencha para calcular
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {/* Farm Name */}
                <div>
                  <label
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 500, color: "#94A3B8", display: "block", marginBottom: "0.5rem" }}
                  >
                    Nome da Fazenda
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Fazenda Santa Clara"
                    value={form.farmName}
                    onChange={(e) => setForm({ ...form, farmName: e.target.value })}
                    style={{
                      width: "100%",
                      background: "#0F172A",
                      border: "1px solid rgba(56,189,248,0.2)",
                      borderRadius: "10px",
                      color: "#F1F5F9",
                      padding: "0.75rem 1rem",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.9rem",
                      outline: "none",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#38BDF8")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(56,189,248,0.2)")}
                  />
                </div>

                {/* Area */}
                <div>
                  <label
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 500, color: "#94A3B8", display: "block", marginBottom: "0.5rem" }}
                  >
                    Área Preservada (hectares)
                  </label>
                  <input
                    type="number"
                    placeholder="Ex: 500"
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    min="1"
                    style={{
                      width: "100%",
                      background: "#0F172A",
                      border: "1px solid rgba(56,189,248,0.2)",
                      borderRadius: "10px",
                      color: "#F1F5F9",
                      padding: "0.75rem 1rem",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.9rem",
                      outline: "none",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#38BDF8")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(56,189,248,0.2)")}
                  />
                </div>

                {/* Veg Type */}
                <div>
                  <label
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 500, color: "#94A3B8", display: "block", marginBottom: "0.5rem" }}
                  >
                    Tipo de Vegetação
                  </label>
                  <select
                    value={form.vegType}
                    onChange={(e) => setForm({ ...form, vegType: e.target.value })}
                    style={{
                      width: "100%",
                      background: "#0F172A",
                      border: "1px solid rgba(56,189,248,0.2)",
                      borderRadius: "10px",
                      color: "#F1F5F9",
                      padding: "0.75rem 1rem",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.9rem",
                      outline: "none",
                      cursor: "pointer",
                    }}
                  >
                    {VEGETATION_TYPES.map((v) => (
                      <option key={v.value} value={v.value}>{v.label}</option>
                    ))}
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 500, color: "#94A3B8", display: "block", marginBottom: "0.5rem" }}
                  >
                    Localização (Estado)
                  </label>
                  <select
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    style={{
                      width: "100%",
                      background: "#0F172A",
                      border: "1px solid rgba(56,189,248,0.2)",
                      borderRadius: "10px",
                      color: "#F1F5F9",
                      padding: "0.75rem 1rem",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.9rem",
                      outline: "none",
                      cursor: "pointer",
                    }}
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>

                {/* Submit */}
                <button
                  onClick={handleCalculate}
                  disabled={!canCalculate || calculating}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    background: canCalculate && !calculating
                      ? "linear-gradient(135deg, #22C55E, #16A34A)"
                      : "#334155",
                    color: canCalculate && !calculating ? "#0F172A" : "#64748B",
                    padding: "0.9rem",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    transition: "all 0.2s",
                    cursor: canCalculate && !calculating ? "pointer" : "not-allowed",
                    boxShadow: canCalculate && !calculating ? "0 0 25px rgba(34,197,94,0.3)" : "none",
                  }}
                >
                  {calculating ? (
                    <>
                      <div
                        style={{
                          width: "18px",
                          height: "18px",
                          border: "2px solid #64748B",
                          borderTopColor: "#38BDF8",
                          borderRadius: "50%",
                          animation: "spin 0.8s linear infinite",
                        }}
                      />
                      Calculando com IA...
                    </>
                  ) : (
                    <>
                      <Leaf size={18} />
                      Calcular Créditos
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Info panel */}
            <div
              style={{
                marginTop: "1rem",
                background: "rgba(34,197,94,0.05)",
                border: "1px solid rgba(34,197,94,0.15)",
                borderRadius: "14px",
                padding: "1rem 1.25rem",
              }}
            >
              <div className="flex items-start gap-3">
                <TreePine size={16} color="#22C55E" style={{ flexShrink: 0, marginTop: "2px" }} />
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#64748B", lineHeight: 1.7 }}>
                  Cálculo baseado em dados do INPE, IBGE e literatura científica sobre sequestro de carbono por bioma.
                  Os créditos de carbono são estimativas para fins educacionais.
                </p>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex flex-col gap-6">
            {result ? (
              <>
                {/* Main result card */}
                <div
                  style={{
                    background: "#1E293B",
                    border: `1px solid ${result.classification.color}40`,
                    borderRadius: "20px",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 0, left: 0, right: 0,
                      height: "3px",
                      background: `linear-gradient(90deg, ${result.classification.color}, ${result.classification.color}80)`,
                    }}
                  />
                  <div
                    style={{
                      padding: "1.5rem",
                      borderBottom: "1px solid rgba(56,189,248,0.1)",
                      background: `linear-gradient(135deg, ${result.classification.color}08, transparent)`,
                    }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.75rem", color: "#64748B", letterSpacing: "0.08em" }}>
                        RESULTADO
                      </div>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            style={{
                              width: "8px",
                              height: "8px",
                              borderRadius: "50%",
                              background: i < result.classification.stars ? result.classification.color : "#334155",
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.3rem", fontWeight: 700, color: "#F1F5F9" }}>
                      {form.farmName}
                    </div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#64748B" }}>
                      {form.location} · {VEGETATION_TYPES.find(v => v.value === form.vegType)?.label}
                    </div>
                  </div>

                  <div style={{ padding: "1.5rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                    <div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#64748B", marginBottom: "0.4rem", letterSpacing: "0.08em" }}>
                        ÁREA PRESERVADA
                      </div>
                      <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.5rem", fontWeight: 800, color: "#38BDF8" }}>
                        {parseFloat(form.area).toLocaleString("pt-BR")}
                      </div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#475569" }}>hectares</div>
                    </div>

                    <div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#64748B", marginBottom: "0.4rem", letterSpacing: "0.08em" }}>
                        CO₂ RETIDO
                      </div>
                      <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.5rem", fontWeight: 800, color: "#22C55E" }}>
                        {result.co2.toLocaleString("pt-BR")}
                      </div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#475569" }}>toneladas</div>
                    </div>

                    <div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#64748B", marginBottom: "0.4rem", letterSpacing: "0.08em" }}>
                        CRÉDITOS ESTIMADOS
                      </div>
                      <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.5rem", fontWeight: 800, color: "#A78BFA" }}>
                        {result.credits.toLocaleString("pt-BR")}
                      </div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#475569" }}>créditos de carbono</div>
                    </div>

                    <div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#64748B", marginBottom: "0.4rem", letterSpacing: "0.08em" }}>
                        CLASSIFICAÇÃO
                      </div>
                      <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.5rem", fontWeight: 800, color: result.classification.color }}>
                        {result.classification.label}
                      </div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#475569" }}>impacto ambiental</div>
                    </div>
                  </div>

                  <div
                    style={{
                      margin: "0 1.5rem 1.5rem",
                      background: `${result.classification.color}15`,
                      border: `1px solid ${result.classification.color}30`,
                      borderRadius: "10px",
                      padding: "0.75rem 1rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                    }}
                  >
                    <CheckCircle size={18} color={result.classification.color} />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: result.classification.color, fontWeight: 500 }}>
                      Classificação Ambiental: {result.classification.label}
                    </span>
                  </div>
                </div>

                {/* AI Recommendation */}
                <div
                  style={{
                    background: "linear-gradient(135deg, rgba(167,139,250,0.1), rgba(56,189,248,0.05))",
                    border: "1px solid rgba(167,139,250,0.3)",
                    borderRadius: "20px",
                    padding: "1.5rem",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 0, left: 0, right: 0,
                      height: "3px",
                      background: "linear-gradient(90deg, #A78BFA, #38BDF8)",
                    }}
                  />
                  <div className="flex items-center gap-3 mb-1rem" style={{ marginBottom: "1rem" }}>
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "10px",
                        background: "rgba(167,139,250,0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Brain size={20} color="#A78BFA" />
                    </div>
                    <div>
                      <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.9rem", fontWeight: 700, color: "#A78BFA" }}>
                        Recomendação da IA
                      </div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#64748B" }}>
                        AETHER AI · Análise Ambiental
                      </div>
                    </div>
                  </div>
                  <p style={{ fontFamily: "'Inter', sans-serif", color: "#94A3B8", fontSize: "0.875rem", lineHeight: 1.8 }}>
                    {result.recommendation}
                  </p>
                </div>
              </>
            ) : (
              /* Empty state */
              <div
                style={{
                  background: "#1E293B",
                  border: "1px solid rgba(56,189,248,0.1)",
                  borderRadius: "20px",
                  padding: "4rem 2rem",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "18px",
                    background: "rgba(34,197,94,0.1)",
                    border: "1px solid rgba(34,197,94,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Zap size={32} color="#22C55E" />
                </div>
                <div>
                  <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#F1F5F9", marginBottom: "0.5rem" }}>
                    Aguardando Cálculo
                  </div>
                  <p style={{ fontFamily: "'Inter', sans-serif", color: "#475569", fontSize: "0.875rem", lineHeight: 1.7 }}>
                    Preencha o formulário ao lado e clique em<br />"Calcular Créditos" para ver o resultado.
                  </p>
                </div>
                <div className="flex gap-6 mt-4">
                  {[
                    { icon: "🌿", label: "Área Preservada" },
                    { icon: "🤖", label: "Análise por IA" },
                    { icon: "💰", label: "Créditos de Carbono" },
                  ].map((item, i) => (
                    <div key={i} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}>{item.icon}</div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: "#334155" }}>{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

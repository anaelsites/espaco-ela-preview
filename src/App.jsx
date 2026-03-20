export default function App() {
  const services = [
    {
      title: "Cabelos",
      desc: "Cortes, coloração, mechas, tratamento e finalização com foco em realçar sua beleza com naturalidade.",
      icon: "✂️",
    },
    {
      title: "Unhas",
      desc: "Cuidados completos para mãos e pés, com acabamento impecável e atendimento acolhedor.",
      icon: "💅",
    },
    {
      title: "Sobrancelhas",
      desc: "Design e cuidados para valorizar sua expressão com equilíbrio e sofisticação.",
      icon: "✨",
    },
    {
      title: "Extensão de cílios",
      desc: "Alongamento com efeito delicado e elegante, respeitando o seu estilo.",
      icon: "👁️",
    },
    {
      title: "Maquiagem",
      desc: "Produções para eventos, ensaios e ocasiões especiais, com acabamento profissional.",
      icon: "💄",
    },
    {
      title: "Pacotes especiais",
      desc: "Atendimento pensado para noivas, debutantes e formandas em momentos inesquecíveis.",
      icon: "👰",
    },
  ];

  const team = [
    "Larissa — Nail Designer e Maquiadora",
    "Talita — Nail Designer e Maquiadora",
    "Suziane — Lash Designer",
  ];

  const gallery = [
    "Resultado natural e sofisticado",
    "Beleza para o dia a dia",
    "Produções para momentos especiais",
    "Atendimento com carinho e cuidado",
    "Detalhes que fazem diferença",
    "Seu momento de se sentir linda",
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#faf7f8", color: "#222", fontFamily: "Arial, sans-serif" }}>
      <section style={{ background: "linear-gradient(135deg, #fff5f7, #ffffff, #ffe4ea)", padding: "24px 20px 60px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <header
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
              background: "rgba(255,255,255,0.8)",
              padding: 20,
              borderRadius: 20,
              boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
            }}
          >
            <div>
              <p style={{ margin: 0, color: "#d14d72", letterSpacing: 3, fontSize: 12 }}>ESPAÇO ELA</p>
              <h1 style={{ margin: "8px 0 0", fontSize: 28 }}>Beleza e bem-estar em São Leopoldo</h1>
            </div>
            <nav style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#servicos">Serviços</a>
              <a href="#equipe">Equipe</a>
              <a href="#galeria">Galeria</a>
              <a href="#contato">Contato</a>
            </nav>
          </header>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 30, paddingTop: 50 }}>
            <div>
              <div
                style={{
                  display: "inline-block",
                  background: "#ffdfe8",
                  color: "#b13d61",
                  padding: "10px 16px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: "bold",
                }}
              >
                De terça a sábado • Das 08:00 às 19:30
              </div>

              <h2 style={{ fontSize: 48, lineHeight: 1.1, marginTop: 20 }}>
                Um espaço feito para você se sentir linda todos os dias.
              </h2>

              <p style={{ fontSize: 18, color: "#555", lineHeight: 1.7 }}>
                Atendimento acolhedor, profissionais especializadas e serviços pensados para realçar sua beleza com cuidado,
                técnica e bom gosto.
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
                <a
                  href="https://wa.me/5551982808231"
                  style={{
                    background: "#1f1f1f",
                    color: "#fff",
                    padding: "14px 20px",
                    borderRadius: 14,
                    textDecoration: "none",
                  }}
                >
                  Agendar pelo WhatsApp
                </a>
                <a
                  href="#servicos"
                  style={{
                    background: "#fff",
                    color: "#222",
                    padding: "14px 20px",
                    borderRadius: 14,
                    textDecoration: "none",
                    border: "1px solid #ddd",
                  }}
                >
                  Ver serviços
                </a>
              </div>
            </div>

            <div
              style={{
                background: "#fff",
                borderRadius: 28,
                padding: 24,
                boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
              }}
            >
              <div
                style={{
                  minHeight: 320,
                  borderRadius: 22,
                  padding: 24,
                  background: "linear-gradient(135deg, #ffd5df, #fff3f6, #ffffff)",
                  display: "flex",
                  alignItems: "end",
                }}
              >
                <p style={{ fontSize: 30, fontWeight: "bold", maxWidth: 340 }}>
                  Cuidado, autoestima e sofisticação em cada detalhe.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" style={{ maxWidth: 1100, margin: "0 auto", padding: "70px 20px" }}>
        <p style={{ color: "#d14d72", letterSpacing: 3, fontSize: 12 }}>SERVIÇOS</p>
        <h3 style={{ fontSize: 38, marginTop: 10 }}>Tudo o que você precisa para se cuidar em um só lugar</h3>
        <p style={{ fontSize: 18, color: "#555", lineHeight: 1.7, maxWidth: 780 }}>
          Uma seleção de serviços pensados para valorizar sua beleza com conforto, técnica e atenção aos detalhes.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap: 18,
            marginTop: 30,
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              style={{
                background: "#fff",
                borderRadius: 24,
                padding: 22,
                boxShadow: "0 6px 16px rgba(0,0,0,0.05)",
                border: "1px solid #eee",
              }}
            >
              <div style={{ fontSize: 34 }}>{service.icon}</div>
              <h4 style={{ fontSize: 22, marginBottom: 10 }}>{service.title}</h4>
              <p style={{ color: "#555", lineHeight: 1.7 }}>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="equipe" style={{ background: "#fff", padding: "70px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ color: "#d14d72", letterSpacing: 3, fontSize: 12 }}>EQUIPE</p>
          <h3 style={{ fontSize: 38, marginTop: 10 }}>Profissionais que cuidam de você com carinho e excelência</h3>
          <p style={{ fontSize: 18, color: "#555", lineHeight: 1.7, maxWidth: 780 }}>
            Um atendimento de qualidade começa com pessoas dedicadas. O Espaço Ela reúne profissionais preparadas para
            oferecer uma experiência acolhedora e resultados que valorizam seu estilo.
          </p>

          <div style={{ display: "grid", gap: 14, marginTop: 30 }}>
            {team.map((member) => (
              <div
                key={member}
                style={{
                  background: "#faf7f8",
                  borderRadius: 18,
                  padding: 18,
                  border: "1px solid #eee",
                }}
              >
                {member}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" style={{ maxWidth: 1100, margin: "0 auto", padding: "70px 20px" }}>
        <p style={{ color: "#d14d72", letterSpacing: 3, fontSize: 12 }}>GALERIA</p>
        <h3 style={{ fontSize: 38, marginTop: 10 }}>Um ambiente pensado para beleza, autoestima e bem-estar</h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap: 18,
            marginTop: 30,
          }}
        >
          {gallery.map((item, index) => (
            <div
              key={item}
              style={{
                minHeight: 220,
                borderRadius: 24,
                padding: 20,
                background: "linear-gradient(135deg, #ffe4ea, #fff7f9, #ffffff)",
                boxShadow: "0 6px 16px rgba(0,0,0,0.05)",
                display: "flex",
                alignItems: "end",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-block",
                    background: "rgba(255,255,255,0.9)",
                    padding: "6px 12px",
                    borderRadius: 999,
                    fontSize: 12,
                    marginBottom: 10,
                  }}
                >
                  Foto {index + 1}
                </div>
                <p style={{ fontSize: 20, fontWeight: "bold" }}>{item}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contato" style={{ background: "#1f1f1f", color: "#fff", padding: "70px 20px" }}>
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: 30,
          }}
        >
          <div>
            <p style={{ color: "#ffb9cc", letterSpacing: 3, fontSize: 12 }}>CONTATO</p>
            <h3 style={{ fontSize: 38, marginTop: 10 }}>Agende seu horário e venha viver essa experiência</h3>
            <p style={{ fontSize: 18, color: "#ddd", lineHeight: 1.7 }}>
              Entre em contato pelo WhatsApp ou visite nosso espaço em Scharlau, São Leopoldo.
            </p>
          </div>

          <div
            style={{
              background: "#fff",
              color: "#222",
              borderRadius: 24,
              padding: 24,
            }}
          >
            <p style={{ color: "#777", marginBottom: 4 }}>WhatsApp</p>
            <p style={{ fontSize: 24, fontWeight: "bold", marginTop: 0 }}>(51) 98280-8231</p>

            <p style={{ color: "#777", marginBottom: 4 }}>Telefone</p>
            <p style={{ fontSize: 22, fontWeight: "bold", marginTop: 0 }}>(51) 3566-1069</p>

            <p style={{ color: "#777", marginBottom: 4 }}>Endereço</p>
            <p style={{ fontSize: 18, fontWeight: "bold", marginTop: 0 }}>
              Av. Thomaz Edison, 2907 – Sala 02
            </p>
            <p style={{ color: "#555" }}>Scharlau • São Leopoldo • RS</p>

            <p style={{ color: "#777", marginBottom: 4 }}>Horário</p>
            <p style={{ fontSize: 18, fontWeight: "bold", marginTop: 0 }}>Terça a sábado</p>
            <p style={{ color: "#555" }}>Das 08:00 às 19:30</p>
          </div>
        </div>
      </section>
    </div>
  );
}
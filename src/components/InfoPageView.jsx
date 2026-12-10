import React from "react";

const UNIFIED_FONT = "'Plus Jakarta Sans', Arial, sans-serif";
const DARK_BLUE_GOLD = "#f6c85f";
const DARK_BLUE_PRIMARY = "#0b1324";

export default function InfoPageView({ currentInfoDoc, activeInfoPage, setActiveInfoPage, infoPageTopRef }) {
  if (!currentInfoDoc) return null;

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      window.history.back();
    } else {
      setActiveInfoPage("");
    }
  };

  return (
    <section ref={infoPageTopRef} style={{ backgroundColor: "#faf6f3", borderBottom: "1px solid #e7e0d8", padding: "32px 32px 58px", animation: "bbSmoothReveal 0.3s ease both" }}>
      <div style={{ maxWidth: "1020px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-start", marginBottom: "16px" }}>
          <button type="button" onClick={handleBack} style={{ padding: "7px 14px", borderRadius: "7px", border: "1px solid #d6d3d1", backgroundColor: "#ffffff", color: "#1c1917", fontSize: "12.5px", fontWeight: 700, cursor: "pointer" }}>
            ← Back to Store
          </button>
        </div>

        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <h1 style={{ margin: "0 0 6px", fontSize: "32px", fontWeight: 800, color: "#1c1917", fontFamily: "Georgia, 'Times New Roman', serif" }}>
            {currentInfoDoc.title}
          </h1>
          {currentInfoDoc.subtitle && (
            <p style={{ margin: "0 0 6px", fontSize: "13.5px", color: "#4b5563" }}>
              {currentInfoDoc.subtitle}
            </p>
          )}
          <div style={{ fontSize: "11.5px", color: "#6b7280", fontWeight: 600 }}>
            {currentInfoDoc.updated}
          </div>

          {currentInfoDoc.highlights && currentInfoDoc.highlights.length > 0 && (
            <div style={{ marginTop: "24px" }}>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#1c1917", marginBottom: "16px", fontFamily: "Georgia, 'Times New Roman', serif" }}>
                {currentInfoDoc.highlightsTitle}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(currentInfoDoc.highlights.length, 4)}, minmax(170px, 1fr))`, gap: "18px" }}>
                {currentInfoDoc.highlights.map((item) => (
                  <div key={item.title} style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "6px" }}>
                    <div style={{ width: "42px", height: "42px", borderRadius: "999px", backgroundColor: "#efe4de", color: "#6d123f", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px", marginBottom: "8px" }}>
                      {item.icon}
                    </div>
                    <div style={{ fontSize: "13px", fontWeight: 700, color: "#1c1917", marginBottom: "3px" }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: "11.5px", color: "#6b7280", lineHeight: 1.45 }}>
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {currentInfoDoc.steps && currentInfoDoc.steps.length > 0 && (
          <div style={{ marginBottom: "28px" }}>
            <h2 style={{ textAlign: "center", margin: "0 0 16px", fontSize: "20px", fontWeight: 700, color: "#1c1917", fontFamily: "Georgia, 'Times New Roman', serif" }}>
              {currentInfoDoc.stepsTitle || "How It Works"}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "780px", margin: "0 auto" }}>
              {currentInfoDoc.steps.map((st) => (
                <div key={st.step} style={{ backgroundColor: "#ffffff", border: "1px solid #ece6de", borderRadius: "8px", padding: "14px 18px", display: "flex", alignItems: "center", gap: "14px" }}>
                  <span style={{ width: "26px", height: "26px", minWidth: "26px", borderRadius: "999px", backgroundColor: "#6d123f", color: "#ffffff", fontSize: "12px", fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    {st.step}
                  </span>
                  <div>
                    <div style={{ fontSize: "13.5px", fontWeight: 700, color: "#1c1917" }}>{st.title}</div>
                    <div style={{ fontSize: "12px", color: "#4b5563", marginTop: "2px" }}>{st.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentInfoDoc.notes && currentInfoDoc.notes.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ textAlign: "center", margin: "0 0 14px", fontSize: "18px", fontWeight: 700, color: "#1c1917", fontFamily: "Georgia, 'Times New Roman', serif" }}>
              {currentInfoDoc.notesTitle || "Important Notes"}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "780px", margin: "0 auto" }}>
              {currentInfoDoc.notes.map((nt) => (
                <div key={nt.title} style={{ backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "8px", padding: "14px 18px" }}>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#1c1917", marginBottom: "4px" }}>
                    {nt.title}
                  </div>
                  <div style={{ fontSize: "12px", color: "#4b5563", lineHeight: 1.55 }}>
                    {nt.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentInfoDoc.sections && currentInfoDoc.sections.length > 0 && (
          <div style={{ backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "10px", padding: "26px 32px", maxWidth: "820px", margin: "0 auto", boxShadow: "0 2px 12px rgba(15, 23, 42, 0.04)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {currentInfoDoc.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 style={{ margin: "0 0 5px", fontSize: "15.5px", fontWeight: 700, color: "#1c1917", fontFamily: "Georgia, 'Times New Roman', serif" }}>
                    {sec.heading}
                  </h2>
                  {sec.intro && (
                    <p style={{ margin: "0 0 7px", fontSize: "12.5px", color: "#374151", lineHeight: 1.55 }}>
                      {sec.intro}
                    </p>
                  )}
                  {sec.points && sec.points.length > 0 && (
                    <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "5px", color: "#4b5563", fontSize: "12.5px", lineHeight: 1.55 }}>
                      {sec.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
import React from "react";

const UNIFIED_FONT = "'Plus Jakarta Sans', Arial, sans-serif";
const DARK_BLUE_PRIMARY = "#0b1324";
const DARK_BLUE_SECONDARY = "#13203a";
const DARK_BLUE_GOLD = "#f6c85f";
const DARK_BLUE_BORDER = "#243658";
const SCANNER_IMAGE_URL = "/scanner.jpg";
const MERCHANT_UPI_ID = "bhavaniboutique@okaxis";

const NET_BANKING_BANKS = [
  { name: "Karnataka Bank Ltd", code: "KBL", accent: "#a11d21" },
  { name: "Karur Vysya Bank", code: "KVB", accent: "#1d4ed8" },
  { name: "Punjab & Sind Bank", code: "PSB", accent: "#0f766e" },
  { name: "Punjab National Bank – Corporate", code: "PNBC", accent: "#881337" },
  { name: "RBL Bank", code: "RBL", accent: "#1e3a8a" },
  { name: "Saraswat Bank", code: "SRC", accent: "#0369a1" },
  { name: "South Indian Bank", code: "SIB", accent: "#b91c1c" },
  { name: "Tamilnad Mercantile Bank Ltd", code: "TMB", accent: "#0f766e" },
  { name: "UCO Bank", code: "UCO", accent: "#1d4ed8" },
  { name: "Union Bank of India", code: "UBI", accent: "#be123c" },
  { name: "Yes Bank Ltd", code: "YES", accent: "#0284c7" },
  { name: "State Bank of India (SBI)", code: "SBI", accent: "#1d4ed8" },
  { name: "HDFC Bank", code: "HDFC", accent: "#004c8f" },
  { name: "ICICI Bank", code: "ICICI", accent: "#ae275f" },
  { name: "Axis Bank", code: "AXIS", accent: "#97144d" },
  { name: "Kotak Mahindra Bank", code: "KOTAK", accent: "#ed1c24" },
  { name: "Bank of Baroda", code: "BOB", accent: "#f26522" },
  { name: "Bank of India", code: "BOI", accent: "#005696" },
  { name: "Bank of Maharashtra", code: "BOM", accent: "#0066b2" },
  { name: "Canara Bank", code: "CANARA", accent: "#0072bc" },
  { name: "Central Bank of India", code: "CBI", accent: "#005a9c" },
  { name: "Indian Bank", code: "INDIAN", accent: "#0033a0" },
  { name: "Indian Overseas Bank", code: "IOB", accent: "#0055a5" },
  { name: "Punjab National Bank", code: "PNB", accent: "#881337" },
  { name: "Bandhan Bank", code: "BANDHAN", accent: "#c8102e" },
  { name: "CSB Bank", code: "CSB", accent: "#1e3a8a" },
  { name: "City Union Bank", code: "CUB", accent: "#7c2d12" },
  { name: "DCB Bank", code: "DCB", accent: "#0f4c81" },
  { name: "Dhanlaxmi Bank", code: "DLB", accent: "#991b1b" },
  { name: "Federal Bank", code: "FEDERAL", accent: "#004b8d" },
  { name: "IDBI Bank", code: "IDBI", accent: "#006847" },
  { name: "IDFC First Bank", code: "IDFC", accent: "#9d1d20" },
  { name: "IndusInd Bank", code: "INDUS", accent: "#800000" },
  { name: "Jammu & Kashmir Bank", code: "J&K", accent: "#00529b" },
  { name: "Nainital Bank", code: "NB", accent: "#1e40af" },
];

const UPI_APPS = [
  { name: "PhonePe", package: "com.phonepe.app", scheme: "phonepe://", icon: "📱" },
  { name: "Google Pay", package: "com.google.android.apps.nbu.paisa.user", scheme: "tez://", icon: "💰" },
  { name: "Paytm", package: "net.one97.paytm", scheme: "paytm://", icon: "💳" },
  { name: "BHIM UPI", package: "in.org.npci.upiapp", scheme: "upi://", icon: "🏛️" },
  { name: "Amazon Pay", package: "in.amazon.mShop.android.shopping", scheme: "amazonpay://", icon: "📦" },
];

function GPayMiniIcon() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "1px", backgroundColor: "#ffffff", color: "#1c1917", padding: "2px 6px", borderRadius: "999px", fontSize: "10px", fontWeight: 800, lineHeight: 1.1 }}>
      <span style={{ color: "#4285F4" }}>G</span>
      <span style={{ color: "#EA4335" }}>P</span>
      <span style={{ color: "#FBBC05" }}>a</span>
      <span style={{ color: "#34A853" }}>y</span>
    </span>
  );
}

function PhonePeMiniIcon() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "19px", height: "19px", borderRadius: "999px", backgroundColor: "#5f259f", color: "#ffffff", border: "1.5px solid #ffffff", fontSize: "9.5px", fontWeight: 800, lineHeight: 1 }}>
      Pe
    </span>
  );
}

function PaytmMiniIcon() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", backgroundColor: "#00baf2", color: "#ffffff", border: "1.5px solid #ffffff", borderRadius: "999px", padding: "2px 6px", fontSize: "9.5px", fontWeight: 800, lineHeight: 1.1 }}>
      Paytm
    </span>
  );
}

function TrustIcon({ type }) {
  if (type === "shipping") {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    );
  }
  if (type === "payment") {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    );
  }
  if (type === "video") {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15 15" />
      </svg>
    );
  }
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

export default function GatewayModal({
  isGatewayModalOpen,
  setIsGatewayModalOpen,
  gatewayTab,
  setGatewayTab,
  gatewayBank,
  setGatewayBank,
  gatewayWallet,
  setGatewayWallet,
  bankSearchQuery,
  setBankSearchQuery,
  filteredBanks,
  scannerImgError,
  setScannerImgError,
  recordCompletedOrder,
  finalTotal,
  phoneNumber,
  fullName,
  deliveryConfirmedLocation,
  paymentMethod,
  gatewayBank: gatewayBankProp,
  setPaymentMethod
}) {
  if (!isGatewayModalOpen) return null;

  const upiIntentString = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI_ID)}&pn=${encodeURIComponent("Bhavani Boutique")}&am=${Number(finalTotal).toFixed(2)}&cu=INR`;

  return (
    <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(15, 23, 42, 0.72)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 105, padding: "16px" }}>
      <div style={{ width: "100%", maxWidth: "820px", backgroundColor: "#ffffff", borderRadius: "10px", overflow: "hidden", boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))" }}>
          <div style={{ backgroundColor: "#f1f5f9", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ backgroundColor: DARK_BLUE_PRIMARY, color: "#ffffff", padding: "8px 16px", fontSize: "11px" }}>★ Authentic Sarees &amp; Dresses · Bhavani Boutique</div>
              <div style={{ backgroundColor: DARK_BLUE_SECONDARY, color: "#ffffff", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <button type="button" onClick={() => setIsGatewayModalOpen(false)} style={{ background: "none", border: "none", color: "#ffffff", fontSize: "16px", cursor: "pointer" }}>✕</button>
                  <span style={{ width: "34px", height: "34px", borderRadius: "8px", backgroundColor: DARK_BLUE_PRIMARY, color: DARK_BLUE_GOLD, border: `1px solid ${DARK_BLUE_GOLD}`, display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "13px" }}>BB</span>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 800, letterSpacing: "0.3px" }}>BHAVANI BOUTIQUE</div>
                    <div style={{ fontSize: "10.5px", color: "#cbd5e1" }}>UPI · QR Scanner</div>
                  </div>
                </div>
                <strong style={{ fontSize: "16px", fontWeight: 800 }}>₹{finalTotal.toLocaleString("en-IN")}</strong>
              </div>

              <div style={{ padding: "14px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: 700, color: "#1e293b", marginBottom: "8px" }}>
                  <span>Order Details</span>
                  <span style={{ color: "#15803d" }}>Free Shipping</span>
                </div>
                <div style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "10px 12px", fontSize: "11.5px", color: "#334155", lineHeight: 1.5 }}>
                  <div><strong>Customer:</strong> {fullName}</div>
                  <div><strong>Mobile:</strong> {phoneNumber}</div>
                  <div><strong>Delivering to:</strong> {deliveryConfirmedLocation}</div>
                  {paymentMethod === "Netbanking" && gatewayBankProp && (
                    <div><strong>Selected Bank:</strong> {gatewayBankProp}</div>
                  )}
                </div>
              </div>
            </div>

            <div style={{ padding: "12px 16px", borderTop: "1px solid #e2e8f0", fontSize: "11px", color: "#64748b" }}>
              Merchant UPI: <strong>{MERCHANT_UPI_ID}</strong>
            </div>
          </div>

          <div style={{ padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "14px" }}>
            <div>
              <div style={{ fontSize: "12.5px", fontWeight: 700, color: "#1e293b", marginBottom: "10px" }}>
                Payment Options {phoneNumber ? `for ${phoneNumber}` : ""}
              </div>

              {gatewayTab === "UPI" && (
                <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ textAlign: "center", padding: "10px" }}>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "#1e293b", marginBottom: "8px" }}>
                      Pay ₹{finalTotal.toLocaleString("en-IN")} via UPI
                    </div>
                    <div style={{ fontSize: "12px", color: "#64748b" }}>
                      Choose your preferred UPI app
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "12px" }}>
                    {UPI_APPS.map((app) => (
                      <a
                        key={app.name}
                        href={`upi://pay?pa=${encodeURIComponent(MERCHANT_UPI_ID)}&pn=${encodeURIComponent("Bhavani Boutique")}&am=${Number(finalTotal).toFixed(2)}&cu=INR&tn=${encodeURIComponent(`Bhavani Boutique Order`)}`}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "8px",
                          padding: "16px 12px",
                          borderRadius: "10px",
                          backgroundColor: "#ffffff",
                          border: "2px solid #e2e8f0",
                          textDecoration: "none",
                          color: "#1e293b",
                          fontWeight: 600,
                          fontSize: "13px",
                          transition: "all 0.2s ease",
                          cursor: "pointer",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = "#2563eb";
                          e.currentTarget.style.transform = "translateY(-2px)";
                          e.currentTarget.style.boxShadow = "0 4px 12px rgba(37, 99, 235, 0.15)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "#e2e8f0";
                          e.currentTarget.style.transform = "translateY(0)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      >
                        <span style={{ fontSize: "28px" }}>{app.icon}</span>
                        <span style={{ fontSize: "13px", fontWeight: 700 }}>{app.name}</span>
                      </a>
                    ))}
                  </div>

                  <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "16px" }}>
                    <div style={{ textAlign: "center", marginBottom: "12px", fontSize: "12px", color: "#64748b" }}>
                      Or scan QR code with any UPI app
                    </div>
                    {!scannerImgError ? (
                      <img
                        src={SCANNER_IMAGE_URL}
                        alt="Bhavani Boutique Payment Scanner"
                        onError={() => setScannerImgError(true)}
                        loading="lazy"
                        style={{
                          width: "180px",
                          height: "180px",
                          objectFit: "contain",
                          borderRadius: "8px",
                          backgroundColor: "#ffffff",
                          border: "1px solid #cbd5e1",
                          padding: "4px",
                          margin: "0 auto",
                          display: "block",
                        }}
                      />
                    ) : (
                      <div style={{ width: "180px", height: "180px", borderRadius: "8px", border: "1px dashed #94a3b8", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "10px", fontSize: "11.5px", color: "#475569", margin: "0 auto" }}>
                        <strong>Scanner photo not found</strong>
                        <span>Save at {SCANNER_IMAGE_URL}</span>
                      </div>
                    )}

                    <div style={{ marginTop: "12px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: "11.5px", fontWeight: 600, color: "#334155" }}>
                      <span>Works with:</span>
                      <GPayMiniIcon />
                      <PhonePeMiniIcon />
                      <PaytmMiniIcon />
                      <span style={{ fontSize: "12px", fontWeight: 700, color: "#2563eb" }}>BHIM</span>
                    </div>
                  </div>
                </div>
              )}

              {gatewayTab === "Cards" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <input type="text" placeholder="Card Number" style={{ padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1" }} />
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                    <input type="text" placeholder="MM / YY" style={{ padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1" }} />
                    <input type="password" placeholder="CVV" style={{ padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1" }} />
                  </div>
                </div>
              )}

              {gatewayTab === "Netbanking" && (
                <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "10px 12px" }}>
                  <input
                    type="text"
                    value={bankSearchQuery}
                    onChange={(e) => setBankSearchQuery(e.target.value)}
                    placeholder="Search bank name..."
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      padding: "7px 10px",
                      borderRadius: "6px",
                      border: "1px solid #cbd5e1",
                      backgroundColor: "#ffffff",
                      fontSize: "12px",
                      marginBottom: "8px",
                      outline: "none",
                    }}
                  />

                  <div style={{ maxHeight: "205px", overflowY: "auto", backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px" }}>
                    {filteredBanks.length === 0 ? (
                      <div style={{ padding: "12px", fontSize: "12px", color: "#64748b", textAlign: "center" }}>
                        No matching banks found.
                      </div>
                    ) : (
                      filteredBanks.map((bank, idx) => {
                        const isSelected = gatewayBank === bank.name;
                        return (
                          <button
                            key={bank.name}
                            type="button"
                            onClick={() => {
                              setGatewayBank(bank.name);
                              setPaymentMethod("Netbanking");
                            }}
                            style={{
                              width: "100%",
                              padding: "9px 11px",
                              backgroundColor: isSelected ? "#eff6ff" : "#ffffff",
                              border: "none",
                              borderBottom: idx < filteredBanks.length - 1 ? "1px solid #f1f5f9" : "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: "8px",
                              cursor: "pointer",
                              textAlign: "left",
                            }}
                          >
                            <span style={{ display: "flex", alignItems: "center", gap: "9px", minWidth: 0 }}>
                              <span
                                style={{
                                  minWidth: "34px",
                                  height: "22px",
                                  padding: "0 5px",
                                  borderRadius: "5px",
                                  border: `1px solid ${bank.accent}33`,
                                  backgroundColor: `${bank.accent}12`,
                                  color: bank.accent,
                                  fontSize: "9px",
                                  fontWeight: 800,
                                  display: "inline-flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                {bank.code}
                              </span>
                              <span
                                style={{
                                  fontSize: "12px",
                                  fontWeight: isSelected ? 700 : 500,
                                  color: "#1e293b",
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                }}
                              >
                                {bank.name}
                              </span>
                            </span>

                            <span
                              style={{
                                width: "15px",
                                height: "15px",
                                borderRadius: "999px",
                                border: isSelected ? "5px solid #2563eb" : "1.5px solid #cbd5e1",
                                backgroundColor: "#ffffff",
                                flexShrink: 0,
                              }}
                            />
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {gatewayTab === "Wallets" && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  {["PhonePe", "Paytm", "Amazon Pay", "Mobikwik"].map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setGatewayWallet(w)}
                      style={{ padding: "8px 10px", borderRadius: "6px", border: gatewayWallet === w ? "2px solid #2563eb" : "1px solid #cbd5e1", backgroundColor: gatewayWallet === w ? "#eff6ff" : "#ffffff", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "6px", marginBottom: "10px" }}>
                {[
                  { id: "UPI", label: "UPI / QR" },
                  { id: "Cards", label: "Cards" },
                  { id: "Netbanking", label: "Netbanking" },
                  { id: "Wallets", label: "Wallets" },
                ].map((t) => {
                  const active = gatewayTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setGatewayTab(t.id);
                        setPaymentMethod(t.id === "UPI" ? "UPI" : t.id === "Cards" ? "Card" : t.id);
                      }}
                      style={{
                        padding: "8px 4px",
                        borderRadius: "6px",
                        border: active ? "1.5px solid #2563eb" : "1px solid #e2e8f0",
                        backgroundColor: active ? "#eff6ff" : "#ffffff",
                        color: active ? "#1d4ed8" : "#334155",
                        fontSize: "11px",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {gatewayTab === "UPI" && (
                <div style={{ textAlign: "center", padding: "12px", backgroundColor: "#f0fdf4", borderRadius: "8px", border: "1px solid #86efac" }}>
                  <div style={{ fontSize: "12px", fontWeight: 600, color: "#166534", marginBottom: "8px" }}>
                    ✅ After payment, tap "Payment Done" below
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsGatewayModalOpen(false);
                      recordCompletedOrder();
                    }}
                    style={{ width: "100%", padding: "12px 16px", borderRadius: "8px", border: "none", backgroundColor: "#16a34a", color: "#ffffff", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}
                  >
                    ✅ Payment Done - Confirm Order
                  </button>
                </div>
              )}

              {gatewayTab !== "UPI" && (
                <button
                  type="button"
                  onClick={() => {
                    setIsGatewayModalOpen(false);
                    recordCompletedOrder();
                  }}
                  style={{ width: "100%", padding: "11px 14px", borderRadius: "6px", border: "none", backgroundColor: "#2563eb", color: "#ffffff", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}
                >
                  Confirm Payment · ₹{finalTotal.toLocaleString("en-IN")}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
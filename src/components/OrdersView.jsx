import React from "react";

const UNIFIED_FONT = "'Plus Jakarta Sans', Arial, sans-serif";
const DARK_BLUE_PRIMARY = "#0b1324";
const DARK_BLUE_GOLD = "#f6c85f";

export default function OrdersView({ orderHistory, loggedInUser, setIsOrdersPageOpen, setLoggedInUser, setRedirectToOrdersAfterLogin, setIsLoginOpen, ordersPageTopRef, handleOpenOrdersFlow }) {
  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      window.history.back();
    } else {
      setIsOrdersPageOpen(false);
    }
  };

  return (
    <section ref={ordersPageTopRef} style={{ backgroundColor: "#faf8f4", borderBottom: "1px solid #e7e5e4", padding: "32px 32px 54px", animation: "bbSmoothReveal 0.3s ease both" }}>
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", marginBottom: "18px" }}>
          <button type="button" onClick={handleBack} style={{ padding: "7px 14px", borderRadius: "7px", border: "1px solid #d6d3d1", backgroundColor: "#ffffff", color: "#1c1917", fontSize: "12.5px", fontWeight: 700, cursor: "pointer" }}>
            ← Back to Store
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "12.5px", fontWeight: 700, color: DARK_BLUE_PRIMARY }}>
              Signed in as: {loggedInUser}
            </span>
            <button type="button" onClick={() => { setLoggedInUser(""); setIsOrdersPageOpen(false); setRedirectToOrdersAfterLogin(true); setIsLoginOpen(true); }} style={{ padding: "5px 10px", borderRadius: "6px", border: "1px solid #d1d5db", backgroundColor: "#ffffff", fontSize: "11.5px", fontWeight: 700, cursor: "pointer", color: "#6d123f" }}>
              Switch Account
            </button>
          </div>
        </div>

        <div style={{ backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "14px", padding: "28px 32px", boxShadow: "0 4px 18px rgba(15, 23, 42, 0.05)" }}>
          <h1 style={{ margin: "0 0 4px", fontSize: "25px", fontWeight: 700, color: "#111827" }}>My Orders</h1>
          <p style={{ margin: "0 0 20px", fontSize: "13px", color: "#6b7280" }}>Track your Bhavani Boutique orders and dispatch status</p>

          {orderHistory.length === 0 ? (
            <div style={{ padding: "36px 20px", textAlign: "center", backgroundColor: "#faf8f4", borderRadius: "10px", border: "1px dashed #d6d3d1" }}>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#1c1917", marginBottom: "6px" }}>No orders placed yet for {loggedInUser}</div>
              <p style={{ margin: "0 0 16px", fontSize: "13px", color: "#57534e" }}>Explore our latest Silk Sarees and Designer 3-Piece Dress Sets to place your first order.</p>
              <button type="button" onClick={handleOpenOrdersFlow} style={{ padding: "10px 20px", borderRadius: "8px", border: "none", backgroundColor: DARK_BLUE_PRIMARY, color: "#ffffff", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}>Start Shopping</button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {orderHistory.map((ord) => (
                <div key={ord.orderId} style={{ border: "1px solid #e5e7eb", borderRadius: "10px", padding: "16px 18px", backgroundColor: "#fafafa" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", paddingBottom: "10px", marginBottom: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    <div>
                      <strong style={{ fontSize: "14px", color: DARK_BLUE_PRIMARY }}>Order #{ord.orderId}</strong>
                      <span style={{ marginLeft: "10px", fontSize: "12px", color: "#6b7280" }}>{ord.date}</span>
                    </div>
                    <span style={{ padding: "3px 10px", borderRadius: "999px", backgroundColor: "#dcfce7", color: "#15803d", fontSize: "11.5px", fontWeight: 700 }}>{ord.status}</span>
                  </div>

                  {ord.items.map((it, idx) => (
                    <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <img src={it.image} alt={it.name} loading="lazy" style={{ width: "48px", height: "48px", objectFit: "cover", borderRadius: "6px" }} />
                        <div>
                          <div style={{ fontSize: "13px", fontWeight: 700, color: "#111827" }}>{it.name}</div>
                          <div style={{ fontSize: "12px", color: "#4b5563" }}>{it.option} · Qty: {it.qty}</div>
                        </div>
                      </div>
                      <strong style={{ fontSize: "13.5px" }}>₹{(it.price * it.qty).toLocaleString("en-IN")}</strong>
                    </div>
                  ))}

                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", paddingTop: "8px", borderTop: "1px solid #e5e7eb", fontSize: "12px", color: "#4b5563" }}>
                    <span>Payment: <strong>{ord.payment}</strong></span>
                    <span>Total Paid: <strong style={{ color: "#111827" }}>₹{ord.total.toLocaleString("en-IN")}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
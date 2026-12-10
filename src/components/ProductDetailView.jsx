import React from "react";

const UNIFIED_FONT = "'Plus Jakarta Sans', Arial, sans-serif";
const DARK_BLUE_PRIMARY = "#0b1324";
const DARK_BLUE_GOLD = "#f6c85f";
const REFERENCE_SIZES = ["M", "L", "XL", "XXL"];
const COLOR_CODE_MAP = {
  "Black": "BLA", "Yellow": "YEL", "Brown": "BRO", "Maroon": "MAR",
  "Red": "RED", "Gold": "GOL", "Mustard": "MUS", "Green": "GRE",
  "Blue": "BLU", "Pink": "PIN", "Purple": "PUR", "White": "WHI"
};
const COLOR_OPTIONS = [
  { name: "Black", code: "BLA", hex: "#1c1917" },
  { name: "Yellow", code: "YEL", hex: "#eab308" },
  { name: "Brown", code: "BRO", hex: "#78350f" },
  { name: "Maroon", code: "MAR", hex: "#6d123f" },
  { name: "Red", code: "RED", hex: "#dc2626" },
  { name: "Gold", code: "GOL", hex: "#d4af37" },
  { name: "Mustard", code: "MUS", hex: "#d97706" },
  { name: "Green", code: "GRE", hex: "#15803d" },
  { name: "Blue", code: "BLU", hex: "#1d4ed8" },
  { name: "Pink", code: "PIN", hex: "#db2777" },
  { name: "Purple", code: "PUR", hex: "#7e22ce" },
  { name: "White", code: "WHI", hex: "#f5f5f4" },
];

function ShareIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" /></svg>;
}

function HeartIcon({ filled }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? "#dc2626" : "none"} stroke={filled ? "#dc2626" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>;
}

export default function ProductDetailView({
  activeProductModal,
  modalColor,
  setModalColor,
  modalSize,
  setModalSize,
  modalQty,
  setModalQty,
  showSizePrompt,
  setShowSizePrompt,
  wishlist,
  toggleWishlist,
  shareCopiedMsg,
  handleShareProduct,
  handleBuyNowClick,
  handleConfirmBuyNowProceed,
  detailPageTopRef,
  detailImageGalleryRef,
  similarProductsSectionRef,
  similarProductsList,
  renderDualHeading,
  renderMovingImagesRow,
  handleDetailArrowScroll,
  fullscreenPhoto,
  setFullscreenPhoto
}) {
  if (!activeProductModal) return null;

  const activeModalColor = modalColor || activeProductModal.color || "Black";
  const activeModalColorCode = COLOR_CODE_MAP[activeModalColor] || activeModalColor.slice(0, 3).toUpperCase();
  const modalColorChoices = activeProductModal.availableColors && activeProductModal.availableColors.length > 0
    ? activeProductModal.availableColors
    : ["Yellow", "Black", "Brown"];

  return (
    <section ref={detailPageTopRef} style={{ backgroundColor: "#ffffff", animation: "bbSmoothReveal 0.3s ease both" }}>
      <div style={{ backgroundColor: "#faf8f4", borderBottom: "1px solid #e5e7eb", padding: "10px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
        <button type="button" onClick={() => { if (typeof window !== "undefined" && window.history.length > 1) { window.history.back(); } else { setActiveProductModal(null); } }} style={{ padding: "6px 13px", borderRadius: "6px", border: "1px solid #d1d5db", backgroundColor: "#ffffff", color: "#111827", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}>← Back</button>
        <span style={{ fontSize: "12px", color: "#4b5563", fontWeight: 600 }}>{activeProductModal.code} · {activeProductModal.mainGroup} · {activeProductModal.subCategory}</span>
      </div>

      <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "24px 32px 32px", display: "grid", gridTemplateColumns: "minmax(360px, 1.25fr) minmax(320px, 1fr)", gap: "32px", alignItems: "start" }}>
        <div style={{ position: "relative" }}>
          <div ref={detailImageGalleryRef} className="bb-circle-scroll" style={{ maxHeight: "650px", overflowY: "auto", borderRadius: "10px", border: "1px solid #e5e7eb", backgroundColor: "#faf8f4", position: "relative" }}>
            <img src={activeProductModal.image} alt={activeProductModal.name} loading="eager" style={{ width: "100%", height: "630px", objectFit: "cover", objectPosition: "center 18%", display: "block" }} />
          </div>

          <div style={{ position: "absolute", top: "14px", right: "14px", display: "flex", flexDirection: "column", gap: "8px", zIndex: 5 }}>
            <button type="button" title="Scroll Up" aria-label="Scroll Up" onClick={() => handleDetailArrowScroll(-1)} style={{ width: "36px", height: "36px", borderRadius: "999px", border: "1px solid #d1d5db", backgroundColor: "rgba(255, 255, 255, 0.94)", color: "#111827", fontSize: "16px", fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.14)" }}>↑</button>
            <button type="button" title="Scroll Down" aria-label="Scroll Down" onClick={() => handleDetailArrowScroll(1)} style={{ width: "36px", height: "36px", borderRadius: "999px", border: "1px solid #d1d5db", backgroundColor: "rgba(255, 255, 255, 0.94)", color: "#111827", fontSize: "16px", fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.14)" }}>↓</button>
          </div>

          <button type="button" onClick={() => { setFullscreenPhoto({ src: activeProductModal.image, title: activeProductModal.name }); }} style={{ position: "absolute", bottom: "14px", left: "14px", padding: "6px 12px", borderRadius: "5px", border: "none", backgroundColor: "rgba(15, 23, 42, 0.9)", color: "#ffffff", fontSize: "11px", fontWeight: 700, letterSpacing: "0.5px", cursor: "pointer" }}>FULL VIEW</button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", marginBottom: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <span style={{ padding: "3px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: 700, backgroundColor: activeProductModal.soldOut ? "#fef2f2" : "#dcfce7", color: activeProductModal.soldOut ? "#b91c1c" : "#15803d" }}>{activeProductModal.soldOut ? "Out of Stock" : "In Stock"}</span>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#6d123f" }}>{activeProductModal.discount}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                {shareCopiedMsg && <span style={{ fontSize: "11px", fontWeight: 700, color: "#15803d" }}>{shareCopiedMsg}</span>}
                <button type="button" onClick={() => handleShareProduct(activeProductModal)} title="Share Product" style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 12px", borderRadius: "999px", border: "1px solid #d1d5db", backgroundColor: "#ffffff", color: "#111827", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}><ShareIcon /><span>Share</span></button>
              </div>
            </div>
            <h1 style={{ margin: "0 0 8px", fontSize: "22px", fontWeight: 700, color: "#111827" }}>{activeProductModal.name}</h1>
            <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
              <span style={{ fontSize: "12.5px", fontWeight: 700, color: "#6d123f" }}>Offer Price:</span>
              <strong style={{ fontSize: "24px", fontWeight: 800, color: "#111827" }}>₹{activeProductModal.price.toLocaleString("en-IN")}</strong>
              <span style={{ fontSize: "13.5px", color: "#9ca3af", textDecoration: "line-through" }}>₹{activeProductModal.mrp.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <div>
            <h2 style={{ margin: "0 0 4px", fontSize: "16px", fontWeight: 700, color: "#111827" }}>Description</h2>
            <p style={{ margin: 0, fontSize: "13px", color: "#374151", lineHeight: 1.55 }}>{activeProductModal.description}</p>
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
              <span style={{ fontSize: "13.5px", fontWeight: 600, color: "#111827" }}>Color:</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#eab308", color: "#111827", padding: "4px 14px", borderRadius: "999px", fontSize: "12.5px", fontWeight: 700 }}><span style={{ backgroundColor: "#e5e7eb", color: "#111827", padding: "2px 6px", borderRadius: "5px", fontSize: "10px", fontWeight: 800 }}>{activeModalColorCode}</span><span>{activeModalColor}</span></span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              {modalColorChoices.map((clrName) => {
                const codeLabel = COLOR_CODE_MAP[clrName] || clrName.slice(0, 3).toUpperCase();
                const isSelected = activeModalColor === clrName;
                return <button key={clrName} type="button" onClick={() => setModalColor(clrName)} style={{ padding: "7px 14px", borderRadius: "999px", border: isSelected ? "2px solid #111827" : "1px solid #d1d5db", backgroundColor: "#ffffff", color: "#111827", fontSize: "11.5px", fontWeight: 700, cursor: "pointer" }}>{codeLabel}</button>;
              })}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#111827", marginBottom: "10px" }}>Size <span style={{ color: "#dc2626" }}>*</span>{" "}<span style={{ fontWeight: 500, color: "#6b7280", fontSize: "12.5px" }}>(Available for {activeModalColor})</span></div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {REFERENCE_SIZES.map((sz) => {
                const activeSz = modalSize === sz;
                return <button key={sz} type="button" onClick={() => { setModalSize(sz); setShowSizePrompt(false); }} style={{ minWidth: "46px", padding: "8px 14px", borderRadius: "7px", border: activeSz ? "2px solid #111827" : "1px solid #e5e7eb", backgroundColor: activeSz ? "#111827" : "#f9fafb", color: activeSz ? "#ffffff" : "#111827", fontSize: "12.5px", fontWeight: 600, cursor: "pointer" }}>{sz}</button>;
              })}
            </div>
          </div>

          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "8px" }}>
              <button type="button" disabled={activeProductModal.soldOut} onClick={handleBuyNowClick} style={{ padding: "11px 12px", borderRadius: "6px", border: "none", backgroundColor: activeProductModal.soldOut ? "#d1d5db" : !modalSize ? "#c29b9b" : "#6d123f", color: "#ffffff", fontSize: "12.5px", fontWeight: 700, cursor: activeProductModal.soldOut ? "not-allowed" : "pointer" }}>{activeProductModal.soldOut ? "Out of Stock" : !modalSize ? "Please Select Options Above" : "Buy Now"}</button>
              <button type="button" onClick={() => { if (!modalSize) { setShowSizePrompt(true); return; } handleBuyNowClick(); }} style={{ padding: "11px 12px", borderRadius: "6px", border: "none", backgroundColor: "#63b38b", color: "#ffffff", fontSize: "12.5px", fontWeight: 700, cursor: "pointer" }}>Select Options</button>
            </div>
            {showSizePrompt && !modalSize && <div style={{ fontSize: "12px", color: "#d97706", fontWeight: 600, marginBottom: "8px" }}>⚠ Please select a size</div>}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "6px", flexWrap: "wrap" }}>
              <button type="button" onClick={() => toggleWishlist(activeProductModal.id)} style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "8px 16px", borderRadius: "6px", border: "1px solid #d1d5db", backgroundColor: "#ffffff", color: "#111827", fontSize: "12.5px", fontWeight: 600, cursor: "pointer" }}><HeartIcon filled={wishlist.includes(activeProductModal.id)} /><span>{wishlist.includes(activeProductModal.id) ? "Added to Wishlist" : "Add to Wishlist"}</span></button>
              {modalSize && <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid #d1d5db", borderRadius: "6px" }}><button type="button" onClick={() => setModalQty((q) => Math.max(1, q - 1))} style={{ padding: "6px 10px", border: "none", background: "transparent", cursor: "pointer" }}>-</button><span style={{ padding: "0 8px", fontSize: "12px", fontWeight: 700 }}>{modalQty}</span><button type="button" onClick={() => setModalQty((q) => q + 1)} style={{ padding: "6px 10px", border: "none", background: "transparent", cursor: "pointer" }}>+</button></div>}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", paddingTop: "4px" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#111827", marginBottom: "2px" }}>Fabric</div>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "#1f2937" }}>{activeProductModal.fabric}</div>
              <div style={{ fontSize: "12px", color: "#4b5563", marginTop: "2px", lineHeight: 1.4 }}>{activeProductModal.fabricDetails}</div>
            </div>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#111827", marginBottom: "2px" }}>Care Instructions</div>
              <div style={{ fontSize: "13px", color: "#4b5563" }}>{activeProductModal.careInstructions}</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", paddingTop: "4px" }}>
            <div style={{ backgroundColor: "#f3f4f6", borderRadius: "6px", padding: "10px 12px" }}><div style={{ fontSize: "12px", fontWeight: 700, color: "#111827" }}>Free Shipping</div><div style={{ fontSize: "11.5px", color: "#4b5563", marginTop: "2px" }}>Across India</div></div>
            <div style={{ backgroundColor: "#f3f4f6", borderRadius: "6px", padding: "10px 12px" }}><div style={{ fontSize: "12px", fontWeight: 700, color: "#2563eb" }}>Delivery</div><div style={{ fontSize: "11.5px", color: "#2563eb", marginTop: "2px" }}>{activeProductModal.estimatedDelivery}</div></div>
            <div style={{ backgroundColor: "#f3f4f6", borderRadius: "6px", padding: "10px 12px" }}><div style={{ fontSize: "12px", fontWeight: 700, color: "#111827" }}>Color Note</div><div style={{ fontSize: "11.5px", color: "#4b5563", marginTop: "2px" }}>There may be slight color difference in camera</div></div>
            <div style={{ backgroundColor: "#f3f4f6", borderRadius: "6px", padding: "10px 12px" }}><div style={{ fontSize: "12px", fontWeight: 700, color: "#2563eb" }}>No Returns No Exchange</div><div style={{ fontSize: "11.5px", color: "#2563eb", marginTop: "2px" }}>If any issues with product opening video must</div></div>
          </div>
        </div>
      </div>

      <div ref={similarProductsSectionRef} style={{ maxWidth: "1360px", margin: "0 auto", padding: "24px 32px 40px", borderTop: "1px solid #e5e7eb" }}>
        {renderDualHeading("You May Also Like", "Similar Products")}
        {renderMovingImagesRow(similarProductsList, "similarProductsRow", 180, { isLargeCard: true, disableAutoMove: true })}
      </div>
    </section>
  );
}
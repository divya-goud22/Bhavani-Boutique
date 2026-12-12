import React from "react";

const UNIFIED_FONT = "'Plus Jakarta Sans', Arial, sans-serif";
const DARK_BLUE_PRIMARY = "#0b1324";
const DARK_BLUE_GOLD = "#f6c85f";

function UserIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;
}

function MapPinIcon({ width = 18, height = 18 }) {
  return <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>;
}

export default function CheckoutView({
  orderPlaced,
  fullName,
  phoneNumber,
  finalTotal,
  paymentMethod,
  gatewayBank,
  deliveryConfirmedLocation,
  cart,
  mrpSubtotal,
  productOffersSavings,
  taxableAmount,
  cgstAmount,
  sgstAmount,
  totalGstAmount,
  setIsCheckoutOpen,
  setIsGatewayModalOpen,
  setOrderPlaced,
  handleOpenOrdersFlow,
  checkoutError,
  checkoutSectionRef,
  handleProceedToPayment,
  contactEmail,
  pinCode,
  pincodeLoading,
  pincodeResult,
  pincodeError,
  areaName,
  cityName,
  stateName,
  countryRegion,
  apartmentLandmark,
  completeAddress,
  setFullName,
  setContactEmail,
  setPhoneNumber,
  setPinCode,
  handleCheckPincode,
  setAreaName,
  setCityName,
  setStateName,
  setCountryRegion,
  setApartmentLandmark,
  setCompleteAddress
}) {
  const checkoutInputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "10px 13px",
    borderRadius: "7px",
    border: "1px solid #d1d5db",
    backgroundColor: "#ffffff",
    fontSize: "13.5px",
    color: "#111827",
    outline: "none",
    fontFamily: UNIFIED_FONT,
  };

  const checkoutFilledInputStyle = {
    ...checkoutInputStyle,
    backgroundColor: "#eef4ff",
    borderColor: "#cbd5e1",
  };

  if (orderPlaced) {
    return (
      <section ref={checkoutSectionRef} id="checkout" className="bb-checkout-section" style={{ backgroundColor: "#f7f6f2", borderBottom: "1px solid #e7e0cf", padding: "36px 32px 48px" }}>
        <div style={{ maxWidth: "560px", margin: "24px auto", padding: "34px", backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "12px", textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: "22px", fontWeight: 700, color: "#15803d", marginBottom: "8px" }}>✓ Order Confirmed!</div>
          <p style={{ fontSize: "13.5px", color: "#4b5563", marginBottom: "20px" }}>Thank you <strong>{fullName || "Customer"}</strong>! Paid <strong>₹{finalTotal.toLocaleString("en-IN")}</strong> via <strong>{paymentMethod}</strong> {paymentMethod === "Netbanking" && gatewayBank ? `(${gatewayBank})` : ""}.</p>
          <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
            <button type="button" onClick={() => { setIsCheckoutOpen(false); setIsGatewayModalOpen(false); setOrderPlaced(false); handleOpenOrdersFlow(); }} style={{ padding: "11px 20px", borderRadius: "6px", border: `1.5px solid ${DARK_BLUE_PRIMARY}`, backgroundColor: "#ffffff", color: DARK_BLUE_PRIMARY, fontWeight: 700, cursor: "pointer" }}>View My Orders</button>
            <button type="button" onClick={() => { setIsCheckoutOpen(false); setIsGatewayModalOpen(false); setOrderPlaced(false); }} style={{ padding: "11px 22px", borderRadius: "6px", border: "none", backgroundColor: DARK_BLUE_PRIMARY, color: "#ffffff", fontWeight: 700, cursor: "pointer" }}>Continue Shopping</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={checkoutSectionRef} id="checkout" className="bb-checkout-section" style={{ backgroundColor: "#f7f6f2", borderBottom: "1px solid #e7e0cf", padding: "36px 32px 48px" }}>
      <div style={{ maxWidth: "1260px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "12px", marginBottom: "22px" }}>
          <div>
            <button type="button" onClick={() => { if (typeof window !== "undefined" && window.history.length > 1) { window.history.back(); } else { setIsCheckoutOpen(false); } }} style={{ background: "transparent", border: "none", padding: 0, color: "#6b7280", fontSize: "13px", fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "5px", marginBottom: "10px" }}><span>←</span><span>Back to Cart</span></button>
            <h1 style={{ margin: 0, fontSize: "26px", fontWeight: 700, color: "#111827" }}>Checkout</h1>
            <p style={{ margin: "3px 0 0", fontSize: "13.5px", color: "#6b7280" }}>Complete your order details</p>
          </div>
        </div>

        {checkoutError && <div style={{ padding: "11px 15px", borderRadius: "8px", backgroundColor: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", fontSize: "13px", fontWeight: 600, marginBottom: "18px" }}>{checkoutError}</div>}

        <form onSubmit={handleProceedToPayment} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "28px", alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "10px", padding: "24px 26px", boxShadow: "0 1px 4px rgba(0,0,0,0.03)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", fontWeight: 700, color: "#111827", marginBottom: "16px" }}><UserIcon /><span>Customer Information</span></div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "14px", marginBottom: "14px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>Full Name <span style={{ color: "#dc2626" }}>*</span></label>
                  <input type="text" required placeholder="Enter full name" value={fullName} onChange={(e) => setFullName(e.target.value)} className="bb-checkout-input" style={fullName ? checkoutFilledInputStyle : checkoutInputStyle} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>Email Address <span style={{ color: "#dc2626" }}>*</span></label>
                  <input type="email" required placeholder="Enter email address" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className="bb-checkout-input" style={contactEmail ? checkoutFilledInputStyle : checkoutInputStyle} />
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>Phone Number <span style={{ color: "#dc2626" }}>*</span></label>
                <input type="tel" required placeholder="Enter 10-digit mobile number" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="bb-checkout-input" style={phoneNumber ? checkoutFilledInputStyle : checkoutInputStyle} />
              </div>
            </div>

            <div style={{ backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "10px", padding: "24px 26px", boxShadow: "0 1px 4px rgba(0,0,0,0.03)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", fontWeight: 700, color: "#111827", marginBottom: "14px" }}><MapPinIcon /><span>Delivery Address</span></div>

              <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "8px" }}>Pincode <span style={{ color: "#dc2626" }}>*</span></label>

              <div style={{ border: "1px solid #e5e7eb", borderRadius: "10px", padding: "18px", marginBottom: "18px", backgroundColor: "#ffffff" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "14.5px", fontWeight: 700, color: "#111827", marginBottom: "10px" }}><MapPinIcon style={{ width: 16, height: 16 }} /><span>Enter Pincode</span></div>
                <div style={{ fontSize: "11.5px", fontWeight: 600, color: "#4b5563", marginBottom: "6px" }}>Pincode</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
                  <input type="text" maxLength={6} placeholder="e.g. 508126" value={pinCode} onChange={(e) => { const val = e.target.value.replace(/\D/g, "").slice(0, 6); setPinCode(val); if (val.length === 6) { handleCheckPincode(val); } }} style={{ flex: "1 1 200px", minWidth: "200px", padding: "9px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", backgroundColor: pinCode ? "#eef4ff" : "#ffffff", fontSize: "13.5px", fontWeight: 600, color: "#111827", outline: "none" }} />
                  <button type="button" onClick={() => handleCheckPincode()} disabled={pincodeLoading} style={{ flex: "0 0 auto", whiteSpace: "nowrap", padding: "9px 18px", borderRadius: "6px", border: "none", backgroundColor: DARK_BLUE_PRIMARY, color: "#ffffff", fontSize: "12.5px", fontWeight: 700, cursor: "pointer" }}>{pincodeLoading ? "..." : "Check"}</button>
                </div>
                <div style={{ fontSize: "11px", color: "#6b7280", marginTop: "7px", lineHeight: 1.4 }}>Enter your 6-digit pincode to auto-fill delivery details from our database.</div>
                {pincodeError && <div style={{ marginTop: "8px", fontSize: "11.5px", color: "#b91c1c", fontWeight: 600 }}>{pincodeError}</div>}
                {pincodeResult && (
                  <div style={{ marginTop: "12px", backgroundColor: "#effaf1", border: "1px solid #bbf7d0", borderRadius: "8px", padding: "13px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: 700, color: "#15803d", marginBottom: "8px" }}><span>✓</span><span>Delivery Details Found!</span></div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "12px", color: "#374151" }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#6b7280" }}>Pincode:</span><strong style={{ color: "#111827" }}>{pincodeResult.pincode}</strong></div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#6b7280" }}>Area:</span><strong style={{ color: "#111827" }}>{pincodeResult.area}</strong></div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#6b7280" }}>City:</span><strong style={{ color: "#111827" }}>{pincodeResult.city}</strong></div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#6b7280" }}>State:</span><strong style={{ color: "#111827" }}>{pincodeResult.state}</strong></div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#6b7280" }}>Country:</span><strong style={{ color: "#111827" }}>{pincodeResult.country}</strong></div>
                    </div>
                    <div style={{ marginTop: "10px", backgroundColor: "#dcfce7", border: "1px solid #86efac", borderRadius: "6px", padding: "8px 10px", fontSize: "11.5px", color: "#166534", lineHeight: 1.4 }}><div style={{ fontWeight: 700 }}>✓ Location found! Address details have been auto-filled below.</div><div style={{ marginTop: "2px", fontSize: "11px" }}>Please verify the details and make any necessary corrections.</div></div>
                  </div>
                )}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "14px", marginBottom: "14px" }}>
                <div><label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>Area</label><input type="text" placeholder="Area / Post Office" value={areaName} onChange={(e) => setAreaName(e.target.value)} style={checkoutInputStyle} /></div>
                <div><label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>City</label><input type="text" placeholder="City / District" value={cityName} onChange={(e) => setCityName(e.target.value)} style={checkoutInputStyle} /></div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "14px", marginBottom: "14px" }}>
                <div><label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>State</label><input type="text" placeholder="State" value={stateName} onChange={(e) => setStateName(e.target.value)} style={checkoutInputStyle} /></div>
                <div><label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>Country</label><input type="text" value={countryRegion} onChange={(e) => setCountryRegion(e.target.value)} style={checkoutInputStyle} /></div>
              </div>

              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>Apartment, Street, Village / Landmark</label>
                <input type="text" placeholder="e.g. Thumkunta (v), Yadadri (D), Near Main Road" value={apartmentLandmark} onChange={(e) => setApartmentLandmark(e.target.value)} style={apartmentLandmark ? checkoutFilledInputStyle : checkoutInputStyle} />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>Complete Address <span style={{ color: "#dc2626" }}>*</span></label>
                <textarea rows={3} required placeholder="House No, Street, Mandal, District, State & Pincode" value={completeAddress} onChange={(e) => setCompleteAddress(e.target.value)} style={{ ...(completeAddress ? checkoutFilledInputStyle : checkoutInputStyle), resize: "vertical", minHeight: "74px" }} />
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "10px", padding: "24px 26px", boxShadow: "0 1px 4px rgba(0,0,0,0.03)", display: "flex", flexDirection: "column", gap: "13px" }}>
            <h2 style={{ margin: "0 0 2px", fontSize: "17px", fontWeight: 700, color: "#111827" }}>Order Summary</h2>

            {cart.map((item) => (
              <div key={`${item.id}-${item.option}`} style={{ border: "1px solid #e5e7eb", borderRadius: "8px", padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", backgroundColor: "#fafafa" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <img src={item.image} alt={item.name} loading="lazy" style={{ width: "52px", height: "52px", objectFit: "cover", borderRadius: "6px", border: "1px solid #e5e7eb" }} />
                  <div>
                    <div style={{ fontSize: "13.5px", fontWeight: 700, color: "#111827" }}>{item.code}</div>
                    <div style={{ fontSize: "12px", color: "#4b5563" }}>Color: {item.color}</div>
                    <div style={{ fontSize: "12px", color: "#4b5563" }}>Quantity: {item.qty}</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <strong style={{ fontSize: "14px", fontWeight: 800, color: "#111827", display: "block" }}>₹{(item.price * item.qty).toLocaleString("en-IN")}</strong>
                  <div style={{ fontSize: "11.5px", marginTop: "2px" }}><span style={{ color: "#b91c1c", fontWeight: 700 }}>₹{item.price.toLocaleString("en-IN")}</span>{" "}{item.mrp && item.mrp > item.price && <span style={{ color: "#9ca3af", textDecoration: "line-through" }}>₹{item.mrp.toLocaleString("en-IN")}</span>}</div>
                </div>
              </div>
            ))}

            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#374151", paddingTop: "4px" }}><span>Subtotal:</span><strong style={{ color: "#111827" }}>₹{mrpSubtotal.toLocaleString("en-IN")}</strong></div>
            {productOffersSavings > 0 && <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#15803d", fontWeight: 600 }}><span>Product Offers:</span><span>-₹{productOffersSavings.toLocaleString("en-IN")}</span></div>}
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#374151" }}><span>Subtotal (Taxable Amount):</span><strong style={{ color: "#111827" }}>₹{taxableAmount.toFixed(2)}</strong></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#6b7280" }}><span>CGST @ 2.5%:</span><span>₹{cgstAmount.toFixed(2)}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#6b7280" }}><span>SGST @ 2.5%:</span><span>₹{sgstAmount.toFixed(2)}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#2563eb", fontWeight: 600 }}><span>GST (5%):</span><span>₹{totalGstAmount.toFixed(2)}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#374151" }}><span>Delivery Charges:</span><span style={{ color: "#15803d", fontWeight: 700 }}>FREE</span></div>

            <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <span style={{ fontSize: "15px", fontWeight: 700, color: "#111827" }}>Total:</span>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "16px", fontWeight: 800, color: "#111827" }}>₹{finalTotal.toLocaleString("en-IN")}</div>
                <div style={{ fontSize: "10.5px", color: "#6b7280", marginTop: "1px" }}>(Inclusive of GST ₹{totalGstAmount.toFixed(2)})</div>
                {productOffersSavings > 0 && <div style={{ fontSize: "11.5px", color: "#15803d", fontWeight: 600, marginTop: "2px" }}>You save ₹{productOffersSavings.toLocaleString("en-IN")} with product offers!</div>}
              </div>
            </div>

            <div style={{ backgroundColor: "#effaf1", border: "1px solid #bbf7d0", borderRadius: "8px", padding: "12px 14px", marginTop: "2px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: 700, color: "#15803d" }}><span>☺</span><span>Delivery Confirmed</span></div>
              <div style={{ fontSize: "12px", color: "#166534", marginTop: "3px" }}>Delivering to: {deliveryConfirmedLocation}</div>
            </div>

            <button type="submit" style={{ width: "100%", padding: "13px 16px", borderRadius: "6px", border: "none", backgroundColor: DARK_BLUE_PRIMARY, color: "#ffffff", fontSize: "13.5px", fontWeight: 700, cursor: "pointer", marginTop: "4px" }}>Proceed to Payment - ₹{finalTotal.toLocaleString("en-IN")}</button>
            <div style={{ textAlign: "center", fontSize: "11px", color: "#6b7280", lineHeight: 1.45 }}>By placing this order, you agree to our Terms and Conditions and Privacy Policy</div>
          </div>
        </form>
      </div>
    </section>
  );
}
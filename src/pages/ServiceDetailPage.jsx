import React, { useState } from "react";

function ServiceDetailPage({ service, onBack, onViewProfile }) {
  const [activePkg, setActivePkg] = useState(0);
  const pkg = service.packages[activePkg];

  return (
    <div style={styles.page}>
      <span style={styles.back} onClick={onBack}>← Back</span>

      <div style={styles.layout}>
        <div style={styles.left}>
          <div style={styles.bigImg}>{service.emoji}</div>
          <h2 style={styles.title}>{service.title}</h2>

          <div style={styles.tags}>
            {service.tags.map((t) => (
              <span key={t} style={styles.tag}>{t}</span>
            ))}
          </div>

          <p style={styles.desc}>{service.desc}</p>

          <div style={styles.sellerBox}>
            <div style={styles.sellerHeader}>
              <div style={styles.sellerInfo}>
                <div style={styles.avatar}>{service.initials}</div>
                <div>
                  <div style={styles.sellerName}>{service.seller}</div>
                  <div style={styles.sellerLevel}>{service.level}</div>
                </div>
              </div>
              <button style={styles.viewBtn} onClick={() => onViewProfile(service)}>
                View Profile
              </button>
            </div>
            <div style={styles.meta}>
              <span>📍 {service.country}</span>
              <span>⚡ {service.response} response</span>
              <span>✅ {service.orders} orders</span>
            </div>
          </div>

          <h3 style={styles.sectionTitle}>Reviews</h3>
          {service.reviews_data.map((r, i) => (
            <div key={i} style={styles.review}>
              <div style={styles.reviewHeader}>
                <div style={styles.avatar}>{r.name[0]}</div>
                <span style={styles.reviewName}>{r.name}</span>
                <span style={styles.stars}>★ {r.rating}</span>
              </div>
              <p style={styles.reviewText}>{r.text}</p>
            </div>
          ))}
        </div>

        <div style={styles.right}>
          <div style={styles.pkgBox}>
            <div style={styles.pkgTabs}>
              {service.packages.map((p, i) => (
                <button
                  key={i}
                  style={{ ...styles.pkgTab, ...(i === activePkg ? styles.pkgTabActive : {}) }}
                  onClick={() => setActivePkg(i)}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div style={styles.pkgDetail}>⏱ Delivery: {pkg.delivery}</div>
            <div style={styles.pkgDetail}>🔄 Revisions: {pkg.revisions}</div>
            <div style={styles.pkgPrice}>₹{pkg.price.toLocaleString()}</div>
            <button style={styles.continueBtn}>Continue (₹{pkg.price.toLocaleString()})</button>
            <button style={styles.contactBtn}>Contact Seller</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: 20 },
  back: { fontSize: 14, color: "#1D9E75", cursor: "pointer", marginBottom: 16, display: "inline-block" },
  layout: { display: "flex", gap: 20, flexWrap: "wrap" },
  left: { flex: 2, minWidth: 280 },
  right: { flex: 1, minWidth: 220 },
  bigImg: { height: 180, background: "#f8f8f8", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, marginBottom: 16 },
  title: { fontSize: 18, fontWeight: 700, color: "#222", marginBottom: 10 },
  tags: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 },
  tag: { fontSize: 12, padding: "4px 10px", borderRadius: 20, background: "#f0f0f0", color: "#555", border: "1px solid #ddd" },
  desc: { fontSize: 14, color: "#555", lineHeight: 1.7, marginBottom: 16 },
  sellerBox: { border: "1px solid #eee", borderRadius: 12, padding: 16, marginBottom: 20 },
  sellerHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  sellerInfo: { display: "flex", alignItems: "center", gap: 10 },
  avatar: { width: 38, height: 38, borderRadius: "50%", background: "#e0f0ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#1a6fb5" },
  sellerName: { fontSize: 14, fontWeight: 600, color: "#222" },
  sellerLevel: { fontSize: 12, color: "#1D9E75" },
  viewBtn: { fontSize: 12, color: "#1D9E75", border: "1px solid #1D9E75", padding: "6px 12px", borderRadius: 8, background: "transparent", cursor: "pointer" },
  meta: { display: "flex", gap: 16, fontSize: 12, color: "#777", flexWrap: "wrap" },
  sectionTitle: { fontSize: 16, fontWeight: 600, margin: "16px 0 12px" },
  review: { paddingBottom: 12, marginBottom: 12, borderBottom: "1px solid #f0f0f0" },
  reviewHeader: { display: "flex", alignItems: "center", gap: 8, marginBottom: 6 },
  reviewName: { fontSize: 13, fontWeight: 600 },
  stars: { fontSize: 12, color: "#EF9F27" },
  reviewText: { fontSize: 13, color: "#666" },
  pkgBox: { border: "1px solid #eee", borderRadius: 12, padding: 16, position: "sticky", top: 10 },
  pkgTabs: { display: "flex", marginBottom: 16, border: "1px solid #ddd", borderRadius: 8, overflow: "hidden" },
  pkgTab: { flex: 1, padding: 8, fontSize: 13, textAlign: "center", cursor: "pointer", background: "#fff", color: "#555", border: "none" },
  pkgTabActive: { background: "#1D9E75", color: "#fff" },
  pkgDetail: { fontSize: 13, color: "#666", marginBottom: 6 },
  pkgPrice: { fontSize: 22, fontWeight: 700, color: "#222", margin: "12px 0" },
  continueBtn: { width: "100%", padding: 12, background: "#1D9E75", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, cursor: "pointer", marginBottom: 8 },
  contactBtn: { width: "100%", padding: 10, background: "transparent", color: "#1D9E75", border: "1px solid #1D9E75", borderRadius: 8, fontSize: 14, cursor: "pointer" },
};

export default ServiceDetailPage;

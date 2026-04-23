import React from "react";

function ServiceCard({ service, onClick }) {
  return (
    <div style={styles.card} onClick={() => onClick(service)}>
      <div style={styles.imgBox}>{service.emoji}</div>
      <div style={styles.body}>
        <div style={styles.sellerRow}>
          <div style={styles.avatar}>{service.initials}</div>
          <span style={styles.sellerName}>{service.seller}</span>
        </div>
        <div style={styles.title}>{service.title}</div>
        <div style={styles.footer}>
          <span style={styles.stars}>★ {service.rating} ({service.reviews})</span>
          <span style={styles.price}>₹{service.price.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: { background: "#fff", border: "1px solid #eee", borderRadius: 12, overflow: "hidden", cursor: "pointer" },
  imgBox: { height: 100, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, background: "#f8f8f8" },
  body: { padding: 12 },
  sellerRow: { display: "flex", alignItems: "center", gap: 6, marginBottom: 6 },
  avatar: { width: 22, height: 22, borderRadius: "50%", background: "#e0f0ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600, color: "#1a6fb5" },
  sellerName: { fontSize: 12, color: "#777" },
  title: { fontSize: 13, fontWeight: 600, color: "#222", marginBottom: 8, lineHeight: 1.4 },
  footer: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  stars: { fontSize: 11, color: "#EF9F27" },
  price: { fontSize: 13, fontWeight: 600, color: "#222" },
};

export default ServiceCard;

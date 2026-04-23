import React from "react";
import ServiceCard from "../components/ServiceCard";
import mockData from "../data/mockData";

function SellerProfilePage({ seller, onBack, onSelectService }) {
  const skills = seller.tags.map((t, i) => ({ name: t, pct: [90, 85, 80][i] || 75 }));
  const otherServices = mockData.filter((s) => s.id !== seller.id).slice(0, 3);

  return (
    <div style={styles.page}>
      <span style={styles.back} onClick={onBack}>← Back to service</span>

      <div style={styles.profileHeader}>
        <div style={styles.profileAvatar}>{seller.initials}</div>
        <div>
          <div style={styles.profileName}>{seller.seller}</div>
          <div style={styles.profileSub}>{seller.level} · {seller.country}</div>
          <div style={styles.statsRow}>
            <div style={styles.stat}><div style={styles.statVal}>{seller.rating}</div><div style={styles.statLabel}>Rating</div></div>
            <div style={styles.stat}><div style={styles.statVal}>{seller.reviews}</div><div style={styles.statLabel}>Reviews</div></div>
            <div style={styles.stat}><div style={styles.statVal}>{seller.orders}</div><div style={styles.statLabel}>Orders</div></div>
          </div>
        </div>
      </div>

      <div style={styles.layout}>
        <div style={styles.left}>
          <div style={styles.skillsBox}>
            <h3 style={styles.boxTitle}>Skills</h3>
            {skills.map((sk) => (
              <div key={sk.name} style={styles.skillRow}>
                <div style={styles.skillLabel}>
                  <span>{sk.name}</span>
                  <span>{sk.pct}%</span>
                </div>
                <div style={styles.barBg}>
                  <div style={{ ...styles.bar, width: `${sk.pct}%` }} />
                </div>
              </div>
            ))}
            <div style={styles.lang}>🌐 English</div>
          </div>
        </div>

        <div style={styles.right}>
          <h3 style={styles.sectionTitle}>Other services</h3>
          <div style={styles.grid}>
            {otherServices.map((s) => (
              <ServiceCard key={s.id} service={s} onClick={onSelectService} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: 20 },
  back: { fontSize: 14, color: "#1D9E75", cursor: "pointer", marginBottom: 16, display: "inline-block" },
  profileHeader: { background: "#1a1a2e", borderRadius: 12, padding: 24, display: "flex", alignItems: "center", gap: 20, marginBottom: 20 },
  profileAvatar: { width: 72, height: 72, borderRadius: "50%", border: "2px solid #1D9E75", background: "#e0f0ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700, color: "#1D9E75" },
  profileName: { color: "#fff", fontSize: 20, fontWeight: 700, marginBottom: 4 },
  profileSub: { color: "#aaa", fontSize: 13, marginBottom: 12 },
  statsRow: { display: "flex", gap: 24 },
  stat: { textAlign: "center" },
  statVal: { color: "#fff", fontSize: 18, fontWeight: 700 },
  statLabel: { color: "#aaa", fontSize: 11 },
  layout: { display: "grid", gridTemplateColumns: "1fr 2fr", gap: 20 },
  left: {},
  right: {},
  skillsBox: { border: "1px solid #eee", borderRadius: 12, padding: 16 },
  boxTitle: { fontSize: 15, fontWeight: 600, marginBottom: 14 },
  skillRow: { marginBottom: 12 },
  skillLabel: { display: "flex", justifyContent: "space-between", fontSize: 13, color: "#555", marginBottom: 4 },
  barBg: { background: "#f0f0f0", borderRadius: 4, height: 6 },
  bar: { background: "#1D9E75", borderRadius: 4, height: 6 },
  lang: { marginTop: 14, fontSize: 13, color: "#777" },
  sectionTitle: { fontSize: 15, fontWeight: 600, marginBottom: 14 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 },
};

export default SellerProfilePage;

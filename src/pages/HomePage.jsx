import React, { useState } from "react";
import Navbar from "../components/Navbar";
import ServiceCard from "../components/ServiceCard";
import mockData from "../data/mockData";

const categories = ["All", "Design", "Development", "Writing", "Marketing", "Video"];

function HomePage({ onSelectService }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = mockData.filter((s) => {
    const matchCat = activeCategory === "All" || s.category === activeCategory;
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.seller.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      <Navbar search={search} setSearch={setSearch} />

      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Find the perfect freelance service</h1>
        <p style={styles.heroSub}>Services starting from USD 500</p>
      </div>

      <div style={styles.filters}>
        {categories.map((cat) => (
          <button
            key={cat}
            style={{ ...styles.filterBtn, ...(cat === activeCategory ? styles.filterActive : {}) }}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={styles.grid}>
        {filtered.map((s) => (
          <ServiceCard key={s.id} service={s} onClick={onSelectService} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  hero: { background: "#1a1a2e", padding: "40px 20px", textAlign: "center" },
  heroTitle: { color: "#fff", fontSize: 26, fontWeight: 700, marginBottom: 8 },
  heroSub: { color: "#aaa", fontSize: 15 },
  filters: { display: "flex", gap: 10, padding: "20px 30px", flexWrap: "wrap", borderBottom: "1px solid #eee" },
  filterBtn: { padding: "7px 16px", borderRadius: 20, border: "1px solid #ddd", fontSize: 13, cursor: "pointer", background: "#fff", color: "#555" },
  filterActive: { background: "#1D9E75", color: "#fff", border: "1px solid #1D9E75" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16, padding: 20 },
};

export default HomePage;

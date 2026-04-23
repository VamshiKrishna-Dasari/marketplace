import React from "react";

function Navbar({ search, setSearch }) {
  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>LLC</span>

      <input
        style={styles.search}
        placeholder="Search services..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    padding: "12px 20px",
    borderBottom: "1px solid #eee",
    background: "#fff",
    gap: 12,
  },

  brand: {
    fontSize: 20,
    fontWeight: 600,
    color: "#1D9E75",
    minWidth: 60,
  },

  // Search bar now takes full remaining space
  search: {
    flex: 1,
    padding: "10px 16px",
    border: "1px solid #ddd",
    borderRadius: 8,
    fontSize: 14,
  },
};

export default Navbar;
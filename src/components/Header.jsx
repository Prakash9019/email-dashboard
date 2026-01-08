export default function Header() {
  return (
    <div style={styles.header}>
      <div style={styles.left}>
        <h2>Email</h2>

        <div style={styles.tabs}>
          {["All", "Draft", "Published", "Scheduled"].map((tab, i) => (
            <span
              key={tab}
              style={{
                ...styles.tab,
                background: i === 0 ? "#fff" : "#f1f5f9",
              }}
            >
              {tab}
            </span>
          ))}
        </div>
      </div>

      <button style={styles.button}>+ Email Campaign</button>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  left: {
    display: "flex",
    gap: "24px",
    alignItems: "center",
  },
  tabs: {
    display: "flex",
    gap: "8px",
  },
  tab: {
    padding: "6px 14px",
    borderRadius: "999px",
    fontSize: "13px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  button: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "10px",
    cursor: "pointer",
  },
};

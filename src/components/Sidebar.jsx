export default function Sidebar() {
  return (
    <aside style={styles.sidebar}>
      <h3 style={styles.logo}>Nanis</h3>

      {["Dashboard", "Inbox", "Analytics", "Templates", "Contacts"].map(
        (item) => (
          <div key={item} style={styles.item}>
            {item}
          </div>
        )
      )}
    </aside>
  );
}

const styles = {
  sidebar: {
    width: "260px",
    background: "#fbf7fa",
    padding: "20px",
    borderRight: "1px solid #e5e7eb",
  },
  logo: {
    marginBottom: "24px",
    fontWeight: 700,
  },
  item: {
    padding: "10px 14px",
    borderRadius: "10px",
    cursor: "pointer",
    color: "#475569",
  },
};

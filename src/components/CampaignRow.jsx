export default function CampaignRow() {
  return (
    <div style={styles.card}>
      {/* Left */}
      <div style={styles.left}>
        <div style={styles.thumb} />
        <div>
          <div style={styles.title}>🎉 New Year 2025 Specials Offer</div>
          <div style={styles.sub}>Created by Sinan Chengoli</div>
        </div>
      </div>

      {/* Middle */}
      <div style={styles.middle}>
        <span>Leads: 43,534</span>
        <span style={styles.link}>Excluded: 75</span>
      </div>

      {/* Right */}
      <div style={styles.metrics}>
        {[
          ["56%", "Sent"],
          ["24%", "Opens"],
          ["84%", "Clicks"],
          ["6%", "Unsub"],
          ["2%", "Bounce"],
        ].map(([value, label]) => (
          <div key={label}>
            <div style={styles.metricValue}>{value}</div>
            <div style={styles.metricLabel}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(8px)",
    borderRadius: "16px",
    padding: "16px 20px",
    display: "grid",
    gridTemplateColumns: "320px 1fr 420px",
    alignItems: "center",
  },
  left: {
    display: "flex",
    gap: "14px",
    alignItems: "center",
  },
  thumb: {
    width: "56px",
    height: "40px",
    borderRadius: "8px",
    background: "#e5e7eb",
  },
  title: {
    fontWeight: 600,
    fontSize: "14px",
  },
  sub: {
    fontSize: "12px",
    color: "#6b7280",
  },
  middle: {
    display: "flex",
    gap: "20px",
    fontSize: "13px",
  },
  link: {
    color: "#2563eb",
    cursor: "pointer",
  },
  metrics: {
    display: "grid",
    gridTemplateColumns: "repeat(5,1fr)",
    textAlign: "center",
  },
  metricValue: {
    fontWeight: 700,
    fontSize: "16px",
  },
  metricLabel: {
    fontSize: "11px",
    color: "#64748b",
  },
};

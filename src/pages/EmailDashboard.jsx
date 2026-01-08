import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import CampaignRow from "../components/CampaignRow";

export default function EmailDashboard() {
  return (
    <div style={styles.wrapper}>
      <Sidebar />

      <div style={styles.main}>
        <Header />

        <div style={styles.list}>
          {Array.from({ length: 6 }).map((_, i) => (
            <CampaignRow key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
  },
  main: {
    flex: 1,
    padding: "24px",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
};

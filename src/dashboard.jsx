import Sidebar from "./Sidebar";


 function CampaignRow({ campaign }) {
  const statusStyles = {
    draft: "bg-gray-600",
    published: "bg-green-600",
    scheduled: "bg-blue-600",
    sending: "bg-yellow-600",
    suspended: "bg-red-600",
  };

  return (
    <div className="bg-card border border-border rounded-xl px-4 py-3">
      <div className="grid grid-cols-1 lg:grid-cols-[400px_200px_1fr] gap-4 items-center">
        
        {/* Left: Campaign Info */}
        <div>
          <h3 className="font-medium">{campaign.name}</h3>
          <p className="text-sm text-muted">{campaign.category}</p>

          <div className="flex items-center gap-2 mt-2">
            <span
              className={`text-xs px-2 py-1 rounded-md ${statusStyles[campaign.status]}`}
            >
              {campaign.status}
            </span>
            {campaign.scheduledAt && (
              <span className="text-xs text-muted">
                {campaign.scheduledAt}
              </span>
            )}
          </div>
        </div>

        {/* Middle: Audience */}
        <div className="text-sm">
          <p>
            <span className="text-muted">Leads:</span> {campaign.leads}
          </p>
          <p>
            <span className="text-muted">Excluded:</span> {campaign.excluded}
          </p>
        </div>

        {/* Right: Metrics */}
        <div className="grid grid-cols-5 gap-2 text-center text-sm">
          <Metric label="Sent" value={`${campaign.metrics.sent}%`} />
          <Metric label="Opens" value={`${campaign.metrics.opens}%`} />
          <Metric label="Clicks" value={`${campaign.metrics.clicks}%`} />
          <Metric label="Unsub" value={`${campaign.metrics.unsubscribed}%`} />
          <Metric label="Bounce" value={`${campaign.metrics.bounces}%`} />
        </div>
      </div>
    </div>
  );
}

/* ------------------ Metric ------------------ */
function Metric({ label, value }) {
  return (
    <div>
      <p className="font-medium">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}


/* ------------------ Dummy JSON Data ------------------ */
const campaigns = [
  {
    id: 1,
    name: "Product Launch Email",
    category: "Marketing",
    status: "scheduled",
    scheduledAt: "July 19, 2025 · 8:00 PM GMT",
    leads: 1200,
    excluded: 230,
    metrics: { sent: 56, opens: 24, clicks: 84, unsubscribed: 6, bounces: 2 },
  },
  {
    id: 2,
    name: "Black Friday Deals",
    category: "Sales",
    status: "draft",
    leads: 980,
    excluded: 120,
    metrics: { sent: 0, opens: 0, clicks: 0, unsubscribed: 0, bounces: 0 },
  },
  {
    id: 3,
    name: "Weekly Newsletter",
    category: "Updates",
    status: "published",
    leads: 1540,
    excluded: 90,
    metrics: { sent: 63, opens: 31, clicks: 47, unsubscribed: 3, bounces: 1 },
  },
];

/* ------------------ Dashboard ------------------ */
export default function Dashboard() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 md:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold mb-1">Email</h1>
          <p className="text-sm text-muted">Manage and track email campaigns</p>
        </div>

        {/* Campaign List */}
        <div className="space-y-3">
          {campaigns.map((campaign) => (
            <CampaignRow key={campaign.id} campaign={campaign} />
          ))}
        </div>
      </main>
    </div>
  );
}

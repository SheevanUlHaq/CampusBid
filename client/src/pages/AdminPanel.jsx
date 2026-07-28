import { useState, useEffect } from "react";
import adminService from "../services/adminService.js";
import reportService from "../services/reportService.js";
import Container from "../components/ui/Container.jsx";
import Card from "../components/ui/Card.jsx";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";

function UsersTab() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    adminService
      .getUsers()
      .then((data) => setUsers(data.users))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleToggleBan(userId) {
    await adminService.toggleBan(userId);
    load();
  }

  if (loading)
    return <p className="text-gray-400 text-center py-10">Loading...</p>;

  return (
    <div className="space-y-3">
      {users.map((u) => (
        <Card key={u._id} className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-900">
              {u.name}{" "}
              {u.role === "admin" && (
                <Badge variant="primary" className="ml-2">
                  Admin
                </Badge>
              )}
              {u.isBanned && (
                <Badge variant="danger" className="ml-2">
                  Banned
                </Badge>
              )}
            </p>
            <p className="text-sm text-gray-500">
              {u.email} · {u.hostel || "No hostel set"}
            </p>
          </div>
          {u.role !== "admin" && (
            <Button
              variant={u.isBanned ? "success" : "danger"}
              size="sm"
              onClick={() => handleToggleBan(u._id)}
            >
              {u.isBanned ? "Unban" : "Ban"}
            </Button>
          )}
        </Card>
      ))}
    </div>
  );
}

function ReportsTab() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    reportService
      .getAll()
      .then((data) => setReports(data.reports))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleMarkReviewed(reportId) {
    await reportService.markReviewed(reportId);
    load();
  }

  async function handleDeleteListing(listingId) {
    if (!confirm("Delete this listing? This cannot be undone.")) return;
    await adminService.deleteListing(listingId);
    load();
  }

  if (loading)
    return <p className="text-gray-400 text-center py-10">Loading...</p>;
  if (reports.length === 0)
    return <p className="text-gray-400 text-center py-10">No reports.</p>;

  return (
    <div className="space-y-3">
      {reports.map((r) => (
        <Card key={r._id}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-medium text-gray-900">
                {r.reason}{" "}
                <Badge
                  variant={r.status === "open" ? "danger" : "gray"}
                  className="ml-2"
                >
                  {r.status}
                </Badge>
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Listing: {r.listing?.title || "(deleted)"}
              </p>
              <p className="text-sm text-gray-500">
                Reported by {r.reportedBy.name}
              </p>
              {r.details && (
                <p className="text-sm text-gray-600 mt-2">"{r.details}"</p>
              )}
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              {r.status === "open" && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => handleMarkReviewed(r._id)}
                >
                  Mark reviewed
                </Button>
              )}
              {r.listing && (
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => handleDeleteListing(r.listing._id)}
                >
                  Delete listing
                </Button>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

function AdminPanel() {
  const [tab, setTab] = useState("users");

  return (
    <Container className="py-10">
      <h1 className="text-2xl font-semibold text-gray-900">Admin Panel</h1>
      <p className="text-gray-500 mt-1">Manage users and review reports.</p>

      <div className="flex gap-1 mt-6 border-b border-gray-200">
        {[
          { key: "users", label: "Users" },
          { key: "reports", label: "Reports" },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              tab === t.key
                ? "border-primary-700 text-primary-700"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "users" ? <UsersTab /> : <ReportsTab />}
      </div>
    </Container>
  );
}

export default AdminPanel;

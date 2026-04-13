export default function SettingsPage() {
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Settings</h1>
      <p className="text-gray-500 text-sm mb-8">Manage your account and preferences</p>

      <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
        {[
          { label: "PandaDoc Integration", value: "Connected", ok: true },
          { label: "Google Drive Sync", value: "Connected", ok: true },
          { label: "Email Notifications", value: "Enabled", ok: true },
          { label: "Slack Alerts", value: "Disabled", ok: false },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between px-6 py-4">
            <span className="text-sm font-medium text-gray-700">{item.label}</span>
            <span
              className={`text-sm font-medium ${
                item.ok ? "text-green-600" : "text-gray-400"
              }`}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

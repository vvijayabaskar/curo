import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Settings · Curo — AI Procurement Agent',
  description: 'Manage your account, billing, and preferences.',
};

export default function SettingsPage() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <p className="text-slate-500 text-xs font-medium uppercase tracking-widest mb-1">Account</p>
        <h1 className="text-3xl font-bold text-white tracking-tight">Settings</h1>
        <p className="text-slate-400 mt-1">Manage your account, billing, and preferences</p>
      </div>

      <div className="space-y-6 max-w-2xl">
        {/* Profile */}
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 animate-fade-in-up animation-delay-100">
          <h2 className="text-white font-semibold mb-4">Profile</h2>
          <div className="space-y-4">
            <div>
              <label className="text-slate-400 text-xs font-medium mb-1.5 block">Company Name</label>
              <input
                type="text"
                defaultValue="Meridian Agency"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-slate-400 text-xs font-medium mb-1.5 block">Email</label>
              <input
                type="email"
                defaultValue="admin@meridian.co"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>
            <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-sm rounded-lg border border-slate-700 hover:border-slate-600 transition-colors font-medium">
              Save Changes
            </button>
          </div>
        </div>

        {/* Billing */}
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 animate-fade-in-up animation-delay-200">
          <h2 className="text-white font-semibold mb-4">Billing & Pricing</h2>

          <div className="rounded-xl bg-slate-800 border border-slate-700 p-5 mb-4">
            <p className="text-white font-medium mb-1">How it works</p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Curo charges a{' '}
              <span className="text-emerald-400 font-semibold">20% success fee</span> only on{' '}
              <em>verified, captured</em> savings. If we find $100K in savings and you capture it —
              you pay $20K and keep $80K. If negotiations fail, you pay nothing.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="rounded-lg bg-slate-800/50 border border-slate-700/50 p-4">
              <p className="text-slate-500 text-xs mb-1">Total Savings Found</p>
              <p className="text-white font-bold text-xl">$347,200</p>
            </div>
            <div className="rounded-lg bg-slate-800/50 border border-slate-700/50 p-4">
              <p className="text-slate-500 text-xs mb-1">Savings Captured</p>
              <p className="text-emerald-400 font-bold text-xl">$89,400</p>
            </div>
            <div className="rounded-lg bg-slate-800/50 border border-slate-700/50 p-4">
              <p className="text-slate-500 text-xs mb-1">Success Fee (20%)</p>
              <p className="text-amber-400 font-bold text-xl">$17,880</p>
            </div>
            <div className="rounded-lg bg-emerald-950/30 border border-emerald-700/30 p-4">
              <p className="text-slate-500 text-xs mb-1">Your Net Gain</p>
              <p className="text-emerald-400 font-bold text-xl">$71,520</p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
            <span>Next invoice: May 1, 2026</span>
            <button className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium">View Invoice History</button>
          </div>
        </div>

        {/* Integrations */}
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 animate-fade-in-up animation-delay-300">
          <h2 className="text-white font-semibold mb-4">Integrations</h2>
          <div className="space-y-3">
            {[
              { name: 'Plaid (Bank Connection)', status: 'connected', color: 'text-emerald-400' },
              { name: 'Slack Notifications', status: 'not connected', color: 'text-slate-500' },
              { name: 'Google Workspace SSO', status: 'not connected', color: 'text-slate-500' },
            ].map((integration) => (
              <div key={integration.name} className="flex items-center justify-between px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
                <div>
                  <p className="text-white text-sm">{integration.name}</p>
                  <p className={`text-xs ${integration.color}`}>{integration.status}</p>
                </div>
                <button className="text-xs text-slate-400 hover:text-white transition-colors px-3 py-1.5 border border-slate-700 rounded-lg hover:border-slate-600">
                  {integration.status === 'connected' ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 animate-fade-in-up animation-delay-400">
          <h2 className="text-white font-semibold mb-4">Notifications</h2>
          <div className="space-y-3">
            {[
              { label: 'Contract renewal reminders (30 days out)', enabled: true },
              { label: 'New savings opportunities identified', enabled: true },
              { label: 'Negotiation status updates', enabled: true },
              { label: 'Weekly savings summary email', enabled: false },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <p className="text-slate-300 text-sm">{item.label}</p>
                <div
                  className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${
                    item.enabled ? 'bg-emerald-600' : 'bg-slate-700'
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                      item.enabled ? 'translate-x-5' : 'translate-x-0.5'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-xl bg-red-950/20 border border-red-800/30 p-6 animate-fade-in-up animation-delay-400">
          <h2 className="text-red-400 font-semibold mb-4">Danger Zone</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white text-sm font-medium">Delete Account</p>
              <p className="text-slate-500 text-xs mt-0.5">Permanently delete your account and all data</p>
            </div>
            <button className="px-4 py-2 border border-red-700/50 text-red-400 hover:bg-red-950/40 text-sm rounded-lg transition-colors">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Zap, Shield, ArrowRight, Check, Building2, CreditCard, Upload } from 'lucide-react';

type Step = 1 | 2 | 3 | 4;

const steps = [
  { id: 1, label: 'Company' },
  { id: 2, label: 'Connect' },
  { id: 3, label: 'Vendors' },
  { id: 4, label: "You're In" },
];

export default function OnboardingPage() {
  const [step, setStep] = useState<Step>(1);
  const [companyName, setCompanyName] = useState('');
  const [companySize, setCompanySize] = useState('');
  const [connected, setConnected] = useState(false);

  const canProceed1 = companyName.trim().length > 0 && companySize !== '';
  const canProceed2 = connected;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4 py-12">
      {/* Logo */}
      <div className="flex justify-center mb-8 animate-fade-in">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">Curo</span>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center gap-0 mb-8 animate-fade-in-up">
        {steps.map((s, i) => {
          const isDone = step > s.id;
          const isCurrent = step === s.id;
          return (
            <div key={s.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isDone
                      ? 'bg-emerald-500 text-white'
                      : isCurrent
                      ? 'ring-2 ring-emerald-500 bg-slate-900 text-emerald-400'
                      : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {isDone ? <Check className="w-4 h-4" /> : s.id}
                </div>
                <p className={`text-[10px] mt-1 font-medium whitespace-nowrap ${isCurrent ? 'text-emerald-400' : isDone ? 'text-slate-400' : 'text-slate-600'}`}>
                  {s.label}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-12 h-0.5 mb-4 mx-1 ${isDone ? 'bg-emerald-500/60' : 'bg-slate-800'}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Card */}
      <div className="w-full max-w-md animate-fade-in-up animation-delay-100">

        {/* Step 1: Company Info */}
        {step === 1 && (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8">
            <h1 className="text-2xl font-bold text-white mb-1">Tell us about your company</h1>
            <p className="text-slate-400 text-sm mb-6">We&apos;ll customize your savings analysis based on your size and industry.</p>

            <div className="space-y-4">
              <div>
                <label className="text-slate-400 text-xs font-medium mb-1.5 block">Company Name</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Meridian Agency"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-slate-400 text-xs font-medium mb-1.5 block">Company Size</label>
                <div className="grid grid-cols-3 gap-2">
                  {['1–10', '11–50', '51–200', '201–500', '501–1000', '1000+'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setCompanySize(size)}
                      className={`px-3 py-2.5 rounded-lg text-xs font-medium border transition-all ${
                        companySize === size
                          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/50'
                          : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200 hover:border-slate-600'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-slate-400 text-xs font-medium mb-1.5 block">Industry</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors">
                  <option value="">Select industry...</option>
                  <option>Marketing & Advertising</option>
                  <option>Technology / SaaS</option>
                  <option>Financial Services</option>
                  <option>Healthcare</option>
                  <option>E-commerce / Retail</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!canProceed1}
              className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-semibold rounded-xl transition-all text-sm"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Connect Bank / Data */}
        {step === 2 && (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8">
            <h1 className="text-2xl font-bold text-white mb-1">Connect your data</h1>
            <p className="text-slate-400 text-sm mb-6">
              Connect your bank account so we can automatically detect SaaS subscriptions and analyze your spend.
            </p>

            {connected ? (
              <div className="flex flex-col items-center justify-center py-6 gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/15 flex items-center justify-center">
                  <Check className="w-6 h-6 text-emerald-400" />
                </div>
                <p className="text-white font-medium">Connected successfully</p>
                <p className="text-slate-400 text-xs">We found 35 SaaS subscriptions</p>
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={() => setConnected(true)}
                  className="w-full flex items-center gap-4 px-5 py-4 rounded-xl border border-slate-700 hover:border-slate-600 bg-slate-800/50 hover:bg-slate-800 text-left transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/15 flex items-center justify-center flex-shrink-0">
                    <CreditCard className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Connect via Plaid</p>
                    <p className="text-slate-400 text-xs">Automatic detection of all SaaS payments</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 ml-auto flex-shrink-0" />
                </button>

                <button
                  onClick={() => setConnected(true)}
                  className="w-full flex items-center gap-4 px-5 py-4 rounded-xl border border-slate-700 hover:border-slate-600 bg-slate-800/50 hover:bg-slate-800 text-left transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-500/15 flex items-center justify-center flex-shrink-0">
                    <Upload className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Upload Statements</p>
                    <p className="text-slate-400 text-xs">CSV, PDF or bank export files</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 ml-auto flex-shrink-0" />
                </button>

                <button
                  onClick={() => setConnected(true)}
                  className="w-full flex items-center gap-4 px-5 py-4 rounded-xl border border-slate-700 hover:border-slate-600 bg-slate-800/50 hover:bg-slate-800 text-left transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Enter Manually</p>
                    <p className="text-slate-400 text-xs">Add vendors and contracts by hand</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 ml-auto flex-shrink-0" />
                </button>
              </div>
            )}

            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-slate-500">
              <Shield className="w-3.5 h-3.5" />
              <span>256-bit encryption · Read-only access · Never stores credentials</span>
            </div>

            <button
              onClick={() => setStep(3)}
              disabled={!canProceed2}
              className="mt-4 w-full flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-semibold rounded-xl transition-all text-sm"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 3: Confirm Vendors */}
        {step === 3 && (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8">
            <h1 className="text-2xl font-bold text-white mb-1">We found 35 vendors</h1>
            <p className="text-slate-400 text-sm mb-6">
              Here are the SaaS subscriptions we detected. Confirm and we&apos;ll begin analyzing your spend.
            </p>

            <div className="space-y-2 mb-6 max-h-56 overflow-y-auto pr-1">
              {['Salesforce', 'HubSpot', 'Slack', 'Zoom', 'AWS', 'Zendesk', 'GitHub', 'Figma', 'Notion', 'DataDog'].map((v) => (
                <div key={v} className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                  <p className="text-white text-sm">{v}</p>
                  <Check className="w-4 h-4 text-emerald-400" />
                </div>
              ))}
              <div className="text-center py-2">
                <span className="text-slate-500 text-xs">+ 25 more detected</span>
              </div>
            </div>

            <button
              onClick={() => setStep(4)}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-all text-sm"
            >
              Confirm & Analyze <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 4: Done */}
        {step === 4 && (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-700/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-emerald-400" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">You&apos;re all set!</h1>
            <p className="text-slate-400 text-sm mb-2">
              We&apos;ve identified{' '}
              <span className="text-emerald-400 font-semibold">$347,200</span> in potential savings
              across your 35 vendors.
            </p>
            <p className="text-slate-500 text-xs mb-8">
              Your analysis is ready. Start with the biggest wins first.
            </p>
            <Link
              href="/dashboard"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-all text-sm hover:shadow-lg hover:shadow-emerald-500/20"
            >
              Go to Dashboard <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

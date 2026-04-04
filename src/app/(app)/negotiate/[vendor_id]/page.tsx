'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ChevronRight,
  Sparkles,
  Check,
  Copy,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { vendors } from '@/lib/mockData';

type Step = 1 | 2 | 3;

const steps = [
  { id: 1, label: 'Review Info' },
  { id: 2, label: 'Generate Email' },
  { id: 3, label: 'Preview & Send' },
];

function generateEmail(vendorName: string, annualSpend: number, potentialSavings: number, category: string): string {
  return `Subject: Contract Renewal Discussion — ${vendorName}

Hi [Account Manager],

I hope this message finds you well. As we approach our contract renewal with ${vendorName}, I wanted to reach out to discuss our current pricing arrangement before the auto-renewal date.

We've been a loyal ${vendorName} customer and continue to find tremendous value in the platform. However, in reviewing our SaaS spend, we've identified that our current annual contract of $${annualSpend.toLocaleString()} is above market benchmarks for comparable ${category} solutions.

Based on our analysis of current market rates and conversations with industry peers, we believe a fair market price for our usage would be approximately $${(annualSpend - potentialSavings).toLocaleString()}/year — representing a reduction of $${potentialSavings.toLocaleString()}.

I'd love to schedule a call this week to discuss options. We're committed to continuing our partnership with ${vendorName}, but need our vendors to remain competitive on pricing given current budget constraints.

Could we connect for 30 minutes before [RENEWAL DATE]?

Best regards,
[Your Name]
[Company Name]`;
}

export default function NegotiatePage() {
  const params = useParams();
  const vendorId = params.vendor_id as string;

  const vendor = vendors.find((v) => v.id === vendorId);

  const [step, setStep] = useState<Step>(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [emailContent, setEmailContent] = useState('');
  const [copied, setCopied] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState<'competitive' | 'loyalty' | 'budget'>('competitive');

  const startGeneration = () => {
    setStep(2);
    setIsGenerating(true);
    setTimeout(() => {
      if (vendor) {
        setEmailContent(generateEmail(vendor.vendor_name, vendor.annual_spend, vendor.potential_savings, vendor.category));
      }
      setIsGenerating(false);
      setStep(3);
    }, 2500);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(emailContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!vendor) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <p className="text-slate-400 text-lg mb-4">Vendor not found</p>
        <Link href="/vendors" className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Vendors
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-slate-500 animate-fade-in">
        <Link href="/vendors" className="hover:text-slate-300 transition-colors">Vendors</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href={`/vendors/${vendor.id}`} className="hover:text-slate-300 transition-colors">{vendor.vendor_name}</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-300">Negotiate</span>
      </nav>

      {/* Page Title */}
      <div className="mb-8 animate-fade-in-up">
        <p className="text-slate-500 text-xs font-medium uppercase tracking-widest mb-1">AI Negotiation</p>
        <h1 className="text-2xl font-bold text-white">Negotiate with {vendor.vendor_name}</h1>
        <p className="text-slate-400 text-sm mt-1">
          Potential savings:{' '}
          <span className="text-emerald-400 font-semibold">${vendor.potential_savings.toLocaleString()}/year</span>
        </p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center gap-0 mb-8 animate-fade-in-up animation-delay-100">
        {steps.map((s, i) => {
          const isDone = step > s.id;
          const isCurrent = step === s.id;
          return (
            <div key={s.id} className="flex items-center flex-1 last:flex-none">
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
                <p className={`text-[10px] mt-1 font-medium ${isCurrent ? 'text-emerald-400' : isDone ? 'text-slate-400' : 'text-slate-600'}`}>
                  {s.label}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mb-4 mx-2 ${isDone ? 'bg-emerald-500/60' : 'bg-slate-800'}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step 1: Review Info */}
      {step === 1 && (
        <div className="animate-fade-in">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 mb-6">
            <h2 className="text-white font-semibold mb-4">Vendor Overview</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="rounded-lg bg-slate-800/50 p-3">
                <p className="text-slate-500 text-xs mb-1">Current Annual Spend</p>
                <p className="text-red-400 font-bold text-xl">${vendor.annual_spend.toLocaleString()}</p>
              </div>
              <div className="rounded-lg bg-slate-800/50 p-3">
                <p className="text-slate-500 text-xs mb-1">Market Benchmark</p>
                <p className="text-amber-400 font-bold text-xl">${vendor.benchmark_price.toLocaleString()}</p>
              </div>
              <div className="rounded-lg bg-slate-800/50 p-3">
                <p className="text-slate-500 text-xs mb-1">Potential Savings</p>
                <p className="text-emerald-400 font-bold text-xl">${vendor.potential_savings.toLocaleString()}</p>
              </div>
              <div className="rounded-lg bg-slate-800/50 p-3">
                <p className="text-slate-500 text-xs mb-1">Days to Renewal</p>
                <p className={`font-bold text-xl ${vendor.daysToRenewal <= 30 ? 'text-amber-400' : 'text-slate-300'}`}>
                  {vendor.daysToRenewal}
                </p>
              </div>
            </div>
            {vendor.notes && (
              <div className="rounded-lg bg-slate-800/30 border border-slate-700/50 p-3">
                <p className="text-slate-500 text-xs mb-1">Context</p>
                <p className="text-slate-300 text-sm">{vendor.notes}</p>
              </div>
            )}
          </div>

          {/* Negotiation Strategy */}
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 mb-6">
            <h2 className="text-white font-semibold mb-4">Choose Negotiation Strategy</h2>
            <div className="space-y-3">
              {[
                {
                  id: 'competitive' as const,
                  title: 'Competitive Pricing',
                  desc: 'Lead with market benchmarks and competitor pricing data. Most effective when switching costs are low.',
                },
                {
                  id: 'loyalty' as const,
                  title: 'Loyalty & Expansion',
                  desc: 'Emphasize long-term relationship and commitment to expanding usage in exchange for better rates.',
                },
                {
                  id: 'budget' as const,
                  title: 'Budget Constraints',
                  desc: 'Frame the ask around budget cycles and cost optimization mandates. Suitable for larger vendors.',
                },
              ].map((strategy) => (
                <button
                  key={strategy.id}
                  onClick={() => setSelectedStrategy(strategy.id)}
                  className={`w-full text-left rounded-lg border p-4 transition-all ${
                    selectedStrategy === strategy.id
                      ? 'bg-emerald-500/10 border-emerald-500/50 text-white'
                      : 'border-slate-700 hover:border-slate-600 text-slate-400 hover:text-slate-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                      selectedStrategy === strategy.id ? 'border-emerald-400 bg-emerald-400' : 'border-slate-600'
                    }`}>
                      {selectedStrategy === strategy.id && <div className="w-1.5 h-1.5 rounded-full bg-slate-900" />}
                    </div>
                    <div>
                      <p className={`text-sm font-medium mb-0.5 ${selectedStrategy === strategy.id ? 'text-white' : ''}`}>
                        {strategy.title}
                      </p>
                      <p className="text-xs text-slate-500">{strategy.desc}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={startGeneration}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-emerald-500/20"
          >
            Generate Negotiation Email <Sparkles className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 2: Generating */}
      {step === 2 && isGenerating && (
        <div className="flex flex-col items-center justify-center py-16 gap-4 animate-fade-in">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-emerald-400 animate-pulse" />
            </div>
            <div className="absolute inset-0 rounded-2xl border-2 border-emerald-500/30 animate-ping" />
          </div>
          <p className="text-white font-medium">Claude is drafting your email...</p>
          <p className="text-slate-400 text-sm text-center max-w-sm">
            Analyzing vendor pricing, market benchmarks, and optimal negotiation strategy
          </p>
          <div className="flex gap-1 mt-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce"
                style={{ animationDelay: `${i * 150}ms` }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Email Preview */}
      {step === 3 && !isGenerating && (
        <div className="animate-fade-in">
          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden mb-6">
            {/* Mock email client header */}
            <div className="border-b border-slate-800 px-5 py-4 space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-slate-500 text-xs w-16">To:</span>
                <span className="text-slate-300 text-sm">Account Manager, {vendor.vendor_name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-500 text-xs w-16">Subject:</span>
                <span className="text-slate-300 text-sm">Contract Renewal Discussion — {vendor.vendor_name}</span>
              </div>
            </div>
            {/* Email body */}
            <div className="p-5">
              <textarea
                value={emailContent}
                onChange={(e) => setEmailContent(e.target.value)}
                className="w-full bg-transparent text-slate-300 text-sm leading-relaxed resize-none focus:outline-none min-h-[320px] font-mono"
                rows={16}
              />
              <div className="flex items-center justify-between mt-2 pt-3 border-t border-slate-800">
                <span className="text-slate-600 text-xs">{emailContent.length} characters</span>
                <button
                  onClick={handleCopy}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    copied
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => { setStep(1); setEmailContent(''); }}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 font-medium rounded-xl text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Start Over
            </button>
            <button
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-sm transition-all hover:shadow-lg hover:shadow-emerald-500/20"
            >
              {copied ? (
                <><Check className="w-4 h-4" /> Copied to Clipboard</>
              ) : (
                <><Copy className="w-4 h-4" /> Copy Email <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

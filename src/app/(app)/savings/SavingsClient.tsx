'use client';

import { ArrowRight, TrendingUp, DollarSign, CheckCircle, Clock } from 'lucide-react';
import { negotiationHistory, savingsHistory } from '@/lib/mockData';
import SavingsChart from './SavingsChart';

const TOTAL_IDENTIFIED = 347200;
const TOTAL_CAPTURED = 89400;
const CAPTURE_PCT = ((TOTAL_CAPTURED / TOTAL_IDENTIFIED) * 100).toFixed(1);

export default function SavingsClient() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <p className="text-slate-500 text-xs font-medium uppercase tracking-widest mb-1">Savings Tracker</p>
        <h1 className="text-3xl font-bold text-white tracking-tight">Your ROI Dashboard</h1>
        <p className="text-slate-400 mt-1">Track every dollar identified and every negotiation won</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate-fade-in-up animation-delay-100">
        <div className="card-hover rounded-xl bg-slate-900 border border-slate-800 border-t-2 border-t-emerald-500/50 p-5">
          <div className="flex items-start justify-between mb-3">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wide">Total Identified</p>
            <TrendingUp className="w-4 h-4 text-emerald-400 opacity-60" />
          </div>
          <p className="text-3xl font-bold text-emerald-400">${TOTAL_IDENTIFIED.toLocaleString()}</p>
          <p className="text-slate-500 text-xs mt-1">across 35 vendors</p>
        </div>
        <div className="card-hover rounded-xl bg-slate-900 border border-slate-800 border-t-2 border-t-blue-500/50 p-5">
          <div className="flex items-start justify-between mb-3">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wide">Savings Captured</p>
            <DollarSign className="w-4 h-4 text-blue-400 opacity-60" />
          </div>
          <p className="text-3xl font-bold text-blue-400">${TOTAL_CAPTURED.toLocaleString()}</p>
          <p className="text-slate-500 text-xs mt-1">this year</p>
        </div>
        <div className="card-hover rounded-xl bg-slate-900 border border-slate-800 border-t-2 border-t-purple-500/50 p-5">
          <div className="flex items-start justify-between mb-3">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wide">Platform ROI</p>
            <CheckCircle className="w-4 h-4 text-purple-400 opacity-60" />
          </div>
          <p className="text-3xl font-bold text-purple-400">17×</p>
          <p className="text-slate-500 text-xs mt-1">return on investment</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 mb-8 animate-fade-in-up animation-delay-200">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-white font-semibold">Savings Capture Progress</h2>
            <p className="text-slate-500 text-xs mt-0.5">Working towards full savings potential</p>
          </div>
          <span className="text-emerald-400 font-bold text-sm">{CAPTURE_PCT}% captured</span>
        </div>
        <div className="relative">
          <div className="flex justify-between text-xs text-slate-500 mb-2">
            <span>$0</span>
            <span className="text-emerald-400 font-medium">{CAPTURE_PCT}% of goal captured</span>
            <span>${TOTAL_IDENTIFIED.toLocaleString()}</span>
          </div>
          <div className="h-4 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-1000"
              style={{ width: `${CAPTURE_PCT}%` }}
            />
          </div>
          {/* Milestone markers */}
          <div className="flex justify-between mt-2">
            {[25, 50, 75].map((pct) => (
              <div
                key={pct}
                className="flex flex-col items-center"
                style={{ marginLeft: `${pct}%`, transform: 'translateX(-50%)' }}
              >
                <div className={`w-0.5 h-2 ${parseFloat(CAPTURE_PCT) >= pct ? 'bg-emerald-500/50' : 'bg-slate-700'}`} />
                <span className={`text-[10px] ${parseFloat(CAPTURE_PCT) >= pct ? 'text-emerald-500/60' : 'text-slate-600'}`}>
                  {pct}%
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-800">
          <p className="text-slate-500 text-xs">
            <span className="text-slate-300 font-medium">${(TOTAL_IDENTIFIED - TOTAL_CAPTURED).toLocaleString()}</span> remaining to capture
          </p>
          <a href="/vendors" className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-medium">
            Find more savings <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Savings Over Time Chart */}
      <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 mb-8 animate-fade-in-up animation-delay-300">
        <h2 className="text-white font-semibold mb-1">Savings Trajectory</h2>
        <p className="text-slate-500 text-xs mb-4">Identified vs. captured over time</p>
        <SavingsChart data={savingsHistory} />
      </div>

      {/* Negotiation History */}
      <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden animate-fade-in-up animation-delay-400">
        <div className="px-6 py-5 border-b border-slate-800">
          <h2 className="text-white font-semibold">Negotiation History</h2>
          <p className="text-slate-500 text-xs mt-0.5">All past and active negotiations</p>
        </div>
        <div className="divide-y divide-slate-800/50">
          {negotiationHistory.map((item) => (
            <div key={item.id} className="flex items-center justify-between px-6 py-4 hover:bg-slate-800/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  item.status === 'completed' ? 'bg-emerald-500' : 'bg-blue-500 animate-pulse'
                }`} />
                <div>
                  <p className="text-white text-sm font-medium">{item.vendor_name}</p>
                  <p className="text-slate-500 text-xs">{item.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {item.status === 'completed' ? (
                  <div className="text-right">
                    <p className="text-emerald-400 font-bold text-sm">${item.savings_captured.toLocaleString()}</p>
                    <p className="text-slate-500 text-xs">captured</p>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs text-blue-400">
                    <Clock className="w-3.5 h-3.5" />
                    In progress
                  </div>
                )}
                <span className={`text-[10px] font-semibold border px-2 py-0.5 rounded-full ${
                  item.status === 'completed'
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                    : 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                }`}>
                  {item.status === 'completed' ? 'Won' : 'Active'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

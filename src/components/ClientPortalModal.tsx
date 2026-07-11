/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Lock, Key, LayoutDashboard, FileText, User, ArrowUpRight, Anchor, Check } from 'lucide-react';

interface ClientPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ClientPortalModal({ isOpen, onClose }: ClientPortalModalProps) {
  const [username, setUsername] = useState('tom@ahyx.org');
  const [password, setPassword] = useState('••••••••••••');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsLoggedIn(true);
    }, 1200);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('tom@ahyx.org');
    setPassword('••••••••••••');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="client-portal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            className="relative w-full max-w-lg overflow-hidden rounded-lg border border-slate-200 bg-white text-slate-800 shadow-xl"
          >
            {/* Top Accent line */}
            <div className="h-1 w-full bg-indigo-600" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div className="flex items-center gap-3 border-l-4 border-indigo-600 pl-4">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-slate-900">Client Portal</h3>
                  <p className="text-xs text-slate-500">Secure Freight Management Terminal</p>
                </div>
              </div>
              <button
                id="close-client-portal"
                onClick={onClose}
                className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-800 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {!isLoggedIn ? (
                /* Login Form */
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                      Authorized Email / Username
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="portal-username"
                        type="email"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full rounded border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                      Secure Access Passcode
                    </label>
                    <div className="relative">
                      <Key className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="portal-password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full rounded border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <label className="flex items-center gap-2 text-slate-500 cursor-pointer">
                      <input type="checkbox" defaultChecked className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-600 focus:ring-1" />
                      Remember terminal keys
                    </label>
                    <a href="#reset" onClick={(e) => { e.preventDefault(); alert('Reset request sent to Aire Corridor Auth Administrator.'); }} className="text-indigo-600 hover:text-indigo-800 hover:underline font-medium">
                      Reset access keys?
                    </a>
                  </div>

                  <button
                    id="portal-login-submit"
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 text-white text-xs font-bold rounded shadow-sm hover:bg-slate-800 uppercase tracking-widest transition-all active:scale-[0.99] disabled:opacity-50 mt-2"
                  >
                    {isLoading ? (
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" />
                        <span>Authenticate & Open Console</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Authenticated Dashboard Simulation */
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Banner */}
                  <div className="rounded-md bg-emerald-50 border border-emerald-100 p-4 flex items-start gap-3">
                    <div className="rounded-full bg-emerald-100 p-1 text-emerald-600 mt-0.5">
                      <Check className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-emerald-800">Authentication Approved</p>
                      <p className="text-[11px] text-emerald-600/90 mt-0.5">Logged in as {username}. Active session bound to Yorkshire Inland Grid.</p>
                    </div>
                  </div>

                  {/* Dashboard Mock Actions */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Fast Console Controls</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => alert('Opening manifest management window...')}
                        className="flex flex-col items-start gap-2 rounded-md border border-slate-100 bg-slate-50 p-4 text-left hover:bg-indigo-50/50 hover:border-indigo-100 transition-all cursor-pointer"
                      >
                        <FileText className="h-5 w-5 text-indigo-600" />
                        <div>
                          <p className="text-xs font-bold text-slate-900">Consignments</p>
                          <p className="text-[10px] text-slate-500">7 active bills of lading</p>
                        </div>
                      </button>
                      
                      <button
                        onClick={() => alert('Accessing secure VHF channel schedules...')}
                        className="flex flex-col items-start gap-2 rounded-md border border-slate-100 bg-slate-50 p-4 text-left hover:bg-indigo-50/50 hover:border-indigo-100 transition-all cursor-pointer"
                      >
                        <Anchor className="h-5 w-5 text-indigo-600" />
                        <div>
                          <p className="text-xs font-bold text-slate-900">Vessels & Locks</p>
                          <p className="text-[10px] text-slate-500">Lock clearance codes</p>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Cargo telemetry status */}
                  <div className="rounded-md border border-slate-100 bg-slate-50 p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800">Active Voyage: AIRE-07</span>
                      <span className="rounded bg-indigo-50 px-2 py-0.5 font-mono text-[9px] font-bold text-indigo-600">IN TRANSIT</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
                      <span>Leeds Dock ➔ Goole Port</span>
                      <span>ETA: Today, 18:30</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 w-3/4" />
                    </div>
                  </div>

                  {/* Action links */}
                  <div className="flex justify-between pt-2">
                    <button
                      onClick={handleLogout}
                      className="text-xs text-rose-600 hover:text-rose-800 transition-colors font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Disconnect Terminal
                    </button>
                    <button
                      onClick={() => alert('Redirecting to full freight-portal...')}
                      className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 transition-colors font-bold uppercase tracking-wider cursor-pointer"
                    >
                      <span>Open GIS Map</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* footer disclaimer */}
            <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 text-center">
              <span className="text-[10px] text-slate-400 font-mono">Aire Corridor Canal Freight, security certified SSL. IP registered.</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

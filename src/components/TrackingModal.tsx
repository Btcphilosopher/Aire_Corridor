/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Search, Anchor, Navigation, Calendar, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { mockTrackingData } from '../data';
import { TrackingInfo } from '../types';

interface TrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCode?: string;
}

export default function TrackingModal({ isOpen, onClose, initialCode = '' }: TrackingModalProps) {
  const [code, setCode] = useState(initialCode);
  const [searchResult, setSearchResult] = useState<TrackingInfo | null>(
    initialCode ? mockTrackingData[initialCode] || null : null
  );
  const [searched, setSearched] = useState(!!initialCode);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedCode = code.trim().toUpperCase();
    if (mockTrackingData[formattedCode]) {
      setSearchResult(mockTrackingData[formattedCode]);
    } else {
      setSearchResult(null);
    }
    setSearched(true);
  };

  const loadExample = (exCode: string) => {
    setCode(exCode);
    setSearchResult(mockTrackingData[exCode] || null);
    setSearched(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="tracking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-lg border border-slate-200 bg-white text-slate-800 shadow-xl"
          >
            {/* Top Accent line */}
            <div className="h-1 w-full bg-indigo-600" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div className="flex items-center gap-3 border-l-4 border-indigo-600 pl-4">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-slate-900">Track Vessel & Cargo</h3>
                  <p className="text-xs text-slate-500">Real-time status of sustainable canal shipments</p>
                </div>
              </div>
              <button
                id="close-tracking-modal"
                onClick={onClose}
                className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-800 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Search Bar */}
              <form onSubmit={handleSearch} className="mb-6">
                <label htmlFor="barge-code-input" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                  Enter Vessel Code or Booking Reference
                </label>
                <div className="relative flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="barge-code-input"
                      type="text"
                      placeholder="e.g. AIRE-07, AVIP-01, AC-9922"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="w-full rounded border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 transition-all font-mono text-sm"
                    />
                  </div>
                  <button
                    id="track-submit-btn"
                    type="submit"
                    className="px-6 py-2.5 bg-slate-900 text-white text-xs font-bold rounded shadow-sm hover:bg-slate-800 uppercase tracking-widest transition-all active:scale-[0.98]"
                  >
                    Track
                  </button>
                </div>
              </form>

              {/* Quick links */}
              <div className="mb-6 flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400 font-medium">Live Vessels:</span>
                {Object.keys(mockTrackingData).map((key) => (
                  <button
                    id={`quick-track-${key}`}
                    key={key}
                    type="button"
                    onClick={() => loadExample(key)}
                    className="rounded-sm bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200 transition-all cursor-pointer"
                  >
                    {key}
                  </button>
                ))}
              </div>

              {/* Search Results */}
              <div className="min-h-[220px]">
                {searched ? (
                  searchResult ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      {/* Overview Grid */}
                      <div className="grid grid-cols-2 gap-4 rounded-md border border-slate-100 bg-slate-50 p-4 md:grid-cols-4">
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Vessel / Voyage</div>
                          <div className="font-mono font-bold text-slate-900 text-sm">{searchResult.code}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Cargo Type</div>
                          <div className="font-semibold text-slate-800 text-sm">{searchResult.cargo}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Payload Weight</div>
                          <div className="font-semibold text-slate-800 text-sm">{searchResult.quantity.toLocaleString()} T</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Status</div>
                          <div className="flex items-center gap-1.5 font-semibold text-sm">
                            <span className={`inline-block h-2 w-2 rounded-full ${
                              searchResult.status === 'Completed' ? 'bg-emerald-500' : 'bg-indigo-600 animate-pulse'
                            }`} />
                            <span className={searchResult.status === 'Completed' ? 'text-emerald-600' : 'text-indigo-600'}>
                              {searchResult.status}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div>
                        <div className="mb-1.5 flex items-center justify-between text-xs font-medium">
                          <span className="text-slate-500">Route Completion</span>
                          <span className="font-mono text-slate-900">{searchResult.progress}%</span>
                        </div>
                        <div className="relative h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${searchResult.progress}%` }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className="h-full bg-indigo-600"
                          />
                        </div>
                        <div className="mt-2 flex justify-between text-[10px] text-slate-400 font-mono">
                          <div>{searchResult.origin}</div>
                          <div>ETA: {searchResult.estimatedArrival}</div>
                          <div>{searchResult.destination}</div>
                        </div>
                      </div>

                      {/* Steps Timeline */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Transit Log</h4>
                        <div className="relative border-l border-slate-100 pl-4 ml-2.5 space-y-4">
                          {searchResult.steps.map((step, idx) => (
                            <div key={idx} className="relative">
                              {/* Dot Icon */}
                              <div className={`absolute -left-[24.5px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-white ${
                                step.completed ? 'bg-indigo-600 text-white' : 'bg-slate-200'
                              }`}>
                                {step.completed ? (
                                  <CheckCircle2 className="h-2.5 w-2.5 text-white" />
                                ) : (
                                  <div className="h-1 w-1 rounded-full bg-slate-400" />
                                )}
                              </div>
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                                <div>
                                  <span className={`text-xs font-bold ${step.completed ? 'text-slate-900' : 'text-slate-400'}`}>
                                    {step.status}
                                  </span>
                                  <p className="text-[10px] text-slate-500">{step.location}</p>
                                </div>
                                <span className="font-mono text-[10px] text-slate-400 sm:text-right">{step.time}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center py-12 text-center"
                    >
                      <AlertCircle className="h-10 w-10 text-rose-500 mb-3" />
                      <h4 className="text-sm font-bold text-slate-900 mb-1">Vessel Code Not Found</h4>
                      <p className="max-w-xs text-xs text-slate-500">
                        We couldn’t find an active shipment matching "{code}". Please try one of the live vessel codes shown above.
                      </p>
                    </motion.div>
                  )
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400">
                    <Navigation className="h-10 w-10 text-slate-200 mb-3" />
                    <h4 className="text-sm font-bold text-slate-700 mb-1">Awaiting Tracking Input</h4>
                    <p className="max-w-xs text-xs text-slate-500">
                      Select one of our live active barges above or type your voyage tracking code to view live telemetry and locks clearance.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[10px] text-slate-400 font-mono">Telemetry updated live every 60 seconds</span>
              <div className="flex gap-4">
                <button
                  id="modal-download-manifest"
                  onClick={() => alert('Custom Manifest Download initialized. Saving voyage telemetry file...')}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-medium hover:underline transition-all cursor-pointer"
                >
                  Download Manifest XML
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Handshake, Mail, Building2, User, Globe, MessageSquare, CheckCircle2 } from 'lucide-react';

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PartnerModal({ isOpen, onClose }: PartnerModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('shipper');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  const handleReset = () => {
    setName('');
    setCompany('');
    setEmail('');
    setInterest('shipper');
    setNotes('');
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="partner-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
            className="relative w-full max-w-xl overflow-hidden rounded-lg border border-slate-200 bg-white text-slate-800 shadow-xl"
          >
            {/* Top Accent line */}
            <div className="h-1 w-full bg-indigo-600" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div className="flex items-center gap-3 border-l-4 border-indigo-600 pl-4">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-slate-900">Partner Inquiry</h3>
                  <p className="text-xs text-slate-500 font-mono">Aire Corridor Sustainable Network</p>
                </div>
              </div>
              <button
                id="close-partner-modal"
                onClick={onClose}
                className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-800 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                        Contact Person
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          id="partner-name"
                          type="text"
                          required
                          placeholder="Tom Yorkshire"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full rounded border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                        Enterprise / Company
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          id="partner-company"
                          type="text"
                          required
                          placeholder="Yorkshire Steel & Coal"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          className="w-full rounded border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 transition-all text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                      Professional Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="partner-email"
                        type="email"
                        required
                        placeholder="tom@ahyx.org"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                      Partnership Category
                    </label>
                    <select
                      id="partner-category"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full rounded border border-slate-200 bg-slate-50 py-2.5 px-4 text-slate-900 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 transition-all text-sm cursor-pointer"
                    >
                      <option value="shipper">Dry/Liquid Bulk Shipper (Heavy Logistics)</option>
                      <option value="barge">Canal Barge Operator / Fleet Management</option>
                      <option value="infrastructure">Locks & Port Infrastructure Engineering</option>
                      <option value="sustainability">Regional Green Development or Council Agency</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                      Project Goals & Requirements
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                      <textarea
                        id="partner-notes"
                        rows={3}
                        placeholder="Please elaborate on your freight load quantities, regional transport lines, or preferred dates..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full rounded border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-slate-900 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600 transition-all text-sm placeholder:text-slate-400 resize-none"
                      />
                    </div>
                  </div>

                  <button
                    id="partner-submit-btn"
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 text-white text-xs font-bold rounded shadow-sm hover:bg-slate-800 uppercase tracking-widest transition-all active:scale-[0.99] disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      <span>Submit Partnership Inquiry</span>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center space-y-4"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Inquiry Successfully Registered</h4>
                    <p className="max-w-md mx-auto text-xs text-slate-500 mt-2 leading-relaxed">
                      Thank you for contacting Aire Corridor Canal Freight. A representative of our Yorkshire sustainable waterways team will review your bulk capacity requirements and send a customized proposal booklet to <span className="font-bold text-indigo-600">{email}</span> within 24 working hours.
                    </p>
                  </div>

                  {/* Summary of what they submitted */}
                  <div className="max-w-sm mx-auto rounded border border-slate-100 bg-slate-50 p-4 text-left space-y-2">
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Submission Audit Log</p>
                    <p className="text-xs text-slate-700"><span className="text-slate-400 font-bold">Partner:</span> {name} ({company})</p>
                    <p className="text-xs text-slate-700"><span className="text-slate-400 font-bold">Interest:</span> {interest === 'shipper' ? 'Dry/Liquid Bulk Shipper' : interest === 'barge' ? 'Barge Operator' : interest === 'infrastructure' ? 'Infrastructure Team' : 'Sustainability Agency'}</p>
                  </div>

                  <button
                    id="partner-done-btn"
                    onClick={handleReset}
                    className="rounded border border-slate-200 bg-white hover:bg-slate-50 px-6 py-2 text-xs text-slate-700 font-bold uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Close Window
                  </button>
                </motion.div>
              )}
            </div>

            <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 flex items-center justify-between text-slate-400">
              <span className="text-[10px] font-mono">Regional Development Fund ID: RDF-3304-YKS</span>
              <span className="text-[10px] font-mono">Est. 2030 Plan</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

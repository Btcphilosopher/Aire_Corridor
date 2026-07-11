/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Anchor,
  Shield,
  Leaf,
  Scale,
  TrendingUp,
  MapPin,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Phone,
  Mail,
  Award,
  Lock,
  Info,
  ExternalLink,
  Menu,
  X,
  FileText,
  Ship,
  HelpCircle
} from 'lucide-react';

import { locations, cargoTypes, getDistance, exampleRoutes } from './data';
import { CargoType } from './types';

// Importing our newly created modal components
import TrackingModal from './components/TrackingModal';
import ClientPortalModal from './components/ClientPortalModal';
import PartnerModal from './components/PartnerModal';

// Background image generated via Gemini model is referenced directly as a string to avoid TS import errors

export default function App() {
  // Navigation states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modal open states
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [selectedTrackingCode, setSelectedTrackingCode] = useState('');
  const [clientPortalOpen, setClientPortalOpen] = useState(false);
  const [partnerOpen, setPartnerOpen] = useState(false);

  // Calculator states
  const [origin, setOrigin] = useState('Leeds Dock');
  const [destination, setDestination] = useState('Liverpool Port');
  const [cargoType, setCargoType] = useState<CargoType>('coal');
  const [weight, setWeight] = useState<number>(1000);
  
  // Dynamic calculation results
  const [distance, setDistance] = useState(127);
  const [totalCost, setTotalCost] = useState(1397);
  const [roadCost, setRoadCost] = useState(4800); // comparison estimate
  const [co2Saved, setCo2Saved] = useState(15.2); // tonnes of CO2 saved
  const [hgvsAvoided, setHgvsAvoided] = useState(50); // standard HGV loads
  const [showCalculationDetails, setShowCalculationDetails] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  // Active navigation tab
  const [activeTab, setActiveTab] = useState('services');

  // Perform interactive calculations on inputs change
  useEffect(() => {
    const calculatedDistance = getDistance(origin, destination);
    setDistance(calculatedDistance);

    const cargo = cargoTypes.find((c) => c.id === cargoType);
    if (cargo && calculatedDistance > 0) {
      // Base Price = ratePerTonneMile * weight * distance
      const cost = calculatedDistance * cargo.ratePerTonneMile * weight;
      setTotalCost(Math.round(cost));

      // HGV avoids (avg 20 tonnes per heavy trailer)
      const trucks = Math.ceil(weight / 20);
      setHgvsAvoided(trucks);

      // CO2 reduction (avg 0.15 kg CO2/t-mile road vs 0.03 kg/t-mile canal)
      const savingsKg = calculatedDistance * weight * (0.15 - 0.03);
      setCo2Saved(Math.round((savingsKg / 1000) * 10) / 10);

      // Road comparison (Avg road rate for bulk logistics ~ £0.035 / t-mile + base handling fee)
      const roadEstimate = calculatedDistance * 0.038 * weight + 250;
      setRoadCost(Math.round(roadEstimate));
    } else {
      setTotalCost(0);
      setHgvsAvoided(0);
      setCo2Saved(0);
      setRoadCost(0);
    }
  }, [origin, destination, cargoType, weight]);

  // Handle preset example route selection
  const loadExampleRoute = (example: typeof exampleRoutes[0]) => {
    setIsCalculating(true);
    setTimeout(() => {
      setOrigin(example.origin);
      setDestination(example.destination);
      setCargoType(example.cargoType);
      setWeight(example.quantity);
      setIsCalculating(false);
      setShowCalculationDetails(true);
      
      // Scroll smoothly to pricing section
      const pricingSection = document.getElementById('pricing-calculator');
      if (pricingSection) {
        pricingSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 400);
  };

  const handleCalculateClick = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);
    setTimeout(() => {
      setIsCalculating(false);
      setShowCalculationDetails(true);
    }, 600);
  };

  const openVesselTracking = (code: string) => {
    setSelectedTrackingCode(code);
    setTrackingOpen(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div id="top-announcement-bar" className="relative z-50 bg-slate-900 border-b border-slate-800 text-slate-200 py-2.5 px-4 text-center text-xs font-mono font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded bg-indigo-500/20 text-[10px] uppercase font-bold tracking-wider text-indigo-300 border border-indigo-500/30">
            Yorkshire Waterways Grant
          </span>
          <span>Incentive scheme covers up to 40% of transshipment transition costs.</span>
          <button 
            id="grant-learn-more"
            onClick={() => setPartnerOpen(true)}
            className="underline text-indigo-400 hover:text-white transition-colors flex items-center gap-1 font-bold cursor-pointer"
          >
            Check eligibility <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* 2. HEADER NAVBAR */}
      <header id="main-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo Group */}
            <div id="header-logo" className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              {/* Custom High-Tech Yorkshire Rose Emblem styled for Clean Minimalism */}
              <div className="relative flex h-11 w-11 items-center justify-center rounded-sm bg-slate-100 border border-slate-200 group-hover:border-indigo-600/30 transition-all duration-500">
                <svg viewBox="0 0 100 100" className="h-8 w-8 text-slate-900 transition-transform duration-700 group-hover:rotate-[72deg]">
                  {/* Outer Rings */}
                  <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" className="opacity-20" />
                  <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" className="opacity-60" />
                  {/* Outer Petals */}
                  <path d="M50 10 C40 25 25 40 25 50 C25 60 40 75 50 90 C60 75 75 60 75 50 C75 40 60 25 50 10 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M10 50 C25 40 40 25 50 25 C60 25 75 40 90 50 C75 60 60 75 50 75 C40 75 25 60 10 50 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  {/* Inner Rose Petal Core */}
                  <circle cx="50" cy="50" r="14" fill="#ffffff" stroke="currentColor" strokeWidth="2" />
                  <circle cx="50" cy="50" r="6" fill="#4f46e5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg font-bold tracking-tight text-slate-900 font-display">AIRE CORRIDOR</span>
                </div>
                <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">CANAL FREIGHT</span>
                <span className="text-[8px] font-bold tracking-wide text-indigo-600 uppercase">BUILT FOR YORKSHIRE. BUILT TO LAST.</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav id="desktop-nav" className="hidden md:flex items-center gap-1 lg:gap-2">
              <button 
                id="nav-services"
                onClick={() => scrollToSection('services')} 
                className="px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 hover:bg-slate-100/60 rounded transition-all cursor-pointer"
              >
                Freight Services
              </button>
              <button 
                id="nav-routes"
                onClick={() => scrollToSection('routes')} 
                className="px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 hover:bg-slate-100/60 rounded transition-all cursor-pointer"
              >
                Our Routes
              </button>
              <button 
                id="nav-sustainability"
                onClick={() => scrollToSection('sustainability')} 
                className="px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 hover:bg-slate-100/60 rounded transition-all cursor-pointer"
              >
                Sustainability
              </button>
              <button 
                id="nav-technology"
                onClick={() => scrollToSection('technology')} 
                className="px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 hover:bg-slate-100/60 rounded transition-all cursor-pointer"
              >
                Technology
              </button>
              <button 
                id="nav-contact"
                onClick={() => scrollToSection('contact')} 
                className="px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 hover:bg-slate-100/60 rounded transition-all cursor-pointer"
              >
                Contact
              </button>
            </nav>

            {/* Desktop Actions */}
            <div id="desktop-actions" className="hidden md:flex items-center gap-3">
              <button
                id="header-client-portal"
                onClick={() => setClientPortalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded border border-slate-200 text-xs font-bold text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-all bg-white cursor-pointer"
              >
                <Lock className="h-3.5 w-3.5 text-indigo-600" />
                <span>Client Portal</span>
              </button>
              <button
                id="header-track-shipment"
                onClick={() => { setSelectedTrackingCode(''); setTrackingOpen(true); }}
                className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded shadow-sm hover:bg-slate-800 uppercase tracking-widest transition-all active:scale-[0.98] flex items-center gap-2 cursor-pointer"
              >
                <span>Track Shipment</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden rounded p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-200 bg-white overflow-hidden"
            >
              <div className="px-4 py-6 space-y-3">
                <button
                  id="mobile-nav-services"
                  onClick={() => scrollToSection('services')}
                  className="block w-full text-left px-3 py-2 rounded text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  Freight Services
                </button>
                <button
                  id="mobile-nav-routes"
                  onClick={() => scrollToSection('routes')}
                  className="block w-full text-left px-3 py-2 rounded text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  Our Routes
                </button>
                <button
                  id="mobile-nav-sustainability"
                  onClick={() => scrollToSection('sustainability')}
                  className="block w-full text-left px-3 py-2 rounded text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  Sustainability
                </button>
                <button
                  id="mobile-nav-technology"
                  onClick={() => scrollToSection('technology')}
                  className="block w-full text-left px-3 py-2 rounded text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  Technology
                </button>
                <button
                  id="mobile-nav-contact"
                  onClick={() => scrollToSection('contact')}
                  className="block w-full text-left px-3 py-2 rounded text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  Contact
                </button>
                
                <div className="pt-4 border-t border-slate-200 flex flex-col gap-2">
                  <button
                    id="mobile-client-portal"
                    onClick={() => { setClientPortalOpen(true); setMobileMenuOpen(false); }}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded border border-slate-200 text-sm font-bold text-slate-700 bg-white"
                  >
                    <Lock className="h-4 w-4 text-indigo-600" />
                    <span>Client Portal</span>
                  </button>
                  <button
                    id="mobile-track-shipment"
                    onClick={() => { setTrackingOpen(true); setMobileMenuOpen(false); }}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-slate-900 text-white text-sm font-bold rounded uppercase tracking-widest"
                  >
                    <span>Track Shipment</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 3. HERO SECTION */}
      <section id="hero-section" className="relative min-h-[580px] lg:min-h-[660px] flex items-center py-20 overflow-hidden bg-slate-100/50 border-b border-slate-200">
        {/* Background Image Container with Light Clean Minimum Mask */}
        <div className="absolute inset-0 z-0">
          <img
            id="hero-bg-img"
            src="/src/assets/images/aire_canal_port_1783795152604.jpg"
            alt="Aire Valley Canal Port"
            className="w-full h-full object-cover object-center opacity-15 scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Light Gradients Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-50/95 via-slate-50/45 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div id="hero-left-content" className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-indigo-50 border border-indigo-100">
                <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-600" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">FREIGHT SERVICES</span>
              </div>

              <div className="space-y-2 border-l-4 border-indigo-600 pl-6">
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-[0.2em] mb-1">Sustainable Canal Freight</p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-slate-800 leading-none font-display">
                  MOVING HEAVY. <br />
                  <span className="font-extrabold text-indigo-600">MOVING SMARTER.</span>
                </h1>
              </div>

              <p className="max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
                Cost-efficient. Low-emission. Built for Yorkshire industry. Our canal freight network delivers heavy bulk cargo sustainably across the region and beyond.
              </p>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  id="hero-get-quote"
                  onClick={() => scrollToSection('pricing-calculator')}
                  className="px-7 py-4 bg-slate-900 text-white text-xs font-bold rounded shadow-sm hover:bg-slate-800 uppercase tracking-widest transition-all duration-300 active:scale-[0.98] flex items-center gap-2 cursor-pointer"
                >
                  <span>GET A QUOTE</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  id="hero-view-routes"
                  onClick={() => scrollToSection('routes')}
                  className="px-6 py-4 border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-widest rounded transition-all flex items-center gap-2 cursor-pointer"
                >
                  <MapPin className="h-4 w-4 text-indigo-600" />
                  <span>VIEW ROUTES</span>
                </button>
              </div>

            </div>

            {/* Right Info Card Column - High Contrast White minimal container */}
            <div id="hero-right-card" className="lg:col-span-5 flex justify-end">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="w-full max-w-sm rounded-lg border border-slate-200 bg-white p-6 shadow-sm relative overflow-hidden"
              >
                <div className="flex items-start justify-between border-b border-slate-100 pb-4 mb-4">
                  <div>
                    <h3 className="text-xs font-mono font-bold tracking-wider text-indigo-600 uppercase">Aire Valley Inland Port</h3>
                    <p className="text-lg font-bold text-slate-900">Smarter Freight.</p>
                    <p className="text-xs text-slate-500 mt-1">Greener Yorkshire Network</p>
                  </div>
                  {/* Subtle Rose graphic in slate */}
                  <div className="text-slate-200">
                    <svg viewBox="0 0 100 100" className="h-8 w-8" stroke="currentColor" fill="none">
                      <circle cx="50" cy="50" r="38" strokeDasharray="3 3" />
                      <path d="M50 20 C42 20 42 35 50 40 C58 35 58 20 50 20 Z" />
                      <circle cx="50" cy="50" r="8" />
                    </svg>
                  </div>
                </div>

                <div className="space-y-3.5 text-xs text-slate-600">
                  <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                    <span>Current Grid Load</span>
                    <span className="font-mono text-indigo-600 font-bold">OPTIMAL (88%)</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                    <span>Active Vessels</span>
                    <span className="font-mono text-slate-900 font-bold">14 in transit</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                    <span>Daily Carbon Offsets</span>
                    <span className="font-mono text-slate-900 font-bold">38.4 Tonnes CO₂e</span>
                  </div>
                </div>

                {/* Micro Live Tracker Ticker inside hero */}
                <div className="mt-5 rounded bg-slate-50 p-3.5 border border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-slate-400 uppercase tracking-widest font-bold">Live Telemetry</span>
                    <span className="text-indigo-600 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 animate-pulse" />
                      Vessel AI-07
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-slate-800">Cruising Aire Corridor</div>
                    <button
                      id="hero-track-barge-btn"
                      onClick={() => openVesselTracking('AIRE-07')}
                      className="text-[10px] text-indigo-600 hover:text-indigo-800 hover:underline font-bold cursor-pointer"
                    >
                      Open GPS
                    </button>
                  </div>
                </div>

              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. KEY HIGHLIGHTS / FEATURES ROW */}
      <section id="services" className="relative z-20 border-b border-slate-200 bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Feature 1 */}
            <div id="feature-emissions" className="flex items-start gap-4 p-4 rounded border border-transparent hover:border-slate-150 hover:bg-slate-50/50 transition-all group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                <Leaf className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-wider text-slate-900 uppercase group-hover:text-indigo-600 transition-colors">Low Emissions</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Up to 80% lower carbon emissions than traditional road transport networks.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div id="feature-efficient" className="flex items-start gap-4 p-4 rounded border border-transparent hover:border-slate-150 hover:bg-slate-50/50 transition-all group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-wider text-slate-900 uppercase group-hover:text-indigo-600 transition-colors">Cost Efficient</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Significantly lower cost per tonne-mile for high volume, heavy bulk freight.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div id="feature-capacity" className="flex items-start gap-4 p-4 rounded border border-transparent hover:border-slate-150 hover:bg-slate-50/50 transition-all group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                <Scale className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-wider text-slate-900 uppercase group-hover:text-indigo-600 transition-colors">High Capacity</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Move massive payloads in fewer voyages with 1,500+ tonne capacity barges.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div id="feature-reliable" className="flex items-start gap-4 p-4 rounded border border-transparent hover:border-slate-150 hover:bg-slate-50/50 transition-all group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-wider text-slate-900 uppercase group-hover:text-indigo-600 transition-colors">Reliable Service</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Schedules, automated lock clearance booking, and real-time voyage telemetry.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE PROPOSAL: PRICING AND ESTIMATOR SECTION */}
      <section id="pricing-calculator" className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 text-center lg:text-left border-l-4 border-indigo-600 pl-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 font-mono">Dynamic Estimate Hub</h2>
          <h3 className="text-3xl font-light text-slate-900 tracking-tight mt-1 font-display">
            Freight Valuation & <span className="font-bold">Green Impact Simulator</span>
          </h3>
          <p className="text-sm text-slate-500 mt-2 max-w-2xl">
            Input load weight and regional ports to simulate immediate contract pricing and calculate sustainable HGV truck savings.
          </p>
        </div>

        {/* Pricing Layout Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN 1: SIDEBAR PRICE CALCULATOR FORM (col-span-3) */}
          <div id="calculator-sidebar-column" className="lg:col-span-3 rounded-lg border border-slate-200 bg-white p-5 shadow-sm relative overflow-hidden">
            <h4 className="text-xs font-bold tracking-widest text-slate-900 uppercase mb-1">Freight Pricing</h4>
            <p className="text-[11px] text-slate-500 mb-5">Transparent. Competitive. Built for bulk.</p>

            <form onSubmit={handleCalculateClick} className="space-y-4">
              
              {/* Select Origin */}
              <div>
                <label htmlFor="origin-select" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                  Select Origin
                </label>
                <div className="relative">
                  <select
                    id="origin-select"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full rounded border border-slate-200 bg-slate-50 py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600/30 transition-all appearance-none cursor-pointer"
                  >
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.name} className="bg-white">
                        {loc.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Select Destination */}
              <div>
                <label htmlFor="destination-select" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                  Select Destination
                </label>
                <div className="relative">
                  <select
                    id="destination-select"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full rounded border border-slate-200 bg-slate-50 py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600/30 transition-all appearance-none cursor-pointer"
                  >
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.name} className="bg-white">
                        {loc.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Cargo Type */}
              <div>
                <label htmlFor="cargo-select" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                  Cargo Type
                </label>
                <div className="relative">
                  <select
                    id="cargo-select"
                    value={cargoType}
                    onChange={(e) => setCargoType(e.target.value as CargoType)}
                    className="w-full rounded border border-slate-200 bg-slate-50 py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600/30 transition-all appearance-none cursor-pointer"
                  >
                    {cargoTypes.map((cargo) => (
                      <option key={cargo.id} value={cargo.id} className="bg-white">
                        {cargo.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Quantity in Tonnes */}
              <div>
                <label htmlFor="weight-input" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                  Quantity (Tonnes)
                </label>
                <input
                  id="weight-input"
                  type="number"
                  min="50"
                  max="10000"
                  step="50"
                  value={weight}
                  onChange={(e) => setWeight(parseInt(e.target.value) || 0)}
                  className="w-full rounded border border-slate-200 bg-slate-50 py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-indigo-600 focus:bg-white focus:ring-1 focus:ring-indigo-600/30 transition-all"
                />
              </div>

              {/* Submit / Action Button */}
              <button
                id="calculate-sidebar-submit"
                type="submit"
                disabled={isCalculating}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 text-white text-xs font-bold rounded shadow-sm hover:bg-slate-800 uppercase tracking-widest transition-all active:scale-[0.98] cursor-pointer"
              >
                {isCalculating ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <span>CALCULATE PRICE</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>

            </form>

            {/* Quick Live savings stats in form */}
            <div className="mt-5 pt-5 border-t border-slate-150 space-y-3">
              <div className="flex items-center gap-2 text-indigo-600">
                <Leaf className="h-3.5 w-3.5" />
                <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Green Impact Saved</span>
              </div>
              <div className="bg-indigo-50/50 border border-indigo-100 rounded p-2.5 text-center">
                <span className="text-xs text-slate-600">Avoids </span>
                <span className="text-sm font-bold text-indigo-600 font-mono">{hgvsAvoided} HGV Trucks</span>
                <span className="text-xs text-slate-600"> on road</span>
              </div>
            </div>

          </div>

          {/* COLUMN 2: CENTER CARGO RATE CARDS (col-span-6) */}
          <div id="cargo-cards-column" className="lg:col-span-6 space-y-6">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-widest text-slate-500 uppercase">PRICE PER MILE / PER KG</span>
                <div className="relative group">
                  <Info className="h-3.5 w-3.5 text-slate-400 hover:text-slate-700 cursor-help" />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded bg-slate-900 p-2 text-[10px] text-slate-300 shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 leading-normal">
                    Barge tariffs based on bulk volumetric efficiency. Higher tonnage yields preferential sliding-scale rates.
                  </div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">Select a category below to load standard cargo type</span>
            </div>

            {/* 4 Materials Cards Grid */}
            <div id="cargo-cards-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cargoTypes.map((cargo) => {
                const isSelected = cargoType === cargo.id;
                return (
                  <div
                    id={`cargo-card-${cargo.id}`}
                    key={cargo.id}
                    onClick={() => setCargoType(cargo.id)}
                    className={`relative rounded-lg border cursor-pointer overflow-hidden transition-all duration-300 group flex flex-col justify-between h-72 ${
                      isSelected
                        ? 'border-2 border-indigo-600 bg-indigo-50/20 shadow-md'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                  >
                    {/* Material background image preview */}
                    <div className="h-28 overflow-hidden relative bg-slate-100">
                      <img
                        src={cargo.imageUrl}
                        alt={cargo.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                        referrerPolicy="no-referrer"
                      />
                      {/* overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-10" />
                    </div>

                    {/* Content */}
                    <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        <span className={`text-[9px] font-bold tracking-widest px-2 py-0.5 rounded-sm ${
                          isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {cargo.title}
                        </span>
                        
                        <div className="flex items-baseline gap-1 mt-2">
                          <span className="text-xl font-bold text-slate-900 font-display">FROM £{cargo.ratePerTonneMile.toFixed(3)}</span>
                          <span className="text-[10px] text-slate-500 font-mono">/ {cargo.unit}</span>
                        </div>
                      </div>

                      <div className="text-[11px] text-slate-600 leading-relaxed line-clamp-2">
                        {cargo.description}
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                        <span>MIN: {cargo.minShipment} TONNES</span>
                        {isSelected && (
                          <span className="text-indigo-600 font-bold flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" /> ACTIVE
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* EXPANDED INTERACTIVE CALCULATION REPORT (If calculated) */}
            <AnimatePresence>
              {showCalculationDetails && (
                <motion.div
                  id="calculation-results-report"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="rounded-lg border border-slate-200 bg-white p-6 space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <h4 className="text-xs font-mono font-bold uppercase text-indigo-600">Simulation Complete</h4>
                      <h5 className="text-lg font-bold text-slate-900 font-display">Yorkshire Transit Invoice Estimate</h5>
                    </div>
                    <button
                      id="close-calc-report"
                      onClick={() => setShowCalculationDetails(false)}
                      className="rounded bg-slate-100 p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Route & Pricing Breakdown Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-slate-400 uppercase tracking-widest text-[10px] font-bold">Route Segment</p>
                      <p className="font-bold text-slate-900 mt-1">{origin} ➔ {destination}</p>
                      <p className="text-slate-500 font-mono mt-0.5">{distance} Canal Miles</p>
                    </div>
                    <div>
                      <p className="text-slate-400 uppercase tracking-widest text-[10px] font-bold">Tonnage Rate</p>
                      <p className="font-bold text-slate-900 mt-1">£{(totalCost / weight).toFixed(2)} per Tonne</p>
                      <p className="text-slate-500 font-mono mt-0.5">Rate: £{cargoTypes.find(c => c.id === cargoType)?.ratePerTonneMile.toFixed(3)}/t-mile</p>
                    </div>
                    <div>
                      <p className="text-slate-400 uppercase tracking-widest text-[10px] font-bold">Total Contract Estimate</p>
                      <p className="text-xl font-bold text-indigo-600 mt-1 font-display">£{totalCost.toLocaleString()}</p>
                      <p className="text-[10px] text-slate-400 font-mono">Excl. lock pilot fees</p>
                    </div>
                  </div>

                  {/* Visual Impact Comparison Widget */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Environmental & Logistics Savings</h5>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* CO2 Savings Progress */}
                      <div className="rounded border border-slate-150 bg-slate-50 p-4 flex items-center justify-between gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-indigo-50 text-indigo-600">
                          <Leaf className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[10px] text-slate-400 uppercase font-bold font-mono">Carbon Reduction</p>
                          <p className="text-base font-bold text-slate-800 mt-0.5">-{co2Saved} Tonnes CO₂e</p>
                          <div className="h-1.5 w-full bg-slate-200 rounded-full mt-2 overflow-hidden">
                            <div className="h-full bg-indigo-600 rounded-full w-4/5" />
                          </div>
                        </div>
                      </div>

                      {/* HGV trucks replaced visual representation */}
                      <div className="rounded border border-slate-150 bg-slate-50 p-4 flex items-center justify-between gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-indigo-50 text-indigo-600">
                          <Scale className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[10px] text-slate-400 uppercase font-bold font-mono">Saves HGV Road Trips</p>
                          <p className="text-base font-bold text-slate-800 mt-0.5">{hgvsAvoided} Truck Loads Avoided</p>
                          <div className="h-1.5 w-full bg-slate-200 rounded-full mt-2 overflow-hidden">
                            <div className="h-full bg-indigo-600 rounded-full w-2/3" />
                          </div>
                        </div>
                      </div>

                    </div>

                    <div className="bg-emerald-50 border border-emerald-100 p-3.5 rounded text-xs text-slate-700 flex items-start gap-2.5">
                      <AlertTriangle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-emerald-800">Logistics Savings:</span> By switching from HGV road transport (estimated at £{roadCost.toLocaleString()}), Aire Corridor Canal Freight will save your business approximately <span className="font-bold text-slate-900">£{(roadCost - totalCost).toLocaleString()}</span> in direct haulage tariffs on this voyage alone!
                      </div>
                    </div>
                  </div>

                  {/* Actions for calculation */}
                  <div className="flex flex-col sm:flex-row justify-between items-center pt-2 gap-3">
                    <span className="text-[10px] text-slate-400 font-mono">Estimate ID: SIM-{origin.slice(0,2)}-{destination.slice(0,2)}-{weight}</span>
                    <button
                      id="request-formal-quote-btn"
                      onClick={() => alert('Proposal Inquiry logged. Our Yorkshire waterway pilots will prepare a comprehensive contract binding file.')}
                      className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded shadow-sm hover:bg-slate-800 uppercase tracking-widest cursor-pointer"
                    >
                      Lock In This Rate / Request Proposal
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* COLUMN 3: RIGHT PANEL EXAMPLE ROUTE PRICING (col-span-3) */}
          <div id="example-pricing-column" className="lg:col-span-3 rounded-lg border border-slate-200 bg-white p-5 shadow-sm relative overflow-hidden">
            <h4 className="text-xs font-bold tracking-widest text-slate-900 uppercase mb-1">EXAMPLE ROUTE PRICING</h4>
            <p className="text-[11px] text-slate-500 mb-5">Leeds Dock to Liverpool Port<br />DISTANCE: 127 MILES</p>

            <div className="space-y-4">
              {exampleRoutes.map((route, idx) => {
                const matchedCargo = cargoTypes.find(c => c.id === route.cargoType);
                return (
                  <div
                    id={`example-route-${idx}`}
                    key={idx}
                    onClick={() => loadExampleRoute(route)}
                    className="group rounded border border-slate-100 bg-slate-50 hover:bg-indigo-50/20 hover:border-indigo-100 p-3.5 cursor-pointer transition-all flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                          {matchedCargo?.title}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-mono">
                        ({route.quantity.toLocaleString()} t)
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-slate-900">
                        £{route.price.toLocaleString()}
                      </span>
                      <p className="text-[9px] text-slate-400 font-mono group-hover:text-indigo-600 transition-colors">Apply Route ➔</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              id="view-all-routes-sidebar-btn"
              onClick={() => scrollToSection('routes')}
              className="w-full mt-6 flex items-center justify-center gap-2 rounded border border-slate-200 hover:bg-slate-50 py-3 text-xs font-bold text-slate-700 transition-all bg-white cursor-pointer"
            >
              <span>VIEW ALL ROUTES</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

        </div>

      </section>

      {/* 6. EXPANDED OUR ROUTES LIST & TELEMETRY SECTION */}
      <section id="routes" className="py-20 bg-slate-100/50 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Description Column */}
            <div id="routes-left-desc" className="lg:col-span-4 space-y-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 font-mono">Yorkshire Connectivity</h2>
              <h3 className="text-3xl font-light text-slate-900 tracking-tight font-display">
                Main Waterway <span className="font-bold">Routes & Terminals</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                The Aire Corridor navigates directly through Yorkshire’s industrial heartland, connecting inland production basins with international deepwater berths.
              </p>
              
              {/* Distance Quick Finder */}
              <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4 shadow-sm">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Quick Distance Reference</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500">Leeds Dock to Goole Port</span>
                    <span className="font-mono text-slate-800 font-bold">28 Miles</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500">Leeds Dock to Castleford</span>
                    <span className="font-mono text-slate-800 font-bold">12 Miles</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500">Goole to Sheffield Basin</span>
                    <span className="font-mono text-slate-800 font-bold">49 Miles</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500">York Wharves to Goole Port</span>
                    <span className="font-mono text-slate-800 font-bold">22 Miles</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Interactive Map / Table Column */}
            <div id="routes-right-table" className="lg:col-span-8 space-y-6">
              
              <div className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-sm">
                
                {/* Ports Header */}
                <div className="border-b border-slate-100 bg-slate-50/50 p-5 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Active Regional Terminals</h4>
                    <p className="text-xs text-slate-500">Managed loading berths and locks clearance indicators</p>
                  </div>
                  <span className="rounded bg-indigo-50 border border-indigo-100 px-2.5 py-1 font-mono text-[10px] font-bold text-indigo-600">GRID STATUS: ONLINE</span>
                </div>

                {/* Table list */}
                <div className="divide-y divide-slate-100">
                  {locations.map((loc) => (
                    <div id={`terminal-row-${loc.id}`} key={loc.id} className="p-5 hover:bg-slate-50/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold uppercase text-indigo-600 font-mono tracking-widest">{loc.county}</span>
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                        </div>
                        <h4 className="text-base font-bold text-slate-900">{loc.name}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed max-w-lg">{loc.description}</p>
                      </div>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 shrink-0">
                        <span className="text-[10px] font-mono text-slate-400">Locks Clearance Code:</span>
                        <span className="rounded bg-slate-50 px-3 py-1 font-mono text-xs font-bold text-slate-600 border border-slate-200">
                          LC-{loc.name.slice(0,3).toUpperCase()}-2030
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 7. SUSTAINABILITY & TECHNOLOGY HUB */}
      <section id="sustainability" className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual graphic & stats */}
          <div id="sustainability-left-visual" className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 bottom-0 h-32 w-32 rounded-full bg-indigo-50/50 blur-2xl animate-pulse" />
              
              <h4 className="text-xs font-mono font-bold tracking-widest text-indigo-600 uppercase">Sustainability Audit</h4>
              <h5 className="text-2xl font-light text-slate-900 mt-1 font-display">
                Decarbonizing <span className="font-bold">Heavy Industry</span>
              </h5>
              
              <p className="text-sm text-slate-500 leading-relaxed mt-4">
                Moving 1,000 tonnes of dry cargo on our Class-4 waterways requires only a fraction of the fuel consumed by road networks. Our long-term vision aims for 100% emission-free automated electric barge transits by 2030.
              </p>

              {/* Graphical representation comparing */}
              <div id="carbon-comparison-chart" className="mt-8 space-y-4 pt-6 border-t border-slate-100">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500 font-medium">Standard Road Transport CO₂</span>
                    <span className="font-mono text-slate-800 font-bold">150g per t-mile</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100">
                    <div className="h-full bg-rose-500 rounded-full w-full" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-indigo-600 font-bold">Aire Corridor Canal Transport CO₂</span>
                    <span className="font-mono text-indigo-600 font-bold">30g per t-mile</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100">
                    <div className="h-full bg-indigo-600 rounded-full w-1/5" />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 rounded bg-indigo-50/50 border border-indigo-100 p-4">
                <Award className="h-5 w-5 text-indigo-600 shrink-0" />
                <span className="text-xs text-slate-600 leading-normal">Certified by Yorkshire Green Waterways Trust (YGWT). Eligible for sustainable development offsets.</span>
              </div>

            </div>
          </div>

          {/* Right Column: Technology Features */}
          <div id="technology" className="lg:col-span-7 space-y-8">
            <div className="space-y-2 border-l-4 border-indigo-600 pl-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 font-mono">Modern Operations</h2>
              <h3 className="text-3xl font-light text-slate-900 tracking-tight font-display">
                Smarter <span className="font-bold">Waterway Infrastructure</span>
              </h3>
              <p className="text-sm text-slate-500">
                We combine historical British canal layouts with advanced 21st-century telemetry and heavy machinery automation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Tech item 1 */}
              <div className="space-y-2 p-5 rounded-lg border border-slate-200 bg-white hover:border-indigo-200 transition-all shadow-sm">
                <span className="inline-block rounded bg-indigo-50 px-2.5 py-1 text-indigo-600 text-xs font-mono font-bold">RFID TRACKING</span>
                <h4 className="text-sm font-bold text-slate-900 mt-1">Automatic Lock Clearance</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  RFID transponders on canal barges automatically trigger gate controls for continuous transit without crew mooring delays.
                </p>
              </div>

              {/* Tech item 2 */}
              <div className="space-y-2 p-5 rounded-lg border border-slate-200 bg-white hover:border-indigo-200 transition-all shadow-sm">
                <span className="inline-block rounded bg-indigo-50 px-2.5 py-1 text-indigo-600 text-xs font-mono font-bold">AI TELEMETRY</span>
                <h4 className="text-sm font-bold text-slate-900 mt-1">Dynamic Water Level AI</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  AI modeling monitors rainfall, lock releases, and tidal flow in real-time to guide barge pilots for optimum safe draft navigation.
                </p>
              </div>

              {/* Tech item 3 */}
              <div className="space-y-2 p-5 rounded-lg border border-slate-200 bg-white hover:border-indigo-200 transition-all shadow-sm">
                <span className="inline-block rounded bg-indigo-50 px-2.5 py-1 text-indigo-600 text-xs font-mono font-bold">HYBRID CRANES</span>
                <h4 className="text-sm font-bold text-slate-900 mt-1">Regenerative Heavy Cranes</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Electric gantry cranes capture energy during container descent, feeding green electricity back into the harbor grid network.
                </p>
              </div>

              {/* Tech item 4 */}
              <div className="space-y-2 p-5 rounded-lg border border-slate-200 bg-white hover:border-indigo-200 transition-all shadow-sm">
                <span className="inline-block rounded bg-indigo-50 px-2.5 py-1 text-indigo-600 text-xs font-mono font-bold">IoT MONITORS</span>
                <h4 className="text-sm font-bold text-slate-900 mt-1">Active Air & Water Quality</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Sensor grids along the canal corridor monitor water chemical indexes continuously to ensure zero cargo spill escape.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 8. ACTIVE VOYAGE REAL-TIME TICKER BANNER */}
      <div id="live-vessel-ticker" className="border-t border-b border-slate-200 bg-white py-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6">
          <span className="text-[10px] font-bold uppercase text-indigo-600 font-mono shrink-0 tracking-widest">Live Barge Feed</span>
          <div className="h-4 w-[1px] bg-slate-200 shrink-0" />
          <div className="flex gap-8 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap text-xs flex-1">
            <button onClick={() => openVesselTracking('AIRE-07')} className="hover:underline text-slate-600 hover:text-indigo-600 shrink-0 font-mono flex items-center gap-2 cursor-pointer">
              <span className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
              AIRE-07: In Transit (Goole Passage) • 1,200 t Aggregates • ETA 18:30
            </button>
            <button onClick={() => openVesselTracking('AVIP-01')} className="hover:underline text-slate-600 hover:text-indigo-600 shrink-0 font-mono flex items-center gap-2 cursor-pointer">
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              AVIP-01: Loading (Sheffield Basin) • 650 t Timber • ETD Tomorrow
            </button>
            <button onClick={() => openVesselTracking('AC-9922')} className="hover:underline text-slate-600 hover:text-indigo-600 shrink-0 font-mono flex items-center gap-2 cursor-pointer">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              AC-9922: Completed (Liverpool Berth 5) • 400 t Grain • Discharged
            </button>
          </div>
        </div>
      </div>

      {/* 9. CONTACT & FAQ SECTION */}
      <section id="contact" className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Inquiry details */}
          <div id="contact-left-details" className="lg:col-span-5 space-y-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 font-mono">Get in Touch</h2>
            <h3 className="text-3xl font-light text-slate-900 tracking-tight font-display">
              Yorkshire <span className="font-bold">Operations Office</span>
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Have specific questions regarding canal width, barge draft tolerances, or custom bulk cargo cranes? Our Leeds-based operations room is available 24/7.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <MapPin className="h-5 w-5 text-indigo-600 shrink-0" />
                <span>Aire Corridor Headquarters, Suite 404, Leeds Dock, LS10 1PZ</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <Mail className="h-5 w-5 text-indigo-600 shrink-0" />
                <a href="mailto:ops@airecorridor.co.uk" className="hover:underline text-indigo-600 font-bold">ops@airecorridor.co.uk</a>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <Phone className="h-5 w-5 text-indigo-600 shrink-0" />
                <a href="tel:+441135552030" className="hover:underline text-indigo-600 font-bold">+44 (0) 113 555 2030</a>
              </div>
            </div>

            {/* Quick map representation */}
            <div className="rounded-lg border border-slate-200 bg-white p-4 flex items-center justify-between text-xs shadow-sm">
              <div>
                <h4 className="font-bold text-slate-900">VHF Marine Channel</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Primary Canal Guard Station</p>
              </div>
              <span className="rounded bg-slate-50 px-2.5 py-1 font-mono font-bold text-slate-600 border border-slate-200">
                VHF CH 14
              </span>
            </div>

          </div>

          {/* Right Column: Interactive FAQ */}
          <div id="contact-right-faq" className="lg:col-span-7 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono mb-4">Frequently Asked Questions</h4>
            
            {/* FAQ 1 */}
            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-2 hover:border-slate-300 transition-all shadow-sm">
              <h5 className="text-sm font-bold text-slate-900">What cargo classifications are supported?</h5>
              <p className="text-xs text-slate-500 leading-relaxed">
                We support Class-A dry bulk materials including aggregate sands, crushed stones, timber wood bundles, metals, coal, and dry grain crops. Liquid cargo requires specific insulated tanker vessels.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-2 hover:border-slate-300 transition-all shadow-sm">
              <h5 className="text-sm font-bold text-slate-900">What is the average transit duration between Leeds and Liverpool?</h5>
              <p className="text-xs text-slate-500 leading-relaxed">
                A standard 127-mile container barge transits in approximately 26 operating hours, managing canal lock clearances programmatically via our automated lock booking system.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-2 hover:border-slate-300 transition-all shadow-sm">
              <h5 className="text-sm font-bold text-slate-900">How do we connect canal transport to rail/road?</h5>
              <p className="text-xs text-slate-500 leading-relaxed">
                Our main terminals at Leeds Dock and Goole Port feature integrated intermodal gantries that translate cargo containers directly from barges onto regional heavy goods vehicles (HGVs) or cargo trains in under 15 minutes.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 10. PARTNERSHIP / ACTION ROW - Elegant Contrast Slate Section */}
      <section id="partnership-banner" className="relative overflow-hidden bg-slate-900 text-white border-t border-slate-950 py-16">
        <div className="absolute inset-0 z-0 opacity-5">
          {/* Yorkshire Rose watermarked graphic */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white">
            <svg viewBox="0 0 100 100" className="h-96 w-96" stroke="currentColor" fill="none">
              <circle cx="50" cy="50" r="45" strokeWidth="1" />
              <circle cx="50" cy="50" r="35" strokeWidth="1" strokeDasharray="5 5" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            <div className="flex items-center gap-5">
              {/* Massive Yorkshire Rose graphic on the left */}
              <div className="hidden sm:flex h-20 w-20 shrink-0 items-center justify-center rounded bg-slate-800 text-slate-300 border border-slate-700">
                <svg viewBox="0 0 100 100" className="h-12 w-12 text-slate-300">
                  <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M50 15 C42 15 42 35 50 40 C58 35 58 15 50 15 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M50 85 C42 85 42 65 50 60 C58 65 58 85 50 85 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="50" cy="50" r="8" fill="currentColor" />
                </svg>
              </div>
              <div className="text-center lg:text-left space-y-1">
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">Future Secured</p>
                <h4 className="text-2xl font-light text-white tracking-tight font-display">
                  PARTNER WITH YORKSHIRE'S <span className="font-bold">MOST SUSTAINABLE FREIGHT NETWORK</span>
                </h4>
                <p className="text-xs text-slate-400 max-w-2xl">
                  Let us draft a comprehensive logistics blueprint for your company's bulk transport needs. Join our zero-carbon waterway initiative today.
                </p>
              </div>
            </div>

            <button
              id="become-partner-banner-btn"
              onClick={() => setPartnerOpen(true)}
              className="px-8 py-4 bg-white text-slate-900 hover:bg-slate-100 hover:text-slate-950 text-xs font-bold rounded uppercase tracking-widest transition-all shrink-0 active:scale-[0.98] cursor-pointer"
            >
              BECOME A PARTNER
            </button>

          </div>

          {/* Quick Statistics Row (below footer banner) */}
          <div className="mt-12 pt-12 border-t border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div id="stat-est">
              <span className="block text-2xl font-bold text-white font-mono">EST. 2030</span>
              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono mt-1">Building a Greener Yorkshire Future</span>
            </div>
            <div id="stat-barge">
              <span className="block text-2xl font-bold text-white font-mono">1,500+ TONNE</span>
              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono mt-1">Barge capacity</span>
            </div>
            <div id="stat-ops">
              <span className="block text-2xl font-bold text-white font-mono">24/7 OPERATIONS</span>
              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono mt-1">Year round service</span>
            </div>
            <div id="stat-tracking">
              <span className="block text-2xl font-bold text-white font-mono">REAL-TIME TELEMETRY</span>
              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono mt-1">Full visibility</span>
            </div>
          </div>

        </div>
      </section>

      {/* 11. GLOBAL FOOTER */}
      <footer id="global-footer" className="bg-slate-950 border-t border-slate-900 py-12 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 100 100" className="h-6 w-6 text-slate-600" fill="none" stroke="currentColor">
              <circle cx="50" cy="50" r="35" strokeDasharray="3 3" />
              <path d="M50 25 C45 25 45 40 50 45 C55 40 55 25 50 25 Z" />
              <circle cx="50" cy="50" r="5" />
            </svg>
            <div>
              <p className="font-bold text-slate-300">Aire Corridor Canal Freight Limited</p>
              <p className="text-[10px] text-slate-500 mt-0.5">© 2026 • Registered in England & Wales • Company No. 1290334</p>
            </div>
          </div>

          {/* Links list */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-slate-400">
            <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('Opening Privacy Standard PDF guidelines...'); }} className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Opening Carrier Conditions of Carriage guidelines...'); }} className="hover:text-white transition-colors">Terms of Carriage</a>
            <a href="#cookies" onClick={(e) => { e.preventDefault(); alert('Configuring cookie choices...'); }} className="hover:text-white transition-colors">Cookie preferences</a>
            <a href="#complaints" onClick={(e) => { e.preventDefault(); alert('Redirecting to Canal Trust Complaints channel...'); }} className="hover:text-white transition-colors">Legal Disclaimer</a>
          </div>
        </div>
      </footer>

      {/* MODALS RENDER (Active dynamically based on states) */}
      <TrackingModal
        isOpen={trackingOpen}
        onClose={() => setTrackingOpen(false)}
        initialCode={selectedTrackingCode}
      />

      <ClientPortalModal
        isOpen={clientPortalOpen}
        onClose={() => setClientPortalOpen(false)}
      />

      <PartnerModal
        isOpen={partnerOpen}
        onClose={() => setPartnerOpen(false)}
      />

    </div>
  );
}

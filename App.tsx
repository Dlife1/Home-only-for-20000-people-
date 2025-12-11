import React, { useState } from 'react';
import IntakeForm from './components/IntakeForm';
import FinancialViz from './components/FinancialViz';
import SecurityStatus from './components/SecurityStatus';
import { Download, FileText, Menu, X, Activity, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [activeTab, setActiveTab] = useState<'intake' | 'docs'>('intake');
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-linkz-900 text-slate-200 font-sans selection:bg-linkz-neon selection:text-black flex flex-col">
      
      {/* Header */}
      <header className="sticky top-0 z-50 w-full glass-panel border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-linkz-accent to-linkz-neon flex items-center justify-center">
              <span className="font-mono font-bold text-white">L</span>
            </div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              LinkZ <span className="font-normal text-slate-400">| Gresham Protocol</span>
            </h1>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => setActiveTab('intake')}
              className={`text-sm font-medium transition-colors ${activeTab === 'intake' ? 'text-linkz-neon' : 'text-slate-400 hover:text-white'}`}
            >
              Intake
            </button>
            <button 
              onClick={() => setActiveTab('docs')}
              className={`text-sm font-medium transition-colors ${activeTab === 'docs' ? 'text-linkz-neon' : 'text-slate-400 hover:text-white'}`}
            >
              Executive Summary
            </button>
            <a href="#" className="text-sm font-medium text-slate-400 hover:text-white">Audit Report</a>
            <div className="h-4 w-px bg-slate-700 mx-2"></div>
            <div className="flex items-center gap-2 text-xs font-mono text-linkz-success">
               <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-linkz-success opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-linkz-success"></span>
                </span>
                SYSTEM ONLINE
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-slate-400 hover:text-white"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            {showMobileMenu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Context & Data */}
          <div className="lg:col-span-4 space-y-6">
             {/* Stats Card */}
             <div className="glass-panel rounded-xl p-6 border border-slate-700/50">
               <FinancialViz />
             </div>

             {/* Security Card */}
             <div className="glass-panel rounded-xl p-6 border border-slate-700/50">
                <SecurityStatus />
             </div>

             {/* Download Bundle */}
             <div className="glass-panel rounded-xl p-6 border border-slate-700/50 bg-gradient-to-br from-slate-800 to-slate-900">
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-slate-400" />
                  Executive Package
                </h3>
                <p className="text-xs text-slate-400 mb-4">
                  Contains Ground Lease Formula, CLT Bylaws, and Pitch Deck.
                </p>
                <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded text-sm text-slate-200 flex items-center justify-center gap-2 transition-colors">
                  <Download className="w-4 h-4" /> Download PDF Bundle
                </button>
             </div>
          </div>

          {/* Right Column: Interaction */}
          <div className="lg:col-span-8">
            {isSubmitted ? (
               <div className="h-full flex flex-col items-center justify-center text-center p-12 glass-panel rounded-2xl animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-linkz-success/20 rounded-full flex items-center justify-center mb-6">
                    <Activity className="w-10 h-10 text-linkz-success" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-2">Protocol Initiated</h2>
                  <p className="text-slate-400 max-w-md mx-auto mb-8">
                    Your intake data has been encrypted and logged to the ZeroFriction ledger. 
                    The Executive AI is now synthesizing your profile with the Regional CPI-U index.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-linkz-neon hover:text-cyan-400 underline underline-offset-4"
                  >
                    Start New Session
                  </button>
               </div>
            ) : (
              <IntakeForm onComplete={() => setIsSubmitted(true)} />
            )}

            <div className="mt-8 grid grid-cols-3 gap-4 text-center opacity-60">
               <div className="flex flex-col items-center">
                 <Globe className="w-5 h-5 text-slate-500 mb-2" />
                 <span className="text-[10px] uppercase tracking-widest text-slate-500">Global Reach</span>
               </div>
               <div className="flex flex-col items-center">
                 <Activity className="w-5 h-5 text-slate-500 mb-2" />
                 <span className="text-[10px] uppercase tracking-widest text-slate-500">Real-Time</span>
               </div>
               <div className="flex flex-col items-center">
                 <ShieldCheck className="w-5 h-5 text-slate-500 mb-2" />
                 <span className="text-[10px] uppercase tracking-widest text-slate-500">Verified</span>
               </div>
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-600 text-xs font-mono">
            GRESHAM PROTOCOL // LINKZ GENERATIVE UI ENGINE v1.0.4
          </p>
          <p className="text-slate-700 text-[10px] mt-2">
            Authorized for legislative review. Data logged to Firestore public collection [secure].
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
import { ShieldCheck } from 'lucide-react';

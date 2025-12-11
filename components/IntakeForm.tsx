import React, { useState, useEffect } from 'react';
import { IntakeData, UserRole, SmartAnalysisResult } from '../types';
import { analyzeIntakeInput } from '../services/geminiService';
import { Sparkles, ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface IntakeFormProps {
  onComplete: () => void;
}

const IntakeForm: React.FC<IntakeFormProps> = ({ onComplete }) => {
  const [mode, setMode] = useState<'smart' | 'manual'>('smart');
  const [smartInput, setSmartInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<SmartAnalysisResult | null>(null);

  const [formData, setFormData] = useState<IntakeData>({
    fullName: '',
    email: '',
    role: UserRole.UNSPECIFIED,
    intention: '',
    notes: ''
  });

  const handleSmartAnalyze = async () => {
    if (!smartInput.trim()) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeIntakeInput(smartInput);
      setAnalysis(result);
      setFormData(prev => ({
        ...prev,
        role: result.suggestedRole,
        notes: result.summary,
        intention: smartInput 
      }));
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would write to Firestore
    console.log("Submitting to Firestore:", formData);
    onComplete();
  };

  return (
    <div className="w-full max-w-2xl mx-auto glass-panel p-8 rounded-2xl shadow-2xl relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-linkz-accent opacity-10 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none"></div>
      
      <div className="relative z-10">
        <h2 className="text-3xl font-bold mb-2 tracking-tight text-white flex items-center gap-2">
          ZeroFriction <span className="text-linkz-neon">Intake</span>
        </h2>
        <p className="text-slate-400 mb-8 font-mono text-sm">
          SECURE ENCRYPTED CHANNEL // PROTOCOL V2.1
        </p>

        {mode === 'smart' && !analysis ? (
          <div className="space-y-6">
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Tell us who you are. We'll handle the paperwork.
              </label>
              <textarea
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-linkz-neon focus:border-transparent transition-all h-32 resize-none"
                placeholder="e.g., I'm a visual artist from Detroit looking to secure a studio space within the Community Land Trust. I have a stable income from freelance work..."
                value={smartInput}
                onChange={(e) => setSmartInput(e.target.value)}
              />
              <div className="mt-4 flex justify-between items-center">
                <button 
                  onClick={() => setMode('manual')}
                  className="text-xs text-slate-500 hover:text-white underline"
                >
                  Switch to Manual Form
                </button>
                <button
                  onClick={handleSmartAnalyze}
                  disabled={isAnalyzing || !smartInput.trim()}
                  className="flex items-center gap-2 bg-linkz-accent hover:bg-violet-600 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
                >
                  {isAnalyzing ? <Loader2 className="animate-spin w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                  {isAnalyzing ? 'Analyzing...' : 'Auto-Fill'}
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700/50">
                <div className="text-linkz-success text-lg font-bold">97.2%</div>
                <div className="text-xs text-slate-400">Survival Rate</div>
              </div>
              <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700/50">
                <div className="text-linkz-neon text-lg font-bold">5-of-9</div>
                <div className="text-xs text-slate-400">Multi-Sig Gov</div>
              </div>
              <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700/50">
                <div className="text-white text-lg font-bold">4.5%</div>
                <div className="text-xs text-slate-400">Spending Cap</div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {analysis && (
              <div className="mb-6 p-4 bg-linkz-accent/10 border border-linkz-accent/30 rounded-lg flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-linkz-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-linkz-accent mb-1">AI Analysis Complete</h4>
                  <p className="text-xs text-slate-300 mb-2">{analysis.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.extractedEntities.map((tag, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-800 rounded text-[10px] text-slate-400 border border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Full Name</label>
                <input
                  required
                  type="text"
                  value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-md px-4 py-2 text-white focus:ring-1 focus:ring-linkz-neon outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Email Address</label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-md px-4 py-2 text-white focus:ring-1 focus:ring-linkz-neon outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Designation / Role</label>
              <select
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value as UserRole})}
                className="w-full bg-slate-900/80 border border-slate-600 rounded-md px-4 py-2 text-white focus:ring-1 focus:ring-linkz-neon outline-none appearance-none"
              >
                {Object.values(UserRole).map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Core Intention</label>
              <input
                type="text"
                value={formData.intention}
                onChange={e => setFormData({...formData, intention: e.target.value})}
                className="w-full bg-slate-900/80 border border-slate-600 rounded-md px-4 py-2 text-white focus:ring-1 focus:ring-linkz-neon outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Internal Notes (Protocol Ledger)</label>
              <textarea
                rows={3}
                value={formData.notes}
                onChange={e => setFormData({...formData, notes: e.target.value})}
                className="w-full bg-slate-900/80 border border-slate-600 rounded-md px-4 py-2 text-white focus:ring-1 focus:ring-linkz-neon outline-none resize-none font-mono text-sm"
              />
            </div>

            <div className="flex items-center gap-3 pt-4">
               <button
                  type="button"
                  onClick={() => {
                    setAnalysis(null);
                    setMode('smart');
                  }}
                  className="px-6 py-3 rounded-lg border border-slate-600 text-slate-400 hover:text-white hover:border-slate-400 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-linkz-accent to-violet-700 hover:from-violet-500 hover:to-violet-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg shadow-violet-900/20 flex items-center justify-center gap-2 group transition-all"
                >
                  Initialize Protocol <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default IntakeForm;

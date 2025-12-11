import React from 'react';
import { ShieldCheck, Lock, FileCode, Check } from 'lucide-react';

const SecurityStatus: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
         <h3 className="text-white font-bold text-lg flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-linkz-accent" />
            Security & Governance
         </h3>
         <span className="bg-linkz-success/10 text-linkz-success text-[10px] px-2 py-1 rounded border border-linkz-success/20 font-mono">
           AUDIT_PASS
         </span>
      </div>

      <div className="space-y-3">
        {/* Status Item 1 */}
        <div className="flex items-start gap-3 p-3 bg-slate-800/30 rounded border border-slate-700/50">
          <div className="mt-1">
             <Lock className="w-4 h-4 text-linkz-neon" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-slate-200">5-of-9 Multi-Sig Active</h4>
            <p className="text-xs text-slate-500">Requires majority consensus for fund deployment from Tripartite Board.</p>
          </div>
        </div>

        {/* Status Item 2 */}
        <div className="flex items-start gap-3 p-3 bg-slate-800/30 rounded border border-slate-700/50">
          <div className="mt-1">
             <FileCode className="w-4 h-4 text-linkz-accent" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-slate-200">Smart Contract Locked</h4>
            <p className="text-xs text-slate-500">Logic validated. 4.5% spending cap enforcement hard-coded.</p>
          </div>
        </div>

        {/* Checklist */}
        <div className="pt-2 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
             <Check className="w-3 h-3 text-linkz-success" /> Regional CPI-U Linked
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
             <Check className="w-3 h-3 text-linkz-success" /> Immutable Ledger
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
             <Check className="w-3 h-3 text-linkz-success" /> Auto-Liquidity
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
             <Check className="w-3 h-3 text-linkz-success" /> Firestore Logged
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityStatus;

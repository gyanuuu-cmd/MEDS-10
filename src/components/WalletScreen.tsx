import { useState } from 'react';
import { Wallet, ShieldCheck, ArrowUpRight, Copy, CheckCircle, Smartphone, AlertCircle, RefreshCw, Clock, Truck, PackageOpen } from 'lucide-react';
import { User, Order, OrderStatus } from '../types';

interface WalletScreenProps {
  user: User;
  orders: Order[];
}

export default function WalletScreen({ user, orders }: WalletScreenProps) {
  const [balance, setBalance] = useState(12000.00); // Demo promotional medical credit balance
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState<string | null>(null);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('MEDS10-LAUNCH-PROMO');
    setCopiedCode('MEDS10-LAUNCH-PROMO');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handleCopyRef = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedRef(id);
    setTimeout(() => setCopiedRef(null), 200);
  };

  const handleSimulateRefill = () => {
    setBalance(prev => prev + 4000);
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'arrived':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle className="w-3 h-3 text-emerald-400" />
            <span>ARRIVED</span>
          </span>
        );
      case 'dispatched':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Truck className="w-3 h-3 text-cyan-400 animate-pulse" />
            <span>DISPATCHED</span>
          </span>
        );
      case 'preparing':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <RefreshCw className="w-3 h-3 text-amber-400 animate-spin" />
            <span>PREPARING</span>
          </span>
        );
      case 'confirmed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <PackageOpen className="w-3 h-3 text-indigo-400" />
            <span>CONFIRMED</span>
          </span>
        );
      case 'placed':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Clock className="w-3 h-3 text-blue-400" />
            <span>PLACED</span>
          </span>
        );
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-2 px-2 space-y-8">
      
      {/* Upper Grid Layout: Balance & Coupons */}
      <div className="grid md:grid-cols-2 gap-8 items-start">
        
        {/* Wallet Credit Card Module */}
        <div className="p-6 bg-gradient-to-br from-slate-900 to-indigo-950 border border-indigo-505/20 rounded-3xl relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#818cf8_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          <div className="flex justify-between items-start relative z-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Wallet className="w-4 h-4" />
              </div>
              <span className="text-xs font-mono text-indigo-300 font-bold uppercase tracking-wider">Clinical Wallet Credit</span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 font-semibold uppercase tracking-widest bg-emerald-500/5 px-2 py-0.5 border border-emerald-500/10 rounded-full">Secure Tr-10</span>
          </div>

          <div className="mt-6 relative z-10">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Available Credit (INR)</span>
            <div className="text-4xl font-mono font-black text-white mt-1 filter drop-shadow">
              ₹{balance.toFixed(2)}
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-800/80 flex items-center justify-between relative z-10 gap-4">
            <button
              onClick={handleSimulateRefill}
              className="px-4 py-2 bg-indigo-500 hover:bg-indigo-400 text-slate-950 text-xs font-bold rounded-xl transition-all active:scale-95 cursor-pointer shadow flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Simulate +₹4000 Refill</span>
            </button>
            <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>HIPAA Compliant</span>
            </div>
          </div>
        </div>

        {/* Promo Code Copy-Card */}
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-4">
          <div>
            <span className="text-xs font-mono uppercase text-emerald-400 tracking-wider font-bold block">First Order Assistance Benefits</span>
            <h3 className="text-lg font-bold text-white mt-0.5">Use Launch Codes</h3>
            <p className="text-xs text-slate-400 leading-relaxed mt-1">
              We provide dynamic launch codes for testing. Apply these inside your Express Cart checkout window to waive delivery fees or shave off prescription bills!
            </p>
          </div>

          <div className="space-y-3">
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex justify-between items-center">
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Get ₹800.00 off order</span>
                <span className="text-xs font-bold font-mono text-white text-transform:uppercase">Code: RAPID10</span>
              </div>
              <button
                onClick={() => handleCopyCoupon('RAPID10')}
                className={`px-3 py-1.5 border font-mono text-[10px] rounded-lg transition-all cursor-pointer font-bold ${
                  copiedCode === 'RAPID10'
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                    : 'border-slate-800 hover:border-emerald-500 text-slate-400 hover:text-emerald-400'
                }`}
              >
                {copiedCode === 'RAPID10' ? 'Copied✓' : 'Copy'}
              </button>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex justify-between items-center">
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Waive Express Delivery (₹280 saved)</span>
                <span className="text-xs font-bold font-mono text-white text-transform:uppercase">Code: FIRSTFREE</span>
              </div>
              <button
                onClick={() => handleCopyCoupon('FIRSTFREE')}
                className={`px-3 py-1.5 border font-mono text-[10px] rounded-lg transition-all cursor-pointer font-bold ${
                  copiedCode === 'FIRSTFREE'
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                    : 'border-slate-800 hover:border-emerald-500 text-slate-400 hover:text-emerald-400'
                }`}
              >
                {copiedCode === 'FIRSTFREE' ? 'Copied✓' : 'Copy'}
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Transaction & Order ledger database list */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <div className="flex items-center justify-between border-b border-slate-800/60 pb-4 mb-4">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Ledger History & Dispatch Records</h3>
            <span className="text-[10px] font-mono text-slate-500 uppercase mt-0.5 block">Audit log of your rapid medicine transactions</span>
          </div>
          <span className="text-xs font-mono bg-slate-950 border border-slate-800 px-3 py-1 rounded-xl text-slate-400 font-bold">
            {orders.length} Row{orders.length > 1 ? 's' : ''} Persisted
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-10 space-y-2">
            <div className="w-12 h-12 rounded-full bg-slate-950 flex items-center justify-center text-slate-600 mx-auto border border-slate-800">
              <Smartphone className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold text-slate-300">No dispatch orders submitted yet</h4>
            <p className="text-[11px] text-slate-500 max-w-xs mx-auto">Once you check out a clinical order and pay, your tracking logs and ledger items record and render here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 divide-y divide-slate-800">
              <thead>
                <tr className="text-slate-500 uppercase font-mono text-[10px] tracking-wider">
                  <th className="py-3 px-2">Order Reference</th>
                  <th className="py-3 px-2">Timestamp Date</th>
                  <th className="py-3 px-2">Delivery Target</th>
                  <th className="py-3 px-2">Payment Type</th>
                  <th className="py-3 px-2">Status</th>
                  <th className="py-3 px-2 text-right">Debit Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {orders.map(or => (
                  <tr key={or.id} className="hover:bg-slate-950/40 transition-colors">
                    <td className="py-3 px-2 font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                      <span>{or.id.slice(0, 8)}</span>
                      <button 
                        onClick={() => handleCopyRef(or.id)}
                        className="text-slate-600 hover:text-white transition-all cursor-pointer"
                        title="Copy Reference GUID"
                      >
                        {copiedRef === or.id ? <CheckCircle className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </td>
                    <td className="py-3 px-2 font-mono text-slate-400">{or.timestamp.split('T')[0]}</td>
                    <td className="py-3 px-2 text-slate-300 truncate max-w-[160px]">{or.address.split(',')[0]}</td>
                    <td className="py-3 px-2 uppercase font-mono text-[10px] font-bold">
                      {or.paymentMethod.type === 'card' ? '💳 CARD SECURE' : or.paymentMethod.type === 'upi' ? '⚡ UPI DEBIT' : '💵 CASH SETUP'}
                    </td>
                    <td className="py-3 px-2">
                       {getStatusBadge(or.status)}
                    </td>
                    <td className="py-3 px-2 text-right font-mono font-bold text-white">₹{or.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}

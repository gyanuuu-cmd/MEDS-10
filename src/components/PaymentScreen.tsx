import React, { useState } from 'react';
import { CreditCard, Check, ShieldCheck, AlertCircle, Copy, CheckCircle } from 'lucide-react';
import { PaymentMethod, CardDetails } from '../types';

interface PaymentScreenProps {
  finalTotal: number;
  onPaymentSuccess: (method: PaymentMethod) => void;
  onBack: () => void;
  userAddress: string;
}

export default function PaymentScreen({ finalTotal, onPaymentSuccess, onBack, userAddress }: PaymentScreenProps) {
  const [methodType, setMethodType] = useState<'card' | 'upi' | 'cod'>('card');
  const [copied, setCopied] = useState(false);
  const [cardDetails, setCardDetails] = useState<CardDetails>({
    number: '',
    holder: '',
    expiry: '',
    cvc: ''
  });
  const [upiId, setUpiId] = useState('user@okmeds');
  const [isFlipped, setIsFlipped] = useState(false); // Card back flip visual
  const [error, setError] = useState('');

  // Handle Formats
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ''); // Limit to numbers
    if (value.length > 16) value = value.slice(0, 16);
    
    // Split into chunks of 4
    const chunks = value.match(/.{1,4}/g);
    const formatted = chunks ? chunks.join(' ') : '';
    
    setCardDetails(prev => ({ ...prev, number: formatted }));
    setError('');
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);

    let formatted = value;
    if (value.length > 2) {
      formatted = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setCardDetails(prev => ({ ...prev, expiry: formatted }));
    setError('');
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 3);
    setCardDetails(prev => ({ ...prev, cvc: value }));
    setError('');
  };

  const handleHolderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardDetails(prev => ({ ...prev, holder: e.target.value.toUpperCase().slice(0, 26) }));
    setError('');
  };

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (methodType === 'card') {
      const cleanNum = cardDetails.number.replace(/\s/g, '');
      if (cleanNum.length !== 16) {
        setError('Please enter a valid 16-digit debit/credit card number.');
        return;
      }
      if (!cardDetails.holder) {
        setError('Card holder initials are required for verification.');
        return;
      }
      if (cardDetails.expiry.length !== 5) {
        setError('Please specify standard MM/YY expiration dates.');
        return;
      }
      if (cardDetails.cvc.length !== 3) {
        setError('Card security pin CVC (3-digits on back) must be provided.');
        return;
      }

      onPaymentSuccess({
        type: 'card',
        cardDetails: cardDetails
      });
    } else if (methodType === 'upi') {
      if (!upiId.includes('@')) {
        setError('Invalid UPI VPA handle. Correct format: name@bank');
        return;
      }
      onPaymentSuccess({
        type: 'upi',
        upiId: upiId
      });
    } else {
      onPaymentSuccess({
        type: 'cod'
      });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-4 px-2">
      <div className="grid md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Payment selection & Fields */}
        <div className="md:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono uppercase text-emerald-400 tracking-wider">Gateway Secure</span>
              <h2 className="text-xl font-bold text-white mt-0.5">Secure Your Dispatch</h2>
            </div>
            <button 
              onClick={onBack}
              className="px-3.5 py-1.5 border border-slate-800 text-slate-400 hover:text-white rounded-xl text-xs transition-all cursor-pointer hover:bg-slate-900"
            >
              Modify Cart
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => { setMethodType('card'); setError(''); }}
              className={`p-3.5 rounded-2xl border text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                methodType === 'card' 
                  ? 'border-emerald-500 bg-emerald-500/5 text-emerald-400' 
                  : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:bg-slate-900'
              }`}
            >
              <CreditCard className="w-5 h-5" />
              <span className="text-[11px] font-semibold font-mono tracking-wide">Card Pay</span>
            </button>

            <button
              onClick={() => { setMethodType('upi'); setError(''); }}
              className={`p-3.5 rounded-2xl border text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                methodType === 'upi' 
                  ? 'border-emerald-500 bg-emerald-500/5 text-emerald-400' 
                  : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:bg-slate-900'
              }`}
            >
              <div className="w-5 h-5 rounded bg-emerald-500/10 flex items-center justify-center text-[10px] font-mono font-black border border-emerald-500/20">⚡</div>
              <span className="text-[11px] font-semibold font-mono tracking-wide">UPI Auto</span>
            </button>

            <button
              onClick={() => { setMethodType('cod'); setError(''); }}
              className={`p-3.5 rounded-2xl border text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                methodType === 'cod' 
                  ? 'border-emerald-500 bg-emerald-500/5 text-emerald-400' 
                  : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:bg-slate-900'
              }`}
            >
              <div className="w-5 h-5 rounded bg-amber-500/10 flex items-center justify-center text-[10px] font-mono font-black border border-amber-500/20">💵</div>
              <span className="text-[11px] font-semibold font-mono tracking-wide">Cash COD</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 bg-slate-900 border border-slate-800/80 rounded-2xl space-y-4">
            {error && (
              <div className="p-3 bg-red-950/40 border border-red-500/30 text-red-200 rounded-xl text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {methodType === 'card' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Debit/Credit Card Number</label>
                  <input
                    type="text"
                    required
                    placeholder="4111 2222 3333 4444"
                    value={cardDetails.number}
                    onChange={handleCardNumberChange}
                    onFocus={() => setIsFlipped(false)}
                    className="w-full bg-slate-950 border border-slate-800 text-sm text-white px-3.5 py-2.5 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-700 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Card Holder Name</label>
                  <input
                    type="text"
                    required
                    placeholder="MICHAEL G. SCOTT"
                    value={cardDetails.holder}
                    onChange={handleHolderChange}
                    onFocus={() => setIsFlipped(false)}
                    className="w-full bg-slate-950 border border-slate-800 text-sm text-white px-3.5 py-2.5 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-700 tracking-wide font-sans text-transform:uppercase"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Expiry Date</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      value={cardDetails.expiry}
                      onChange={handleExpiryChange}
                      onFocus={() => setIsFlipped(false)}
                      className="w-full bg-slate-950 border border-slate-800 text-sm text-white px-3.5 py-2.5 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-700 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Security Code (CVC)</label>
                    <input
                      type="password"
                      required
                      placeholder="•••"
                      value={cardDetails.cvc}
                      onChange={handleCvcChange}
                      onFocus={() => setIsFlipped(true)}
                      onBlur={() => setIsFlipped(false)}
                      className="w-full bg-slate-950 border border-slate-800 text-sm text-white px-3.5 py-2.5 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-700 font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {methodType === 'upi' && (
              <div className="space-y-4">
                <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex gap-4 items-center">
                  <div className="w-16 h-16 bg-white p-1 rounded-lg border border-slate-800 grid place-items-center select-none grow-0 shrink-0">
                    <svg className="w-14 h-14 text-slate-950" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M3 3h4v4H3zM17 3h4v4h-4zM3 17h4v4H3z" />
                      <path d="M10 3h4M10 7h2M3 10h4M10 10h1M13 10h4M10 14h4M17 10h4M21 14h-1M17 17h4v4h-4z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono font-semibold text-white">Dynamic Secured QR Engine</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">Scan instantly via Google Pay, Apple Pay, PhonePe, or BHIM UPI.</p>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">UPI Virtual Private Address (VPA)</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      placeholder="user@okmeds"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="grow bg-slate-950 border border-slate-800 text-sm text-white px-3.5 py-2.5 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-700 font-mono"
                    />
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="px-4 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 rounded-xl flex items-center justify-center gap-1.5 text-xs transition-all cursor-pointer font-mono font-medium"
                    >
                      {copied ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {methodType === 'cod' && (
              <div className="p-4 bg-slate-950 border border-slate-800/80 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-amber-400">
                  <span className="w-5 h-5 rounded-full bg-amber-500/10 border border-amber-500/35 flex items-center justify-center text-xs font-bold font-mono">!</span>
                  <h4 className="text-xs font-mono font-semibold">Cash On Delivery Protocol</h4>
                </div>
                <p className="text-[11px] text-slate-400 leading-normal">
                  Due to cold-chain pharmaceutical tracking regulatory requirements, we charge a <strong className="text-white">₹120 cash verification fee</strong> if you bypass secure instantaneous payments. Delivery agent will verify identity code on arrival.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl text-slate-950 bg-emerald-400 hover:bg-emerald-300 font-bold active:scale-98 transition-all text-xs cursor-pointer tracking-wider font-mono uppercase shadow-[0_0_20px_rgba(52,211,153,0.25)] flex items-center justify-center gap-2"
            >
              <span>Validate & Pay ₹{finalTotal.toFixed(2)} INR</span>
              <ShieldCheck className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Right Side: Virtual Interactive Bank Card Graphics */}
        <div className="md:col-span-5 sticky top-6">
          <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 space-y-6">
            <h3 className="text-xs font-mono uppercase text-slate-500 tracking-wider">Aesthetic Visual Card</h3>

            {/* Simulated credit card module */}
            <div className="w-full max-w-[320px] mx-auto h-[180px] hover:scale-103 transition-transform duration-500 [perspective:1000px]">
              <div 
                className="relative w-full h-full duration-700 [transform-style:preserve-3d]"
                style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
              >
                
                {/* Front side of Credit Card */}
                <div className="absolute inset-0 w-full h-full rounded-2xl p-5 bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-950 border border-emerald-500/20 text-white flex flex-col justify-between overflow-hidden shadow-xl [backface-visibility:hidden]">
                  {/* Subtle vector mesh on the card */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#2dd4bf_1px,transparent_1px)] [background-size:12px_12px]"></div>
                  
                  <div className="flex justify-between items-start relative z-10">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono tracking-widest text-emerald-400">MEDS10 EXPRESS</span>
                      <span className="text-[8px] font-mono tracking-widest text-slate-400">NFC DISPATCH CODENAME</span>
                    </div>
                    {/* Golden card chip */}
                    <div className="w-9 h-7 rounded bg-gradient-to-tr from-amber-200 via-yellow-400 to-amber-500 border border-amber-600/30"></div>
                  </div>

                  <div className="font-mono text-lg tracking-wider text-white filter drop-shadow relative z-10 my-1">
                    {cardDetails.number || '•••• •••• •••• ••••'}
                  </div>

                  <div className="flex justify-between items-end relative z-10">
                    <div className="flex flex-col">
                      <span className="text-[7px] font-mono text-teal-400 uppercase">Card Holder</span>
                      <span className="text-[10px] font-semibold tracking-wide font-sans truncate max-w-[170px]">
                        {cardDetails.holder || 'MICHAEL SCOTT'}
                      </span>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="flex flex-col">
                        <span className="text-[7px] font-mono text-teal-400 uppercase">Expiry</span>
                        <span className="text-[10px] font-mono font-semibold">{cardDetails.expiry || 'MM/YY'}</span>
                      </div>
                      <div className="w-8 h-8 flex items-center justify-center font-bold text-[10px] font-mono border border-slate-700 rounded bg-slate-900/80">
                        VISA
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back side of Credit Card */}
                <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-tr from-slate-950 via-slate-900 to-teal-950 border border-slate-800 text-white flex flex-col justify-between py-5 overflow-hidden shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  {/* Magnetic Strip */}
                  <div className="w-full h-9 bg-slate-950 border-y border-slate-800/60 mt-1"></div>
                  
                  {/* Signature Bar and CVV block */}
                  <div className="px-5 flex items-center justify-end gap-3">
                    <div className="w-[150px] h-7 bg-slate-800/80 rounded stripy-bg flex items-center justify-end px-2">
                      <span className="text-[8px] font-mono italic text-slate-400">Signature Not Required</span>
                    </div>
                    <div className="w-10 h-7 bg-white text-slate-950 rounded flex items-center justify-center font-mono font-bold text-xs select-none">
                      {cardDetails.cvc || '•••'}
                    </div>
                  </div>

                  {/* Anti-fraud disclaimer */}
                  <div className="px-5 text-[7px] font-mono text-slate-500 leading-none text-center">
                    Authorized only within verified 10-Minute Clinical Network systems. Fraudulent activity reported immediately. SECURE TR-10.
                  </div>
                </div>

              </div>
            </div>

            <div className="border-t border-slate-800/60 pt-4 space-y-3.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Recipient Code</span>
                <span className="text-slate-200 font-mono text-[11px] truncate max-w-[150px]">{userAddress.split(',')[0]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Cold Chain Packaging</span>
                <span className="text-emerald-400 font-bold">INCLUDED</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Express Delivery SLA</span>
                <span className="text-emerald-400 font-mono font-bold">10 MINUTES MAX</span>
              </div>
              <div className="flex justify-between border-t border-dashed border-slate-800 pt-3 text-sm">
                <span className="text-white font-bold">Total Bill</span>
                <span className="text-emerald-400 font-mono font-bold">₹{finalTotal.toFixed(2)} INR</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

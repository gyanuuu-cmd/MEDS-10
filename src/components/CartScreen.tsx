import { useState } from 'react';
import { ShoppingBag, Plus, Minus, Trash2, MapPin, Tag, ShieldCheck, FileSpreadsheet } from 'lucide-react';
import { CartItem } from '../types';

interface CartScreenProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToPayment: (discount: number, promo: string) => void;
  userAddress: string;
  onVerifyPrescription: (medicineId: string, medicineName: string) => void;
  approvedPrescriptions: Record<string, string>; // prescription code for medicineId
}

export default function CartScreen({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToPayment,
  userAddress,
  onVerifyPrescription,
  approvedPrescriptions
}: CartScreenProps) {
  const [promoInput, setPromoInput] = useState('');
  const [activeDiscount, setActiveDiscount] = useState(0); // overall numeric deduction
  const [couponApplied, setCouponApplied] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.medicine.price * item.quantity, 0);
  const tax = subtotal * 0.08; // 8% VAT
  const standardDelivery = subtotal > 0 ? 280 : 0;
  const deliveryFee = couponApplied === 'FIRSTFREE' ? 0 : standardDelivery;
  const discount = couponApplied === 'RAPID10' ? Math.min(800, subtotal) : activeDiscount;
  const total = Math.max(0, subtotal + tax + deliveryFee - discount);

  // Check if any cart item requires a prescription and is NOT approved yet
  const unapprovedPrescriptionItems = cart.filter(
    item => item.medicine.requiresPrescription && !approvedPrescriptions[item.medicine.id]
  );

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoInput.trim().toUpperCase();

    if (code === 'RAPID10') {
      if (subtotal < 800) {
        setPromoError('RAPID10 requires a minimum medical cart value of ₹800.00');
        return;
      }
      setCouponApplied('RAPID10');
      setPromoSuccess('Promo RAPID10 applied: ₹800.00 discount validated!');
    } else if (code === 'FIRSTFREE') {
      setCouponApplied('FIRSTFREE');
      setPromoSuccess('Promo FIRSTFREE applied: Express Delivery Fee waived (₹280 saved)!');
    } else {
      setPromoError('Calculated neural coupon code not found on the network.');
    }
    setPromoInput('');
  };

  const handleCheckout = () => {
    if (unapprovedPrescriptionItems.length > 0) {
      // Must verify the first unapproved item
      const itemToVerify = unapprovedPrescriptionItems[0].medicine;
      onVerifyPrescription(itemToVerify.id, itemToVerify.name);
      return;
    }
    onProceedToPayment(discount, couponApplied);
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl mx-auto p-8">
        <div className="w-16 h-16 rounded-full bg-slate-950 flex items-center justify-center text-slate-500 mx-auto mb-4 border border-slate-800">
          <ShoppingBag className="w-6 h-6 animate-pulse" />
        </div>
        <h3 className="text-lg font-bold text-white">Rapid Cart is Empty</h3>
        <p className="text-sm text-slate-400 mt-2 max-w-sm mx-auto">
          Explore the Meds10 catalog and add core pharmaceuticals, temperature-controlled vaccines, or diagnostic equipment to check out.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto py-2 px-2">
      <div className="grid md:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Cart Items List */}
        <div className="md:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span>Rapid Cart Contents</span>
              <span className="text-xs bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono px-2 py-0.5 rounded-full">
                {cart.length} Product{cart.length > 1 ? 's' : ''}
              </span>
            </h2>
          </div>

          <div className="space-y-3.5">
            {cart.map(item => {
              const needsRx = item.medicine.requiresPrescription;
              const hasRx = !!approvedPrescriptions[item.medicine.id];

              return (
                <div 
                  key={item.medicine.id}
                  className="p-4 bg-slate-900/60 border border-slate-800 hover:border-slate-800/80 rounded-2xl flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center transition-all"
                >
                  <div className="flex items-center gap-3.5">
                    {/* Visual box gradient fallback represent wrapper */}
                    <div className={`w-12 h-12 rounded-xl shrink-0 ${item.medicine.image} flex items-center justify-center text-white font-mono font-bold text-xs select-none shadow-md`}>
                      Rx
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white leading-tight">{item.medicine.name}</h4>
                      <div className="flex flex-wrap items-center gap-2 mt-0.5">
                        <span className="text-[10px] font-mono text-slate-400 font-semibold">{item.medicine.genericName}</span>
                        {needsRx && (
                          <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase font-bold tracking-wider ${
                            hasRx 
                              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' 
                              : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                          }`}>
                            {hasRx ? 'Rx Verified✓' : 'Rx Required'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quantity and Actions */}
                  <div className="flex items-center justify-between w-full sm:w-auto gap-4 self-stretch sm:self-auto border-t border-slate-800/40 sm:border-t-0 pt-3 sm:pt-0">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.medicine.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer transition-all active:scale-95 text-xs"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      
                      <span className="w-8 text-center text-xs text-white font-mono font-bold bg-slate-950/60 border border-slate-800/40 py-1.5 rounded-lg select-none">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => onUpdateQuantity(item.medicine.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer transition-all active:scale-95 text-xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-white">₹{(item.medicine.price * item.quantity).toFixed(2)}</span>
                      <button
                        onClick={() => onRemoveItem(item.medicine.id)}
                        className="w-8 h-8 rounded-lg text-slate-500 hover:text-red-400 bg-slate-950/40 hover:bg-red-500/10 border border-slate-800 hover:border-red-500/20 flex items-center justify-center transition-all cursor-pointer text-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Secure Prescription Quick approval helper */}
          {unapprovedPrescriptionItems.length > 0 && (
            <div className="p-4 bg-amber-950/20 border border-amber-500/25 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider block">Prescription verification is pending</span>
                <p className="text-xs text-slate-300">
                  Secure checkout requires rapid OCR approval for <strong className="text-white">{unapprovedPrescriptionItems[0].medicine.name}</strong>.
                </p>
              </div>
              <button
                onClick={() => onVerifyPrescription(unapprovedPrescriptionItems[0].medicine.id, unapprovedPrescriptionItems[0].medicine.name)}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:brightness-110 text-slate-950 text-xs font-extrabold rounded-xl shrink-0 cursor-pointer shadow transition-all active:scale-95 uppercase font-mono"
              >
                Scan Doctor prescription Paper Now
              </button>
            </div>
          )}
        </div>

        {/* Right column: Delivery coordinates details and billing checkout calculations */}
        <div className="md:col-span-5">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <div>
              <h3 className="text-xs font-mono uppercase text-slate-500 tracking-wider">Recipient Dispatch Station</h3>
              <div className="flex gap-2.5 items-start mt-2 p-3 bg-slate-950 rounded-xl border border-slate-800/80">
                <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <p className="text-xs text-slate-300 leading-normal font-sans break-words truncate max-w-[260px]">{userAddress}</p>
              </div>
            </div>

            {/* Promo Code parsing */}
            <div className="pt-4 border-t border-slate-800/60">
              <span className="text-[10px] font-mono uppercase text-slate-500 tracking-wider block mb-1.5">Apply Clinic Discount Coupon</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Try: RAPID10 or FIRSTFREE"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  className="grow bg-slate-950 border border-slate-800 text-xs text-white px-3 py-2 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-700 uppercase font-mono"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold hover:bg-emerald-500/20 text-xs rounded-xl cursor-pointer transition-all active:scale-95 font-mono"
                >
                  Verify
                </button>
              </div>

              {promoError && <p className="text-[11px] text-red-400 font-mono mt-1.5">{promoError}</p>}
              {promoSuccess && <p className="text-[11px] text-emerald-400 font-mono mt-1.5">{promoSuccess}</p>}
            </div>

            {/* Bill computation details */}
            <div className="pt-4 border-t border-slate-800/60 space-y-3.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Essential Subtotal</span>
                <span className="text-slate-200 font-mono">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">VAT / Clinical Taxes (8%)</span>
                <span className="text-slate-200 font-mono">₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Express Delivery SLA Guarantee</span>
                {deliveryFee === 0 && couponApplied === 'FIRSTFREE' ? (
                  <span className="text-emerald-400 font-mono text-transform:uppercase font-bold">WAIVED✓</span>
                ) : (
                  <span className="text-slate-200 font-mono">₹{deliveryFee.toFixed(2)}</span>
                )}
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-mono">
                  <span>Discount Applied ({couponApplied})</span>
                  <span>-₹{discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-dashed border-slate-805 pt-3.5 text-md font-bold">
                <span className="text-white">Total Amount</span>
                <span className="text-emerald-400 font-mono">₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-3 px-4 text-slate-950 font-bold bg-gradient-to-r from-emerald-500 to-teal-400 rounded-xl transition-all cursor-pointer hover:scale-101 active:scale-99 tracking-wider font-mono text-xs uppercase text-center shadow-[0_0_15px_rgba(52,211,153,0.3)] flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                {unapprovedPrescriptionItems.length > 0
                  ? 'Resolve Prescription Pending Verification'
                  : 'Proceed to Secured Payments'}
              </span>
            </button>

            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex gap-2 items-start">
              <FileSpreadsheet className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <p className="text-[10px] text-slate-500 leading-normal">
                By proceeding, you authorize Meds10 courier drones to coordinate delivery landing protocols at your registered address coordinates.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

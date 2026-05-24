import React, { useState } from 'react';
import { 
  Truck, Navigation, DollarSign, MapPin, User, Phone, 
  ShieldCheck, Check, Zap, Award, AlertCircle, ShoppingBag, 
  Clock, Map, Play, CheckCircle2, RefreshCw
} from 'lucide-react';
import { Order, OrderStatus, User as UserType } from '../types';

interface DeliveryPanelProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  currentUser: UserType;
  onLogout: () => void;
}

export default function DeliveryPanel({
  orders,
  onUpdateOrderStatus,
  currentUser,
  onLogout
}: DeliveryPanelProps) {
  const [activeDeliveryId, setActiveDeliveryId] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Available dispatches: orders that are 'placed', 'confirmed', or 'preparing'
  // and NOT completed (or active order can be selected)
  const availableOrders = orders.filter(
    o => o.status === 'placed' || o.status === 'confirmed' || o.status === 'preparing'
  );

  // Active delivery object
  const activeDelivery = orders.find(o => o.id === activeDeliveryId);

  // Completed courier delivery logs
  const completedOrders = orders.filter(o => o.status === 'arrived');

  // Daily earnings: ₹140 per parcel + cod collection totals
  const totalCompletedCount = completedOrders.length;
  const dispatchEarnings = totalCompletedCount * 280; 
  let codCollected = completedOrders
    .filter(o => o.paymentMethod.type === 'cod')
    .reduce((sum, o) => sum + o.total, 0);

  const triggerToast = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => setShowNotification(null), 3500);
  };

  const handleClaimOrder = (orderId: string) => {
    setActiveDeliveryId(orderId);
    onUpdateOrderStatus(orderId, 'preparing');
    triggerToast(`Order claimed successfully! Loading pharmaceutical cold-pack at the nearest hub.`);
  };

  const handleDepartFlight = (orderId: string) => {
    onUpdateOrderStatus(orderId, 'dispatched');
    triggerToast(`Drone Flight initiated! Dispatch GPS tracking is now live to the customer.`);
  };

  const handleCompleteDelivery = (orderId: string) => {
    onUpdateOrderStatus(orderId, 'arrived');
    setActiveDeliveryId(null);
    triggerToast(`Mission Accomplished! Handed over cold-chain drug bundle and verified diagnostic pin.`);
  };

  return (
    <div className="pt-2 pb-16 space-y-6 animate-fadeIn text-slate-100 max-w-5xl mx-auto">
      
      {/* Toast notifications */}
      {showNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-cyan-600 border border-cyan-400/50 shadow-[0_0_20px_rgba(34,211,238,0.4)] text-slate-950 text-xs font-bold font-mono py-3px py-3 px-5 rounded-2xl flex items-center gap-2 animate-bounce">
          <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
          <span>{showNotification}</span>
        </div>
      )}

      {/* Courier Identity header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 bg-slate-900 border border-slate-800 rounded-2xl gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 font-mono text-[10px] uppercase tracking-widest rounded-full font-bold">
              Dispatch Agent Terminal
            </span>
            <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-mono text-slate-500">COURIER_ACTIVE_10M_GRID</span>
          </div>
          <h1 className="text-xl font-extrabold text-white mt-1 flex items-center gap-2">
            <Truck className="w-5 h-5 text-cyan-400" />
            <span>Meds10 Field Dispatch Terminal</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5 leading-normal">
            Designated Rider: <strong className="text-slate-200">{currentUser.name}</strong> • Station Base: {currentUser.address}
          </p>
        </div>

        <button
          onClick={onLogout}
          className="py-2 px-4 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-red-500/20 text-slate-400 hover:text-red-400 font-bold font-sans rounded-xl text-xs cursor-pointer transition-all active:scale-95"
        >
          Sign Out Protocol
        </button>
      </div>

      {/* Metrics of the day */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">SHIFT EARNINGS (INR)</span>
          <div className="text-lg font-black font-mono text-emerald-400 mt-1">₹{dispatchEarnings.toFixed(2)}</div>
          <span className="text-[9px] font-mono text-slate-500 mt-0.5 block">₹280.00 standard premium per drop</span>
        </div>

        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">COD CASH IN HAND</span>
          <div className="text-lg font-black font-mono text-cyan-400 mt-1">₹{codCollected.toFixed(2)}</div>
          <span className="text-[9px] font-mono text-slate-500 mt-0.5 block">To be deposited at hub check-out</span>
        </div>

        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">COMPLETED DELIVERIES</span>
          <div className="text-lg font-black font-mono text-white mt-1">{totalCompletedCount} drops</div>
          <span className="text-[9px] font-mono text-emerald-400 mt-0.5 block">100% on-time SLA reputation score</span>
        </div>
      </div>

      {/* Main layout split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Active claimed delivery map & tasks (7/12 grid) */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Navigation className="w-4 h-4 text-cyan-400" />
            <span>Active Mission Flight console</span>
          </h2>

          {activeDelivery ? (
            <div className="p-5 bg-slate-900 border border-cyan-500/20 rounded-2xl space-y-5 shadow-[0_0_20px_rgba(6,182,212,0.05)]">
              
              {/* Mission header */}
              <div className="flex justify-between items-start border-b border-slate-800/80 pb-4">
                <div>
                  <span className="text-[10px] bg-cyan-400/10 text-cyan-400 font-mono font-bold px-2 py-0.5 rounded">
                    ACTIVE AIRWAY MISSION
                  </span>
                  <h3 className="text-sm font-extrabold text-white mt-1.5 font-mono">
                    ID: {activeDelivery.id}
                  </h3>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-500 font-mono block">MEDICINE EST. SLA TIME</span>
                  <span className="text-xs font-bold text-emerald-400 font-mono">10 Minutes (Standard)</span>
                </div>
              </div>

              {/* Delivery coordinates checklist */}
              <div className="space-y-3.5">
                <div className="flex items-start gap-3 text-xs">
                  <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 font-mono block text-[9px]">TARGET DROP POINT</span>
                    <strong className="text-white font-sans text-xs">{activeDelivery.address}</strong>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs">
                  <ShoppingBag className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 font-mono block text-[9px]">COMPLEMENTARY COMPOUNDS IN CARGO</span>
                    <div className="mt-1 space-y-1">
                      {activeDelivery.items.map((it, i) => (
                        <div key={i} className="text-xs font-mono text-slate-300">
                          {it.medicine.name} <strong className="text-cyan-400 font-sans font-bold">×{it.quantity}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <span className="text-slate-500 font-mono text-[9px] block">PAYMENT MODE SECURITY</span>
                    <strong className="text-white uppercase font-mono">{activeDelivery.paymentMethod.type} Collection</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 font-mono text-[9px] block">VALUE</span>
                    <strong className="text-emerald-400 font-mono font-bold text-xs">₹{activeDelivery.total}</strong>
                  </div>
                </div>
              </div>

              {/* Simulated Delivery Radar Map */}
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl relative overflow-hidden h-36 flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(34,211,238,0.06)_1px,transparent_1px)] [background-size:20px_20px]"></div>
                
                {/* Radar sweeping animation overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/0 via-cyan-400/5 to-cyan-400/0 transform rotate-45 origin-center animate-spin" style={{ animationDuration: '6s' }}></div>
                
                {/* Simulated route path pins */}
                <div className="relative z-10 w-full flex justify-between items-center px-6">
                  <div className="text-center font-mono">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-500 text-indigo-400 flex items-center justify-center text-xs mx-auto animate-pulse">
                      H
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-1.5">Hub Depot</span>
                  </div>

                  <div className="grow border-t-2 border-dashed border-cyan-500/30 animate-pulse relative">
                    <span className="absolute -top-2 left-1/2 transform -translate-x-1/2 text-cyan-400">
                      ✈
                    </span>
                  </div>

                  <div className="text-center font-mono">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500 text-emerald-400 flex items-center justify-center text-xs mx-auto animate-bounce">
                      P
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-1.5">Recipient Pin</span>
                  </div>
                </div>
              </div>

              {/* Active state controls */}
              <div className="pt-2">
                {activeDelivery.status === 'preparing' && (
                  <button
                    onClick={() => handleDepartFlight(activeDelivery.id)}
                    className="w-full py-3.5 bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 hover:brightness-110 font-bold text-xs tracking-wider font-mono rounded-xl cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-1.5 shadow"
                  >
                    <Play className="w-4 h-4 fill-slate-950" />
                    <span>LAUNCH AIR DRONE DEPARTURE</span>
                  </button>
                )}

                {activeDelivery.status === 'dispatched' && (
                  <button
                    onClick={() => handleCompleteDelivery(activeDelivery.id)}
                    className="w-full py-3.5 bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 hover:brightness-110 font-bold text-xs tracking-wider font-mono rounded-xl cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-1.5 shadow"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>VERIFY SECURE PIN & COMPLETE HANDOVER</span>
                  </button>
                )}

                {activeDelivery.status === 'arrived' && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center text-xs text-emerald-400 font-mono font-bold">
                    ✓ FLIGHT LOG COMPLETED IN 8.4 MINS SLA. EARNING CREDITED!
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="p-8 text-center bg-slate-900 border border-slate-800 rounded-2xl">
              <AlertCircle className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-xs text-slate-400 font-mono">You do not have any active clinical dispatches claimed currently.</p>
              <p className="text-[11px] text-slate-500 mt-1 max-w-sm mx-auto">Select any available medical parcel from the right panel to begin flight parameters orchestration.</p>
            </div>
          )}
        </div>

        {/* Right Column: Available orders ready for delivery (5/12 grid) */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span>Available Medical Dispatches ({availableOrders.length})</span>
          </h2>

          <div className="space-y-3.5 max-h-[480px] overflow-y-auto pr-1">
            {availableOrders.map(order => (
              <div 
                key={order.id}
                className="p-4 bg-slate-900 border border-slate-800 hover:border-cyan-500/30 rounded-xl space-y-3 transition-all"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <strong className="text-white font-mono text-sm block">{order.id}</strong>
                    <span className="text-[10px] text-slate-500 block">Recipient Address:</span>
                    <span className="text-xs text-slate-300 font-medium block truncate max-w-[180px]" title={order.address}>
                      {order.address}
                    </span>
                  </div>

                  <span className="text-xs font-bold text-emerald-400 font-mono">
                    ₹{order.total.toFixed(2)}
                  </span>
                </div>

                <div className="text-[10px] font-mono text-slate-500 flex justify-between items-center bg-slate-950 p-2 rounded-lg border border-slate-900">
                  <span>Items: {order.items.reduce((sum, it) => sum + it.quantity, 0)}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                    order.status === 'placed' ? 'bg-amber-500/10 text-amber-400' :
                    order.status === 'confirmed' ? 'bg-indigo-500/10 text-indigo-400' :
                    'bg-cyan-500/10 text-cyan-400'
                  }`}>{order.status.toUpperCase()}</span>
                </div>

                <button
                  onClick={() => handleClaimOrder(order.id)}
                  className="w-full py-2 bg-slate-950 hover:bg-cyan-400 text-slate-300 hover:text-slate-950 hover:font-bold border border-slate-800 hover:border-cyan-400 text-xs font-mono tracking-wider uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>CLAIM DISPATCH</span>
                  <Navigation className="w-3 h-3 text-cyan-400 fill-transparent shrink-0" />
                </button>
              </div>
            ))}

            {availableOrders.length === 0 && (
              <div className="p-8 text-center border border-dashed border-slate-800 rounded-2xl text-xs text-slate-500 font-mono">
                No medication dispatches needing transit assignment. Check back shortly.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { 
  Shield, Activity, TrendingUp, CheckCircle2, MapPin, 
  Search, Sliders, Filter, Clock, Eye, Check, AlertTriangle, 
  DollarSign, Map, Zap, RefreshCw, Send, Plus, Users, UserCheck
} from 'lucide-react';
import { Order, OrderStatus, User } from '../types';
import { PHARMACIES, PharmacyPartner } from '../data/pharmacies';

interface AdminPanelProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  currentUser: User;
  onLogout: () => void;
  onAddMockOrder?: () => void;
}

export default function AdminPanel({
  orders,
  onUpdateOrderStatus,
  currentUser,
  onLogout,
  onAddMockOrder
}: AdminPanelProps) {
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [pharmacySearch, setPharmacySearch] = useState('');
  const [orderFilter, setOrderFilter] = useState<string>('all');
  const [pharmaciesList, setPharmaciesList] = useState<PharmacyPartner[]>(PHARMACIES);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Stats
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalPlaced = orders.filter(o => o.status === 'placed').length;
  const totalDispatched = orders.filter(o => o.status === 'dispatched').length;
  const totalCompleted = orders.filter(o => o.status === 'arrived').length;

  // Filtered pharmacies
  const filteredPharmacies = pharmaciesList.filter(ph => {
    const zoneMatch = selectedZone === 'all' || ph.zone === selectedZone;
    const searchMatch = ph.name.toLowerCase().includes(pharmacySearch.toLowerCase()) ||
                        ph.city.toLowerCase().includes(pharmacySearch.toLowerCase()) ||
                        ph.state.toLowerCase().includes(pharmacySearch.toLowerCase()) ||
                        ph.chain.toLowerCase().includes(pharmacySearch.toLowerCase());
    return zoneMatch && searchMatch;
  });

  // Filtered orders
  const filteredOrders = orders.filter(o => {
    if (orderFilter === 'all') return true;
    return o.status === orderFilter;
  });

  const triggerToast = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => setShowNotification(null), 3000);
  };

  const handleDroneAdjustment = (phId: string, increment: boolean) => {
    setPharmaciesList(prev => 
      prev.map(ph => {
        if (ph.id === phId) {
          const newCount = Math.max(0, ph.activeDrones + (increment ? 1 : -1));
          return { ...ph, activeDrones: newCount };
        }
        return ph;
      })
    );
    triggerToast(`Adjusted active drone squadron count for station.`);
  };

  const handleToggleColdChain = (phId: string) => {
    setPharmaciesList(prev => 
      prev.map(ph => {
        if (ph.id === phId) {
          return { ...ph, isColdChainReady: !ph.isColdChainReady };
        }
        return ph;
      })
    );
    triggerToast(`Updated dry-ice pharmaceutical vaccine compliance configuration.`);
  };

  return (
    <div className="pt-2 pb-16 space-y-8 animate-fadeIn text-slate-100 max-w-7xl mx-auto">
      
      {/* Toast notification */}
      {showNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-indigo-505 bg-indigo-600 border border-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.4)] text-white text-xs font-bold font-mono py-3 px-5 rounded-2xl flex items-center gap-2 animate-bounce">
          <Zap className="w-4 h-4 text-amber-300 animate-pulse" />
          <span>{showNotification}</span>
        </div>
      )}

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 bg-slate-900 border border-slate-800 rounded-2xl gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 bg-indigo-500/10 border border-indigo-550 border-indigo-500/30 text-indigo-400 font-mono text-[10px] uppercase tracking-widest rounded-full font-bold">
              Command Center
            </span>
            <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-mono text-slate-500">ROOT@MEDS10.IN</span>
          </div>
          <h1 className="text-xl font-extrabold text-white mt-1 flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-400" />
            <span>National Logistics Directives & Hub Admin</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5 leading-normal">
            Operational Chief: <strong className="text-slate-200">{currentUser.name}</strong> • Node: {currentUser.address}
          </p>
        </div>

        <div className="flex gap-2.5">
          {onAddMockOrder && (
            <button
              onClick={() => {
                onAddMockOrder();
                triggerToast("Injected simulation order into the regional queue!");
              }}
              className="py-2.5 px-3.5 bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-bold font-sans rounded-xl text-xs cursor-pointer active:scale-95 transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Simulate Real Order</span>
            </button>
          )}

          <button
            onClick={onLogout}
            className="py-2.5 px-3.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-red-500/20 text-slate-400 hover:text-red-400 font-bold font-sans rounded-xl text-xs cursor-pointer transition-all active:scale-95"
          >
            Log Out Protocol
          </button>
        </div>
      </div>

      {/* Key performance stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Consolidated Revenue</span>
          <div className="text-xl font-bold font-mono text-emerald-400 mt-1">₹{totalRevenue.toFixed(2)}</div>
          <span className="text-[9px] font-mono text-emerald-500/70 mt-1 block">Live 100% Secure UPI & Cash</span>
        </div>

        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Pending Dispatches</span>
          <div className="text-xl font-bold font-mono text-amber-400 mt-1">{totalPlaced} orders</div>
          <span className="text-[9px] font-mono text-slate-400 mt-1 block">Awaiting Courier Claim</span>
        </div>

        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">In Transit (Air Drone)</span>
          <div className="text-xl font-bold font-mono text-cyan-400 mt-1">{totalDispatched} orders</div>
          <span className="text-[9px] font-mono text-cyan-500/70 mt-1 block">Real-time GPS coordinates active</span>
        </div>

        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Guaranteed Completed</span>
          <div className="text-xl font-bold font-mono text-white mt-1">{totalCompleted} deliveries</div>
          <span className="text-[9px] font-mono text-emerald-400 mt-1 block">Avg delivery: 8.4 Minutes SLA</span>
        </div>
      </div>

      {/* Section split: Orders on top, Pharmacies on bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Live Master Orders (8/12 grid) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-md font-bold tracking-wider font-mono uppercase text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Comprehensive Live Order Flow</span>
            </h2>

            {/* Selector tabs */}
            <div className="flex gap-1.5 bg-slate-950 p-1 border border-slate-800 rounded-xl">
              <button 
                onClick={() => setOrderFilter('all')} 
                className={`py-1 px-2 text-[10px] font-mono font-bold uppercase rounded-lg transition-all ${orderFilter === 'all' ? 'bg-indigo-500 text-white' : 'text-slate-500 hover:text-white'}`}
              >
                All ({orders.length})
              </button>
              <button 
                onClick={() => setOrderFilter('placed')} 
                className={`py-1 px-2 text-[10px] font-mono font-bold uppercase rounded-lg transition-all ${orderFilter === 'placed' ? 'bg-indigo-500 text-white' : 'text-slate-500 hover:text-white'}`}
              >
                Placed ({orders.filter(o => o.status === 'placed').length})
              </button>
              <button 
                onClick={() => setOrderFilter('preparing')} 
                className={`py-1 px-2 text-[10px] font-mono font-bold uppercase rounded-lg transition-all ${orderFilter === 'preparing' ? 'bg-indigo-500 text-white' : 'text-slate-500 hover:text-white'}`}
              >
                Prep ({orders.filter(o => o.status === 'preparing').length})
              </button>
              <button 
                onClick={() => setOrderFilter('dispatched')} 
                className={`py-1 px-2 text-[10px] font-mono font-bold uppercase rounded-lg transition-all ${orderFilter === 'dispatched' ? 'bg-indigo-500 text-white' : 'text-slate-500 hover:text-white'}`}
              >
                Transit ({orders.filter(o => o.status === 'dispatched').length})
              </button>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            {filteredOrders.length === 0 ? (
              <div className="p-8 text-center">
                <AlertTriangle className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                <p className="text-xs text-slate-500 font-mono">No medical orders currently match selected pipeline registry state.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-950/60 font-mono text-slate-400">
                      <th className="py-3 px-4">Order ID & Date</th>
                      <th className="py-3 px-4">Recipient Coordinates</th>
                      <th className="py-3 px-4">Prescription Item Counts</th>
                      <th className="py-3 px-4">Total Bill</th>
                      <th className="py-3 px-4">Logistics Status</th>
                      <th className="py-3 px-4 text-right">Advance Pipeline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredOrders.map(order => (
                      <tr key={order.id} className="hover:bg-slate-950/40 transition-colors">
                        <td className="py-4.5 px-4 font-mono">
                          <span className="text-white font-bold">{order.id}</span>
                          <span className="text-[10px] text-slate-500 block mt-0.5">{new Date(order.timestamp).toLocaleTimeString()}</span>
                        </td>
                        <td className="py-4.5 px-4 max-w-[180px]">
                          <span className="text-slate-300 font-medium block truncate" title={order.address}>{order.address}</span>
                          <span className="text-[10px] text-slate-500 font-mono uppercase truncate block mt-0.5">{order.paymentMethod.type.toUpperCase()} VERIFIED</span>
                        </td>
                        <td className="py-4.5 px-4">
                          <div className="space-y-1">
                            {order.items.map((it, idx) => (
                              <div key={idx} className="text-[11px] text-slate-300 flex items-center justify-between">
                                <span className="truncate max-w-[120px]">{it.medicine.name}</span>
                                <span className="text-slate-500 font-mono font-bold">×{it.quantity}</span>
                              </div>
                            ))}
                          </div>
                        </td>
                        <td className="py-4.5 px-4 font-mono text-emerald-400 font-bold">
                          ₹{order.total.toFixed(2)}
                        </td>
                        <td className="py-4.5 px-4">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider ${
                            order.status === 'placed' ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400' :
                            order.status === 'confirmed' ? 'bg-blue-500/10 border border-blue-500/20 text-blue-400' :
                            order.status === 'preparing' ? 'bg-purple-500/10 border border-purple-500/20 text-purple-400' :
                            order.status === 'dispatched' ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' :
                            'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {order.status === 'placed' && (
                              <button
                                onClick={() => {
                                  onUpdateOrderStatus(order.id, 'confirmed');
                                  triggerToast(`Confirmed order ${order.id}. Transitioning to pharmacist formulation.`);
                                }}
                                className="px-2 py-1.5 bg-indigo-500/10 hover:bg-indigo-500 text-indigo-400 hover:text-slate-950 border border-indigo-500/20 rounded-lg font-mono text-[10px] font-bold uppercase transition-all cursor-pointer"
                              >
                                CONFIRM DRUGS
                              </button>
                            )}
                            {order.status === 'confirmed' && (
                              <button
                                onClick={() => {
                                  onUpdateOrderStatus(order.id, 'preparing');
                                  triggerToast(`Preparing compounds for ${order.id}.`);
                                }}
                                className="px-2 py-1.5 bg-blue-500/10 hover:bg-blue-500 text-blue-400 hover:text-slate-950 border border-blue-500/20 rounded-lg font-mono text-[10px] font-bold uppercase transition-all cursor-pointer"
                              >
                                BOX UP
                              </button>
                            )}
                            {order.status === 'preparing' && (
                              <div className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                                <span className="animate-pulse text-amber-400">●</span>
                                <span>Awaiting Courier Dispatch</span>
                              </div>
                            )}
                            {order.status === 'dispatched' && (
                              <button
                                onClick={() => {
                                  onUpdateOrderStatus(order.id, 'arrived');
                                  triggerToast(`SLA Delivered successfully on order ${order.id}!`);
                                }}
                                className="px-2 py-1.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 border border-emerald-500/20 rounded-lg font-mono text-[10px] font-bold uppercase transition-all cursor-pointer"
                              >
                                COMPLETED✓
                              </button>
                            )}
                            {order.status === 'arrived' && (
                              <span className="text-[10px] font-mono text-emerald-500 flex items-center gap-1 font-bold">
                                <Check className="w-3.5 h-3.5" />
                                <span>DELIVERED (8M SLA)</span>
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Prescription Review (4/12 grid) */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-md font-bold tracking-wider font-mono uppercase text-white flex items-center gap-2">
            <Send className="w-4 h-4 text-emerald-400" />
            <span>Prescription Medical Audits</span>
          </h2>

          <div className="p-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl space-y-4">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">CLINICAL OCR ALERTS</span>
            
            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between items-start">
                <span className="px-2 py-0.5 bg-amber-500/15 text-amber-400 font-mono text-[9px] font-bold rounded">PENDING VERIFICATION</span>
                <span className="text-[9px] font-mono text-slate-500">2 Mins Ago</span>
              </div>
              <h3 className="text-xs font-bold text-white mt-1">D3-Ultra 60K Drops (Insulin Glargine Pen)</h3>
              <p className="text-[10px] text-slate-500 leading-normal">Uploaded digital slip matches patient coordinates. Admin manual override available.</p>
              
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => triggerToast("Pharmacist authorized medical slip manually. Audit approved.")}
                  className="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 border border-emerald-500/15 hover:border-emerald-500 rounded-lg text-[10px] font-mono font-bold cursor-pointer transition-all"
                >
                  APPROVE SPECIMEN
                </button>
                <button
                  onClick={() => triggerToast("Specimen rejected. System alerted patient to re-upload.")}
                  className="px-2.5 py-1 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/15 hover:border-red-500 rounded-lg text-[10px] font-mono font-bold cursor-pointer transition-all"
                >
                  REJECT
                </button>
              </div>
            </div>

            <div className="p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/10">
              <span className="text-[10px] font-mono text-indigo-400 font-bold block">🔒 SECURE DRUG LOG COMPLIANCE</span>
              <p className="text-[10px] text-slate-400 leading-normal mt-1">
                All prescription-level products (Atorvastatin, Budesonide, etc.) undergo rigorous double-encrypted signature validation prior to drone flight release in compliance with Drug Control of India guidelines.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Comprehensive India Region Pharmacy Network section */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-6">
        
        {/* Network Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800/80 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-md text-[9px] font-mono font-bold uppercase tracking-wider">
              <Map className="w-3 h-3" /> Live India Grid Status
            </div>
            <h2 className="text-lg font-black text-white mt-1">
              Active Regional Pharmacy Partners (Pan-India Connected)
            </h2>
            <p className="text-xs text-slate-400">
              Sensing and managing 30+ physical high-scale clinical warehouses across major states in India.
            </p>
          </div>

          {/* Filtering network bar */}
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
              <input
                type="text"
                placeholder="Search city, brand, state..."
                value={pharmacySearch}
                onChange={(e) => setPharmacySearch(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs text-white pl-8 pr-3 py-2 rounded-xl focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-700 w-44"
              />
            </div>

            <select
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300 py-2 px-3 focus:outline-none focus:border-indigo-550"
            >
              <option value="all">All Zones</option>
              <option value="North">North India</option>
              <option value="South">South India</option>
              <option value="East">East India</option>
              <option value="West">West India</option>
              <option value="Central">Central India</option>
            </select>
          </div>
        </div>

        {/* Pharmacy Partner Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPharmacies.map(ph => (
            <div 
              key={ph.id} 
              className={`p-4 bg-slate-950 rounded-2xl border transition-all ${
                ph.isColdChainReady ? 'border-sky-500/20 hover:border-sky-500/40' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                    ph.chain === 'Apollo' ? 'bg-emerald-500/10 text-emerald-400' :
                    ph.chain === 'MedPlus' ? 'bg-indigo-500/10 text-indigo-400' :
                    ph.chain === 'Wellness Forever' ? 'bg-purple-500/10 text-purple-400' :
                    'bg-amber-500/10 text-amber-400'
                  }`}>
                    {ph.chain} Chain
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 ml-2">{ph.zone} Zone</span>
                </div>

                <span className="text-[10px] text-indigo-400 font-mono font-bold bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/15">
                  ID: {ph.id.toUpperCase()}
                </span>
              </div>

              <h3 className="text-xs font-bold text-white mt-2.5 truncate" title={ph.name}>{ph.name}</h3>
              
              <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="truncate">{ph.address}</span>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-900 grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-400">
                <div>
                  <span className="text-slate-500 block">CONNECTED COURIERS</span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-normal font-extrabold text-white">{ph.activeDrones} Active</span>
                    <div className="flex gap-0.5">
                      <button 
                        onClick={() => handleDroneAdjustment(ph.id, false)}
                        className="w-4 h-4 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded flex items-center justify-center cursor-pointer text-[10px]"
                      >-</button>
                      <button 
                        onClick={() => handleDroneAdjustment(ph.id, true)}
                        className="w-4 h-4 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded flex items-center justify-center cursor-pointer text-[10px]"
                      >+</button>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-slate-500 block">COLD-CHAIN COMPLIANCE</span>
                  <button 
                    onClick={() => handleToggleColdChain(ph.id)}
                    className={`mt-1 text-[9px] font-bold px-1.5 py-0.5 rounded transition-all cursor-pointer ${
                      ph.isColdChainReady 
                        ? 'bg-sky-500/15 border border-sky-500/30 text-sky-400' 
                        : 'bg-slate-900 border border-slate-800 text-slate-500'
                    }`}
                  >
                    {ph.isColdChainReady ? 'DRY-ICE READY✓' : 'UPGRADE HUB'}
                  </button>
                </div>
              </div>

              <div className="mt-2 text-[9px] font-mono text-slate-500 flex justify-between">
                <span>Contact: {ph.contact}</span>
                <span className="text-emerald-400 font-bold">Safety rating: {ph.safetyRating}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic prompt */}
        {filteredPharmacies.length === 0 && (
          <div className="p-8 text-center border border-dashed border-slate-800 rounded-2xl">
            <p className="text-xs text-slate-500 font-mono">No active India Pharmacy partners found matching your search. Try typing "Apollo", "Mumbai" or "Koramangala".</p>
          </div>
        )}
      </div>

    </div>
  );
}

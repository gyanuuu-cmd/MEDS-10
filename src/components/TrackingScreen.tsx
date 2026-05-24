import React, { useState, useEffect } from 'react';
import { Compass, Battery, Play, MapPin, CheckCircle, Navigation2, MessageSquare, CloudLightning, Shield } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface TrackingScreenProps {
  order: Order;
  onNewOrder: () => void;
  userPhone: string;
}

export default function TrackingScreen({ order, onNewOrder, userPhone }: TrackingScreenProps) {
  const [secondsRemaining, setSecondsRemaining] = useState(600); // 10 minutes count down
  const [status, setStatus] = useState<OrderStatus>('placed');
  const [courierPosition, setCourierPosition] = useState({ x: 15, y: 75 }); // starts near Pharmacist Hub
  const [cabinTemp, setCabinTemp] = useState(3.4); // Cold chain temperature
  const [airspeed, setAirspeed] = useState(0); // MPH
  const [battery, setBattery] = useState(100); // battery percentage
  const [chatLogs, setChatLogs] = useState<{ id: string; sender: 'system' | 'courier'; text: string; time: string }[]>([
    { id: 'l1', sender: 'system', text: 'Secure transaction parsed. Order placed in queue.', time: 'Just now' }
  ]);
  const [showMessageInput, setShowMessageInput] = useState(false);
  const [userMsg, setUserMsg] = useState('');

  // 1. Countdown logic
  useEffect(() => {
    if (secondsRemaining <= 0) return;
    const interval = setInterval(() => {
      setSecondsRemaining(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsRemaining]);

  // Format time
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // 2. State transition simulation & Path movement
  useEffect(() => {
    // Stage 1: Placed -> Preparing (after 6 seconds)
    const prepTimer = setTimeout(() => {
      setStatus('preparing');
      setAirspeed(0);
      setChatLogs(prev => [
        ...prev,
        { id: 'l2', sender: 'system', text: 'Certified Pharmacist matching prescription tags and sealing cold-chain pack.', time: '09:54' }
      ]);
    }, 6000);

    // Stage 2: Dispatched (after 14 seconds)
    const dispatchTimer = setTimeout(() => {
      setStatus('dispatched');
      setAirspeed(45);
      setChatLogs(prev => [
        ...prev,
        { id: 'l3', sender: 'courier', text: 'Rapid-Drone MedVanguard #D7 launched. Calibrated speed to 45 mph. Winds calm.', time: '09:46' }
      ]);
    }, 14000);

    // Stage 3: Arrived (after 45 seconds or when timer reaches 0, but for quick demo tracking, let's make it fully arrive around 45s so the tester sees the happy result!)
    const arrivalTimer = setTimeout(() => {
      setStatus('arrived');
      setCourierPosition({ x: 82, y: 22 }); // arrived at home coordinates
      setAirspeed(0);
      setBattery(84);
      setChatLogs(prev => [
        ...prev,
        { id: 'l4', sender: 'courier', text: 'Safe touchdown executed at coordinate portal pad. Cold-chain pack released in drop-station. Thank you for using Meds10!', time: '09:15' }
      ]);
    }, 45000);

    return () => {
      clearTimeout(prepTimer);
      clearTimeout(dispatchTimer);
      clearTimeout(arrivalTimer);
    };
  }, []);

  // 3. Position movement animation loop (only while dispatched)
  useEffect(() => {
    if (status !== 'dispatched') return;
    const movementInterval = setInterval(() => {
      setCourierPosition(prev => {
        // Target is home coordinate roughly at { x: 82, y: 22 }
        const dx = 82 - prev.x;
        const dy = 22 - prev.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 2) {
          clearInterval(movementInterval);
          return { x: 82, y: 22 };
        }

        // Move slightly closer
        const speed = 0.8;
        return {
          x: prev.x + (dx / dist) * speed,
          y: prev.y + (dy / dist) * speed
        };
      });

      // Fluctuate battery, speed and cabin temp slightly for high realism
      setBattery(prev => Math.max(84, prev - 0.2));
      setCabinTemp(prev => {
        const delta = (Math.random() - 0.5) * 0.1;
        return parseFloat(Math.min(4.0, Math.max(2.8, prev + delta)).toFixed(1));
      });
      setAirspeed(prev => Math.max(38, Math.min(52, prev + Math.floor((Math.random() - 0.5) * 4))));

    }, 300);

    return () => clearInterval(movementInterval);
  }, [status]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userMsg.trim()) return;
    setChatLogs(prev => [
      ...prev,
      { id: 'u' + Date.now(), sender: 'system', text: `Recipient message: "${userMsg}"`, time: formatTime(secondsRemaining) }
    ]);
    setUserMsg('');
    
    // Simulate smart quick reply from drone dispatch
    setTimeout(() => {
      setChatLogs(prev => [
        ...prev,
        { id: 'drr' + Date.now(), sender: 'courier', text: 'Understood. Navigating coordinates accordingly.', time: formatTime(Math.max(0, secondsRemaining - 3)) }
      ]);
    }, 1500);
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-2 px-2">
      <div className="grid md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Advanced Cyber Tracking Map & Visual Telemetry */}
        <div className="md:col-span-8 space-y-6">
          
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden relative shadow-2xl">
            {/* Map Header */}
            <div className="p-4 bg-slate-950 border-b border-slate-800/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-400 animate-spin-slow" />
                <span className="text-xs font-mono font-bold text-white tracking-widest uppercase">MEDS-RADAR GRID SYSTEM v4.1</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 font-mono text-[10px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                LIVE SIMULATION FEED
              </div>
            </div>

            {/* Simulated Vector Grid Path-Finding Map */}
            <div className="h-[320px] bg-slate-950 relative overflow-hidden select-none">
              
              {/* Matrix line grids */}
              <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:24px_24px]"></div>
              
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Visual Dotted path layout */}
                <path 
                  d="M 15 240 Q 40 180, 50 120 T 70 80 T 150 70 T 260 90 T 380 90 T 480 70 T 520 60 T 590 70 T 640 60" 
                  fill="none" 
                  stroke="#334155" 
                  strokeWidth="2" 
                  strokeDasharray="6,4" 
                />
                
                {/* Active courier line path segment */}
                <line 
                  x1="15%" 
                  y1="75%" 
                  x2="82%" 
                  y2="22%" 
                  stroke="#10b981" 
                  strokeWidth="1.5" 
                  strokeOpacity="0.35" 
                  strokeDasharray="4,6"
                />

                {/* Real-time calculated live trajectory connector */}
                {status === 'dispatched' && (
                  <path
                    d={`M 15 240 L ${(courierPosition.x / 100) * 640} ${(courierPosition.y / 100) * 320}`}
                    fill="none"
                    stroke="#059669"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="5 3"
                    className="opacity-40 animate-pulse"
                  />
                )}
              </svg>

              {/* Grid Obstacles (Simulated blocks/parks for game atmosphere) */}
              <div className="absolute left-[30%] top-[40%] text-[9px] font-mono text-slate-700 pointer-events-none p-1.5 border border-slate-800/40 rounded bg-slate-950/80">
                🏥 Scranton Clinic
              </div>
              <div className="absolute left-[65%] top-[65%] text-[9px] font-mono text-slate-700 pointer-events-none p-1.5 border border-slate-800/40 rounded bg-slate-950/80">
                🌳 Central Park Woods
              </div>
              <div className="absolute left-[50%] top-[15%] text-[9px] font-mono text-slate-700 pointer-events-none p-1.5 border border-slate-800/40 rounded bg-slate-950/80">
                ⚡ Drone Flyway West
              </div>

              {/* Pharmacist Dispatch Hub Hub Marker */}
              <div className="absolute left-[15%] top-[75%] -translate-x-1/2 -translate-y-1/2 group z-20">
                <div className="absolute inset-0 rounded-full h-10 w-10 bg-emerald-500/20 -translate-x-3 -translate-y-3 animate-ping"></div>
                <div className="w-4.5 h-4.5 rounded-full bg-slate-900 border-2 border-emerald-400 flex items-center justify-center text-[9px] font-bold text-emerald-400 shadow-lg">
                  H
                </div>
                <div className="absolute top-5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8px] font-mono px-1 py-0.5 rounded">
                  HUB #12
                </div>
              </div>

              {/* Client Delivery Coordinates Pin */}
              <div className="absolute left-[82%] top-[22%] -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="absolute inset-0 rounded-full h-12 w-12 bg-teal-400/20 -translate-x-4 -translate-y-4 animate-pulse"></div>
                <MapPin className="w-7 h-7 text-indigo-400 filter drop-shadow animate-bounce" />
                <div className="absolute top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-indigo-505/10 border border-indigo-500/20 text-indigo-400 text-[8px] font-mono px-1 py-0.5 rounded">
                  PORTAL ADDRESS
                </div>
              </div>

              {/* Dynamic Animated Courier (Drone/Bike Vector) */}
              <div 
                className="absolute transition-all duration-300 z-30"
                style={{ left: `${courierPosition.x}%`, top: `${courierPosition.y}%` }}
              >
                <div className="relative -translate-x-1/2 -translate-y-1/2 bg-slate-950 border-2 border-emerald-400 text-white rounded-full p-2.5 shadow-lg flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping"></div>
                  <Navigation2 className="w-4.5 h-4.5 text-emerald-400 rotate-45 transform" />
                </div>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-emerald-400 text-slate-950 font-bold font-mono text-[8px] px-1 py-0.5 rounded shadow">
                  MEDVANG-{status === 'dispatched' ? airspeed : '0'}MPH
                </div>
              </div>

            </div>

            {/* Quick Metrics Overlay */}
            <div className="grid grid-cols-3 divide-x divide-slate-800 bg-slate-950 p-4 border-t border-slate-800/60 text-center">
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-500 block">Flight Speed</span>
                <span className="text-md font-bold text-white font-mono mt-0.5 inline-flex items-center gap-1">
                  <span>{airspeed}</span>
                  <span className="text-slate-400 text-[10px] font-normal font-sans">mph</span>
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-500 block">Active Temperature</span>
                <span className="text-md font-bold text-emerald-400 font-mono mt-0.5 inline-flex items-center gap-1">
                  <span>{cabinTemp}</span>
                  <span className="text-[10px] font-normal font-sans text-slate-400">°C</span>
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-500 block">System Battery</span>
                <span className="text-md font-bold text-white font-mono mt-0.5 inline-flex items-center gap-1">
                  <span>{Math.round(battery)}</span>
                  <span className="text-slate-400 text-[10px] font-normal">%</span>
                </span>
              </div>
            </div>
          </div>

          {/* Stepper tracking progress detail */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-xs font-mono uppercase text-slate-500 tracking-wider mb-4">Express Courier Milestone Tracker</h3>
            
            <div className="grid grid-cols-4 gap-2 relative">
              <div className="absolute top-3.5 left-4 right-4 h-0.5 bg-slate-800 z-0"></div>

              {/* Milestone Placed */}
              <div className="flex flex-col items-center text-center relative z-10">
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono font-bold text-[11px] ${
                  status !== 'placed' 
                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                    : 'bg-emerald-400 border-emerald-400 text-slate-950 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                }`}>
                  1
                </div>
                <span className="text-[11px] font-bold text-white mt-1.5 font-sans leading-none">Placed</span>
                <span className="text-[9px] text-slate-500 mt-0.5">Verified</span>
              </div>

              {/* Milestone Preparing */}
              <div className="flex flex-col items-center text-center relative z-10">
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono font-bold text-[11px] ${
                  status === 'prepared' || status === 'dispatched' || status === 'arrived'
                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                    : status === 'preparing'
                    ? 'bg-emerald-400 border-emerald-400 text-slate-950 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                    : 'bg-slate-900 border-slate-800 text-slate-500'
                }`}>
                  2
                </div>
                <span className={`text-[11px] font-bold mt-1.5 font-sans leading-none ${status === 'preparing' ? 'text-white' : 'text-slate-400'}`}>Preparing</span>
                <span className="text-[9px] text-slate-500 mt-0.5">Pharmacist Sealing</span>
              </div>

              {/* Milestone Dispatched */}
              <div className="flex flex-col items-center text-center relative z-10">
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono font-bold text-[11px] ${
                  status === 'arrived'
                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                    : status === 'dispatched'
                    ? 'bg-emerald-400 border-emerald-400 text-slate-950 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                    : 'bg-slate-900 border-slate-800 text-slate-500'
                }`}>
                  3
                </div>
                <span className={`text-[11px] font-bold mt-1.5 font-sans leading-none ${status === 'dispatched' ? 'text-white' : 'text-slate-400'}`}>Transit</span>
                <span className="text-[9px] text-slate-500 mt-0.5">Rapid Drone D7</span>
              </div>

              {/* Milestone Arrived */}
              <div className="flex flex-col items-center text-center relative z-10">
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono font-bold text-[11px] ${
                  status === 'arrived'
                    ? 'bg-emerald-400 border-emerald-400 text-slate-950 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                    : 'bg-slate-900 border-slate-800 text-slate-500'
                }`}>
                  4
                </div>
                <span className={`text-[11px] font-bold mt-1.5 font-sans leading-none ${status === 'arrived' ? 'text-white' : 'text-slate-400'}`}>Arrived</span>
                <span className="text-[9px] text-slate-500 mt-0.5">10-Min Target Matched</span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Giant Countdown Timer & Chat logs */}
        <div className="md:col-span-4 space-y-6">
          
          {/* Big countdown Dial panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center shadow-lg relative overflow-hidden">
            <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-3 animate-pulse">
              <Compass className="w-6 h-6 shrink-0" />
            </div>
            
            <span className="text-xs font-mono uppercase text-slate-500 tracking-wider">Estimated Delivery ETA</span>
            <div className="text-5xl font-mono font-black text-white mt-1.5 tracking-tighter filter drop-shadow">
              {status === 'arrived' ? '00:00' : formatTime(secondsRemaining)}
            </div>

            {status === 'arrived' ? (
              <div className="mt-3.5 inline-flex items-center gap-1 px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-bold uppercase tracking-wide">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Medicine Handover Perfect</span>
              </div>
            ) : (
              <div className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] text-slate-400 font-mono">
                <span>Current Air Corridor:</span>
                <span className="text-emerald-400 font-bold">OPTIMIZED</span>
              </div>
            )}

            {status === 'arrived' && (
              <button
                onClick={onNewOrder}
                className="mt-6 w-full py-2 px-4 rounded-xl text-xs font-mono font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-all cursor-pointer shadow-[0_0_15px_rgba(52,211,153,0.25)]"
              >
                Launch New Medicine Request
              </button>
            )}
          </div>

          {/* Rapid Live Communication Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex flex-col h-[280px]">
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 mb-3 shrink-0">
              <div className="flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono text-white font-bold">DISPATCH MESSAGES</span>
              </div>
              <span className="text-[10px] font-mono text-slate-500">USER PHONE: {userPhone.slice(-4)}</span>
            </div>

            {/* Chat Body container */}
            <div className="grow overflow-y-auto space-y-3.5 pr-1 mb-3 scrollbar-thin">
              {chatLogs.map(log => (
                <div key={log.id} className="text-xs">
                  <div className="flex justify-between items-center opacity-50 mb-0.5">
                    <span className={`text-[9px] font-mono font-bold uppercase tracking-wider ${log.sender === 'courier' ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {log.sender === 'courier' ? '🏍️ Drone Vanguard' : '⚙️ Automated System'}
                    </span>
                    <span className="text-[9px] font-mono">{log.time}</span>
                  </div>
                  <div className="p-2.5 bg-slate-950 border border-slate-800/80 rounded-xl rounded-tl-none font-mono text-slate-300 leading-normal">
                    {log.text}
                  </div>
                </div>
              ))}
            </div>

            {/* User message trigger */}
            {!showMessageInput ? (
              <button
                onClick={() => setShowMessageInput(true)}
                className="w-full py-2 bg-slate-950 text-slate-400 hover:text-white border border-slate-800 rounded-xl text-[11px] font-mono transition-all cursor-pointer"
              >
                + Leave Message for Courier Node
              </button>
            ) : (
              <form onSubmit={handleSendMessage} className="flex gap-1.5 shrink-0">
                <input
                  type="text"
                  placeholder="Gate code is 9845..."
                  value={userMsg}
                  onChange={(e) => setUserMsg(e.target.value)}
                  className="grow bg-slate-950 border border-slate-800 text-xs text-white px-3 py-2 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-700"
                />
                <button
                  type="submit"
                  className="px-3 bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs hover:bg-emerald-300 transition-all cursor-pointer font-mono"
                >
                  Send
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

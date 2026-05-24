import React, { useState, useRef } from 'react';
import { Upload, X, Check, Brain, ShieldAlert, Cpu } from 'lucide-react';

interface PrescriptionUploadModalProps {
  onClose: () => void;
  onApprove: (prescriptionId: string) => void;
  medicineName: string;
}

export default function PrescriptionUploadModal({ onClose, onApprove, medicineName }: PrescriptionUploadModalProps) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'scanning' | 'approved' | 'failed'>('idle');
  const [scanProgress, setScanProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      startScanningProcess(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      startScanningProcess(e.target.files[0]);
    }
  };

  const startScanningProcess = (uploadedFile: File) => {
    setFile(uploadedFile);
    setStatus('scanning');
    setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setStatus('approved');
          }, 600);
          return 100;
        }
        return prev + 8;
      });
    }, 150);
  };

  const handleInstantSimulate = () => {
    setStatus('scanning');
    setScanProgress(0);
    setFile(new File([''], "rx_digital_doc.jpg", { type: 'image/jpeg' }));

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setStatus('approved');
          }, 600);
          return 100;
        }
        return prev + 6;
      });
    }, 120);
  };

  const handleConfirm = () => {
    const rxCode = 'RX-' + Math.floor(100000 + Math.random() * 900000);
    onApprove(rxCode);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
        
        {/* Header background subtle highlight */}
        <div className="absolute top-0 inset-x-0 h-1 md:h-1.5 bg-gradient-to-r from-teal-500 via-emerald-400 to-cyan-500"></div>

        <div className="p-6 flex justify-between items-center border-b border-slate-800/60">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-bold text-sm block leading-none">Prescription Neural OCR Gate</span>
              <span className="text-slate-500 text-[10px] font-mono uppercase mt-0.5 block tracking-wider">AI Approval Protocol</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-white bg-slate-800/40 hover:bg-slate-800 flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-4 bg-teal-500/5 border border-teal-500/10 p-3.5 rounded-2xl">
            <h4 className="text-xs font-semibold text-teal-400 uppercase tracking-wide font-mono">Prescription Required</h4>
            <p className="text-xs text-slate-300 mt-1 leading-normal">
              You clicked on <strong className="text-white">{medicineName}</strong>. This compound requires prescription clearance prior to 10-minute dispatch.
            </p>
          </div>

          {status === 'idle' && (
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center text-center justify-center transition-all ${
                dragActive ? 'border-emerald-500 bg-emerald-500/5' : 'border-slate-800 hover:border-slate-700 bg-slate-950/40'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-400 mb-4 shadow-inner">
                <Upload className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-white">Drag & drop prescription paper</p>
              <p className="text-xs text-slate-500 mt-1">Accepts JPG, PNG, PDF up to 8MB</p>
              
              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 transition-all cursor-pointer"
                >
                  Choose File
                </button>
                <button
                  type="button"
                  onClick={handleInstantSimulate}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 transition-all cursor-pointer shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                >
                  Simulate Fast AI Bio-Scan
                </button>
              </div>

              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*,application/pdf"
                onChange={handleFileChange} 
                className="hidden" 
              />
            </div>
          )}

          {status === 'scanning' && (
            <div className="bg-slate-950/60 rounded-2xl border border-slate-800/80 p-8 text-center relative overflow-hidden">
              {/* Pulsing Scanner laser bar */}
              <div 
                className="absolute inset-x-0 h-0.5 bg-emerald-400 shadow-[0_0_12px_#34d399] z-20"
                style={{ 
                  top: `${scanProgress}%`, 
                  transition: 'top 0.15s linear',
                  opacity: scanProgress < 100 ? 1 : 0
                }}
              ></div>

              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 animate-spin">
                <Brain className="w-5 h-5" />
              </div>

              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Analyzing Prescription Text</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                Running medical OCR, matching doctor sign-off credentials, and verifying patient identity...
              </p>

              <div className="mt-6 max-w-xs mx-auto">
                <div className="flex justify-between text-[11px] font-mono text-slate-500 mb-1.5">
                  <span>SEGMENTING IMAGES</span>
                  <span>{scanProgress}%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-400 rounded-full transition-all duration-150"
                    style={{ width: `${scanProgress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          {status === 'approved' && (
            <div className="bg-emerald-950/20 border border-emerald-500/25 rounded-2xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-4 shadow-[0_0_15px_rgba(52,211,153,0.15)]">
                <Check className="w-7 h-7" />
              </div>

              <h4 className="text-md font-bold text-white">Prescription Approved</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto leading-normal">
                Credentials successfully decoded. <strong className="text-emerald-400">Dr. Sarah Higgins, MD</strong> (Lic No #MD-9824C2) matches prescription for <strong className="text-white">{medicineName}</strong>.
              </p>

              <div className="mt-5 pt-4 border-t border-slate-800/60 max-w-xs mx-auto">
                <div className="grid grid-cols-2 gap-2 text-left text-[10px] font-mono text-slate-500">
                  <div>OCR STATUS:</div>
                  <div className="text-emerald-400 text-right font-bold">VERIFIED MATCH</div>
                  <div>TOKEN ID:</div>
                  <div className="text-slate-300 text-right">RX-MED9824</div>
                </div>
              </div>

              <button
                onClick={handleConfirm}
                className="mt-6 w-full py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-all cursor-pointer"
              >
                Apply Prescription & Proceed
              </button>
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800/50 flex items-center gap-2.5 text-[10px] text-slate-500">
          <ShieldAlert className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>All uploaded data is end-to-end encrypted under healthcare compliance regulations. Storage is cleared post-delivery.</span>
        </div>

      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { Info, ExternalLink, Settings, Check, Megaphone, Sparkles } from 'lucide-react';

interface AdSenseUnitProps {
  slot?: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'vertical';
  responsive?: boolean;
  className?: string;
  label?: string;
}

declare global {
  interface Window {
    adsbygoogle?: any[];
  }
}

export const AdSenseUnit: React.FC<AdSenseUnitProps> = ({
  slot = '8899221100',
  format = 'auto',
  responsive = true,
  className = '',
  label = 'Sponsored Advertisement'
}) => {
  const adRef = useRef<HTMLModElement>(null);
  const [adLoaded, setAdLoaded] = useState<boolean>(false);
  const [adError, setAdError] = useState<boolean>(false);
  const [publisherId, setPublisherId] = useState<string>(
    (import.meta as any).env?.VITE_ADSENSE_CLIENT_ID || 'ca-pub-1234567890123456'
  );
  const [showConfigModal, setShowConfigModal] = useState<boolean>(false);
  const [customPubInput, setCustomPubInput] = useState<string>(publisherId);

  // Inject Google AdSense Script once
  useEffect(() => {
    if (!publisherId || publisherId === 'ca-pub-1234567890123456') {
      // In default demo mode, display high quality sponsored content unit
      setAdError(true);
      return;
    }

    const scriptId = 'google-adsense-script';
    let script = document.getElementById(scriptId) as HTMLScriptElement;

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`;
      script.async = true;
      script.crossOrigin = 'anonymous';
      document.head.appendChild(script);
    }

    try {
      if (window.adsbygoogle) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        setAdLoaded(true);
      }
    } catch (err) {
      console.warn('AdSense unit load error or blocked by adblocker:', err);
      setAdError(true);
    }
  }, [publisherId, slot]);

  const handleSavePublisherId = (e: React.FormEvent) => {
    e.preventDefault();
    if (customPubInput.trim()) {
      setPublisherId(customPubInput.trim());
      setShowConfigModal(false);
      setAdError(false);
    }
  };

  return (
    <div className={`my-4 relative bg-white border border-slate-200 rounded-2xl p-3 shadow-sm text-slate-900 overflow-hidden ${className}`}>
      {/* Label & AdSense Header */}
      <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold mb-2 pb-1.5 border-b border-slate-100">
        <div className="flex items-center gap-1.5 text-slate-500">
          <Megaphone className="w-3 h-3 text-blue-600" />
          <span className="uppercase tracking-widest">{label}</span>
          <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-[9px]">Google AdSense</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowConfigModal(true)}
            className="text-slate-400 hover:text-blue-600 transition-colors flex items-center gap-1"
            title="Configure AdSense Publisher ID"
          >
            <Settings className="w-3 h-3" />
            <span className="hidden sm:inline">Publisher Config</span>
          </button>
        </div>
      </div>

      {/* Real Google AdSense Tag Container */}
      {!adError ? (
        <div className="overflow-hidden min-h-[90px] flex items-center justify-center">
          <ins
            ref={adRef}
            className="adsbygoogle"
            style={{ display: 'block', width: '100%' }}
            data-ad-client={publisherId}
            data-ad-slot={slot}
            data-ad-format={format}
            data-full-width-responsive={responsive ? 'true' : 'false'}
          />
        </div>
      ) : (
        /* Preview / Demo Sponsored Ad Unit when live AdSense script is in dev or blocked */
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-slate-800 space-y-2">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="bg-amber-100 text-amber-800 font-bold text-[10px] px-2 py-0.5 rounded border border-amber-200">
                  Ad • Featured Partner
                </span>
                <span className="text-xs font-bold text-slate-900">
                  Top Executive MBA & Online Tech Degree Programs 2026
                </span>
              </div>
              <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                Upskill with industry-recognized certifications from BITS Pilani, IIT Madras & IIM Ahmedabad. 100% placement assistance & flexible EMI options available.
              </p>
            </div>

            <a
              href="https://www.google.com/adsense/start/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all shrink-0 flex items-center gap-1.5 shadow-sm"
            >
              <span>Explore Courses</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 text-[10px] text-slate-400 font-medium">
            <span>AdSense Slot ID: {slot}</span>
            <button
              onClick={() => setShowConfigModal(true)}
              className="text-blue-600 hover:underline font-bold"
            >
              Connect Live AdSense Account (ca-pub-xxxx)
            </button>
          </div>
        </div>
      )}

      {/* Publisher ID Config Modal */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-5 text-slate-900 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-sm text-slate-900">Google AdSense Integration Settings</h3>
              </div>
              <button
                onClick={() => setShowConfigModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                Close
              </button>
            </div>

            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              To render active monetization ads on your live website domain, enter your official Google AdSense Publisher ID below (starts with <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">ca-pub-</code>).
            </p>

            <form onSubmit={handleSavePublisherId} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">AdSense Publisher Client ID</label>
                <input
                  type="text"
                  value={customPubInput}
                  onChange={(e) => setCustomPubInput(e.target.value)}
                  placeholder="e.g. ca-pub-1234567890123456"
                  required
                  className="w-full bg-slate-50 text-slate-900 font-medium text-xs px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowConfigModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Save & Reload Ads</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

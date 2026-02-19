import { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose?.();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-4 right-4 z-50 animate-fade-in">
      <div
        className={`rounded-lg px-4 py-3 shadow-lg ${
          type === 'success'
            ? 'bg-emerald-500/95 text-white border border-emerald-400/30'
            : 'bg-red-500/95 text-white border border-red-400/30'
        }`}
      >
        <p className="text-sm font-medium">{message}</p>
      </div>
    </div>
  );
}

import React, { useEffect } from "react";

export default function Popup({ visible, onClose, message }) {
  useEffect(() => {
    if (!visible) return;

    const timer = setTimeout(() => {
      onClose();
    }, 2000); //

    return () => clearTimeout(timer);
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-white border border-red-400 text-red-600 px-6 py-4 rounded-lg shadow-lg text-center animate-fade">
        <p className="font-semibold text-lg">{message.title}</p>
        <p className="text-sm">{message.body}</p>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";

export function useToast() {
  const [toast, setToast] = useState(null);
  function showToast(msg, type = "") {
    setToast({ msg, type, key: Date.now() });
  }
  return { toast, showToast };
}

export function Toast({ toast }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!toast) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 2500);
    return () => clearTimeout(t);
  }, [toast?.key]);
  if (!toast || !visible) return null;
  return <div className={`toast ${toast.type}`}>{toast.msg}</div>;
}

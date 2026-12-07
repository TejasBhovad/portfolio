"use client";
import { useState } from "react";

export const CopyEmail = ({ email, className = "" }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className={className} aria-live="polite">
      {copied ? "copied ✓" : "copy email"}
    </button>
  );
};

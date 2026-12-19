'use client';
import { useEffect } from 'react';

// Fallback only: Vercel already redirects "/" to "/ar/" (vercel.json).
export default function LangRedirect() {
  useEffect(() => {
    window.location.replace('/ar/');
  }, []);
  return null;
}

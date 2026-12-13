'use client';
import { useEffect } from 'react';

export default function LangRedirect() {
  useEffect(() => {
    let lang = 'en';
    try {
      const saved = window.localStorage.getItem('ahad-lang');
      if (saved === 'ar' || saved === 'en') lang = saved;
      else if ((navigator.language || '').toLowerCase().startsWith('ar')) lang = 'ar';
    } catch {}
    window.location.replace(`/${lang}/`);
  }, []);
  return null;
}

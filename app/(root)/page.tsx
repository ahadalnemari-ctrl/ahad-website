import LangRedirect from '@/components/LangRedirect';

// "/" opens the Arabic homepage (redirected by Vercel; this page is only a fallback).
export default function Root() {
  return (
    <>
      <noscript>
        <meta httpEquiv="refresh" content="0; url=/ar/" />
      </noscript>
      <LangRedirect />
      <p style={{ padding: 32, fontFamily: 'system-ui' }}>
        <a href="/ar/">العربية</a> · <a href="/en/">English</a>
      </p>
    </>
  );
}

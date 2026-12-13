import LangRedirect from '@/components/LangRedirect';

// "/" sends visitors to their saved language, else their browser language, else English.
export default function Root() {
  return (
    <>
      <noscript>
        <meta httpEquiv="refresh" content="0; url=/en/" />
      </noscript>
      <LangRedirect />
      <p style={{ padding: 32, fontFamily: 'system-ui' }}>
        <a href="/en/">English</a> · <a href="/ar/">العربية</a>
      </p>
    </>
  );
}

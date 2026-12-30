"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { COOKIE_CONSENT_EVENT, analyticsAllowed } from "@/lib/cookie-consent";

/** ID счётчиков из .env — без базы данных */
function getPublicIds() {
  const ymId = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID?.trim() || "111307297";
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";
  return { ymId, gaId };
}

/**
 * Яндекс.Метрика + опционально GA.
 * Счётчики включаются только после согласия на аналитику.
 */
export function AnalyticsScripts() {
  const { ymId, gaId } = getPublicIds();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const sync = () => setAllowed(analyticsAllowed());
    sync();
    window.addEventListener(COOKIE_CONSENT_EVENT, sync);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, sync);
  }, []);

  if (!allowed) return null;

  return (
    <>
      {ymId ? (
        <>
          <Script id="yandex-metrika" strategy="afterInteractive">{`
(function(m,e,t,r,i,k,a){
  m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();
  for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}
  k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=${ymId}','ym');
ym(${ymId},'init',{
  ssr:true,
  webvisor:true,
  clickmap:true,
  ecommerce:'dataLayer',
  referrer:document.referrer,
  url:location.href,
  accurateTrackBounce:true,
  trackLinks:true
});
`}</Script>
          <noscript>
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://mc.yandex.ru/watch/${ymId}`}
                style={{ position: "absolute", left: "-9999px" }}
                alt=""
              />
            </div>
          </noscript>
        </>
      ) : null}
      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      ) : null}
    </>
  );
}

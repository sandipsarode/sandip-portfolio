import HydrationMark from "@/components/HydrationMark";
import {
  AboutSkeleton,
  CaseSkeleton,
  ContactSkeleton,
  HomeSkeleton,
  TextSkeleton,
  TopBarSkeleton,
  WorkSkeleton,
} from "@/components/ui/Skeleton";

// First-load skeleton. On a fresh visit (or a reload) a skeleton shaped like
// the page covers it until the first screen is ready: the web fonts, every
// non-lazy image in view (the hero portrait on Home) and React itself
// (HydrationMark), so the hero's animated parts can play. A 3.5s cap keeps a
// slow connection from holding the page hostage. It doesn't wait for the
// window load event, which also waits for images further down (Home preloads
// its hover trail) and scripts that show nothing. Then it fades out and the
// hero entrance plays (lib/site-ready.ts). In-site navigation never shows it;
// those pages use their loading.tsx skeletons instead.
//
// The inline script runs before the page paints: it picks the skeleton for
// this URL (CSS in globals.css shows only that one) and adds .is-loading.
// Without JavaScript nothing is hidden, and search-engine bots skip it.

const script = `(function(){try{
var d=document.documentElement,n=navigator;
if(/bot|crawl|spider|slurp/i.test(n.userAgent))return;
var p=location.pathname.replace(/\\/$/,"")||"/";
var v=p==="/"?"home":p==="/work"?"work":p.indexOf("/work/")===0?"case":p==="/about"?"about":p==="/contact"?"contact":"text";
d.setAttribute("data-sk",v);d.classList.add("is-loading");
var t0=Date.now(),done=false;
function end(){if(done)return;done=true;d.classList.add("is-loaded");window.dispatchEvent(new Event("site-ready"));setTimeout(function(){d.classList.remove("is-loading","is-loaded")},400)}
function shown(i){if(i.loading==="lazy"||i.closest("#first-load"))return false;if(i.fetchPriority==="high")return true;var r=i.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight}
function img(i){return i.complete?0:new Promise(function(r){i.addEventListener("load",r);i.addEventListener("error",r)})}
function loaded(){var w=[].slice.call(document.images).filter(shown).map(img);if(document.fonts)w.push(document.fonts.ready);w.push(new Promise(function(r){if(window.__hydrated)r();else window.addEventListener("site-hydrated",r)}));Promise.all(w).then(function(){setTimeout(end,Math.max(0,350-(Date.now()-t0)))})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",loaded);else loaded();
setTimeout(end,3500);
}catch(e){}})();`;

export default function FirstLoad() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <HydrationMark />
      <div id="first-load" aria-hidden>
        <div data-v="home">
          <HomeSkeleton />
        </div>
        {(
          [
            ["work", <WorkSkeleton key="w" />],
            ["case", <CaseSkeleton key="c" />],
            ["about", <AboutSkeleton key="a" />],
            ["contact", <ContactSkeleton key="ct" />],
            ["text", <TextSkeleton key="t" />],
          ] as const
        ).map(([v, body]) => (
          <div key={v} data-v={v}>
            <div className="absolute inset-x-0 top-0">
              <TopBarSkeleton />
            </div>
            {body}
          </div>
        ))}
      </div>
    </>
  );
}

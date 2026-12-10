import { useState, useEffect } from "react";
import heroPoster from "@/assets/hero-construction.webp";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

const HeroSection = () => {
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoReady, setDemoReady] = useState(false);
  const [enableVideo, setEnableVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Defer loading the heavy background video until after initial paint / window load
  // so it never competes with mobile LCP or TBT.
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const activate = () => {
      timer = setTimeout(() => setEnableVideo(true), 1200);
    };

    if (document.readyState === "complete") {
      activate();
    } else {
      window.addEventListener("load", activate, { once: true });
    }

    return () => {
      window.removeEventListener("load", activate);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pb-5 bg-slate-950">
      {/* Primary LCP hero poster image: immediate paint with high fetch priority & explicit dimensions */}
      <img
        src={heroPoster}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1088}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Deferred background video: fades in smoothly once buffered after page load */}
      {enableVideo && !videoFailed && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster={heroPoster}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src="/videos/herovideodiverse.mp4" type="video/mp4" />
        </video>
      )}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/40" />

      {/* Futuristic grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(hsl(217 100% 63% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(217 100% 63% / 0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 container mx-auto md:px-10 px-4 pt-24">
        <div className="max-w-4xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/40 text-primary text-xs font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm">
            Construction Intelligence
          </span>
          <h1 className="text-4xl md:text-3xl lg:text-5xl font-extrabold leading-tight text-primary-foreground mb-6">
            Make Your Construction Process Smarter with
            <span className="text-primary"> AI Construction Estimating Software</span>
          </h1>
          <p className="text-lg md:text-lg text-primary-foreground/70 mb-4 max-w-lg">
            Build your projects with AI construction estimating software constructed to give you the power to take charge of your projects. CONSTIL changes the way you estimate, plan, and manage with blueprint uploads through to precise cost estimates.
          </p>

          <p className="text-lg md:text-lg text-primary-foreground/70 mb-10 max-w-lg">
            See how construction estimating will be revamped in the future with high-level automation that is seamlessly coupled with intuitive project control, all on a single smart intelligent platform that optimizes your workflow and increases your productivity.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://app.constil.com/signup/"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary-hover transition-all duration-300 glow-primary focus-visible:outline focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            >
              Get Started
            </a>
            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-semibold hover:bg-primary-foreground/10 backdrop-blur-sm transition-all duration-300 focus-visible:outline focus-visible:ring-2 focus-visible:ring-primary-foreground/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            >
              Watch Demo
            </button>
          </div>
        </div>
      </div>

      {demoOpen && (
        <Dialog
          open={demoOpen}
          onOpenChange={(open) => {
            setDemoOpen(open);
            if (!open) setDemoReady(false);
          }}
        >
          <DialogContent
            className="max-w-[98vw] w-[98vw] max-h-[95vh] h-[95vh] p-0 gap-0 border-0 bg-black overflow-hidden rounded-xl [&>button]:absolute [&>button]:right-3 [&>button]:top-3 [&>button]:z-10 [&>button]:bg-white/10 [&>button]:text-white [&>button]:hover:bg-white/20"
          >
            <DialogTitle className="sr-only">Watch Demo Video</DialogTitle>
            <div className="relative w-full h-full">
              <img
                src="/cover.webp"
                alt=""
                aria-hidden="true"
                width={1440}
                height={1024}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover rounded-xl"
              />
              <iframe
                src="https://www.youtube.com/embed/D3hHYLcnMao?autoplay=1&rel=0"
                title="Demo Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                onLoad={() => setDemoReady(true)}
                className="absolute inset-0 w-full h-full rounded-xl border-0 transition-opacity duration-500"
                style={{ opacity: demoReady ? 1 : 0 }}
              />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
};

export default HeroSection;

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 381;
const INITIAL_BATCH = 24;
const PRELOAD_CONCURRENCY = 8;
const LERP_FACTOR = 0.18;

const STAGE_LABELS = [
  '01 / EXTERIOR FACADE',
  '02 / BALCONY TERRACE',
  '03 / LIVING ROOM & KITCHEN',
  '04 / MASTER BEDROOM',
  '05 / SUNSET VIEW',
];

function getFramePath(index) {
  const num = String(index + 1).padStart(4, '0');
  return `/frames/frame_${num}.webp?v=clean`;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function getMobileFocalX(progress) {
  if (progress <= 0.35) {
    return lerp(0.42, 0.48, smoothstep(0, 0.35, progress));
  }
  if (progress <= 0.7) {
    return lerp(0.48, 0.52, smoothstep(0.35, 0.7, progress));
  }
  return lerp(0.52, 0.5, smoothstep(0.7, 1.0, progress));
}

function drawCoverImage(ctx, img, canvasWidth, canvasHeight, progress = 0) {
  if (!img || !img.complete || img.naturalWidth === 0) return;

  const scale = Math.max(
    canvasWidth / img.naturalWidth,
    canvasHeight / img.naturalHeight
  );
  const drawW = img.naturalWidth * scale;
  const drawH = img.naturalHeight * scale;

  const isMobilePortrait = canvasWidth < 768 && canvasWidth < canvasHeight;
  const focalX = isMobilePortrait ? getMobileFocalX(progress) : 0.5;
  const focalY = isMobilePortrait
    ? 0.5
    : lerp(0.22, 0.5, smoothstep(0, 0.25, progress));

  const offsetX = (canvasWidth - drawW) * focalX;
  const offsetY = (canvasHeight - drawH) * focalY;

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

export default function HeroCanvas() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const heroTextGroupRef = useRef(null);
  const headlineLinesRef = useRef([]);
  const subLabelRef = useRef(null);
  const brandWrapRef = useRef(null);
  const brandLettersRef = useRef(null);
  const brandSubRef = useRef(null);
  const progressBarRef = useRef(null);
  const exitWashRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);
  const [isInitialReady, setIsInitialReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    const state = {
      targetFrame: 0,
      currentFrame: 0,
      targetProgress: 0,
      currentProgress: 0,
      lastRenderedFrame: -1,
      lastRenderedProgress: -1,
      width: 0,
      height: 0,
    };

    const images = new Array(TOTAL_FRAMES);
    const decodedReady = new Array(TOTAL_FRAMES).fill(false);
    let lastValidImage = null;
    let isUnmounted = false;
    let initialLoadedCount = 0;

    const isImgUsable = (index) =>
      Boolean(
        decodedReady[index] &&
          images[index] &&
          images[index].complete &&
          images[index].naturalWidth > 0
      );

    const renderFrameIndex = (frameIndex) => {
      if (state.width <= 0 || state.height <= 0) return;
      const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, frameIndex));

      if (isImgUsable(clamped)) {
        lastValidImage = images[clamped];
        drawCoverImage(
          ctx,
          lastValidImage,
          state.width,
          state.height,
          state.currentProgress
        );
        state.lastRenderedFrame = clamped;
        return;
      }

      // Nearest decoded frame fallback, or keep lastValidImage drawn
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = clamped - offset;
        if (prev >= 0 && isImgUsable(prev)) {
          lastValidImage = images[prev];
          drawCoverImage(
            ctx,
            lastValidImage,
            state.width,
            state.height,
            state.currentProgress
          );
          return;
        }
        const next = clamped + offset;
        if (next < TOTAL_FRAMES && isImgUsable(next)) {
          lastValidImage = images[next];
          drawCoverImage(
            ctx,
            lastValidImage,
            state.width,
            state.height,
            state.currentProgress
          );
          return;
        }
      }

      if (lastValidImage) {
        drawCoverImage(
          ctx,
          lastValidImage,
          state.width,
          state.height,
          state.currentProgress
        );
      }
    };

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const stickyEl = canvas.parentElement;
      const w = stickyEl ? stickyEl.clientWidth : window.innerWidth;
      const h = stickyEl ? stickyEl.clientHeight : window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.width = w;
      state.height = h;
      state.lastRenderedFrame = -1;
      renderFrameIndex(Math.round(state.currentFrame));
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Preload + pre-decode frames in controlled concurrency batches
    let nextQueueIndex = 0;

    const loadSingleFrame = (index, onDone) => {
      const img = new Image();
      img.decoding = 'async';
      if (index < INITIAL_BATCH) {
        img.fetchPriority = 'high';
      }

      const markDecoded = () => {
        if (isUnmounted) return;
        decodedReady[index] = true;

        if (index < INITIAL_BATCH) {
          if (index === 0) {
            renderFrameIndex(0);
          }
          initialLoadedCount += 1;
          if (initialLoadedCount >= Math.min(INITIAL_BATCH, TOTAL_FRAMES)) {
            setIsInitialReady(true);
          }
        } else if (Math.abs(Math.round(state.currentFrame) - index) <= 2) {
          state.lastRenderedFrame = -1;
        }

        if (onDone) onDone();
      };

      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(markDecoded).catch(markDecoded);
        } else {
          markDecoded();
        }
      };

      img.onerror = () => {
        if (isUnmounted) return;
        if (index < INITIAL_BATCH) {
          initialLoadedCount += 1;
          if (initialLoadedCount >= Math.min(INITIAL_BATCH, TOTAL_FRAMES)) {
            setIsInitialReady(true);
          }
        }
        if (onDone) onDone();
      };

      img.src = getFramePath(index);
      images[index] = img;
    };

    const pumpQueue = () => {
      if (isUnmounted || nextQueueIndex >= TOTAL_FRAMES) return;
      const idx = nextQueueIndex++;
      loadSingleFrame(idx, pumpQueue);
    };

    const workers = Math.min(PRELOAD_CONCURRENCY, TOTAL_FRAMES);
    for (let w = 0; w < workers; w++) {
      pumpQueue();
    }

    const ctxGsap = gsap.context(() => {
      gsap.fromTo(
        subLabelRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out', delay: 0.05 }
      );

      gsap.fromTo(
        headlineLinesRef.current,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power3.out',
          delay: 0.12,
        }
      );

      // Master 420vh scroll timeline: direct linear mapping + 0.18 rAF lerp
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const raw = Math.max(0, Math.min(1, self.progress));
            state.targetProgress = raw;
            state.targetFrame = raw * (TOTAL_FRAMES - 1);

            const nextStage = Math.min(
              STAGE_LABELS.length - 1,
              Math.floor(raw * STAGE_LABELS.length)
            );
            setActiveStage((prev) => (prev === nextStage ? prev : nextStage));

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${raw})`;
            }
          },
        },
      });

      // Phase 1: Scroll-out on outer heroTextGroupRef (0.12 -> 0.34)
      tl.fromTo(
        heroTextGroupRef.current,
        { y: 0, opacity: 1 },
        {
          y: -56,
          opacity: 0,
          duration: 0.22,
          ease: 'power2.inOut',
        },
        0.12
      );

      // Phase 2: Bold Brand Reveal ("AURELIA") (0.46 -> 0.84)
      tl.fromTo(
        brandWrapRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.05 },
        0.46
      );

      tl.fromTo(
        brandLettersRef.current,
        { yPercent: 105, scale: 0.92, letterSpacing: '0.32em' },
        {
          yPercent: 0,
          scale: 1,
          letterSpacing: '0.14em',
          duration: 0.32,
          ease: 'power4.out',
        },
        0.48
      );

      tl.fromTo(
        brandSubRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.22, ease: 'power3.out' },
        0.58
      );

      // Phase 3: Seamless soft fade/lift transition into #F7F7F5 section below (0.88 -> 1.0)
      tl.fromTo(
        exitWashRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.12, ease: 'power2.inOut' },
        0.88
      );
    }, section);

    ScrollTrigger.refresh();

    // Continuous 60fps rAF lerp loop decoupled from raw scroll events
    let rafId = 0;
    const tick = () => {
      const frameDiff = state.targetFrame - state.currentFrame;
      const progDiff = state.targetProgress - state.currentProgress;

      if (Math.abs(frameDiff) >= 0.01 || Math.abs(progDiff) >= 0.0005) {
        state.currentFrame += frameDiff * LERP_FACTOR;
        state.currentProgress += progDiff * LERP_FACTOR;

        const rounded = Math.round(state.currentFrame);
        const isMobilePortrait =
          state.width > 0 &&
          state.height > 0 &&
          state.width < 768 &&
          state.width < state.height;
        const framingChanging =
          (isMobilePortrait || state.currentProgress <= 0.26) &&
          Math.abs(state.currentProgress - state.lastRenderedProgress) > 0.0008;

        if (state.lastRenderedFrame !== rounded || framingChanging) {
          renderFrameIndex(rounded);
          state.lastRenderedProgress = state.currentProgress;
        }
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      isUnmounted = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      ctxGsap.revert();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[420vh] bg-[#0B0B0A] text-[#F6F4EF]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center">
        {/* Scroll-scrubbed Full-Bleed HTML5 Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
          aria-hidden="true"
        />

        {/* Subtle Dark Contrast Overlay for Typography Legibility */}
        <div
          className="absolute inset-0 bg-black/25 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at center, rgba(11,11,10,0.20) 0%, rgba(11,11,10,0.58) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Seamless Exit Wash into #F7F7F5 Section Below */}
        <div
          ref={exitWashRef}
          className="absolute inset-0 bg-[#F7F7F5] opacity-0 pointer-events-none z-25"
          aria-hidden="true"
        />

        {!isInitialReady && (
          <div className="absolute top-16 sm:top-20 right-4 sm:right-6 md:right-12 z-30 text-[10px] font-mono uppercase tracking-[0.2em] text-white/60 pointer-events-none">
            Buffering Walkthrough…
          </div>
        )}

        {/* Phase 1: Unclipped Hero Headline */}
        <div
          ref={heroTextGroupRef}
          className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 md:px-12 w-full text-center pointer-events-none will-change-transform"
        >
          <div
            ref={subLabelRef}
            className="mb-4 sm:mb-6 inline-flex items-center gap-2.5 sm:gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.28em] text-[#E5E0D5]"
          >
            <span className="w-4 sm:w-8 h-[1px] bg-[#B89B72]" />
            <span>Curated Architectural Living</span>
            <span className="w-4 sm:w-8 h-[1px] bg-[#B89B72]" />
          </div>

          <h1 className="font-display font-semibold tracking-[-0.04em] leading-[1.02] text-[clamp(2.2rem,11vw,3.5rem)] md:text-[clamp(3rem,8.5vw,8rem)] uppercase text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
            {['Find', 'What Moves', 'You'].map((line, i) => (
              <span
                key={line}
                ref={(el) => {
                  headlineLinesRef.current[i] = el;
                }}
                className="block will-change-transform"
              >
                {line}
              </span>
            ))}
          </h1>
        </div>

        {/* Phase 2: Bold Brand Reveal */}
        <div
          ref={brandWrapRef}
          className="invisible absolute inset-0 z-20 flex flex-col items-center justify-center px-5 sm:px-6 text-center pointer-events-none"
        >
          <div className="overflow-hidden">
            <p
              ref={brandLettersRef}
              className="font-display font-bold text-[clamp(2.75rem,13vw,12rem)] leading-none tracking-[0.14em] uppercase text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.45)] will-change-transform"
            >
              AURELIA
            </p>
          </div>
          <div
            ref={brandSubRef}
            className="mt-4 sm:mt-6 flex flex-col items-center gap-2 sm:gap-3"
          >
            <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.22em] sm:tracking-[0.34em] text-[#F6F4EF]/90">
              Architectural Real Estate · Est. 2016
            </p>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#B89B72]">
              Ahmedabad · Gandhinagar · GIFT City
            </span>
          </div>
        </div>

        {/* 5-Stage Walkthrough Scroll Progress HUD */}
        <div className="absolute bottom-6 sm:bottom-8 left-4 right-4 sm:left-6 sm:right-6 md:left-12 md:right-12 z-30 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#F6F4EF]/85 pointer-events-none">
          <div className="relative h-4 flex-1 min-w-0 max-w-[230px] sm:max-w-[260px] overflow-hidden">
            {STAGE_LABELS.map((label, idx) => (
              <span
                key={label}
                className={`absolute inset-0 font-mono truncate transition-all duration-500 ease-out ${
                  activeStage === idx
                    ? 'opacity-100 translate-y-0'
                    : idx < activeStage
                      ? 'opacity-0 -translate-y-3'
                      : 'opacity-0 translate-y-3'
                }`}
              >
                {label}
              </span>
            ))}
          </div>

          <div className="hidden sm:block w-36 h-[1px] bg-white/25 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-[#D91E2A] origin-left scale-x-0"
            />
          </div>

          <span className="shrink-0 hidden sm:inline">Scroll to Explore</span>
          <span className="shrink-0 sm:hidden">Scroll ↓</span>
        </div>
      </div>
    </section>
  );
}

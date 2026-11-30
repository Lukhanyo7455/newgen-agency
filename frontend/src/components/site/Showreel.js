import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Eyebrow, MaskLines, Reveal } from "./Motion";
import { PrimaryBtn } from "./Buttons";

export const Showreel = () => {
  const section = useRef(null);
  const video = useRef(null);
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.45], [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  useEffect(() => {
    const v = video.current;
    if (!v) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const syncAudio = () => {
    const v = video.current;
    const a = audio.current;
    if (!a || !v) return;
    a.currentTime = v.currentTime % (a.duration || 48);
  };

  const onVideoPlay = () => {
    setPlaying(true);
    if (sound) {
      syncAudio();
      audio.current.play().catch(() => {});
    }
  };

  const onVideoPause = () => {
    setPlaying(false);
    audio.current?.pause();
  };

  const onTime = () => {
    const v = video.current;
    const a = audio.current;
    if (sound && a && !a.paused && Math.abs(a.currentTime - v.currentTime) > 0.35) syncAudio();
  };

  const toggleSound = () => {
    const a = audio.current;
    if (sound) {
      a.pause();
      setSound(false);
      return;
    }
    setSound(true);
    a.volume = 0.8;
    syncAudio();
    if (video.current.paused) video.current.play().catch(() => {});
    a.play().catch(() => setSound(false));
  };

  const toggle = () => {
    const v = video.current;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section ref={section} data-testid="showreel-section" className="relative overflow-hidden bg-[#161616] py-28 text-white sm:py-36 lg:py-44">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF751F]/15 blur-[140px]" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="lg:col-span-5">
          <Eyebrow light>Showreel</Eyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
            <MaskLines inView delay={0} lines={[{ text: "Websites built" }, { text: "to be found.", className: "text-[#FF751F]" }]} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-300 md:text-lg">
              Modern design, search-ready builds and websites that turn visitors into customers, day and night.
            </p>
            <div className="mt-10">
              <PrimaryBtn href="/contact" testid="showreel-start-project-btn">Start Your Project</PrimaryBtn>
            </div>
          </Reveal>
        </div>

        <motion.div style={{ scale, y }} className="relative mx-auto w-full max-w-[460px] lg:col-span-6 lg:col-start-7">
          <div className="relative aspect-[27/35] overflow-hidden rounded-[2rem] border border-white/10 bg-[#242424] shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9)]">
            <video
              ref={video}
              data-testid="showreel-video"
              className="h-full w-full object-cover"
              src="/videos/newgen-showreel.mp4?v=3"
              poster="/videos/newgen-showreel-poster.jpg"
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="NEWGEN DESIGNS showreel"
              onPlay={onVideoPlay}
              onPause={onVideoPause}
              onTimeUpdate={onTime}
            />
            <audio ref={audio} src="/videos/showreel-music.m4a" loop preload="none" data-testid="showreel-audio" />
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />
            <button
              type="button"
              onClick={toggle}
              data-testid="showreel-play-toggle"
              aria-label={playing ? "Pause video" : "Play video"}
              className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-[#242424]/70 text-white backdrop-blur transition-colors duration-300 hover:bg-[#FF751F] hover:text-[#1a1a1a]"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              data-testid="showreel-sound-toggle"
              aria-pressed={sound}
              aria-label={sound ? "Turn sound off" : "Turn sound on"}
              className={`absolute bottom-4 left-4 inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold backdrop-blur transition-colors duration-300 ${sound ? "bg-[#FF751F] text-[#1a1a1a]" : "bg-[#242424]/70 text-white hover:bg-[#FF751F] hover:text-[#1a1a1a]"}`}
            >
              {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              {sound ? "Sound on" : "Sound off"}
              {sound && (
                <span className="ml-1 flex h-3 items-end gap-0.5" aria-hidden="true">
                  {[0, 1, 2].map((i) => <span key={i} className="ng-eq w-0.5 rounded-full bg-[#1a1a1a]" style={{ animationDelay: `${i * 0.15}s` }} />)}
                </span>
              )}
            </button>
          </div>
          <span className="absolute -right-3 -top-3 h-12 w-12 border-r-2 border-t-2 border-[#FF751F]" />
          <span className="absolute -bottom-3 -left-3 h-12 w-12 border-b-2 border-l-2 border-[#FF751F]" />
        </motion.div>
      </div>
    </section>
  );
};

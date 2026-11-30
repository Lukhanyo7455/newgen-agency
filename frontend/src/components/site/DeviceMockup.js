import { HexMark } from "./Brand";

export const DeviceMockup = () => (
  <div className="relative" data-testid="hero-device-mockup">
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1b1b1b] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-3 flex flex-1 items-center gap-2 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-white/70">
          <HexMark className="h-3.5 w-3.5" />
          NEWGEN DESIGNS
        </span>
      </div>
      <img
        src="/images/site-desktop.webp?v=2"
        alt="The NEWGEN DESIGNS website homepage on a desktop screen"
        width="1152"
        height="720"
        className="block aspect-[16/10] w-full object-cover object-top"
      />
    </div>
    <div
      className="absolute -bottom-10 -left-6 w-[30%] min-w-[104px] overflow-hidden rounded-[1.6rem] border-[5px] border-[#2e2e2e] bg-[#242424] shadow-2xl sm:-left-10"
      style={{ transform: "translateZ(60px)" }}
    >
      <img
        src="/images/site-mobile.webp?v=2"
        alt="The NEWGEN DESIGNS website on a phone"
        width="390"
        height="844"
        className="block aspect-[390/780] w-full object-cover object-top"
      />
    </div>
  </div>
);

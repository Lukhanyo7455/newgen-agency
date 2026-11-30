import { HexMark } from "./Brand";

const Bar = ({ w, c = "bg-white/15", h = "h-2" }) => <div className={`${h} ${w} rounded-full ${c}`} />;

export const DeviceMockup = () => (
  <div className="relative" data-testid="hero-device-mockup">
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1b1b1b] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF751F]" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-3 flex-1 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-white/60">yourbusiness.co.za</span>
      </div>
      <div className="grid grid-cols-5 gap-4 p-5 sm:p-7">
        <div className="col-span-3 space-y-3">
          <div className="flex items-center gap-2"><HexMark className="h-5 w-5" /><Bar w="w-16" /></div>
          <div className="space-y-2 pt-4">
            <Bar w="w-full" h="h-4" c="bg-white/80" />
            <Bar w="w-4/5" h="h-4" c="bg-white/80" />
            <Bar w="w-3/5" h="h-4" c="bg-[#FF751F]" />
          </div>
          <div className="space-y-1.5 pt-2"><Bar w="w-full" /><Bar w="w-5/6" /></div>
          <div className="flex gap-2 pt-3">
            <div className="h-7 w-24 rounded-full bg-[#FF751F]" />
            <div className="h-7 w-20 rounded-full border border-white/20" />
          </div>
        </div>
        <div className="col-span-2 grid grid-rows-3 gap-3">
          <div className="row-span-2 rounded-xl bg-gradient-to-br from-[#545454] to-[#2c2c2c] p-3"><Bar w="w-10" c="bg-white/40" /></div>
          <div className="rounded-xl border border-[#FF751F]/40 bg-[#FF751F]/10" />
        </div>
        <div className="col-span-5 grid grid-cols-3 gap-3 pt-1">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-2 rounded-xl border border-white/10 p-3">
              <div className={`h-6 w-6 rounded-md ${i === 1 ? "bg-[#FF751F]" : "bg-white/15"}`} />
              <Bar w="w-full" /><Bar w="w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </div>
    <div
      className="absolute -bottom-10 -left-6 w-[34%] min-w-[110px] overflow-hidden rounded-[1.6rem] border-[5px] border-[#2e2e2e] bg-[#F6F5F2] shadow-2xl sm:-left-10"
      style={{ transform: "translateZ(60px)" }}
    >
      <div className="mx-auto mt-1.5 h-1.5 w-10 rounded-full bg-[#242424]/80" />
      <div className="space-y-2 p-3">
        <HexMark className="h-5 w-5" />
        <Bar w="w-full" h="h-2.5" c="bg-[#242424]" />
        <Bar w="w-3/4" h="h-2.5" c="bg-[#FF751F]" />
        <Bar w="w-full" c="bg-[#242424]/15" />
        <div className="h-16 rounded-lg bg-[#242424]" />
        <div className="h-5 w-16 rounded-full bg-[#FF751F]" />
      </div>
    </div>
  </div>
);

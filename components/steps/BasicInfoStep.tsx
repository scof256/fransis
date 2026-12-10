import { useFormContext } from "react-hook-form";
import { locations } from "@/lib/locations";
import Image from "next/image";

export function BasicInfoStep() {
  const { register, watch } = useFormContext();
  const district = watch("district");
  const county = watch("county");

  const counties = district ? Object.keys(locations[district as keyof typeof locations] || {}) : [];
  const subCounties = district && county ? locations[district as keyof typeof locations][county as keyof (typeof locations)[keyof typeof locations]] || [] : [];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Primary Identifiers */}
      <div className="md:col-span-7 space-y-6">
        {/* Interviewer Code Card */}
        <div className="bg-surface-container-low p-1 rounded-xl group transition-all duration-300">
          <div className="bg-surface-variant/40 backdrop-blur-md p-6 rounded-lg border border-white/5 group-focus-within:border-secondary/30 transition-colors">
            <label className="block text-[10px] font-bold tracking-widest text-on-surface-variant mb-2 uppercase">Interviewer Code</label>
            <input 
              type="text" 
              {...register("interviewerCode", { required: true })} 
              className="w-full bg-transparent border-none p-0 text-xl font-bold text-primary placeholder:text-outline-variant focus:ring-0" 
              placeholder="e.g. INT-001" 
            />
          </div>
        </div>

        {/* Outlet ID Card */}
        <div className="bg-surface-container-low p-1 rounded-xl group transition-all duration-300">
          <div className="bg-surface-variant/40 backdrop-blur-md p-6 rounded-lg border border-white/5 group-focus-within:border-secondary/30 transition-colors">
            <label className="block text-[10px] font-bold tracking-widest text-on-surface-variant mb-2 uppercase">Outlet ID</label>
            <input 
              type="text" 
              {...register("outletId", { required: true })} 
              className="w-full bg-transparent border-none p-0 text-xl font-bold text-primary placeholder:text-outline-variant focus:ring-0" 
              placeholder="e.g. OUTLET-001" 
            />
          </div>
        </div>
      </div>

      {/* Temporal Matrix */}
      <div className="md:col-span-5 grid grid-cols-1 gap-6">
        <div className="bg-surface-container-high/60 backdrop-blur-xl p-8 rounded-2xl border border-white/5 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5">
            <span className="material-symbols-outlined text-8xl">schedule</span>
          </div>
          <div className="mb-6 relative z-10">
            <label className="block text-[10px] font-bold tracking-widest text-on-surface-variant mb-1 uppercase">Current Date</label>
            <input 
              type="date" 
              {...register("date", { required: true })} 
              className="w-full bg-transparent border-none p-0 text-2xl font-bold text-secondary focus:ring-0" 
            />
          </div>
          <div className="relative z-10">
            <label className="block text-[10px] font-bold tracking-widest text-on-surface-variant mb-1 uppercase">Launch Time</label>
            <input 
              type="time" 
              {...register("time", { required: true })} 
              className="w-full bg-transparent border-none p-0 text-2xl font-bold text-secondary focus:ring-0" 
            />
          </div>
        </div>
      </div>

      {/* Geolocation Bento Cluster */}
      <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* District */}
        <div className="bg-surface-container-low p-6 rounded-xl border border-white/5 hover:bg-surface-container-high transition-colors cursor-pointer group">
          <span className="material-symbols-outlined text-secondary mb-4 opacity-70 group-hover:opacity-100 transition-opacity">map</span>
          <label className="block text-[10px] font-bold tracking-widest text-on-surface-variant mb-1 uppercase">District</label>
          <select 
            {...register("district", { required: true })} 
            className="w-full bg-transparent border-none p-0 text-lg font-bold text-primary focus:ring-0 appearance-none"
          >
            <option value="" className="bg-surface-container-high text-on-surface-variant">Select District</option>
            <option value="Kayunga" className="bg-surface-container-high">Kayunga</option>
            <option value="Wakiso" className="bg-surface-container-high">Wakiso</option>
          </select>
        </div>

        {/* County */}
        <div className="bg-surface-container-low p-6 rounded-xl border border-white/5 hover:bg-surface-container-high transition-colors cursor-pointer group">
          <span className="material-symbols-outlined text-secondary mb-4 opacity-70 group-hover:opacity-100 transition-opacity">location_on</span>
          <label className="block text-[10px] font-bold tracking-widest text-on-surface-variant mb-1 uppercase">County</label>
          <select 
            {...register("county", { required: true })} 
            disabled={!district} 
            className="w-full bg-transparent border-none p-0 text-lg font-bold text-primary focus:ring-0 appearance-none disabled:opacity-50"
          >
            <option value="" className="bg-surface-container-high text-on-surface-variant">Select County</option>
            {counties.map(c => <option key={c} value={c} className="bg-surface-container-high">{c}</option>)}
          </select>
        </div>

        {/* Sub-county */}
        <div className="bg-surface-container-low p-6 rounded-xl border border-white/5 hover:bg-surface-container-high transition-colors cursor-pointer group">
          <span className="material-symbols-outlined text-secondary mb-4 opacity-70 group-hover:opacity-100 transition-opacity">layers</span>
          <label className="block text-[10px] font-bold tracking-widest text-on-surface-variant mb-1 uppercase">Sub-county</label>
          <select 
            {...register("subCounty", { required: true })} 
            disabled={!county} 
            className="w-full bg-transparent border-none p-0 text-lg font-bold text-primary focus:ring-0 appearance-none disabled:opacity-50"
          >
            <option value="" className="bg-surface-container-high text-on-surface-variant">Select Sub-county</option>
            {subCounties.map(sc => <option key={sc} value={sc} className="bg-surface-container-high">{sc}</option>)}
          </select>
        </div>

        <div className="md:col-span-3 bg-surface-container-low p-6 rounded-xl border border-white/5 focus-within:border-secondary/50">
          <label htmlFor="preciseLocationArea" className="block text-[10px] font-bold tracking-widest text-on-surface-variant mb-2 uppercase">
            Precise location area
          </label>
          <input
            id="preciseLocationArea"
            type="text"
            {...register("preciseLocationArea")}
            className="w-full bg-transparent border-none p-0 text-lg font-bold text-primary placeholder:text-outline-variant focus:ring-0"
            placeholder="e.g. trading centre or village"
          />
        </div>
      </div>

    </div>
  );
}

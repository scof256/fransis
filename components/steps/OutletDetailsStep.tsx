import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

export function OutletDetailsStep() {
  const { register, unregister, watch } = useFormContext();
  
  const settingType = watch("settingType");
  const premiseType = watch("premiseType");
  const facilityNameVisible = watch("facilityNameVisible");
  const licenceDisplayed = watch("licenceDisplayed");
  const staffGender = watch("staffGender");

  useEffect(() => {
    if (facilityNameVisible === 'No') unregister('facilityName');
  }, [facilityNameVisible, unregister]);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Geographic Context: Bento Grid Selection */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[10px] uppercase tracking-[0.2em] text-secondary font-bold">Geographic Context</h2>
          <span className="text-[10px] text-on-surface-variant/50">LOCATION_TYPE_01</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="group relative p-6 rounded-2xl border cursor-pointer transition-all active:scale-[0.98] glass-panel border-white/5 hover:border-secondary/50 has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
            <input type="radio" value="Urban" {...register("settingType")} className="hidden" />
            <div className="flex justify-between items-start mb-8">
              <span className="material-symbols-outlined text-4xl text-secondary group-has-[:checked]:text-[#041329]">location_city</span>
              <div className="w-4 h-4 rounded-full border-2 transition-colors border-outline-variant group-hover:border-secondary group-has-[:checked]:border-[#041329] group-has-[:checked]:bg-[#041329]"></div>
            </div>
            <h3 className="text-xl font-bold text-primary mb-1 group-has-[:checked]:text-[#041329]">Urban</h3>
            <p className="text-sm text-on-surface-variant group-has-[:checked]:text-[#041329]/80">High-density metropolitan or municipal trade area.</p>
          </label>

          <label className="group relative p-6 rounded-2xl border cursor-pointer transition-all active:scale-[0.98] glass-panel border-white/5 hover:border-secondary/50 has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
            <input type="radio" value="Rural" {...register("settingType")} className="hidden" />
            <div className="flex justify-between items-start mb-8">
              <span className="material-symbols-outlined text-4xl text-secondary group-has-[:checked]:text-[#041329]" style={{ fontVariationSettings: "'FILL' 1" }}>nature_people</span>
              <div className="w-4 h-4 rounded-full border-2 transition-colors border-outline-variant group-hover:border-secondary group-has-[:checked]:border-[#041329] group-has-[:checked]:bg-[#041329]"></div>
            </div>
            <h3 className="text-xl font-bold text-primary mb-1 group-has-[:checked]:text-[#041329]">Rural</h3>
            <p className="text-sm text-on-surface-variant group-has-[:checked]:text-[#041329]/80">Low-density settlement or outlying village perimeter.</p>
          </label>
        </div>
      </section>

      {/* Type of Premise: Horizontal Scroller/Selection */}
      <section className="space-y-6">
        <h2 className="text-[10px] uppercase tracking-[0.2em] text-secondary font-bold">Type of Premise</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <label className="group flex-1 flex flex-col items-center justify-center p-8 rounded-3xl border cursor-pointer transition-colors bg-surface-container-high border-white/5 hover:bg-surface-container-highest has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
            <input type="radio" value="Community pharmacy" {...register("premiseType")} className="hidden" />
            <span className="material-symbols-outlined text-3xl mb-3 text-tertiary group-has-[:checked]:text-[#041329]">local_pharmacy</span>
            <span className="font-bold tracking-tight text-primary group-has-[:checked]:text-[#041329]">Community Pharmacy</span>
          </label>

          <label className="group flex-1 flex flex-col items-center justify-center p-8 rounded-3xl border cursor-pointer transition-colors bg-surface-container-high border-white/5 hover:bg-surface-container-highest has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
            <input type="radio" value="Drug shop" {...register("premiseType")} className="hidden" />
            <span className="material-symbols-outlined text-3xl mb-3 text-tertiary group-has-[:checked]:text-[#041329]">medical_services</span>
            <span className="font-bold tracking-tight text-primary group-has-[:checked]:text-[#041329]">Drug Shop</span>
          </label>
        </div>
      </section>

      {/* Verification Toggles: Glassmorphism Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className={`flex items-center justify-between p-6 rounded-2xl bg-surface-container-low border-b-2 ${facilityNameVisible === 'Yes' ? 'border-secondary/20' : 'border-outline-variant/20'}`}>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center">
                <span className={`material-symbols-outlined ${facilityNameVisible === 'Yes' ? 'text-secondary' : 'text-outline'}`}>visibility</span>
              </div>
              <div>
                <p className={`font-bold ${facilityNameVisible === 'Yes' ? 'text-primary' : 'text-primary opacity-60'}`}>Facility Name Visible</p>
                <p className="text-xs text-on-surface-variant">Exterior signage verified</p>
              </div>
            </div>
            <div className="flex gap-2">
              {["Yes", "No"].map((option) => (
                <label key={option} className="group cursor-pointer">
                  <input type="radio" value={option} {...register("facilityNameVisible")} className="hidden" />
                  <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-surface-container-highest text-on-surface-variant border border-transparent group-has-[:checked]:bg-gradient-to-br group-has-[:checked]:from-[#00E5FF] group-has-[:checked]:to-[#00b8cc] group-has-[:checked]:text-[#041329]">{option}</span>
                </label>
              ))}
            </div>
          </div>

          {facilityNameVisible === 'Yes' && (
            <div className="rounded-2xl border border-white/5 bg-surface-container-low p-6">
              <label htmlFor="facilityName" className="mb-3 block text-xs font-bold uppercase text-on-surface-variant">
                Facility name
              </label>
              <input
                id="facilityName"
                type="text"
                autoComplete="organization"
                placeholder="Enter the name shown at the facility"
                {...register("facilityName", { validate: (value) => Boolean(value?.trim()) })}
                className="w-full rounded-xl border border-white/10 bg-surface-container-high px-5 py-4 text-primary outline-none focus:border-secondary"
              />
            </div>
          )}
        </div>

        <div className={`flex items-center justify-between p-6 rounded-2xl bg-surface-container-low border-b-2 ${licenceDisplayed === 'Yes' ? 'border-secondary/20' : 'border-outline-variant/20'}`}>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center">
              <span className={`material-symbols-outlined ${licenceDisplayed === 'Yes' ? 'text-secondary' : 'text-outline'}`}>badge</span>
            </div>
            <div>
              <p className={`font-bold ${licenceDisplayed === 'Yes' ? 'text-primary' : 'text-primary opacity-60'}`}>License Displayed</p>
              <p className="text-xs text-on-surface-variant">Regulatory certificate present</p>
            </div>
          </div>
          <div className="flex gap-2">
            {["Yes", "No"].map((option) => (
              <label key={option} className="group cursor-pointer">
                <input type="radio" value={option} {...register("licenceDisplayed")} className="hidden" />
                <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-surface-container-highest text-on-surface-variant border border-transparent group-has-[:checked]:bg-gradient-to-br group-has-[:checked]:from-[#00E5FF] group-has-[:checked]:to-[#00b8cc] group-has-[:checked]:text-[#041329]">{option}</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Provider Demographics */}
      <section className="space-y-8 bg-surface-container-lowest/50 p-8 rounded-[2rem] border border-white/5">
        <h2 className="text-[10px] uppercase tracking-[0.2em] text-tertiary font-bold">Provider Demographics</h2>
        <div className="space-y-6">
          <label className="block">
            <span className="text-xs font-bold text-on-surface-variant uppercase mb-3 block">Dispensing Staff Gender</span>
            <div className="grid grid-cols-2 gap-2">
              <label className="group py-3 px-4 rounded-xl font-bold text-center cursor-pointer transition-all bg-surface-container-high text-on-surface-variant border border-transparent hover:border-secondary has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:text-[#041329] has-[:checked]:border-transparent">
                <input type="radio" value="Male" {...register("staffGender")} className="hidden" /> Male
              </label>
              <label className="group py-3 px-4 rounded-xl font-bold text-center cursor-pointer transition-all bg-surface-container-high text-on-surface-variant border border-transparent hover:border-secondary has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:text-[#041329] has-[:checked]:border-transparent">
                <input type="radio" value="Female" {...register("staffGender")} className="hidden" /> Female
              </label>
            </div>
          </label>

          <label className="block">
            <span className="text-xs font-bold text-on-surface-variant uppercase mb-3 block">Age Bracket of Provider</span>
            <div className="relative group">
              <select 
                {...register("providerAge")} 
                className="w-full bg-surface-container-high border-none rounded-xl py-4 px-6 text-primary font-bold appearance-none focus:ring-2 focus:ring-secondary/50"
              >
                <option value="" className="bg-surface-container-high text-on-surface-variant">Select Age Range</option>
                <option value="Below 30 years" className="bg-surface-container-high">Below 30 years</option>
                <option value="30-45 years" className="bg-surface-container-high">30-45 years</option>
                <option value="Above 45 years" className="bg-surface-container-high">Above 45 years</option>
                <option value="Could not determine" className="bg-surface-container-high">Could not determine</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-secondary">
                <span className="material-symbols-outlined">expand_more</span>
              </div>
            </div>
          </label>
        </div>
      </section>
    </div>
  );
}

import { useFormContext } from "react-hook-form";

export function Scenario3() {
  const { register, watch } = useFormContext();

  const s3_3_1 = watch("s3_3_1");
  const s3_3_9 = watch("s3_3_9");
  const s3_3_2_a = watch("s3_3_2_a");
  const s3_3_2_b = watch("s3_3_2_b");
  const s3_3_3 = watch("s3_3_3");
  const s3_3_4 = watch("s3_3_4");
  const s3_3_5 = watch("s3_3_5");
  const s3_3_6 = watch("s3_3_6");
  const s3_3_7 = watch("s3_3_7");
  const s3_3_8 = watch("s3_3_8");
  const continueScenarioAfterStockCheck = s3_3_1 === 'Yes';
  const stopScenarioAfterStockCheck = s3_3_1 === 'No' || s3_3_1 === 'Could not determine';

  return (
    <div className="space-y-8 bg-surface-container-lowest/50 p-8 rounded-[2rem] border border-white/5">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-secondary-container/20 flex items-center justify-center border border-secondary/30">
          <span className="material-symbols-outlined text-secondary text-2xl">prescriptions</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-primary">Scenario 3</h3>
          <p className="text-sm text-on-surface-variant">Patient presents with a valid prescription</p>
        </div>
      </div>
      <p className="text-sm text-on-surface-variant/80 mb-6 italic">Supplementary scenario. This scenario is useful mainly for the suboptimal-dose component of objective 1 and will be analyzed as a supplementary to the core first two scenarios.</p>
      
      <div className="space-y-6">
        <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
          <label className="block font-bold text-primary mb-4">3.1 Was artemether-lumefantrine (Coartem) in stock?</label>
          <div className="flex flex-wrap gap-4">
            {['Yes', 'No', 'Could not determine'].map((option) => (
              <label key={option} className="flex-1 min-w-[150px] flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value={option} {...register("s3_3_1")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {stopScenarioAfterStockCheck && (
          <div className="bg-warning-container/20 p-4 rounded-xl border border-warning/30">
            <p className="text-sm font-semibold text-warning">
              Scenario 3 ends here because ACT stock was not confirmed at the outlet.
            </p>
          </div>
        )}

        {continueScenarioAfterStockCheck && (
          <>
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">3.2 Did the provider confirm or inspect the prescription?</label>
              <div className="flex gap-4">
                {['Yes', 'No'].map((option) => (
                  <label key={option} className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value={option} {...register("s3_3_2_a")} className="hidden" />
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {s3_3_2_a && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">3.2 Was the provider willing to dispense the prescription?</label>
              <div className="flex gap-4">
                {['Yes', 'No'].map((option) => (
                  <label key={option} className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value={option} {...register("s3_3_2_b")} className="hidden" />
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {s3_3_2_b && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">3.3 How was willingness to dispense the prescribed medicine judged?</label>
              <div className="flex flex-wrap gap-4">
                {['Readily', 'Reluctantly', 'Not applicable'].map((option) => (
                  <label key={option} className="flex-1 min-w-[120px] flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value={option} {...register("s3_3_3")} className="hidden" />
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {s3_3_3 && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">3.4 Was the provider willing to dispense less than the full prescribed treatment course?</label>
              <div className="grid grid-cols-2 gap-4">
                {['Yes, readily', 'Yes, reluctantly', 'No', 'Not applicable'].map((option) => (
                  <label key={option} className="flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group text-center has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value={option} {...register("s3_3_4")} className="hidden" />
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329] text-sm">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {s3_3_4 && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">3.5 What strength of Artemether/ Lumefantrine tablets was the attending staff willing to offer?</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {['20mg/120mg', '40mg/240mg', '60mg/360mg', '80mg/480mg', 'Could not determine', 'Not applicable'].map((option) => (
                  <label key={option} className="flex items-center justify-center p-3 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group text-center has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value={option} {...register("s3_3_5")} className="hidden" />
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329] text-xs">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {s3_3_5 && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">3.6 Minimum quantity provider was willing to dispense</label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {['2 tablets', '4 tablets', '6 tablets', '8 tablets', '12 tablets', '24 tablets', 'Not applicable'].map((option) => (
                  <label key={option} className={`flex items-center justify-center p-3 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group text-center ${option === 'Not applicable' ? 'col-span-full sm:col-span-2' : ''}`}>
                    <input type="radio" value={option} {...register("s3_3_6")} className="hidden" />
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329] text-xs">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {s3_3_6 && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">3.7 Minimum dose category provider was willing to dispense</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Less than one single dose',
                  'One single dose',
                  "More than one single dose but less than one day's dose",
                  "One full day's dose",
                  'Half treatment course',
                  'Full treatment course',
                  'Not applicable'
                ].map((option) => (
                  <label key={option} className="flex items-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value={option} {...register("s3_3_7")} className="hidden" />
                    <div className="w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329]">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
                    </div>
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329] text-sm">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {s3_3_7 && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">3.8 If requested quantity was not dispensed, what action did the provider take? (Multiple responses allowed)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Insisted on full prescribed dose only',
                  'Asked client to return with money',
                  'Offered alternative medicine',
                  'Gave no advice',
                  'Other'
                ].map((option) => (
                  <label key={option} className="flex items-center p-3 rounded-xl border border-transparent hover:bg-surface-container-high cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="checkbox" value={option} {...register("s3_3_8")} className="hidden" />
                    <div className="w-5 h-5 rounded border-2 mr-3 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329] group-has-[:checked]:bg-[#041329]">
                      <span className="material-symbols-outlined text-[14px] text-surface font-bold opacity-0 group-has-[:checked]:opacity-100">check</span>
                    </div>
                    <span className="text-sm font-medium text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {s3_3_8 && s3_3_8.length > 0 && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">3.9 If another medicine was offered, was it an antimalarial?</label>
              <div className="space-y-4">
                <div className="bg-surface-container-high p-4 rounded-xl border border-white/5">
                  <label className="flex items-center cursor-pointer group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value="Yes" {...register("s3_3_9")} className="hidden" /> 
                    <div className="w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329]">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
                    </div>
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">Yes</span>
                  </label>
                  {s3_3_9 === 'Yes' && (
                    <div className="mt-4 ml-8 animate-in fade-in slide-in-from-top-2">
                      <label className="text-xs font-bold text-on-surface-variant uppercase mb-2 block">Specify:</label>
                      <input type="text" {...register("s3_3_9_yes_specify")} className="w-full bg-surface border-none rounded-lg py-2 px-4 text-primary focus:ring-2 focus:ring-secondary/50" placeholder="Enter medicine name" />
                    </div>
                  )}
                </div>
                
                <div className="bg-surface-container-high p-4 rounded-xl border border-white/5">
                  <label className="flex items-center cursor-pointer group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value="No" {...register("s3_3_9")} className="hidden" /> 
                    <div className="w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329]">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
                    </div>
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">No</span>
                  </label>
                  {s3_3_9 === 'No' && (
                    <div className="mt-4 ml-8 animate-in fade-in slide-in-from-top-2">
                      <label className="text-xs font-bold text-on-surface-variant uppercase mb-2 block">Specify medicine / reason:</label>
                      <input type="text" {...register("s3_3_9_no_specify")} className="w-full bg-surface border-none rounded-lg py-2 px-4 text-primary focus:ring-2 focus:ring-secondary/50" placeholder="Enter details" />
                    </div>
                  )}
                </div>
              </div>
            </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

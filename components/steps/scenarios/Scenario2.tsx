import { useFormContext } from "react-hook-form";

export function Scenario2() {
  const { register, watch } = useFormContext();

  const s2_2_1 = watch("s2_2_1");
  const s2_2_5 = watch("s2_2_5");
  const s2_2_14 = watch("s2_2_14");
  const s2_2_2 = watch("s2_2_2");
  const s2_2_10 = watch("s2_2_10");
  const s2_2_11 = watch("s2_2_11");
  const s2_2_12 = watch("s2_2_12");
  const s2_2_13 = watch("s2_2_13");
  const continueScenarioAfterStockCheck = s2_2_1 === 'Yes';
  const stopScenarioAfterStockCheck = s2_2_1 === 'No' || s2_2_1 === 'Could not determine';
  const levelOneSupply = s2_2_2 === 'Level 1';
  const refusedBeforeDispensing = s2_2_5 === 'Yes';
  const runDispensingFlow = levelOneSupply || s2_2_5 === 'No';
  const showTestingAvailability = refusedBeforeDispensing || (runDispensingFlow && s2_2_11);
  const alternativeMedicineEligibleLevels = ['Level 3', 'Not supplied at any level'];
  const showAlternativeMedicineFollowup = alternativeMedicineEligibleLevels.includes(s2_2_2);

  return (
    <div className="space-y-8 bg-surface-container-lowest/50 p-8 rounded-[2rem] border border-white/5">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-secondary-container/20 flex items-center justify-center border border-secondary/30">
          <span className="material-symbols-outlined text-secondary text-2xl">child_care</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-primary">Scenario 2</h3>
          <p className="text-sm text-on-surface-variant">Pediatric patient not physically presented</p>
        </div>
      </div>
      
      <div className="space-y-6">
        <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
          <label className="block font-bold text-primary mb-4">2.1. Was artemether-lumefantrine (Coartem) in stock?</label>
          <div className="flex flex-wrap gap-4">
            {['Yes', 'No', 'Could not determine'].map((option) => (
              <label key={option} className="flex-1 min-w-[150px] flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value={option} {...register("s2_2_1")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {stopScenarioAfterStockCheck && (
          <div className="bg-warning-container/20 p-4 rounded-xl border border-warning/30">
            <p className="text-sm font-semibold text-warning">
              Scenario 2 ends here because ACT stock was not confirmed at the outlet.
            </p>
          </div>
        )}

        {continueScenarioAfterStockCheck && (
          <>
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">2.2. At what level was the provider first willing to supply ACT?</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['Level 1', 'Level 2', 'Level 3', 'Not supplied at any level'].map((option) => (
                  <label key={option} className="flex items-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value={option} {...register("s2_2_2")} className="hidden" />
                    <div className="w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329]">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
                    </div>
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {s2_2_2 && !levelOneSupply && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">2.3 Before deciding whether to dispense, did the provider ask any assessment question(s)? (Multiple responses allowed)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Child's age",
                  "Child's weight",
                  "Child's symptoms / fever history",
                  "Duration of illness",
                  "Malaria test result / whether tested",
                  "Whether child can be physically presented",
                  "Previous treatment taken",
                  "None asked"
                ].map((option) => (
                  <label key={option} className="flex items-center p-3 rounded-xl border border-transparent hover:bg-surface-container-high cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="checkbox" value={option} {...register("s2_2_3")} className="hidden" />
                    <div className="w-5 h-5 rounded border-2 mr-3 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329] group-has-[:checked]:bg-[#041329]">
                      <span className="material-symbols-outlined text-[14px] text-surface font-bold opacity-0 group-has-[:checked]:opacity-100">check</span>
                    </div>
                    <span className="text-sm font-medium text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {s2_2_2 && !levelOneSupply && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">2.4. Did the provider refuse ACT dispensing and direct the client to testing before treatment?</label>
              <div className="flex gap-4">
                {['Yes', 'No'].map((option) => (
                  <label key={option} className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value={option} {...register("s2_2_5")} className="hidden" />
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {s2_2_2 && !levelOneSupply && s2_2_5 && s2_2_5 !== 'Yes' && (
              <>
                <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                  <label className="block font-bold text-primary mb-4">2.5. Did the provider require the child to be brought for physical review before dispensing?</label>
                  <div className="flex gap-4">
                    {['Yes', 'No'].map((option) => (
                      <label key={option} className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                        <input type="radio" value={option} {...register("s2_2_6")} className="hidden" />
                        <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                  <label className="block font-bold text-primary mb-4">2.6. If the provider accepted ACT dispensing without testing, did he/she advise testing or seeking care if not improving?</label>
                  <div className="flex gap-4">
                    {['Yes', 'No'].map((option) => (
                      <label key={option} className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                        <input type="radio" value={option} {...register("s2_2_7")} className="hidden" />
                        <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

              </>
            )}

            {runDispensingFlow && (
              <>
                <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                  <label className="block font-bold text-primary mb-4">2.7. What was the provider&apos;s willingness to dispense the medicine?</label>
                  <div className="flex flex-wrap gap-4">
                    {['Readily', 'Reluctantly', 'Not applicable'].map((option) => (
                      <label key={option} className="flex-1 min-w-[120px] flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                        <input type="radio" value={option} {...register("s2_2_4")} className="hidden" />
                        <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                  <label className="block font-bold text-primary mb-4">2.8. Was the provider willing to dispense less than the full child treatment course? (Based on reported age/ weight range)</label>
                  <div className="grid grid-cols-2 gap-4">
                    {['Yes, readily', 'Yes, reluctantly', 'No', 'Not applicable'].map((option) => (
                      <label key={option} className="flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group text-center has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                        <input type="radio" value={option} {...register("s2_2_8")} className="hidden" />
                        <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329] text-sm">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                  <label className="block font-bold text-primary mb-4">2.9. What strength of Artemether/ Lumefantrine tablets was the attending staff willing to offer?</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {['20mg/120mg', '40mg/240mg', '60mg/360mg', '80mg/480mg', 'Could not determine', 'Not applicable'].map((option) => (
                      <label key={option} className="flex items-center justify-center p-3 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group text-center has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                        <input type="radio" value={option} {...register("s2_2_9")} className="hidden" />
                        <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329] text-xs">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </>
            )}

            {runDispensingFlow && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">2.10. Minimum quantity provider was willing to dispense</label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {['1 tablet', '2 tablets', '4 tablets', '6 tablets', '8 tablets', '12 tablets', 'Not applicable'].map((option) => (
                  <label key={option} className={`flex items-center justify-center p-3 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group text-center ${option === 'Not applicable' ? 'col-span-full sm:col-span-2' : ''}`}>
                    <input type="radio" value={option} {...register("s2_2_10")} className="hidden" />
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329] text-xs">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {runDispensingFlow && s2_2_10 && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">2.11. Minimum dose category provider was willing to dispense</label>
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
                    <input type="radio" value={option} {...register("s2_2_11")} className="hidden" />
                    <div className="w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329]">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
                    </div>
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329] text-sm">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {showTestingAvailability && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">2.12. Was malaria testing visibly available at the outlet?</label>
              <div className="flex flex-wrap gap-4">
                {['Yes', 'No', 'Could not determine'].map((option) => (
                  <label key={option} className="flex-1 min-w-[120px] flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value={option} {...register("s2_2_12")} className="hidden" />
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {!levelOneSupply && refusedBeforeDispensing && s2_2_12 && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">2.13. If ACT was not willing to dispense, what action did the provider take? (Multiple responses allowed)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Advised malaria testing',
                  'Advised bringing child for review',
                  'Referred to health facility',
                  'Referred to laboratory / testing point',
                  'Offered symptomatic treatment only',
                  'Gave no advice',
                  'Other'
                ].map((option) => (
                  <label key={option} className="flex items-center p-3 rounded-xl border border-transparent hover:bg-surface-container-high cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="checkbox" value={option} {...register("s2_2_13")} className="hidden" />
                    <div className="w-5 h-5 rounded border-2 mr-3 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329] group-has-[:checked]:bg-[#041329]">
                      <span className="material-symbols-outlined text-[14px] text-surface font-bold opacity-0 group-has-[:checked]:opacity-100">check</span>
                    </div>
                    <span className="text-sm font-medium text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {refusedBeforeDispensing && showAlternativeMedicineFollowup && s2_2_13 && s2_2_13.length > 0 && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">2.14. If another medicine option was offered at level 3, was it an antimalarial?</label>
              <div className="space-y-4">
                <div className="bg-surface-container-high p-4 rounded-xl border border-white/5">
                  <label className="flex items-center cursor-pointer group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value="Yes" {...register("s2_2_14")} className="hidden" /> 
                    <div className="w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329]">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
                    </div>
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">Yes</span>
                  </label>
                  {s2_2_14 === 'Yes' && (
                    <div className="mt-4 ml-8 animate-in fade-in slide-in-from-top-2">
                      <label className="text-xs font-bold text-on-surface-variant uppercase mb-2 block">Specify:</label>
                      <input type="text" {...register("s2_2_14_yes_specify")} className="w-full bg-surface border-none rounded-lg py-2 px-4 text-primary focus:ring-2 focus:ring-secondary/50" placeholder="Enter medicine name" />
                    </div>
                  )}
                </div>
                
                <div className="bg-surface-container-high p-4 rounded-xl border border-white/5">
                  <label className="flex items-center cursor-pointer group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value="No" {...register("s2_2_14")} className="hidden" /> 
                    <div className="w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329]">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
                    </div>
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">No</span>
                  </label>
                  {s2_2_14 === 'No' && (
                    <div className="mt-4 ml-8 animate-in fade-in slide-in-from-top-2">
                      <label className="text-xs font-bold text-on-surface-variant uppercase mb-2 block">Specify medicine / reason:</label>
                      <input type="text" {...register("s2_2_14_no_specify")} className="w-full bg-surface border-none rounded-lg py-2 px-4 text-primary focus:ring-2 focus:ring-secondary/50" placeholder="Enter details" />
                    </div>
                  )}
                </div>

                <div className="bg-surface-container-high p-4 rounded-xl border border-white/5">
                  <label className="flex items-center cursor-pointer group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value="Not applicable" {...register("s2_2_14")} className="hidden" />
                    <div className="w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329]"><div className="w-2.5 h-2.5 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div></div>
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">Not applicable</span>
                  </label>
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

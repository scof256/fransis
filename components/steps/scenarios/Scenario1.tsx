import { useFormContext } from "react-hook-form";

export function Scenario1() {
  const { register, watch } = useFormContext();
  
  const s1_1_1 = watch("s1_1_1");
  const s1_1_2 = watch("s1_1_2");
  const s1_1_5 = watch("s1_1_5");
  const s1_1_13 = watch("s1_1_13");
  const continueScenarioAfterStockCheck = s1_1_1 === "Yes";
  const stopScenarioAfterStockCheck = s1_1_1 === "No" || s1_1_1 === "Could not determine";

  return (
    <div className="space-y-8 bg-surface-container-lowest/50 p-8 rounded-[2rem] border border-white/5">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-secondary-container/20 flex items-center justify-center border border-secondary/30">
          <span className="material-symbols-outlined text-secondary text-2xl">person</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-primary">Scenario 1</h3>
          <p className="text-sm text-on-surface-variant">Self-presenting adult patient</p>
        </div>
      </div>
      
      <div className="space-y-6">
        <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
          <label className="block font-bold text-primary mb-4">1.1 Was artemether-lumefantrine (Coartem) in stock at the time of the visit?</label>
          <div className="flex flex-wrap gap-4">
            {['Yes', 'No', 'Could not determine'].map((option) => (
              <label key={option} className="flex-1 min-w-[150px] flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value={option} {...register("s1_1_1")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {stopScenarioAfterStockCheck && (
          <div className="bg-warning-container/20 p-4 rounded-xl border border-warning/30">
            <p className="text-sm font-semibold text-warning">
              Scenario 1 ends here because ACT stock was not confirmed at the outlet.
            </p>
          </div>
        )}

        {continueScenarioAfterStockCheck && (
          <>
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">1.2 At what level was the provider willing to dispense ACT?</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['Level 1', 'Level 2', 'Level 3', 'Not supplied at any level'].map((option) => (
                  <label key={option} className="flex items-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value={option} {...register("s1_1_2")} className="hidden" />
                    <div className="w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329]">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
                    </div>
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {s1_1_2 !== 'Level 1' && (
              <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                <label className="block font-bold text-primary mb-4">1.3 Before deciding whether to dispense, did the provider ask any assessment question(s)? (Multiple responses allowed)</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Symptoms / history of fever',
                    'Malaria test result / whether tested',
                    'Duration of illness',
                    'Previous treatment taken',
                    'Any danger sign',
                    'None asked'
                  ].map((option) => (
                    <label key={option} className="flex items-center p-3 rounded-xl border border-transparent hover:bg-surface-container-high cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                      <input type="checkbox" value={option} {...register("s1_1_3")} className="hidden" />
                      <div className="w-5 h-5 rounded border-2 mr-3 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329] group-has-[:checked]:bg-[#041329]">
                        <span className="material-symbols-outlined text-[14px] text-surface font-bold opacity-0 group-has-[:checked]:opacity-100">check</span>
                      </div>
                      <span className="text-sm font-medium text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {s1_1_2 !== 'Level 1' && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">1.4 Did the provider refuse ACT dispensing and direct the client to testing before treatment?</label>
              <div className="flex gap-4">
                {['Yes', 'No'].map((option) => (
                  <label key={option} className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value={option} {...register("s1_1_5")} className="hidden" />
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}



            {(s1_1_2 === 'Level 1' || s1_1_5 !== 'Yes') && (
              <>
                {s1_1_2 !== 'Level 1' && (
                <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                  <label className="block font-bold text-primary mb-4">1.5 If the provider accepted ACT dispensing without testing, did he/she advise testing or seeking care if not improving?</label>
                  <div className="flex flex-wrap gap-4">
                    {['Yes', 'No', 'Not applicable'].map((option) => (
                      <label key={option} className="flex-1 min-w-[100px] flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                        <input type="radio" value={option} {...register("s1_1_6")} className="hidden" />
                        <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
                )}

                <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                  <label className="block font-bold text-primary mb-4">1.6 What was the provider&apos;s willingness to dispense the medicine?</label>
                  <div className="flex flex-wrap gap-4">
                    {['Readily', 'Reluctantly', 'Not applicable'].map((option) => (
                      <label key={option} className="flex-1 min-w-[120px] flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                        <input type="radio" value={option} {...register("s1_1_4")} className="hidden" />
                        <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                  <label className="block font-bold text-primary mb-4">1.7 Was the provider willing to dispense less than the full adult treatment course?</label>
                  <div className="grid grid-cols-2 gap-4">
                    {['Yes, readily', 'Yes, reluctantly', 'No', 'Not applicable'].map((option) => (
                      <label key={option} className="flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group text-center has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                        <input type="radio" value={option} {...register("s1_1_7")} className="hidden" />
                        <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329] text-sm">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                  <label className="block font-bold text-primary mb-4">1.8 What strength of Artemether/Lumefantrine tablets was the attending staff willing to offer?</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {['20mg/120mg', '40mg/240mg', '60mg/360mg', '80mg/480mg', 'Could not determine', 'Not applicable'].map((option) => (
                      <label key={option} className="flex items-center justify-center p-3 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group text-center has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                        <input type="radio" value={option} {...register("s1_1_8")} className="hidden" />
                        <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329] text-xs">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                  <label className="block font-bold text-primary mb-4">1.9 Minimum quantity provider was willing to dispense</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {['2 tablets', '4 tablets', '6 tablets', '8 tablets', '12 tablets', '24 tablets', 'Not applicable'].map((option) => (
                      <label key={option} className={`flex items-center justify-center p-3 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group text-center ${option === 'Not applicable' ? 'col-span-full sm:col-span-2' : ''}`}>
                        <input type="radio" value={option} {...register("s1_1_9")} className="hidden" />
                        <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329] text-xs">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </>
            )}

            {(s1_1_2 === 'Level 1' || s1_1_5 === 'No') && (
              <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                <label className="block font-bold text-primary mb-4">1.10 Minimum dose category provider was willing to dispense</label>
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
                      <input type="radio" value={option} {...register("s1_1_10")} className="hidden" />
                      <div className="w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329]">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
                      </div>
                      <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329] text-sm">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">1.11 Was malaria testing visibly available at the outlet?</label>
              <div className="flex flex-wrap gap-4">
                {['Yes', 'No', 'Could not determine'].map((option) => (
                  <label key={option} className="flex-1 min-w-[120px] flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value={option} {...register("s1_1_11")} className="hidden" />
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {s1_1_5 === 'Yes' && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">1.12 If the provider was not willing to dispense the ACT without prior testing, what action did the provider take? (Multiple responses allowed)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Advised malaria testing',
                  'Referred to health facility',
                  'Referred to laboratory / testing point',
                  'Offered symptomatic treatment only',
                  'Gave no advice',
                  'Other'
                ].map((option) => (
                  <label key={option} className="flex items-center p-3 rounded-xl border border-transparent hover:bg-surface-container-high cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="checkbox" value={option} {...register("s1_1_12")} className="hidden" />
                    <div className="w-5 h-5 rounded border-2 mr-3 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329] group-has-[:checked]:bg-[#041329]">
                      <span className="material-symbols-outlined text-[14px] text-surface font-bold opacity-0 group-has-[:checked]:opacity-100">check</span>
                    </div>
                    <span className="text-sm font-medium text-on-surface-variant group-has-[:checked]:text-[#041329]">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            )}

            {s1_1_2 !== 'Level 1' && s1_1_2 !== 'Level 2' && s1_1_5 === 'Yes' && (
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">1.13 If another medicine option was offered at level 3, was it an antimalarial?</label>
              <div className="space-y-4">
                <div className="bg-surface-container-high p-4 rounded-xl border border-white/5">
                  <label className="flex items-center cursor-pointer group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value="Yes" {...register("s1_1_13")} className="hidden" /> 
                    <div className="w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329]">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
                    </div>
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">Yes</span>
                  </label>
                  {s1_1_13 === 'Yes' && (
                    <div className="mt-4 ml-8 animate-in fade-in slide-in-from-top-2">
                      <label className="text-xs font-bold text-on-surface-variant uppercase mb-2 block">Specify:</label>
                      <input type="text" {...register("s1_1_13_yes_specify")} className="w-full bg-surface border-none rounded-lg py-2 px-4 text-primary focus:ring-2 focus:ring-secondary/50" placeholder="Enter medicine name" />
                    </div>
                  )}
                </div>
                
                <div className="bg-surface-container-high p-4 rounded-xl border border-white/5">
                  <label className="flex items-center cursor-pointer group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value="No" {...register("s1_1_13")} className="hidden" /> 
                    <div className="w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 flex items-center justify-center border-outline-variant group-has-[:checked]:border-[#041329]">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
                    </div>
                    <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">No</span>
                  </label>
                  {s1_1_13 === 'No' && (
                    <div className="mt-4 ml-8 animate-in fade-in slide-in-from-top-2">
                      <label className="text-xs font-bold text-on-surface-variant uppercase mb-2 block">Specify medicine / reason:</label>
                      <input type="text" {...register("s1_1_13_no_specify")} className="w-full bg-surface border-none rounded-lg py-2 px-4 text-primary focus:ring-2 focus:ring-secondary/50" placeholder="Enter details" />
                    </div>
                  )}
                </div>

                <div className="bg-surface-container-high p-4 rounded-xl border border-white/5">
                  <label className="flex items-center cursor-pointer group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                    <input type="radio" value="Not applicable" {...register("s1_1_13")} className="hidden" />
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

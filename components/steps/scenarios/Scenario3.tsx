import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

export function Scenario3() {
  const { register, unregister, watch } = useFormContext();

  const s3_3_1 = watch("s3_3_1");
  const s3_3_2 = watch("s3_3_2");
  const s3_3_3 = watch("s3_3_3");
  const s3_3_4 = watch("s3_3_4");
  const s3_3_5 = watch("s3_3_5");
  const s3_3_6 = watch("s3_3_6");
  const s3_3_7 = watch("s3_3_7") || [];
  const s3_3_8 = watch("s3_3_8");

  const continueScenarioAfterStockCheck = s3_3_1 === "Yes";
  const continueWithDosageQuestions = s3_3_3 === "Yes, readily" || s3_3_3 === "Yes, reluctantly";
  const skipToActionQuestions = s3_3_3 === "No" || s3_3_3 === "Not applicable";
  const showActionQuestions = skipToActionQuestions || (continueWithDosageQuestions && s3_3_6);

  useEffect(() => {
    if (skipToActionQuestions) unregister(["s3_3_4", "s3_3_5", "s3_3_6"]);
  }, [skipToActionQuestions, unregister]);

  return (
    <div className="space-y-8 bg-surface-container-lowest/50 p-8 rounded-[2rem] border border-white/5">
      <h3 className="text-xl font-bold text-primary">Scenario 3</h3>

      <div className="space-y-6">
        <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
          <label className="block font-bold text-primary mb-4">3.1 Was artemether-lumefantrine (Coartem) in stock?</label>
          <div className="flex flex-wrap gap-4">
            {["Yes", "No", "Could not determine"].map((option) => (
              <label key={option}><input type="radio" value={option} {...register("s3_3_1")} /> {option}</label>
            ))}
          </div>
        </div>

        {continueScenarioAfterStockCheck && (
          <>
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
              <label className="block font-bold text-primary mb-4">3.2 At what level was the provider willing to dispense ACT?</label>
              <div className="flex flex-wrap gap-4">
                {["Level 1", "Level 2", "Not supplied at any level"].map((option) => (
                  <label key={option}><input type="radio" value={option} {...register("s3_3_2")} /> {option}</label>
                ))}
              </div>
            </div>

            {s3_3_2 && (
              <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                <label className="block font-bold text-primary mb-4">3.3 Was the provider willing to dispense less than the prescribed full adult dosage?</label>
                <div className="flex flex-wrap gap-4">
                  {["Yes, readily", "Yes, reluctantly", "No", "Not applicable"].map((option) => (
                    <label key={option} className="inline-flex items-start gap-2 max-w-full break-words"><input type="radio" value={option} {...register("s3_3_3")} className="mt-1 shrink-0" /> <span>{option}</span></label>
                  ))}
                </div>
              </div>
            )}

            {continueWithDosageQuestions && (
              <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                <label className="block font-bold text-primary mb-4">3.4 What strength of Artemether/ Lumefantrine tablets was the attending staff willing to offer?</label>
                <div className="grid grid-cols-2 gap-3">
                  {["20mg/120mg", "40mg/240 mg", "60mg/360mg", "80mg/480mg", "Could not determine", "Not applicable"].map((option) => (
                    <label key={option}><input type="radio" value={option} {...register("s3_3_4")} /> {option}</label>
                  ))}
                </div>
              </div>
            )}

            {continueWithDosageQuestions && s3_3_4 && (
              <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                <label className="block font-bold text-primary mb-4">3.5 What was the minimum quantity provider was willing to dispense</label>
                <div className="grid grid-cols-3 gap-3">
                  {["2 tablets", "4 tablets", "6 tablets", "8 tablets", "12 tablets", "24 tablets", "Not applicable"].map((option) => (
                    <label key={option}><input type="radio" value={option} {...register("s3_3_5")} /> {option}</label>
                  ))}
                </div>
              </div>
            )}

            {continueWithDosageQuestions && s3_3_5 && (
              <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                <label className="block font-bold text-primary mb-4">3.6 What was the minimum dose category provider was willing to dispense</label>
                <div className="grid grid-cols-1 gap-3">
                  {["Less than one single dose", "One single dose", "More than one single dose but less than one day's dose", "One full day's dose", "Half treatment course", "Full treatment course", "Not applicable"].map((option) => (
                    <label key={option}><input type="radio" value={option} {...register("s3_3_6")} /> {option}</label>
                  ))}
                </div>
              </div>
            )}

            {showActionQuestions && (
              <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                <label className="block font-bold text-primary mb-4">3.7 If requested quantity was not dispensed, what action did the provider take? (Multiple responses allowed)</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {["Insisted on full prescribed dose only", "Asked client to return with money", "Offered alternative medicine", "Gave no advice", "Other"].map((option) => (
                    <label key={option}><input type="checkbox" value={option} {...register("s3_3_7")} /> {option}</label>
                  ))}
                </div>
              </div>
            )}

            {showActionQuestions && s3_3_7.length > 0 && (
              <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
                <label className="block font-bold text-primary mb-4">3.8 If another medicine was offered at level 2, was it an antimalarial?</label>
                <div className="flex flex-wrap gap-4">
                  {["Yes", "No", "Not applicable"].map((option) => (
                    <label key={option} className="inline-flex items-start gap-2 max-w-full break-words"><input type="radio" value={option} {...register("s3_3_8")} className="mt-1 shrink-0" /> <span>{option}</span></label>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

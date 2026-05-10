"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useRouter } from "next/navigation";
import { BasicInfoStep } from "./steps/BasicInfoStep";
import { OutletDetailsStep } from "./steps/OutletDetailsStep";
import { ScenarioSelectionStep } from "./steps/ScenarioSelectionStep";
import { AssessmentStep } from "./steps/AssessmentStep";
import { OutcomesStep } from "./steps/OutcomesStep";

const STEPS = [
  { id: 1, name: 'Basic Information' },
  { id: 2, name: 'Outlet Details' },
  { id: 3, name: 'Scenario Selection' },
  { id: 4, name: 'Assessment' },
  { id: 5, name: 'Outcomes' }
];

const FIELD_LABELS: Record<string, string> = {
  s1_1_1: "1.1 ACT in stock",
  s1_1_2: "1.2 Level willing to dispense ACT",
  s1_1_3: "1.3 Assessment questions asked",
  s1_1_4: "1.6 Willingness to dispense medicine",
  s1_1_5: "1.4 Refused ACT and referred to testing",
  s1_1_6: "1.5 Advised testing/seeking care if not improving",
  s1_1_7: "1.7 Willing to dispense less than full adult course",
  s1_1_8: "1.8 Artemether/Lumefantrine tablet strength offered",
  s1_1_9: "1.9 Minimum quantity willing to dispense",
  s1_1_10: "1.10 Minimum dose category willing to dispense",
  s1_1_11: "1.11 Malaria testing visibly available",
  s1_1_12: "1.12 Action taken when ACT was not dispensed",
  s1_1_13: "1.13 Another medicine at level 3 was antimalarial",
  s1_1_13_yes_specify: "1.13 Specify medicine",
  s1_1_13_no_specify: "1.13 Specify medicine/reason",
  s2_2_1: "2.1 ACT in stock",
  s2_2_2: "2.2 First level willing to supply ACT",
  s2_2_3: "2.3 Assessment questions asked",
  s2_2_4: "2.7 Willingness to dispense medicine",
  s2_2_5: "2.4 Refused ACT and referred to testing",
  s2_2_6: "2.5 Required child physical review",
  s2_2_7: "2.6 Advised testing/seeking care if not improving",
  s2_2_8: "2.8 Willing to dispense less than full child course",
  s2_2_9: "2.9 Artemether/Lumefantrine tablet strength offered",
  s2_2_10: "2.10 Minimum quantity willing to dispense",
  s2_2_11: "2.11 Minimum dose category willing to dispense",
  s2_2_12: "2.12 Malaria testing visibly available",
  s2_2_13: "2.13 Action taken if ACT not dispensed",
  s2_2_14: "2.14 Another medicine at level 3 was antimalarial",
  s2_2_14_yes_specify: "2.14 Specify medicine",
  s2_2_14_no_specify: "2.14 Specify reason",
  s3_3_1: "3.1 ACT in stock",
  s3_3_2_a: "3.2 Confirmed/inspected prescription",
  s3_3_2_b: "3.2 Willing to dispense prescription",
  s3_3_3: "3.3 Willingness judgment",
  s3_3_4: "3.4 Willing to dispense less than full prescribed course",
  s3_3_5: "3.5 Artemether/Lumefantrine tablet strength offered",
  s3_3_6: "3.6 Minimum quantity willing to dispense",
  s3_3_7: "3.7 Minimum dose category willing to dispense",
  s3_3_8: "3.8 Action if requested quantity not dispensed",
  s3_3_9: "3.9 Another medicine offered was antimalarial",
  s3_3_9_yes_specify: "3.9 Specify medicine",
  s3_3_9_no_specify: "3.9 Specify medicine/reason"
};

export default function DataCollectionForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const [showMissingFieldsBanner, setShowMissingFieldsBanner] = useState(true);
  
  const methods = useForm({
    mode: "onChange"
  });

  const { handleSubmit, trigger, reset, getValues } = methods;
  const scenario = methods.watch("scenario");
  const s1_1_1 = methods.watch("s1_1_1");
  const s2_2_1 = methods.watch("s2_2_1");
  const s3_3_1 = methods.watch("s3_3_1");
  const values = methods.watch();
  const readableMissingFields = missingFields.map((field) => FIELD_LABELS[field] ?? field);
  const shouldSubmitFromAssessment =
    currentStep === 4 &&
    ((scenario === "1" && (s1_1_1 === "No" || s1_1_1 === "Could not determine")) ||
      (scenario === "2" && (s2_2_1 === "No" || s2_2_1 === "Could not determine")) ||
      (scenario === "3" && (s3_3_1 === "No" || s3_3_1 === "Could not determine")));

  const nextStep = async () => {
    let fieldsToValidate: string[] = [];
    
    if (currentStep === 1) {
      fieldsToValidate = ['interviewerCode', 'date', 'time', 'outletId', 'district', 'county', 'subCounty'];
    } else if (currentStep === 3) {
      fieldsToValidate = ['scenario'];
    } else if (currentStep === 2) {
      fieldsToValidate = ['settingType', 'premiseType', 'staffGender', 'providerAge', 'facilityNameVisible', 'licenceDisplayed'];
    } else if (currentStep === 4) {
      if (scenario === "1") {
        fieldsToValidate = ['s1_1_1'];
        if (values.s1_1_1 === "Yes") {
          fieldsToValidate.push('s1_1_2');
          const levelOneSupply = values.s1_1_2 === 'Level 1';
          const nonLevelOnePath = values.s1_1_2 && values.s1_1_2 !== 'Level 1';

          if (nonLevelOnePath) {
            fieldsToValidate.push('s1_1_3', 's1_1_5');
            if (values.s1_1_5 === 'No') {
              fieldsToValidate.push('s1_1_6');
            }
          }

          const runDispensingFlow = levelOneSupply || values.s1_1_5 === 'No';
          if (runDispensingFlow) {
            fieldsToValidate.push('s1_1_4', 's1_1_7', 's1_1_8', 's1_1_9', 's1_1_10');
          }

          fieldsToValidate.push('s1_1_11');
          if (values.s1_1_5 === 'Yes') {
            fieldsToValidate.push('s1_1_12');
          }

          if (values.s1_1_2 === 'Level 3' && (values.s1_1_5 === 'Yes' || values.s1_1_5 === 'No')) {
            fieldsToValidate.push('s1_1_13');
            if (values.s1_1_13 === 'Yes') fieldsToValidate.push('s1_1_13_yes_specify');
            if (values.s1_1_13 === 'No') fieldsToValidate.push('s1_1_13_no_specify');
          }
        }
      } else if (scenario === "2") {
        fieldsToValidate = ['s2_2_1'];
        if (values.s2_2_1 === 'Yes') {
          fieldsToValidate.push('s2_2_2');
          const levelOneSupply = values.s2_2_2 === 'Level 1';
          const nonLevelOnePath = values.s2_2_2 && values.s2_2_2 !== 'Level 1';
          const alternativeMedicineEligibleLevels = ['Level 3', 'Not supplied at any level'];
          const showAlternativeMedicineFollowup = alternativeMedicineEligibleLevels.includes(values.s2_2_2);

          if (nonLevelOnePath) {
            fieldsToValidate.push('s2_2_3', 's2_2_5');
          }

          const runDispensingFlow = levelOneSupply || values.s2_2_5 === 'No';
          if (nonLevelOnePath && values.s2_2_5 === 'No') {
            fieldsToValidate.push('s2_2_6', 's2_2_7');
          }

          if (runDispensingFlow) {
            fieldsToValidate.push('s2_2_4', 's2_2_8', 's2_2_9', 's2_2_10', 's2_2_11', 's2_2_12');
          }

          if (values.s2_2_5 === 'Yes') {
            fieldsToValidate.push('s2_2_12');
          }

          if (!levelOneSupply && values.s2_2_5 === 'Yes' && values.s2_2_12) {
            fieldsToValidate.push('s2_2_13');
          }

          if (values.s2_2_5 === 'Yes' && showAlternativeMedicineFollowup && values.s2_2_13 && values.s2_2_13.length > 0) {
            fieldsToValidate.push('s2_2_14');
            if (values.s2_2_14 === 'Yes') fieldsToValidate.push('s2_2_14_yes_specify');
            if (values.s2_2_14 === 'No') fieldsToValidate.push('s2_2_14_no_specify');
          }
        }
      } else if (scenario === "3") {
        fieldsToValidate = ['s3_3_1'];
        if (values.s3_3_1 === 'Yes') {
          fieldsToValidate.push('s3_3_2_a');
          if (values.s3_3_2_a) fieldsToValidate.push('s3_3_2_b');
          if (values.s3_3_2_b) fieldsToValidate.push('s3_3_3');
          if (values.s3_3_3) fieldsToValidate.push('s3_3_4');
          if (values.s3_3_4) fieldsToValidate.push('s3_3_5');
          if (values.s3_3_5) fieldsToValidate.push('s3_3_6');
          if (values.s3_3_6) fieldsToValidate.push('s3_3_7');
          if (values.s3_3_7) fieldsToValidate.push('s3_3_8');
          if (values.s3_3_8 && values.s3_3_8.length > 0) {
            fieldsToValidate.push('s3_3_9');
            if (values.s3_3_9 === 'Yes') fieldsToValidate.push('s3_3_9_yes_specify');
            if (values.s3_3_9 === 'No') fieldsToValidate.push('s3_3_9_no_specify');
          }
        }
      }
    } else if (currentStep === 5) {
      if (scenario === "1") fieldsToValidate = ['s1_outcome_a', 's1_outcome_b'];
      if (scenario === "2") fieldsToValidate = ['s2_outcome_a', 's2_outcome_b'];
      if (scenario === "3") fieldsToValidate = ['s3_outcome_a', 's3_outcome_b'];
    }

    const isStepValid = await trigger(fieldsToValidate);
    const formValues = getValues();
    const missing = fieldsToValidate.filter((field) => {
      const value = formValues[field];
      if (Array.isArray(value)) return value.length === 0;
      return value === undefined || value === null || value === '';
    });
    const hasAllRequiredValues = missing.length === 0;
    
    if (isStepValid && hasAllRequiredValues) {
      setMissingFields([]);
      setShowMissingFieldsBanner(true);
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
      window.scrollTo(0, 0);
    } else if (!hasAllRequiredValues) {
      setMissingFields(missing);
      setShowMissingFieldsBanner(true);
    } else {
      setMissingFields(fieldsToValidate);
      setShowMissingFieldsBanner(true);
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo(0, 0);
  };

  const submitData = async (data: any) => {
    setIsSubmitting(true);
    try {
      const getCircularReplacer = () => {
        const seen = new WeakSet();
        return (key: string, value: any) => {
          if (typeof value === "object" && value !== null) {
            if (seen.has(value)) {
              return "[Circular]";
            }
            seen.add(value);
          }
          if (value instanceof HTMLElement) {
            console.error(`Field ${key} is an HTMLElement!`, value);
            return '[HTMLElement]';
          }
          if (value && typeof value === 'object' && 'nativeEvent' in value) {
            console.error(`Field ${key} is an Event!`, value);
            return '[Event]';
          }
          return value;
        };
      };

      const response = await fetch('/api/data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data, getCircularReplacer()),
      });
      
      if (response.ok) {
        alert("Data saved successfully!");
        reset();
        setCurrentStep(1);
        window.scrollTo(0, 0);
      } else {
        alert("Failed to save data.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred while saving data.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      {/* Progress Indicator */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-bold tracking-[0.2em] text-secondary uppercase">Mission Progress</span>
          <span className="text-[10px] font-bold tracking-[0.2em] text-secondary">0{currentStep} / 0{STEPS.length}</span>
        </div>
        <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-secondary to-secondary-container shadow-[0_0_10px_rgba(0,227,253,0.5)] transition-all duration-500"
            style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
          ></div>
        </div>
        {missingFields.length > 0 && (
          <p className="mt-3 text-xs text-warning font-semibold">
            Missing before next step: {readableMissingFields.join(", ")}
          </p>
        )}
      </div>

      {/* Step Header */}
      <section className="mb-12">
        <h1 className="text-display-lg text-4xl md:text-5xl font-extrabold tracking-tighter text-primary leading-none mb-4">
          {STEPS.find(s => s.id === currentStep)?.name}
        </h1>
      </section>
      
      <FormProvider {...methods}>
        <form onSubmit={(e) => e.preventDefault()}>
          
          <div className="min-h-[400px]">
            {currentStep === 1 && <BasicInfoStep />}
            {currentStep === 2 && <OutletDetailsStep />}
            {currentStep === 3 && <ScenarioSelectionStep />}
            {currentStep === 4 && <AssessmentStep />}
            {currentStep === 5 && <OutcomesStep />}
          </div>

          {/* Bottom Navigation Shell */}
          {missingFields.length > 0 && showMissingFieldsBanner && (
            <div className="fixed bottom-24 left-4 right-4 z-50 rounded-xl border border-warning/40 bg-warning-container/20 px-4 py-3 text-warning backdrop-blur-xl">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-wide mb-1">Please complete these fields:</p>
                <button
                  type="button"
                  onClick={() => setShowMissingFieldsBanner(false)}
                  className="text-xs font-bold uppercase tracking-wide text-warning/90 hover:text-warning"
                >
                  Close
                </button>
              </div>
              <p className="text-xs break-words">{readableMissingFields.join(", ")}</p>
            </div>
          )}

          <nav className="bg-[#27354c]/30 backdrop-blur-2xl fixed bottom-0 left-0 w-full h-20 z-50 flex justify-around items-center px-4 pb-safe rounded-t-2xl border-t border-white/10 shadow-[0_-8px_32px_rgba(0,0,0,0.4)]">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 1 || isSubmitting}
              className={`flex flex-col items-center justify-center px-8 py-2 transition-all active:scale-98 active:brightness-110 ${currentStep === 1 || isSubmitting ? 'text-[#bac9cc] opacity-30 cursor-not-allowed' : 'text-[#bac9cc] opacity-80 hover:bg-white/5'}`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>arrow_back_ios</span>
              <span className="font-manrope font-bold text-[10px] tracking-widest mt-1 uppercase">Previous</span>
            </button>
            
            {currentStep < STEPS.length && !shouldSubmitFromAssessment ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex flex-col items-center justify-center bg-gradient-to-br from-[#00E5FF] to-[#00b8cc] text-[#041329] rounded-xl px-12 py-2 shadow-[0_0_15px_rgba(0,229,255,0.4)] hover:opacity-90 transition-all active:scale-98 active:brightness-110"
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>arrow_forward_ios</span>
                <span className="font-manrope font-bold text-[10px] tracking-widest mt-1 uppercase">Next</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit(submitData)}
                disabled={isSubmitting}
                className="flex flex-col items-center justify-center bg-gradient-to-br from-[#00E5FF] to-[#00b8cc] text-[#041329] rounded-xl px-12 py-2 shadow-[0_0_15px_rgba(0,229,255,0.4)] hover:opacity-90 transition-all active:scale-98 active:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>upload</span>
                <span className="font-manrope font-bold text-[10px] tracking-widest mt-1 uppercase">{isSubmitting ? "Saving..." : "Submit"}</span>
              </button>
            )}
          </nav>
        </form>
      </FormProvider>
    </div>
  );
}

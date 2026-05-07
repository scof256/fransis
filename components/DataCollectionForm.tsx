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

export default function DataCollectionForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const methods = useForm({
    mode: "onChange"
  });

  const { handleSubmit, trigger, reset, getValues } = methods;
  const scenario = methods.watch("scenario");
  const s1_1_1 = methods.watch("s1_1_1");
  const s2_2_1 = methods.watch("s2_2_1");
  const s3_3_1 = methods.watch("s3_3_1");
  const values = methods.watch();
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
          fieldsToValidate.push('s1_1_2', 's1_1_4', 's1_1_10', 's1_1_11', 's1_1_12', 's1_1_13');
          if (values.s1_1_2 !== 'Level 1') {
            fieldsToValidate.push('s1_1_3', 's1_1_5', 's1_1_6');
          }
          if (values.s1_1_2 === 'Level 1' || values.s1_1_5 !== 'Yes') {
            fieldsToValidate.push('s1_1_7', 's1_1_8', 's1_1_9');
          }
          if (values.s1_1_13 === 'Yes') fieldsToValidate.push('s1_1_13_yes_specify');
          if (values.s1_1_13 === 'No') fieldsToValidate.push('s1_1_13_no_specify');
        }
      } else if (scenario === "2") {
        fieldsToValidate = ['s2_2_1'];
        if (values.s2_2_1 === 'Yes') {
          fieldsToValidate.push('s2_2_2', 's2_2_3', 's2_2_4', 's2_2_5');
          if (values.s2_2_5 && values.s2_2_5 !== 'Yes') {
            fieldsToValidate.push('s2_2_6', 's2_2_7', 's2_2_8', 's2_2_9', 's2_2_10', 's2_2_11', 's2_2_12', 's2_2_13', 's2_2_14');
            if (values.s2_2_14 === 'Yes') fieldsToValidate.push('s2_2_14_yes_specify');
            if (values.s2_2_14 === 'No') fieldsToValidate.push('s2_2_14_no_specify');
          }
        }
      } else if (scenario === "3") {
        fieldsToValidate = ['s3_3_1'];
        if (values.s3_3_1 === 'Yes') {
          fieldsToValidate.push('s3_3_2_a', 's3_3_2_b', 's3_3_3', 's3_3_4', 's3_3_5', 's3_3_6', 's3_3_7', 's3_3_8', 's3_3_9');
          if (values.s3_3_9 === 'Yes') fieldsToValidate.push('s3_3_9_yes_specify');
          if (values.s3_3_9 === 'No') fieldsToValidate.push('s3_3_9_no_specify');
        }
      }
    } else if (currentStep === 5) {
      if (scenario === "1") fieldsToValidate = ['s1_outcome_a', 's1_outcome_b'];
      if (scenario === "2") fieldsToValidate = ['s2_outcome_a', 's2_outcome_b'];
      if (scenario === "3") fieldsToValidate = ['s3_outcome_a', 's3_outcome_b'];
    }

    const isStepValid = await trigger(fieldsToValidate);
    const formValues = getValues();
    const hasAllRequiredValues = fieldsToValidate.every((field) => {
      const value = formValues[field];
      if (Array.isArray(value)) return value.length > 0;
      return value !== undefined && value !== null && value !== '';
    });
    
    if (isStepValid && hasAllRequiredValues) {
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
      window.scrollTo(0, 0);
    } else if (!hasAllRequiredValues) {
      alert("Please complete all required entries before continuing.");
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

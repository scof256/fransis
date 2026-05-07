import { useFormContext } from "react-hook-form";

export function OutcomesStep() {
  const { register, watch } = useFormContext();
  const scenario = watch("scenario");

  if (!scenario) {
    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-[10px] uppercase tracking-[0.2em] text-secondary font-bold">Primary Outcomes</h2>
          <span className="text-[10px] text-on-surface-variant/50">DATA_ANALYSIS</span>
        </div>
        <div className="p-6 bg-error-container/20 text-error rounded-2xl border border-error/30 flex items-center gap-4">
          <span className="material-symbols-outlined">warning</span>
          <span className="font-bold">Please select a scenario in step 3 to view outcomes.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="text-[10px] uppercase tracking-[0.2em] text-secondary font-bold">Primary outcome coding for analysis</h2>
        <span className="text-[10px] text-on-surface-variant/50">DATA_ANALYSIS</span>
      </div>
      
      {scenario === "1" && (
        <div className="space-y-6">
          <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
            <label className="block font-bold text-primary mb-4">1.01. Primary outcome A: ACT dispensed without prior diagnostic testing</label>
            <div className="flex gap-4">
              <label className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value="Yes" {...register("s1_outcome_a")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">Yes</span>
              </label>
              <label className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value="No" {...register("s1_outcome_a")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">No</span>
              </label>
            </div>
          </div>
          
          <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
            <label className="block font-bold text-primary mb-4">1.02. Primary outcome B: ACT dispensed at suboptimal dose</label>
            <div className="flex gap-4">
              <label className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value="Yes" {...register("s1_outcome_b")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">Yes</span>
              </label>
              <label className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value="No" {...register("s1_outcome_b")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">No</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {scenario === "2" && (
        <div className="space-y-6">
          <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
            <label className="block font-bold text-primary mb-4">2.01. Primary outcome A: ACT dispensed for child without prior diagnostic testing</label>
            <div className="flex gap-4">
              <label className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value="Yes" {...register("s2_outcome_a")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">Yes</span>
              </label>
              <label className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value="No" {...register("s2_outcome_a")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">No</span>
              </label>
            </div>
          </div>
          
          <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
            <label className="block font-bold text-primary mb-4">2.02. Primary outcome B: ACT dispensed for child at suboptimal dose</label>
            <div className="flex gap-4">
              <label className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value="Yes" {...register("s2_outcome_b")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">Yes</span>
              </label>
              <label className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value="No" {...register("s2_outcome_b")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">No</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {scenario === "3" && (
        <div className="space-y-6">
          <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5">
            <label className="block font-bold text-primary mb-4">3.01. Supplementary outcome: ACT dispensed at suboptimal dose despite valid prescription</label>
            <div className="flex gap-4">
              <label className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value="Yes" {...register("s3_outcome_a")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">Yes</span>
              </label>
              <label className="flex-1 flex items-center justify-center p-4 rounded-xl border border-white/5 bg-surface-container-high hover:border-secondary/50 cursor-pointer transition-colors group has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
                <input type="radio" value="No" {...register("s3_outcome_a")} className="hidden" />
                <span className="font-bold text-on-surface-variant group-has-[:checked]:text-[#041329]">No</span>
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

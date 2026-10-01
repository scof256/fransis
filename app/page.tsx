import DataCollectionForm from "@/components/DataCollectionForm";
import { Show, SignInButton, SignUpButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <>
      <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto">
        <Show when="signed-out">
          <section className="mx-auto mt-12 max-w-xl rounded-[2rem] border border-cyan-300/20 bg-[#071a32]/95 p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-10">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-300">
              <span className="material-symbols-outlined text-3xl" aria-hidden="true">shield_person</span>
            </div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Secure data collection</p>
            <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-[#e7ecff] sm:text-4xl">Sign in before starting an interview</h1>
            <p className="mx-auto mb-8 max-w-md text-sm leading-6 text-[#bac9cc] sm:text-base">
              Every submission is securely attributed to your account and recorded with a UTC audit timestamp for accountable fieldwork.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <SignInButton mode="modal">
                <button type="button" className="rounded-xl bg-gradient-to-br from-[#00e5ff] to-[#00b8cc] px-7 py-3 text-sm font-extrabold uppercase tracking-widest text-[#041329] shadow-[0_0_20px_rgba(0,229,255,0.3)] transition hover:brightness-110">
                  Sign in
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button type="button" className="rounded-xl border border-white/15 bg-white/5 px-7 py-3 text-sm font-bold uppercase tracking-widest text-[#e7ecff] transition hover:bg-white/10">
                  Create account
                </button>
              </SignUpButton>
            </div>
          </section>
        </Show>
        <Show when="signed-in">
          <DataCollectionForm />
        </Show>
      </main>
    </>
  );
}

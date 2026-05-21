"use client";

export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-void" />
      <div className="grid-floor absolute inset-0" />

      <div
        className="absolute left-1/2 top-0 h-[55vh] w-full max-w-4xl -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgb(109 40 217 / 0.12), transparent 72%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 h-[40vh] w-[45vw]"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 100% 100%, rgb(88 28 135 / 0.08), transparent 70%)",
        }}
      />

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
    </div>
  );
}

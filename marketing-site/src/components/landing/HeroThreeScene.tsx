export function HeroThreeScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Mesh 1: Floating purple ambient sphere (top-left) */}
      <div
        className="absolute -top-16 -left-20 h-[380px] w-[380px] rounded-full bg-[#5D3FC2] opacity-[0.14] blur-3xl animate-[float_6s_ease-in-out_infinite]"
        style={{ transform: "translate3d(0, 0, 0)", willChange: "transform" }}
      />

      {/* Mesh 2: Floating lavender torus glow (mid-right) */}
      <div
        className="absolute top-1/4 -right-16 h-[340px] w-[340px] rounded-full bg-[#7B57EA] opacity-[0.12] blur-3xl animate-[float_7s_ease-in-out_2s_infinite]"
        style={{ transform: "translate3d(0, 0, 0)", willChange: "transform" }}
      />

      {/* Mesh 3: Floating deep violet icosahedron glow (lower-center) */}
      <div
        className="absolute -bottom-20 left-1/4 h-[320px] w-[320px] rounded-full bg-[#2D176F] opacity-[0.09] blur-3xl animate-[float_8s_ease-in-out_1s_infinite]"
        style={{ transform: "translate3d(0, 0, 0)", willChange: "transform" }}
      />
    </div>
  );
}


const NoiseOverlay = () => (
  <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50 opacity-[0.05]" 
       style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}>
  </div>
);

export default NoiseOverlay;
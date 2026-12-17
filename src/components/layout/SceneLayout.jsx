export const SceneLayout = ({ backgroundLayer, uiLayer }) => {
  return <div className="flex flex-col min-h-screen w-full max-w-full relative overflow-x-clip" id="scene-root">{
    /* Background Layer (Canvas / Particles) */
  }{backgroundLayer && <div className="fixed inset-0 z-0 pointer-events-none">{backgroundLayer}</div>}{
    /* Foreground Layer (UI / Scrolling Content) */
  }<div className="relative z-10 flex flex-col min-h-screen w-full max-w-full pointer-events-auto">{uiLayer}</div></div>;
};
export default SceneLayout;

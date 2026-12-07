import ThreeCanvas from "../scene/ThreeCanvas";
import BottomDivider from "./dividers/BottomDivider";

export default function Hero() {
  return (
    <div className="fade-in relative w-full overflow-hidden bg-panel" id="hero" tabIndex={-1}>
      <ThreeCanvas />
      <BottomDivider className="fill-ink" />
    </div>
  );
}

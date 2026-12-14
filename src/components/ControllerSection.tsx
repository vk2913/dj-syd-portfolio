import { FLX4_HOTSPOTS } from '../data/portfolio';
import { SpinViewer } from './SpinViewer';

export function ControllerSection() {
  return (
    <section id="setup" className="page-section controller-section">
      <div className="controller-header">
        <div>
          <span className="section-label">PERFORMANCE RIG</span>
          <h2 className="controller-title">Pioneer DDJ-FLX4</h2>
        </div>
        <p className="controller-subtitle">
          Drag to spin 360° or tap a pin to inspect SYD&rsquo;s live club &amp; private event deck.
        </p>
      </div>

      <SpinViewer hotspots={FLX4_HOTSPOTS} start={-24} tilt={24} accentColor="#ff5900" />
    </section>
  );
}

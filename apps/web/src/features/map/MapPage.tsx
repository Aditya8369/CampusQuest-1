import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function MapPage() {
  return (
    <section className="space-y-4">
      <RetroCard title="/map">
        <h2 className="mt-1 text-base font-bold tracking-tight text-ink sm:text-lg">
          Interactive Campus Map
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Pin-drop navigation for IIIT Allahabad hostels, gates, ATMs, and Jhalwa spots.
        </p>
      </RetroCard>

      <RetroCard variant="rounded" className="flex min-h-48 items-center justify-center text-center">
        <div>
          <p className="font-pixel text-xs text-ink">Map Canvas Ready</p>
          <p className="mt-2 text-xs text-ink-muted">
            Week 2 map pins, walking routes, and layer filters will mount here.
          </p>
          <div className="mt-4">
            <RetroButton variant="success">Center on IIITA</RetroButton>
          </div>
        </div>
      </RetroCard>
    </section>
  );
}

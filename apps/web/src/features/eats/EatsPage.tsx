import RetroCard from '../../components/RetroCard';

export default function EatsPage() {
  return (
    <section className="space-y-4">
      <RetroCard title="/eats">
        <h2 className="mt-1 text-base font-bold tracking-tight text-ink sm:text-lg">
          Campus &amp; Jhalwa Eats
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Canteens, late-night maggi points, and budget-friendly spots rated by students.
        </p>
      </RetroCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          { name: 'Night Canteen', tag: 'Open Late • On Campus', open: true },
          { name: 'Jhalwa Food Lane', tag: 'Budget Picks • 5 min walk', open: true },
        ].map((spot) => (
          <RetroCard key={spot.name} variant="rounded">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-ink">{spot.name}</h3>
              <span
                className={`font-pixel text-[10px] ${
                  spot.open ? 'text-open' : 'text-closed'
                }`}
              >
                {spot.open ? 'OPEN' : 'CLOSED'}
              </span>
            </div>
            <p className="mt-2 text-xs text-ink-muted">{spot.tag}</p>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}

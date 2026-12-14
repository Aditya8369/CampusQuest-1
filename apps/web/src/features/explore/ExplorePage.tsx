import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function ExplorePage() {
  return (
    <section className="space-y-4">
      <RetroCard title="/explore">
        <h2 className="mt-1 text-base font-bold tracking-tight text-ink sm:text-lg">
          Explore Jhalwa &amp; IIITA
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Discover campus quests, hidden study corners, and verified local guides.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <RetroButton variant="primary">Start Quest</RetroButton>
          <RetroButton variant="warning">+50 XP</RetroButton>
        </div>
      </RetroCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { title: 'Campus Landmarks', desc: 'CC3, Library, SAC, and academic blocks.' },
          { title: 'Active Quests', desc: 'Weekly scavenger challenges for freshers & seniors.' },
          { title: 'Student Tips', desc: 'Shortcut routes, Wi-Fi zones, and hostel essentials.' },
        ].map((card) => (
          <RetroCard key={card.title} variant="rounded">
            <h3 className="text-xs font-semibold text-ink">{card.title}</h3>
            <p className="mt-2 text-xs text-ink-muted">{card.desc}</p>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}

import type { UserRole } from '../../components/Navbar';
import RetroCard from '../../components/RetroCard';

interface ProfilePageProps {
  role: UserRole;
}

export default function ProfilePage({ role }: ProfilePageProps) {
  return (
    <section className="space-y-4">
      <RetroCard title="/profile">
        <h2 className="mt-1 text-base font-bold tracking-tight text-ink sm:text-lg">
          Explorer Profile
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Track earned XP, discovered campus pins, and saved food spots.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 border-2 border-pixel-border bg-xp-bg px-3 py-1.5 text-xs font-semibold text-ink">
          <span>Active Role:</span>
          <span className="font-pixel text-[10px] capitalize text-xp">{role}</span>
        </div>
      </RetroCard>
    </section>
  );
}

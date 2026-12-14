import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function AdminPage() {
  return (
    <section className="space-y-4">
      <RetroCard title="/admin • Moderator Only">
        <h2 className="mt-1 text-base font-bold tracking-tight text-ink sm:text-lg">
          Moderator Console
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Review community location submissions, verify campus updates, and manage quests.
        </p>
      </RetroCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <RetroCard variant="rounded">
          <h3 className="text-xs font-semibold text-ink">Pending Spot Approvals</h3>
          <p className="mt-2 text-xs text-ink-muted">Moderation queue module mounts here.</p>
          <div className="mt-3">
            <RetroButton variant="primary">Review Queue</RetroButton>
          </div>
        </RetroCard>
        <RetroCard variant="rounded">
          <h3 className="text-xs font-semibold text-ink">Quest Management</h3>
          <p className="mt-2 text-xs text-ink-muted">Create and schedule campus challenges.</p>
          <div className="mt-3">
            <RetroButton variant="warning">New Quest</RetroButton>
          </div>
        </RetroCard>
      </div>
    </section>
  );
}

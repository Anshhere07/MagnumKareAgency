import { SectionContainer } from '@/components/layout/SectionContainer';

export function RouteSkeleton({ cards = 6 }: { cards?: number }) {
  return (
    <main className="min-h-screen bg-[#08091B] text-white flex flex-col page-transition-enter">
      <div className="flex-grow pt-24 sm:pt-28">
        <SectionContainer maxWidth="xl" padding="md">
          <div className="space-y-4 max-w-2xl">
            <div className="h-6 w-40 rounded-full bg-white/10" />
            <div className="h-12 w-full rounded-xl bg-white/10" />
            <div className="h-5 w-4/5 rounded-lg bg-white/5" />
          </div>
        </SectionContainer>

        <SectionContainer maxWidth="xl" surface="secondary" padding="md">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: cards }).map((_, i) => (
              <div
                key={i}
                className="h-52 rounded-2xl border border-white/10 bg-[#08091B]/65 p-6 space-y-4"
              >
                <div className="h-10 w-10 rounded-xl bg-white/10" />
                <div className="h-5 w-2/3 rounded bg-white/10" />
                <div className="h-4 w-full rounded bg-white/5" />
              </div>
            ))}
          </div>
        </SectionContainer>
      </div>
    </main>
  );
}

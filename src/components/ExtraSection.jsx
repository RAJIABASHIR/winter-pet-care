export default function ExtraSection() {
  return (
    <section className="mt-12" data-aos="fade-up">
      <div className="card bg-sky-50 border border-sky-100 shadow rounded-2xl">
        <div className="card-body text-slate-800">
          <h2 className="text-2xl font-bold mb-2">Local Walk Safety</h2>
          <p className="opacity-80">
            Before long walks, check sidewalk ice and road salt levels. Pack a towel to wipe paws and a
            collapsible water bowl.
          </p>

          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-2 w-2 rounded-full bg-sky-500" />
              Use booties or paw balm to protect from salt and ice.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-2 w-2 rounded-full bg-sky-500" />
              Keep walks shorter during extreme cold or wind chills.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-2 w-2 rounded-full bg-sky-500" />
              Dry paws and belly after walks to remove salt and slush.
            </li>
          </ul>

          <div className="mt-4 text-xs opacity-70">
            Tip: Schedule indoor enrichment on severe-cold days to keep pets engaged safely.
          </div>
        </div>
      </div>
    </section>
  );
}
export default function Tips() {
  const tips = [
    { title: "Layer Up", text: "Use insulated coats for short-haired dogs and seniors." },
    { title: "Protect Paws", text: "Booties or balm prevent salt/ice burns." },
    { title: "Hydrate", text: "Dry air dehydrates—keep fresh water available." },
    { title: "Short Walks", text: "Limit exposure in extreme cold and wind." },
  ];

  return (
    <section
      className="mt-12 rounded-3xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600"
      data-aos="fade-right"
    >
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-center text-3xl font-extrabold text-white mb-8">
          Winter Care Tips for Pets
        </h2>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {tips.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 text-white shadow-[0_8px_24px_rgba(0,0,0,0.15)] 
                         bg-white/10 border border-white/15 backdrop-blur-sm
                         hover:bg-white/15 hover:-translate-y-0.5 transition"
            >
              <h3 className="text-lg font-semibold">{t.title}</h3>
              <p className="mt-2 text-sm text-white/80">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
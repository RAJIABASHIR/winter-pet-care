export default function Experts() {
const vets = [
  { name: "Dr. Snow",  role: "Canine Health", img: "/user1.jpg" },
  { name: "Dr. Frost", role: "Feline Care",   img: "/user2.jpg" }, 
  { name: "Dr. North", role: "Dermatology",   img: "/user3.jpg" },
  { name: "Dr. Aurora",role: "Nutrition",     img: "/user4.jpg" },
];


  return (
    <section className="mt-12" data-aos="zoom-in">
      <h2 className="text-2xl font-bold mb-4">Meet Our Expert Vets</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {vets.map((v, i) => (
          <div
            key={i}
            className="card bg-white rounded-xl border border-slate-200
                       shadow-[0_6px_16px_rgba(0,0,0,0.06)]
                       hover:shadow-[0_10px_24px_rgba(0,0,0,0.08)]
                       transition-shadow"
          >
            <figure className="px-6 pt-6">
              <img src={v.img} className="rounded-full w-24 h-24" alt={v.name} />
            </figure>
            <div className="card-body items-center text-center text-slate-800">
              <h3 className="card-title text-base">{v.name}</h3>
              <p className="opacity-70 text-sm">{v.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

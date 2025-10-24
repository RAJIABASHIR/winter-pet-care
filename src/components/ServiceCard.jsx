import { Link } from "react-router-dom";

export default function ServiceCard({ s }) {
  return (
    <div
      className="card bg-white rounded-xl border border-slate-200 shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-shadow"
      data-aos="fade-up"
    >
      <figure className="rounded-t-xl overflow-hidden">
        <img
          src={s.image}
          alt={s.serviceName}
          className="h-48 w-full object-cover"
        />
      </figure>

      <div className="card-body text-slate-800">
        <h3 className="card-title">{s.serviceName}</h3>
        <p className="text-sm opacity-80">
          {s.category} • Rating {s.rating.toFixed(1)}
        </p>
        <p className="font-semibold">${s.price}</p>

        <div className="card-actions justify-end">
          <Link to={`/services/${s.serviceId}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

import { useParams } from "react-router-dom";
import { useServices } from "../hooks/useServices";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ServiceDetails() {
  const { id } = useParams();
  const { services } = useServices();
  const service = services.find((s) => String(s.serviceId) === id);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (!service)
    return (
      <div className="container mx-auto px-4 py-6">
        Service not found.
      </div>
    );

  const onSubmit = (e) => {
    e.preventDefault();
    toast.success("Booking successful!");
    setName("");
    setEmail("");
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="grid md:grid-cols-2 gap-8">
        <img
          src={service.image}
          className="w-full h-80 object-cover rounded-xl"
          alt={service.serviceName}
        />

        <div>
          <h1 className="text-3xl font-bold mb-2">{service.serviceName}</h1>
          <p className="opacity-80">Category: {service.category}</p>
          <p className="opacity-80">
            Provider: {service.providerName} ({service.providerEmail})
          </p>
          <p className="opacity-80">
            Rating: {service.rating} • Slots: {service.slotsAvailable}
          </p>
          <p className="mt-3">{service.description}</p>
          <p className="text-xl font-semibold mt-2">${service.price}</p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <h2 className="text-xl font-semibold">Book Service</h2>
            <div className="p-[2px] rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input input-bordered w-full h-12 bg-white rounded-[10px] focus:outline-none"
                placeholder="Your full name"
                required
              />
            </div>
            <div className="p-[2px] rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input input-bordered w-full h-12 bg-white rounded-[10px] focus:outline-none"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <button className="btn w-full sm:w-auto border-0 text-white bg-gradient-to-r from-cyan-600 to-sky-500 hover:opacity-90">
              Book Now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
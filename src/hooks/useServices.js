import { useEffect, useState } from "react";


export const useServices = () => {
const [services, setServices] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);


useEffect(() => {
fetch("/services.json")
.then((r) => r.json())
.then(setServices)
.catch((e) => setError(String(e)))
.finally(() => setLoading(false));
}, []);


return { services, loading, error };
};
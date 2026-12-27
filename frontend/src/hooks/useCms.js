import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

export default function useCms(entity, query = null, sort = "-created_date", limit = 100) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    const load = async () => {
      const result = query ? await base44.entities[entity].filter(query, sort, limit) : await base44.entities[entity].list(sort, limit);
      if (active) { setData(result); setLoading(false); }
    };
    load();
    return () => { active = false; };
  }, [entity, JSON.stringify(query), sort, limit]);
  return { data, loading };
}
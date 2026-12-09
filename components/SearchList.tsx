
"use client";

import { useState } from "react";
import TrailCard from "@/components/TrailCard";
import { Trail } from "@/lib/trails";

export default function SearchList({ trails }: { trails: Trail[] }) {
  const [query, setQuery] = useState("");

  const visible = trails.filter((trail) =>
    trail.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input
        className="search-input"
        placeholder="Search by trail name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {visible.length === 0 ? (
        <p className="empty">No trails found</p>
      ) : (
        <div className="grid">
          {visible.map((t) => (
            <TrailCard key={t.slug} trail={t} />
          ))}
        </div>
      )}
    </div>
  );
}

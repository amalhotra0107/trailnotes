
"use client";
import { useState } from "react";
import TrailCard from "@/components/TrailCard";
import { Trail } from "@/lib/trails";

export default function SearchList({ trails }: { trails: Trail[] }) {
  const [query, setQuery] = useState("");

  // Filter trails by name, ignoring uppercase and lowercase.
  const visible = trails.filter((trail) =>
    trail.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input
        className="search"
        placeholder="Search by trail name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {visible.length === 0 ? (
        <p>No trails found</p>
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


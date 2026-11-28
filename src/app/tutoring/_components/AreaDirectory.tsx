'use client';

import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';

export interface AreaGroup {
  name: string;
  areas: string[];
}

export default function AreaDirectory({
  groups,
  slugEntries,
}: {
  groups: AreaGroup[];
  slugEntries: [string, string][];
}) {
  const [query, setQuery] = useState('');
  const slugByArea = useMemo(() => new Map(slugEntries), [slugEntries]);

  const normalized = query.trim().toLowerCase();
  const filteredGroups = useMemo(() => {
    if (!normalized) return groups;
    return groups
      .map((g) => ({
        name: g.name,
        areas: g.areas.filter((a) => a.toLowerCase().includes(normalized)),
      }))
      .filter((g) => g.areas.length > 0);
  }, [groups, normalized]);

  const totalMatches = filteredGroups.reduce((sum, g) => sum + g.areas.length, 0);

  return (
    <div>
      <div className="t-area-search-wrap">
        <Search size={18} className="t-area-search-icon" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type your area (e.g. Indiranagar, Hebbal)"
          aria-label="Filter Bangalore areas covered"
          className="t-area-search"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="t-area-clear"
            aria-label="Clear area filter"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      {normalized && totalMatches > 0 && (
        <p className="t-area-match-status" role="status" aria-live="polite">
          {totalMatches === 1
            ? `✓ Yes, home tuition is available in ${filteredGroups[0].areas[0]}!`
            : `✓ ${totalMatches} matching areas covered`}
        </p>
      )}

      {filteredGroups.length > 0 ? (
        <dl className="t-areas">
          {filteredGroups.map((g) => (
            <div key={g.name}>
              <dt>{g.name}</dt>
              <dd className="t-area-chips">
                {g.areas.map((name) => {
                  const slug = slugByArea.get(name);
                  return slug ? (
                    <a key={name} href={`/${slug}`} className="t-area-chip t-area-chip--link">
                      <span>{name}</span>
                      <span className="t-area-arrow" aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span key={name} className="t-area-chip t-area-chip--plain">
                      {name}
                    </span>
                  );
                })}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="t-areas-note">
          No exact match for &ldquo;{query}&rdquo; — message on WhatsApp, nearby areas are often covered too.
        </p>
      )}
    </div>
  );
}

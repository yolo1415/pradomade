"use client";

import { useEffect, useMemo, useState } from "react";

type PublicItem = {
  id: number;
  type: string;
  title: string;
  description: string;
  status: string;
  category: string;
  detail: string;
  startAt: string;
};

const PUBLISHED_DATA_URL = "/prado-os-data.json";

const typeLabels: Record<string, string> = {
  program: "Programs",
  equipment: "Equipment",
  supply: "Supplies",
  idea: "Ideas",
  win: "Community wins",
  community: "Community",
};

export default function PradoOSPublic() {
  const [items, setItems] = useState<PublicItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch(PUBLISHED_DATA_URL)
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load");
        return response.json();
      })
      .then((records: PublicItem[]) => setItems(records))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const availableTypes = useMemo(
    () => [...new Set(items.map((item) => item.type))],
    [items],
  );
  const visible =
    filter === "all" ? items : items.filter((item) => item.type === filter);

  if (loading) {
    return <section className="os-public-state">Loading published work…</section>;
  }

  if (error) {
    return (
      <section className="os-public-state">
        Published work is temporarily unavailable. Please check back soon.
      </section>
    );
  }

  return (
    <section className="os-public-collection" aria-live="polite">
      <div className="os-public-toolbar">
        <div>
          <p className="eyebrow">Published from Prado OS</p>
          <h2>Selected work</h2>
        </div>
        {availableTypes.length > 1 && (
          <div className="os-public-filters" aria-label="Filter published work">
            <button
              className={filter === "all" ? "active" : ""}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            {availableTypes.map((type) => (
              <button
                key={type}
                className={filter === type ? "active" : ""}
                onClick={() => setFilter(type)}
              >
                {typeLabels[type] ?? type}
              </button>
            ))}
          </div>
        )}
      </div>

      {visible.length ? (
        <div className="os-public-grid">
          {visible.map((item) => (
            <article key={item.id} className={`os-public-card type-${item.type}`}>
              <div className="os-public-card-top">
                <span>{typeLabels[item.type] ?? item.type}</span>
                <small>{item.status}</small>
              </div>
              <h3>{item.title}</h3>
              {item.startAt && (
                <time dateTime={item.startAt}>
                  {new Intl.DateTimeFormat("en-US", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(item.startAt))}
                </time>
              )}
              <p>{item.description}</p>
              <footer>
                <span>{item.category}</span>
                <small>{item.detail}</small>
              </footer>
            </article>
          ))}
        </div>
      ) : (
        <div className="os-public-empty">
          <span aria-hidden="true">✦</span>
          <h3>The public collection is being prepared.</h3>
          <p>
            New records will appear here after they are reviewed and published
            from Prado OS.
          </p>
        </div>
      )}
    </section>
  );
}

import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";

const API_URL = import.meta.env.VITE_NEWS_API_URL ?? "https://hn.algolia.com/api/v1/search";
const PAGE_SIZE = 5;

async function fetchNews(query, page, signal) {
  const params = new URLSearchParams({
    query,
    tags: "story",
    page: String(page),
    hitsPerPage: String(PAGE_SIZE),
  });
  const res = await fetch(`${API_URL}?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

function TechNews({ deviceName }) {
  const [search, setSearch] = useState(deviceName);
  const [page, setPage] = useState(0);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [data, setData] = useState({ hits: [], nbPages: 0 });
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setStatus("loading");
      try {
        const query = debouncedSearch.trim() || deviceName;
        const json = await fetchNews(query, page, controller.signal);
        setData({ hits: json.hits.filter((h) => h.title), nbPages: json.nbPages });
        setStatus("success");
      } catch (err) {
        if (err.name === "AbortError") return; // a newer request replaced this one
        setError(err.message || "Something went wrong.");
        setStatus("error");
      }
    }

    load();
    return () => controller.abort();
  }, [debouncedSearch, page, retryCount, deviceName]);

  function handleSearchChange(e) {
    setSearch(e.target.value);
    setPage(0);
  }

  return (
    <section className="tech-news section">
      <div className="container">
        <h2>Latest Tech News</h2>
        <p className="components-subtitle">Stories from Hacker News related to your search.</p>

        <input
          type="search"
          className="news-search"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search news..."
          aria-label="Search news"
        />

        {status === "loading" && (
          <p role="status" className="news-state">Loading news...</p>
        )}

        {status === "error" && (
          <div role="alert" className="news-state news-error">
            <p>{error}</p>
            <button className="btn btn-outline" onClick={() => setRetryCount((c) => c + 1)}>
              Retry
            </button>
          </div>
        )}

        {status === "success" && data.hits.length === 0 && (
          <p className="news-state">No articles found for "{debouncedSearch}".</p>
        )}

        {status === "success" && data.hits.length > 0 && (
          <>
            <ul className="news-list">
              {data.hits.map((hit) => (
                <li key={hit.objectID} className="news-item">
                  <a
                    href={hit.url ?? `https://news.ycombinator.com/item?id=${hit.objectID}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {hit.title}
                  </a>
                  <span className="news-meta">
                    {hit.points ?? 0} points · by {hit.author}
                  </span>
                </li>
              ))}
            </ul>

            <div className="news-pagination">
              <button
                className="btn btn-outline"
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 0}
              >
                Previous
              </button>
              <span>Page {page + 1} of {Math.max(data.nbPages, 1)}</span>
              <button
                className="btn btn-outline"
                onClick={() => setPage((p) => p + 1)}
                disabled={page + 1 >= data.nbPages}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default TechNews;
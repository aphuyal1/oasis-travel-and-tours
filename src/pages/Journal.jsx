import { useState } from "react";
import { Link } from "react-router-dom";
import { useStories } from "@/lib/useContent";

export default function Journal() {
  const { items } = useStories();
  const [kind, setKind] = useState("all");
  const current = items.filter((item) => !item.archived);
  const archived = items.filter((item) => item.archived);
  const showingArchive = kind === "archive";
  const source = showingArchive ? archived : current;
  const visible = source.filter((item) => showingArchive || kind === "all" || item.kind === kind);

  return (
    <main className="wrap" style={{ paddingBottom: 72 }}>
      <header className="page-hero">
        <p className="eyebrow">Journal</p>
        <h1>News from the desk, and longer reading.</h1>
        <p>Editors publish both here. News is the short note. Articles stay up when the season changes. Older pieces move into the archive.</p>
      </header>
      <div className="filters">
        {[
          ["all", "Current"],
          ["news", "News"],
          ["article", "Articles"],
          ["archive", "Archive"],
        ].map(([item, label]) => (
          <button key={item} className={kind === item ? "on" : ""} type="button" onClick={() => setKind(item)}>
            {label}
          </button>
        ))}
      </div>
      {showingArchive ? (
        <div className="archive-note">
          <h2>Archive</h2>
          <p className="muted">Earlier news and articles kept for reference. They stay readable; they no longer sit on the main journal list.</p>
        </div>
      ) : null}
      <div className="journal-list">
        {visible.map((story) => (
          <Link className="journal-row" key={story.slug} to={`/journal/${story.slug}`}>
            <img src={story.image_url} alt="" />
            <div>
              <div className="kind">
                {story.archived ? "Archive · " : ""}
                {story.kind} · {story.author}
              </div>
              <h2 style={{ fontSize: 34, marginTop: 6 }}>{story.title}</h2>
              <p className="muted">{story.summary}</p>
            </div>
            <span className="muted">Read</span>
          </Link>
        ))}
        {!visible.length ? (
          <p className="muted">
            {showingArchive
              ? "No archived pieces yet. From the admin desk, open a news note or article and choose Archive."
              : "No pieces in this view yet."}
          </p>
        ) : null}
      </div>
      {!showingArchive && archived.length ? (
        <section className="archive-teaser">
          <div>
            <h2>Looking for older notes?</h2>
            <p className="muted">{archived.length} archived {archived.length === 1 ? "piece" : "pieces"} stay readable in the archive.</p>
          </div>
          <button className="btn ghost" type="button" onClick={() => setKind("archive")}>Open the archive</button>
        </section>
      ) : null}
    </main>
  );
}

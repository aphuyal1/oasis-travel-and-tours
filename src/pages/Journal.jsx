import { useState } from "react";
import { Link } from "react-router-dom";
import { useStories } from "@/lib/useContent";

export default function Journal() {
  const { items } = useStories();
  const [kind, setKind] = useState("all");
  const visible = items.filter((item) => kind === "all" || item.kind === kind);

  return (
    <main className="wrap" style={{ paddingBottom: 72 }}>
      <header className="page-hero">
        <p className="eyebrow">Journal</p>
        <h1>News from the desk, and longer reading.</h1>
        <p>Editors publish both here. News is the short note. Articles stay up when the season changes.</p>
      </header>
      <div className="filters">
        {["all", "news", "article"].map((item) => (
          <button key={item} className={kind === item ? "on" : ""} type="button" onClick={() => setKind(item)}>
            {item === "all" ? "Everything" : item === "news" ? "News" : "Articles"}
          </button>
        ))}
      </div>
      <div className="journal-list">
        {visible.map((story) => (
          <Link className="journal-row" key={story.slug} to={`/journal/${story.slug}`}>
            <img src={story.image_url} alt="" />
            <div>
              <div className="kind">{story.kind} · {story.author}</div>
              <h2 style={{ fontSize: 34, marginTop: 6 }}>{story.title}</h2>
              <p className="muted">{story.summary}</p>
            </div>
            <span className="muted">Read</span>
          </Link>
        ))}
      </div>
    </main>
  );
}

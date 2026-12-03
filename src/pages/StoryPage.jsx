import { Link, useParams } from "react-router-dom";
import { paragraphs } from "@/data/library";
import { useStories } from "@/lib/useContent";

export default function StoryPage() {
  const { slug } = useParams();
  const { items, ready } = useStories();
  const story = items.find((item) => item.slug === slug);

  if (!story) {
    return (
      <main className="wrap page-hero">
        <h1>{ready ? "That piece is not published." : "Opening the journal…"}</h1>
        <Link className="btn" to="/journal">Back to the journal</Link>
      </main>
    );
  }

  return (
    <main className="wrap" style={{ padding: "28px 0 72px", maxWidth: 860 }}>
      <p className="eyebrow">{story.archived ? "Archive · " : ""}{story.kind} · {story.author}</p>
      <h1 style={{ fontSize: "clamp(40px, 5vw, 64px)", margin: "10px 0 16px" }}>{story.title}</h1>
      <p style={{ fontSize: 20, color: "var(--ink-soft)" }}>{story.summary}</p>
      <img src={story.image_url} alt="" style={{ width: "100%", height: 420, objectFit: "cover", borderRadius: 28, margin: "18px 0" }} />
      <div className="prose">
        {paragraphs(story.body).map((paragraph) => <p key={paragraph.slice(0, 32)}>{paragraph}</p>)}
      </div>
      <Link className="btn ghost" to="/journal">
        {story.archived ? "Back to the journal" : "All news and articles"}
      </Link>
    </main>
  );
}

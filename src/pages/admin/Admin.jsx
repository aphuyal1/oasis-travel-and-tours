import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { journeys as starterJourneys, leaders as starterLeaders, slugify, stories as starterStories } from "@/data/library";

function useAdmin() {
  const [user, setUser] = useState(null);
  const [phase, setPhase] = useState("loading");

  useEffect(() => {
    let live = true;
    if (!import.meta.env.VITE_BASE44_APP_ID) {
      setPhase("offline");
      return undefined;
    }
    base44.auth.me()
      .then((current) => {
        if (!live) return;
        setUser(current);
        setPhase(current?.role === "admin" ? "ready" : "forbidden");
      })
      .catch(() => {
        if (live) setPhase("signedout");
      });
    return () => {
      live = false;
    };
  }, []);

  return { user, phase };
}

function Gate({ phase }) {
  const signIn = () => base44.auth.redirectToLogin(`${window.location.origin}/admin`);
  return (
    <div className="login-gate">
      <div className="panel login-card">
        <p className="eyebrow">Editor desk</p>
        <h1 style={{ fontSize: 48, margin: "8px 0 12px" }}>Oasis newsroom</h1>
        {phase === "loading" && <p>Checking the desk key…</p>}
        {phase === "offline" && (
          <p>The editor sign-in opens after this site is connected to Base44. The public pages already carry the starter news, articles, journeys, and portraits.</p>
        )}
        {phase === "signedout" && (
          <>
            <p>Sign in with the Oasis admin account to publish news, articles, journeys, and leadership profiles.</p>
            <button className="btn" type="button" onClick={signIn}>Sign in</button>
          </>
        )}
        {phase === "forbidden" && <p>This account can read the site, but only an admin can publish.</p>}
        <p style={{ marginTop: 18 }}><Link to="/">Return to the site</Link></p>
      </div>
    </div>
  );
}

function Side() {
  const navigate = useNavigate();
  return (
    <aside className="admin-side">
      <Link to="/" className="brand" style={{ marginBottom: 18 }}>
        <span className="brand-name" style={{ color: "#f8f4ec" }}>Oasis<small>Editor desk</small></span>
      </Link>
      <NavLink to="/admin" end>Overview</NavLink>
      <NavLink to="/admin/stories">News and articles</NavLink>
      <NavLink to="/admin/journeys">Journeys</NavLink>
      <NavLink to="/admin/leaders">Founder and CEO</NavLink>
      <NavLink to="/admin/inquiries">Inquiries</NavLink>
      <button className="linkish" type="button" onClick={() => base44.auth.logout("/")}>Sign out</button>
      <button className="linkish" type="button" onClick={() => navigate("/")}>View the site</button>
    </aside>
  );
}

async function uploadImage(file) {
  if (!file) return "";
  const result = await base44.integrations.Core.UploadFile({ file });
  return result.file_url || result.url || "";
}

function StoryEditor() {
  const blank = { title: "", slug: "", kind: "news", summary: "", body: "", image_url: "", author: "Oasis desk", published: false };
  const [rows, setRows] = useState([]);
  const [draft, setDraft] = useState(blank);
  const [message, setMessage] = useState("");

  const load = () => base44.entities.Story.list("-created_date", 100).then(setRows).catch((error) => setMessage(error.message));
  useEffect(() => { load(); }, []);

  const save = async (event) => {
    event.preventDefault();
    const payload = { ...draft, slug: draft.slug || slugify(draft.title), published: Boolean(draft.published) };
    delete payload.id;
    delete payload.created_date;
    delete payload.updated_date;
    delete payload.created_by_id;
    if (draft.id) await base44.entities.Story.update(draft.id, payload);
    else await base44.entities.Story.create(payload);
    setDraft(blank);
    setMessage("Saved.");
    load();
  };

  return (
    <section>
      <h1 style={{ fontSize: 42 }}>News and articles</h1>
      <p className="muted">Published pieces appear in the journal. Drafts stay here.</p>
      {message && <p>{message}</p>}
      <div className="editor">
        <form className="form panel" onSubmit={save}>
          <label>Title<input required value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></label>
          <div className="form-row">
            <label>Kind
              <select value={draft.kind} onChange={(event) => setDraft({ ...draft, kind: event.target.value })}>
                <option value="news">News</option>
                <option value="article">Article</option>
              </select>
            </label>
            <label>Author<input value={draft.author || ""} onChange={(event) => setDraft({ ...draft, author: event.target.value })} /></label>
          </div>
          <label>Summary<textarea value={draft.summary || ""} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} /></label>
          <label>Body<textarea style={{ minHeight: 220 }} value={draft.body || ""} onChange={(event) => setDraft({ ...draft, body: event.target.value })} /></label>
          <label>Image address<input value={draft.image_url || ""} onChange={(event) => setDraft({ ...draft, image_url: event.target.value })} placeholder="/places/kathmandu.jpg or an uploaded URL" /></label>
          <label>Upload a cover<input type="file" accept="image/*" onChange={async (event) => {
            const url = await uploadImage(event.target.files?.[0]);
            if (url) setDraft((current) => ({ ...current, image_url: url }));
          }} /></label>
          <label style={{ textTransform: "none", letterSpacing: 0 }}>
            <span><input type="checkbox" checked={Boolean(draft.published)} onChange={(event) => setDraft({ ...draft, published: event.target.checked })} /> Published</span>
          </label>
          <button className="btn" type="submit">{draft.id ? "Update" : "Publish to the desk"}</button>
        </form>
        <div>
          {rows.map((row) => (
            <button key={row.id} className="panel" style={{ width: "100%", textAlign: "left", marginBottom: 10, cursor: "pointer" }} type="button" onClick={() => setDraft(row)}>
              <span className="pill">{row.kind}</span> <span className="pill">{row.published ? "Live" : "Draft"}</span>
              <strong style={{ display: "block", marginTop: 6 }}>{row.title}</strong>
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button className="btn ghost small" type="button" onClick={() => setDraft(blank)}>New piece</button>
        {draft.id && (
          <button className="btn ghost small" type="button" onClick={async () => {
            await base44.entities.Story.delete(draft.id);
            setDraft(blank);
            load();
          }}>Delete</button>
        )}
      </div>
    </section>
  );
}

function JourneyEditor() {
  const blank = { title: "", slug: "", region: "nepal", place: "", country: "Nepal", days: 5, season: "", price_from: 0, summary: "", story: "", highlights: "", includes: "", image_url: "", featured: false, published: true };
  const [rows, setRows] = useState([]);
  const [draft, setDraft] = useState(blank);
  const load = () => base44.entities.Journey.list("title", 100).then(setRows);
  useEffect(() => { load(); }, []);
  const set = (key) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setDraft((current) => ({ ...current, [key]: value }));
  };
  const save = async (event) => {
    event.preventDefault();
    const payload = {
      ...draft,
      slug: draft.slug || slugify(draft.title),
      days: Number(draft.days) || 1,
      price_from: Number(draft.price_from) || 0,
    };
    delete payload.id;
    delete payload.created_date;
    delete payload.updated_date;
    if (draft.id) await base44.entities.Journey.update(draft.id, payload);
    else await base44.entities.Journey.create(payload);
    setDraft(blank);
    load();
  };
  return (
    <section>
      <h1 style={{ fontSize: 42 }}>Journeys</h1>
      <div className="editor">
        <form className="form panel" onSubmit={save}>
          <label>Title<input required value={draft.title} onChange={set("title")} /></label>
          <div className="form-row">
            <label>Region
              <select value={draft.region} onChange={set("region")}>
                <option value="nepal">Nepal</option>
                <option value="world">World</option>
              </select>
            </label>
            <label>Days<input type="number" value={draft.days} onChange={set("days")} /></label>
          </div>
          <div className="form-row">
            <label>Place<input value={draft.place || ""} onChange={set("place")} /></label>
            <label>Country<input value={draft.country || ""} onChange={set("country")} /></label>
          </div>
          <div className="form-row">
            <label>Season<input value={draft.season || ""} onChange={set("season")} /></label>
            <label>Price from USD<input type="number" value={draft.price_from} onChange={set("price_from")} /></label>
          </div>
          <label>Summary<textarea value={draft.summary || ""} onChange={set("summary")} /></label>
          <label>Story<textarea style={{ minHeight: 160 }} value={draft.story || ""} onChange={set("story")} /></label>
          <label>Highlights, one per line<textarea value={draft.highlights || ""} onChange={set("highlights")} /></label>
          <label>Included, one per line<textarea value={draft.includes || ""} onChange={set("includes")} /></label>
          <label>Image<input value={draft.image_url || ""} onChange={set("image_url")} /></label>
          <label>Upload<input type="file" accept="image/*" onChange={async (event) => {
            const url = await uploadImage(event.target.files?.[0]);
            if (url) setDraft((current) => ({ ...current, image_url: url }));
          }} /></label>
          <label style={{ textTransform: "none" }}><span><input type="checkbox" checked={Boolean(draft.featured)} onChange={set("featured")} /> Featured on the home page</span></label>
          <label style={{ textTransform: "none" }}><span><input type="checkbox" checked={Boolean(draft.published)} onChange={set("published")} /> Published</span></label>
          <button className="btn" type="submit">{draft.id ? "Update journey" : "Add journey"}</button>
        </form>
        <div>
          {rows.map((row) => (
            <button key={row.id} type="button" className="panel" style={{ width: "100%", textAlign: "left", marginBottom: 10, cursor: "pointer" }} onClick={() => setDraft(row)}>
              <span className="pill">{row.region}</span>
              <strong style={{ display: "block" }}>{row.title}</strong>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeaderEditor() {
  const blank = { full_name: "", role: "", photo_url: "", bio: "", sort_order: 1, published: true };
  const [rows, setRows] = useState([]);
  const [draft, setDraft] = useState(blank);
  const load = () => base44.entities.Leader.list("sort_order", 50).then(setRows);
  useEffect(() => { load(); }, []);
  const save = async (event) => {
    event.preventDefault();
    const payload = { ...draft, sort_order: Number(draft.sort_order) || 1 };
    delete payload.id;
    delete payload.created_date;
    delete payload.updated_date;
    if (draft.id) await base44.entities.Leader.update(draft.id, payload);
    else await base44.entities.Leader.create(payload);
    setDraft(blank);
    load();
  };
  return (
    <section>
      <h1 style={{ fontSize: 42 }}>Founder and chief executive</h1>
      <p className="muted">Replace the starter names and portraits with the real founder and chief executive. Upload a square-ish photograph; the about page crops it from the top.</p>
      <div className="editor">
        <form className="form panel" onSubmit={save}>
          <label>Name<input required value={draft.full_name} onChange={(event) => setDraft({ ...draft, full_name: event.target.value })} /></label>
          <label>Role<input required value={draft.role} onChange={(event) => setDraft({ ...draft, role: event.target.value })} /></label>
          <label>Order<input type="number" value={draft.sort_order} onChange={(event) => setDraft({ ...draft, sort_order: event.target.value })} /></label>
          <label>Photograph<input value={draft.photo_url || ""} onChange={(event) => setDraft({ ...draft, photo_url: event.target.value })} /></label>
          <label>Upload portrait<input type="file" accept="image/*" onChange={async (event) => {
            const url = await uploadImage(event.target.files?.[0]);
            if (url) setDraft((current) => ({ ...current, photo_url: url }));
          }} /></label>
          <label>Biography<textarea style={{ minHeight: 180 }} value={draft.bio || ""} onChange={(event) => setDraft({ ...draft, bio: event.target.value })} /></label>
          <label style={{ textTransform: "none" }}><span><input type="checkbox" checked={Boolean(draft.published)} onChange={(event) => setDraft({ ...draft, published: event.target.checked })} /> Visible on the site</span></label>
          <button className="btn" type="submit">{draft.id ? "Update profile" : "Add profile"}</button>
        </form>
        <div className="portrait-row">
          {rows.map((row) => (
            <button key={row.id} type="button" className="portrait" onClick={() => setDraft(row)} style={{ textAlign: "left", cursor: "pointer", border: 0 }}>
              <img src={row.photo_url} alt="" />
              <div><span>{row.role}</span><h3>{row.full_name}</h3></div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Inquiries() {
  const [rows, setRows] = useState([]);
  const load = () => base44.entities.Inquiry.list("-created_date", 100).then(setRows);
  useEffect(() => { load(); }, []);
  return (
    <section>
      <h1 style={{ fontSize: 42 }}>Inquiries</h1>
      <table className="table">
        <thead>
          <tr><th>When</th><th>Kind</th><th>Guest</th><th>Route</th><th>Status</th></tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{String(row.created_date || "").slice(0, 10)}</td>
              <td><span className="pill">{row.kind}</span></td>
              <td>{row.name}<br /><span className="muted">{row.email}<br />{row.phone}</span></td>
              <td>{row.origin} → {row.destination || row.journey_title}<br /><span className="muted">{row.message}</span></td>
              <td>
                <select value={row.status || "new"} onChange={async (event) => {
                  await base44.entities.Inquiry.update(row.id, { status: event.target.value });
                  load();
                }}>
                  <option value="new">New</option>
                  <option value="in_progress">In progress</option>
                  <option value="closed">Closed</option>
                </select>
              </td>
            </tr>
          ))}
          {!rows.length && <tr><td colSpan="5">No inquiries yet.</td></tr>}
        </tbody>
      </table>
    </section>
  );
}

function Overview() {
  const [message, setMessage] = useState("");
  const seed = async () => {
    setMessage("Copying the starter library onto the desk…");
    const [stories, trips, people] = await Promise.all([
      base44.entities.Story.list(),
      base44.entities.Journey.list(),
      base44.entities.Leader.list(),
    ]);
    if (!stories.length) await base44.entities.Story.bulkCreate(starterStories);
    if (!trips.length) await base44.entities.Journey.bulkCreate(starterJourneys);
    if (!people.length) await base44.entities.Leader.bulkCreate(starterLeaders);
    setMessage("Starter news, articles, journeys, and leadership profiles are now editable.");
  };
  return (
    <section>
      <h1 style={{ fontSize: 48 }}>Good morning from Kathmandu.</h1>
      <p className="muted">Write a news note, a longer article, a journey, or replace the founder and chief executive portraits. Guest requests from the site land under Inquiries.</p>
      <button className="btn" type="button" onClick={seed}>Load starter library into the desk</button>
      {message && <p>{message}</p>}
    </section>
  );
}

export default function Admin() {
  const { phase } = useAdmin();
  if (phase !== "ready") return <Gate phase={phase} />;
  return (
    <div className="admin-shell">
      <Side />
      <main className="admin-main">
        <Routes>
          <Route index element={<Overview />} />
          <Route path="stories" element={<StoryEditor />} />
          <Route path="journeys" element={<JourneyEditor />} />
          <Route path="leaders" element={<LeaderEditor />} />
          <Route path="inquiries" element={<Inquiries />} />
        </Routes>
      </main>
    </div>
  );
}

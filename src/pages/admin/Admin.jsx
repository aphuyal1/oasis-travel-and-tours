import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import AdminLoginWindow from "@/components/AdminLoginWindow";
import { base44 } from "@/api/base44Client";
import {
  journeys as starterJourneys,
  leaders as starterLeaders,
  siteDefaults,
  slugify,
  starterGoogleReviews,
  stories as starterStories,
  youtubeEmbedId,
} from "@/data/library";
import {
  starterAirlineProviders,
  starterAirports,
  starterDomesticFares,
} from "@/data/domestic";

const KEY_MASK = "••••••••keep••••";

function stripMeta(record) {
  const payload = { ...record };
  delete payload.id;
  delete payload.created_date;
  delete payload.updated_date;
  delete payload.created_by_id;
  delete payload.created_by;
  return payload;
}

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
  const status =
    phase === "loading" ? "loading"
      : phase === "offline" ? "offline"
        : phase === "forbidden" ? "forbidden"
          : "signedout";

  return (
    <AdminLoginWindow
      status={status}
      destination="/admin"
      onGoogle={() => base44.auth.loginWithProvider("google", "/admin")}
    />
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
      <NavLink to="/admin/site">Landing page and logo</NavLink>
      <NavLink to="/admin/reviews">Google reviews</NavLink>
      <NavLink to="/admin/videos">YouTube reviews</NavLink>
      <NavLink to="/admin/stories">News and articles</NavLink>
      <NavLink to="/admin/journeys">Journeys and pricing</NavLink>
      <NavLink to="/admin/airlines">Domestic airlines / API keys</NavLink>
      <NavLink to="/admin/airports">Nepal airports</NavLink>
      <NavLink to="/admin/domestic-fares">Domestic desk fares</NavLink>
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

function ImageField({ label, value, onChange }) {
  return (
    <>
      <label>
        {label}
        <input value={value || ""} onChange={(event) => onChange(event.target.value)} placeholder="Image URL or upload below" />
      </label>
      <label>
        Upload image
        <input
          type="file"
          accept="image/*"
          onChange={async (event) => {
            const url = await uploadImage(event.target.files?.[0]);
            if (url) onChange(url);
          }}
        />
      </label>
      {value ? <img className="thumb" src={value} alt="" /> : null}
    </>
  );
}

function SiteEditor() {
  const [draft, setDraft] = useState(siteDefaults);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    base44.entities.SiteSettings.filter({ key: "main" }, "-updated_date", 1)
      .then((rows) => {
        if (rows?.[0]) setDraft({ ...siteDefaults, ...rows[0] });
      })
      .catch((error) => setMessage(error.message));
  }, []);

  const set = (key) => (event) => setDraft((current) => ({ ...current, [key]: event.target.value }));

  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const payload = stripMeta({ ...draft, key: "main", published: true });
      if (draft.id) await base44.entities.SiteSettings.update(draft.id, payload);
      else {
        const created = await base44.entities.SiteSettings.create(payload);
        setDraft({ ...siteDefaults, ...created });
      }
      setMessage("Landing page, logo, and company details are live.");
      const rows = await base44.entities.SiteSettings.filter({ key: "main" }, "-updated_date", 1);
      if (rows?.[0]) setDraft({ ...siteDefaults, ...rows[0] });
    } catch (error) {
      setMessage(error.message || "Could not save site settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section>
      <h1 style={{ fontSize: 42 }}>Landing page and logo</h1>
      <p className="muted">Upload the company logo, rewrite the home hero, keep contact details current, and set social and Google Business links.</p>
      {message && <p>{message}</p>}
      <form className="form panel" onSubmit={save} style={{ maxWidth: 820 }}>
        <ImageField label="Logo" value={draft.logo_url} onChange={(logo_url) => setDraft((current) => ({ ...current, logo_url }))} />
        <div className="form-row">
          <label>Company name<input value={draft.company_name || ""} onChange={set("company_name")} /></label>
          <label>Short name in header<input value={draft.short_name || ""} onChange={set("short_name")} /></label>
        </div>
        <div className="form-row">
          <label>City<input value={draft.city || ""} onChange={set("city")} /></label>
          <label>Country<input value={draft.country || ""} onChange={set("country")} /></label>
        </div>
        <div className="form-row">
          <label>Email<input value={draft.email || ""} onChange={set("email")} /></label>
          <label>Phone<input value={draft.phone || ""} onChange={set("phone")} /></label>
        </div>
        <label>Address<input value={draft.address || ""} onChange={set("address")} /></label>
        <label>Hours<input value={draft.hours || ""} onChange={set("hours")} /></label>
        <label>Home eyebrow<input value={draft.hero_eyebrow || ""} onChange={set("hero_eyebrow")} /></label>
        <label>
          Home headline
          <input value={draft.hero_title || ""} onChange={set("hero_title")} />
          <span className="muted">Wrap one word in *asterisks* for emphasis, for example *Journeys*.</span>
        </label>
        <label>Home supporting sentence<textarea value={draft.hero_lede || ""} onChange={set("hero_lede")} /></label>
        <ImageField label="Home hero image" value={draft.hero_image_url} onChange={(hero_image_url) => setDraft((current) => ({ ...current, hero_image_url }))} />
        <label>Ticket card title<input value={draft.ticket_card_title || ""} onChange={set("ticket_card_title")} /></label>
        <label>Ticket card text<textarea value={draft.ticket_card_text || ""} onChange={set("ticket_card_text")} /></label>
        <label>About page introduction<textarea style={{ minHeight: 140 }} value={draft.about_intro || ""} onChange={set("about_intro")} /></label>
        <label>Footer blurb<textarea value={draft.footer_blurb || ""} onChange={set("footer_blurb")} /></label>
        <h2 style={{ fontSize: 28, marginTop: 8 }}>Social and Google</h2>
        <label>Facebook page URL<input value={draft.facebook_url || ""} onChange={set("facebook_url")} placeholder="https://facebook.com/..." /></label>
        <label>Instagram URL<input value={draft.instagram_url || ""} onChange={set("instagram_url")} placeholder="https://instagram.com/..." /></label>
        <label>TikTok URL<input value={draft.tiktok_url || ""} onChange={set("tiktok_url")} placeholder="https://tiktok.com/@..." /></label>
        <label>
          Google reviews page URL
          <input value={draft.google_reviews_url || ""} onChange={set("google_reviews_url")} placeholder="https://g.page/... or Google Business reviews link" />
        </label>
        <label>
          Google Maps embed URL
          <input value={draft.google_maps_embed_url || ""} onChange={set("google_maps_embed_url")} placeholder="Paste only the iframe src from Google Maps Share → Embed" />
          <span className="muted">In Google Maps, open the business → Share → Embed a map → copy the URL inside src="...".</span>
        </label>
        <label>Reviews section heading<input value={draft.reviews_heading || ""} onChange={set("reviews_heading")} /></label>
        <label>Reviews section intro<textarea value={draft.reviews_intro || ""} onChange={set("reviews_intro")} /></label>
        <button className="btn" type="submit" disabled={saving}>{saving ? "Saving…" : "Save landing page"}</button>
      </form>
    </section>
  );
}

function GoogleReviewEditor() {
  const blank = { author_name: "", rating: 5, review_text: "", review_date: "", google_url: "", sort_order: 1, published: true };
  const [rows, setRows] = useState([]);
  const [draft, setDraft] = useState(blank);
  const [message, setMessage] = useState("");
  const load = () => base44.entities.GoogleReview.list("sort_order", 100).then(setRows);
  useEffect(() => { load(); }, []);
  const save = async (event) => {
    event.preventDefault();
    setMessage("");
    try {
      const payload = stripMeta({
        ...draft,
        rating: Number(draft.rating) || 5,
        sort_order: Number(draft.sort_order) || 1,
        published: Boolean(draft.published),
      });
      if (draft.id) await base44.entities.GoogleReview.update(draft.id, payload);
      else await base44.entities.GoogleReview.create(payload);
      setDraft(blank);
      setMessage("Google review saved.");
      load();
    } catch (error) {
      setMessage(error.message || "Could not save review.");
    }
  };
  return (
    <section>
      <h1 style={{ fontSize: 42 }}>Google reviews</h1>
      <p className="muted">
        Paste reviews from the Google Business page. Set the Google page URL under Landing page and logo so visitors can open the live Google listing.
      </p>
      {message && <p>{message}</p>}
      <div className="editor">
        <form className="form panel" onSubmit={save}>
          <label>Reviewer name<input required value={draft.author_name} onChange={(event) => setDraft({ ...draft, author_name: event.target.value })} /></label>
          <div className="form-row">
            <label>Stars
              <select value={draft.rating} onChange={(event) => setDraft({ ...draft, rating: event.target.value })}>
                {[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <label>Date label<input value={draft.review_date || ""} onChange={(event) => setDraft({ ...draft, review_date: event.target.value })} placeholder="March 2026" /></label>
          </div>
          <label>Review text<textarea required style={{ minHeight: 140 }} value={draft.review_text || ""} onChange={(event) => setDraft({ ...draft, review_text: event.target.value })} /></label>
          <label>Original Google review URL<input value={draft.google_url || ""} onChange={(event) => setDraft({ ...draft, google_url: event.target.value })} /></label>
          <label>Order<input type="number" value={draft.sort_order} onChange={(event) => setDraft({ ...draft, sort_order: event.target.value })} /></label>
          <label style={{ textTransform: "none" }}><span><input type="checkbox" checked={Boolean(draft.published)} onChange={(event) => setDraft({ ...draft, published: event.target.checked })} /> Published</span></label>
          <button className="btn" type="submit">{draft.id ? "Update review" : "Add review"}</button>
        </form>
        <div>
          {rows.map((row) => (
            <button key={row.id} type="button" className="panel" style={{ width: "100%", textAlign: "left", marginBottom: 10, cursor: "pointer" }} onClick={() => setDraft(row)}>
              <span className="pill">{row.rating}★</span> <span className="pill">{row.published ? "Live" : "Draft"}</span>
              <strong style={{ display: "block", marginTop: 6 }}>{row.author_name}</strong>
              <span className="muted">{row.review_text?.slice(0, 120)}</span>
            </button>
          ))}
        </div>
      </div>
      {draft.id ? (
        <button className="btn ghost small" type="button" style={{ marginTop: 12 }} onClick={async () => {
          await base44.entities.GoogleReview.delete(draft.id);
          setDraft(blank);
          load();
        }}>Delete review</button>
      ) : null}
    </section>
  );
}

function ReviewVideoEditor() {
  const blank = { title: "", guest_name: "", youtube_url: "", sort_order: 1, published: true };
  const [rows, setRows] = useState([]);
  const [draft, setDraft] = useState(blank);
  const [message, setMessage] = useState("");
  const load = () => base44.entities.ReviewVideo.list("sort_order", 100).then(setRows);
  useEffect(() => { load(); }, []);
  const save = async (event) => {
    event.preventDefault();
    setMessage("");
    if (!youtubeEmbedId(draft.youtube_url)) {
      setMessage("Paste a valid YouTube watch, share, shorts, or embed link.");
      return;
    }
    try {
      const payload = stripMeta({
        ...draft,
        sort_order: Number(draft.sort_order) || 1,
        published: Boolean(draft.published),
      });
      if (draft.id) await base44.entities.ReviewVideo.update(draft.id, payload);
      else await base44.entities.ReviewVideo.create(payload);
      setDraft(blank);
      setMessage("YouTube review video saved.");
      load();
    } catch (error) {
      setMessage(error.message || "Could not save video.");
    }
  };
  return (
    <section>
      <h1 style={{ fontSize: 42 }}>YouTube reviews</h1>
      <p className="muted">Add customer review videos from YouTube. They appear in the reviews section near the bottom of every public page.</p>
      {message && <p>{message}</p>}
      <div className="editor">
        <form className="form panel" onSubmit={save}>
          <label>Title<input required value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></label>
          <label>Traveler name<input value={draft.guest_name || ""} onChange={(event) => setDraft({ ...draft, guest_name: event.target.value })} /></label>
          <label>YouTube URL<input required value={draft.youtube_url || ""} onChange={(event) => setDraft({ ...draft, youtube_url: event.target.value })} placeholder="https://www.youtube.com/watch?v=..." /></label>
          {youtubeEmbedId(draft.youtube_url) ? (
            <div className="video-frame" style={{ marginTop: 8 }}>
              <iframe title="Preview" src={`https://www.youtube.com/embed/${youtubeEmbedId(draft.youtube_url)}`} allowFullScreen />
            </div>
          ) : null}
          <label>Order<input type="number" value={draft.sort_order} onChange={(event) => setDraft({ ...draft, sort_order: event.target.value })} /></label>
          <label style={{ textTransform: "none" }}><span><input type="checkbox" checked={Boolean(draft.published)} onChange={(event) => setDraft({ ...draft, published: event.target.checked })} /> Published</span></label>
          <button className="btn" type="submit">{draft.id ? "Update video" : "Add video"}</button>
        </form>
        <div>
          {rows.map((row) => (
            <button key={row.id} type="button" className="panel" style={{ width: "100%", textAlign: "left", marginBottom: 10, cursor: "pointer" }} onClick={() => setDraft(row)}>
              <span className="pill">{row.published ? "Live" : "Draft"}</span>
              <strong style={{ display: "block", marginTop: 6 }}>{row.title}</strong>
              <span className="muted">{row.guest_name || row.youtube_url}</span>
            </button>
          ))}
        </div>
      </div>
      {draft.id ? (
        <button className="btn ghost small" type="button" style={{ marginTop: 12 }} onClick={async () => {
          await base44.entities.ReviewVideo.delete(draft.id);
          setDraft(blank);
          load();
        }}>Delete video</button>
      ) : null}
    </section>
  );
}

function storyStatus(row) {
  if (row.archived) return "Archived";
  if (row.published) return "Live";
  return "Draft";
}

function StoryEditor() {
  const blank = {
    title: "",
    slug: "",
    kind: "news",
    summary: "",
    body: "",
    image_url: "",
    author: "Oasis desk",
    published: true,
    archived: false,
  };
  const [rows, setRows] = useState([]);
  const [draft, setDraft] = useState(blank);
  const [message, setMessage] = useState("");

  const load = () => base44.entities.Story.list("-created_date", 100).then(setRows).catch((error) => setMessage(error.message));
  useEffect(() => { load(); }, []);

  const save = async (event) => {
    event.preventDefault();
    const archived = Boolean(draft.archived);
    const payload = stripMeta({
      ...draft,
      slug: draft.slug || slugify(draft.title),
      published: archived ? true : Boolean(draft.published),
      archived,
    });
    if (draft.id) await base44.entities.Story.update(draft.id, payload);
    else await base44.entities.Story.create(payload);
    setDraft(blank);
    setMessage(archived ? "Saved to the archive." : "Saved.");
    load();
  };

  const setArchived = async (archived) => {
    if (!draft.id) {
      setDraft((current) => ({ ...current, archived, published: archived ? true : current.published }));
      return;
    }
    await base44.entities.Story.update(draft.id, stripMeta({
      ...draft,
      archived,
      published: archived ? true : Boolean(draft.published),
    }));
    setDraft((current) => ({ ...current, archived, published: archived ? true : current.published }));
    setMessage(archived ? "Moved to the archive." : "Restored to the live journal.");
    load();
  };

  return (
    <section>
      <h1 style={{ fontSize: 42 }}>News and articles</h1>
      <p className="muted">Create as many news notes and articles as you need. Archive older pieces so they move to the journal archive instead of staying on the main list.</p>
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
          <ImageField label="Cover image" value={draft.image_url} onChange={(image_url) => setDraft((current) => ({ ...current, image_url }))} />
          <label style={{ textTransform: "none", letterSpacing: 0 }}>
            <span><input type="checkbox" checked={Boolean(draft.published)} disabled={Boolean(draft.archived)} onChange={(event) => setDraft({ ...draft, published: event.target.checked })} /> Published on the journal</span>
          </label>
          <label style={{ textTransform: "none", letterSpacing: 0 }}>
            <span><input type="checkbox" checked={Boolean(draft.archived)} onChange={(event) => setDraft({ ...draft, archived: event.target.checked, published: event.target.checked ? true : draft.published })} /> Archive this piece</span>
          </label>
          <p className="muted" style={{ margin: 0 }}>Archived news and articles stay readable under Journal → Archive.</p>
          <button className="btn" type="submit">{draft.id ? "Update" : "Add to the journal"}</button>
        </form>
        <div>
          {rows.map((row) => (
            <button key={row.id} className="panel" style={{ width: "100%", textAlign: "left", marginBottom: 10, cursor: "pointer" }} type="button" onClick={() => setDraft({ ...blank, ...row })}>
              <span className="pill">{row.kind}</span> <span className="pill">{storyStatus(row)}</span>
              <strong style={{ display: "block", marginTop: 6 }}>{row.title}</strong>
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
        <button className="btn ghost small" type="button" onClick={() => setDraft(blank)}>New piece</button>
        {draft.id && !draft.archived && (
          <button className="btn ghost small" type="button" onClick={() => setArchived(true)}>Move to archive</button>
        )}
        {draft.id && draft.archived && (
          <button className="btn ghost small" type="button" onClick={() => setArchived(false)}>Restore to live journal</button>
        )}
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
  const blank = {
    title: "",
    slug: "",
    region: "nepal",
    place: "",
    country: "Nepal",
    days: 5,
    season: "",
    currency: "USD",
    price_from: 0,
    summary: "",
    story: "",
    highlights: "",
    includes: "",
    image_url: "",
    featured: false,
    published: true,
  };
  const [rows, setRows] = useState([]);
  const [draft, setDraft] = useState(blank);
  const [message, setMessage] = useState("");
  const load = () => base44.entities.Journey.list("title", 100).then(setRows);
  useEffect(() => { load(); }, []);
  const set = (key) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setDraft((current) => ({ ...current, [key]: value }));
  };
  const save = async (event) => {
    event.preventDefault();
    setMessage("");
    try {
      const payload = stripMeta({
        ...draft,
        slug: draft.slug || slugify(draft.title),
        days: Number(draft.days) || 1,
        price_from: Number(draft.price_from) || 0,
        currency: draft.currency === "NPR" ? "NPR" : "USD",
      });
      if (draft.id) await base44.entities.Journey.update(draft.id, payload);
      else await base44.entities.Journey.create(payload);
      setDraft(blank);
      setMessage("Journey saved.");
      load();
    } catch (error) {
      setMessage(error.message || "Could not save journey.");
    }
  };
  return (
    <section>
      <h1 style={{ fontSize: 42 }}>Journeys and pricing</h1>
      <p className="muted">Set each package price in US dollars or Nepalese rupees (NRs). Upload a cover photo for the cards and detail page.</p>
      {message && <p>{message}</p>}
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
            <label>Currency
              <select value={draft.currency || "USD"} onChange={set("currency")}>
                <option value="USD">US dollar (USD)</option>
                <option value="NPR">Nepalese rupee (NRs)</option>
              </select>
            </label>
          </div>
          <label>
            Price from
            <input type="number" value={draft.price_from} onChange={set("price_from")} />
            <span className="muted">Shown on the site as {draft.currency === "NPR" ? "NRs" : "USD"}.</span>
          </label>
          <label>Summary<textarea value={draft.summary || ""} onChange={set("summary")} /></label>
          <label>Story<textarea style={{ minHeight: 160 }} value={draft.story || ""} onChange={set("story")} /></label>
          <label>Highlights, one per line<textarea value={draft.highlights || ""} onChange={set("highlights")} /></label>
          <label>Included, one per line<textarea value={draft.includes || ""} onChange={set("includes")} /></label>
          <ImageField label="Cover image" value={draft.image_url} onChange={(image_url) => setDraft((current) => ({ ...current, image_url }))} />
          <label style={{ textTransform: "none" }}><span><input type="checkbox" checked={Boolean(draft.featured)} onChange={set("featured")} /> Featured on the home page</span></label>
          <label style={{ textTransform: "none" }}><span><input type="checkbox" checked={Boolean(draft.published)} onChange={set("published")} /> Published</span></label>
          <button className="btn" type="submit">{draft.id ? "Update journey" : "Add journey"}</button>
        </form>
        <div>
          {rows.map((row) => (
            <button key={row.id} type="button" className="panel" style={{ width: "100%", textAlign: "left", marginBottom: 10, cursor: "pointer" }} onClick={() => setDraft({ ...blank, ...row, currency: row.currency || "USD" })}>
              <span className="pill">{row.region}</span> <span className="pill">{row.currency === "NPR" ? "NRs" : "USD"}</span>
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
  const [message, setMessage] = useState("");
  const load = () => base44.entities.Leader.list("sort_order", 50).then(setRows);
  useEffect(() => { load(); }, []);
  const save = async (event) => {
    event.preventDefault();
    setMessage("");
    try {
      const payload = stripMeta({ ...draft, sort_order: Number(draft.sort_order) || 1 });
      if (draft.id) await base44.entities.Leader.update(draft.id, payload);
      else await base44.entities.Leader.create(payload);
      setDraft(blank);
      setMessage("Profile saved.");
      load();
    } catch (error) {
      setMessage(error.message || "Could not save profile.");
    }
  };
  return (
    <section>
      <h1 style={{ fontSize: 42 }}>Founder and chief executive</h1>
      <p className="muted">Edit names, roles, biographies, and upload profile photographs. Changes appear on About and the home page.</p>
      {message && <p>{message}</p>}
      <div className="editor">
        <form className="form panel" onSubmit={save}>
          <label>Name<input required value={draft.full_name} onChange={(event) => setDraft({ ...draft, full_name: event.target.value })} /></label>
          <label>Role<input required value={draft.role} onChange={(event) => setDraft({ ...draft, role: event.target.value })} /></label>
          <label>Order<input type="number" value={draft.sort_order} onChange={(event) => setDraft({ ...draft, sort_order: event.target.value })} /></label>
          <ImageField label="Profile photograph" value={draft.photo_url} onChange={(photo_url) => setDraft((current) => ({ ...current, photo_url }))} />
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

function maskSecrets(row) {
  return {
    ...row,
    api_key: row.api_key ? KEY_MASK : "",
    api_secret: row.api_secret ? KEY_MASK : "",
    has_api_key: Boolean(row.api_key),
    has_api_secret: Boolean(row.api_secret),
  };
}

function AirlineProviderEditor() {
  const blank = {
    name: "",
    code: "",
    adapter: "generic_rest",
    api_base_url: "",
    search_path: "/flights/search",
    auth_style: "bearer",
    auth_header_name: "Authorization",
    api_key: "",
    api_secret: "",
    notes: "",
    enabled: false,
    sort_order: 1,
  };
  const [rows, setRows] = useState([]);
  const [draft, setDraft] = useState(blank);
  const [message, setMessage] = useState("");
  const [testing, setTesting] = useState(false);

  const load = () => base44.entities.AirlineProvider.list("sort_order", 50)
    .then((items) => setRows(items.map(maskSecrets)))
    .catch((error) => setMessage(error.message));
  useEffect(() => { load(); }, []);

  const set = (key) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const save = async (event) => {
    event.preventDefault();
    setMessage("");
    try {
      const payload = stripMeta({
        ...draft,
        sort_order: Number(draft.sort_order) || 1,
        enabled: Boolean(draft.enabled),
      });
      delete payload.has_api_key;
      delete payload.has_api_secret;
      if (draft.id) {
        const existing = await base44.entities.AirlineProvider.get(draft.id);
        if (!payload.api_key || payload.api_key === KEY_MASK) payload.api_key = existing.api_key || "";
        if (!payload.api_secret || payload.api_secret === KEY_MASK) payload.api_secret = existing.api_secret || "";
        await base44.entities.AirlineProvider.update(draft.id, payload);
      } else {
        if (payload.api_key === KEY_MASK) payload.api_key = "";
        if (payload.api_secret === KEY_MASK) payload.api_secret = "";
        await base44.entities.AirlineProvider.create(payload);
      }
      setDraft(blank);
      setMessage("Airline connection saved. Keys stay admin-only and are never shown on the public site.");
      load();
    } catch (error) {
      setMessage(error.message || "Could not save airline provider.");
    }
  };

  const testConnection = async () => {
    if (!draft.id) {
      setMessage("Save the airline first, then test the connection.");
      return;
    }
    setTesting(true);
    setMessage("Testing airline API…");
    try {
      const response = await base44.functions.invoke("testAirlineProvider", {
        provider_id: draft.id,
        origin: "KTM",
        destination: "PKR",
      });
      const data = response?.data || response;
      if (data?.error) throw new Error(data.error);
      setMessage(`Test ${data.status}: ${data.detail || ""} · ${data.fare_count || 0} fare(s) returned.`);
    } catch (error) {
      setMessage(error.message || "Airline test failed.");
    } finally {
      setTesting(false);
    }
  };

  return (
    <section>
      <h1 style={{ fontSize: 42 }}>Domestic airlines / API keys</h1>
      <p className="muted">
        Paste each airline or aggregator API base URL and key here. The public Nepal flights page calls a secure backend function that reads these keys; visitors never see them.
        Until a live API answers, published desk fares still show on the site.
      </p>
      {message && <p>{message}</p>}
      <div className="editor">
        <form className="form panel" onSubmit={save}>
          <div className="form-row">
            <label>Airline name<input required value={draft.name} onChange={set("name")} placeholder="Buddha Air" /></label>
            <label>Code<input required value={draft.code} onChange={set("code")} placeholder="U4" /></label>
          </div>
          <div className="form-row">
            <label>Adapter
              <select value={draft.adapter || "generic_rest"} onChange={set("adapter")}>
                <option value="generic_rest">Generic REST search API</option>
                <option value="manual_only">Manual / desk fares only</option>
              </select>
            </label>
            <label>Auth style
              <select value={draft.auth_style || "bearer"} onChange={set("auth_style")}>
                <option value="bearer">Bearer token</option>
                <option value="api_key_header">API key header</option>
                <option value="api_key_query">API key query param</option>
                <option value="basic">Basic auth</option>
              </select>
            </label>
          </div>
          <label>API base URL<input value={draft.api_base_url || ""} onChange={set("api_base_url")} placeholder="https://partner.airline.example/api/" /></label>
          <div className="form-row">
            <label>Search path<input value={draft.search_path || ""} onChange={set("search_path")} placeholder="/flights/search" /></label>
            <label>Auth header name<input value={draft.auth_header_name || ""} onChange={set("auth_header_name")} placeholder="X-API-Key" /></label>
          </div>
          <div className="form-row">
            <label>API key<input type="password" value={draft.api_key || ""} onChange={set("api_key")} placeholder={draft.has_api_key ? "Key saved — paste to replace" : "Paste airline API key"} autoComplete="off" /></label>
            <label>API secret (optional)<input type="password" value={draft.api_secret || ""} onChange={set("api_secret")} placeholder={draft.has_api_secret ? "Secret saved — paste to replace" : "Optional second secret"} autoComplete="off" /></label>
          </div>
          <label>Sort order<input type="number" value={draft.sort_order || 1} onChange={set("sort_order")} /></label>
          <label>Notes<textarea value={draft.notes || ""} onChange={set("notes")} /></label>
          <label style={{ textTransform: "none" }}>
            <span><input type="checkbox" checked={Boolean(draft.enabled)} onChange={set("enabled")} /> Enabled for live Nepal flight search</span>
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <button className="btn" type="submit">{draft.id ? "Update airline" : "Add airline"}</button>
            <button className="btn ghost" type="button" disabled={testing || !draft.id} onClick={testConnection}>
              {testing ? "Testing…" : "Test KTM→PKR"}
            </button>
            <button className="btn ghost" type="button" onClick={() => setDraft(blank)}>New</button>
            {draft.id && (
              <button className="btn ghost" type="button" onClick={async () => {
                await base44.entities.AirlineProvider.delete(draft.id);
                setDraft(blank);
                load();
              }}>Delete</button>
            )}
          </div>
        </form>
        <div>
          {rows.map((row) => (
            <button key={row.id} type="button" className="panel" style={{ width: "100%", textAlign: "left", marginBottom: 10, cursor: "pointer" }} onClick={() => setDraft(row)}>
              <span className="pill">{row.code}</span> <span className="pill">{row.enabled ? "Live search on" : "Off"}</span>
              <strong style={{ display: "block", marginTop: 6 }}>{row.name}</strong>
              <span className="muted">{row.api_base_url || "No API URL yet"} · {row.has_api_key ? "Key saved" : "No key"}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function AirportEditor() {
  const blank = { code: "", city: "", name: "", region: "", published: true, sort_order: 1 };
  const [rows, setRows] = useState([]);
  const [draft, setDraft] = useState(blank);
  const [message, setMessage] = useState("");
  const load = () => base44.entities.DomesticAirport.list("sort_order", 100).then(setRows);
  useEffect(() => { load(); }, []);
  const set = (key) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setDraft((current) => ({ ...current, [key]: value }));
  };
  const save = async (event) => {
    event.preventDefault();
    const payload = stripMeta({
      ...draft,
      code: String(draft.code || "").trim().toUpperCase(),
      sort_order: Number(draft.sort_order) || 1,
      published: Boolean(draft.published),
    });
    if (draft.id) await base44.entities.DomesticAirport.update(draft.id, payload);
    else await base44.entities.DomesticAirport.create(payload);
    setDraft(blank);
    setMessage("Airport saved.");
    load();
  };
  return (
    <section>
      <h1 style={{ fontSize: 42 }}>Nepal airports</h1>
      <p className="muted">These airports power the From / To lists on Nepal domestic flight search.</p>
      {message && <p>{message}</p>}
      <div className="editor">
        <form className="form panel" onSubmit={save}>
          <div className="form-row">
            <label>Code<input required value={draft.code} onChange={set("code")} placeholder="KTM" /></label>
            <label>City<input required value={draft.city} onChange={set("city")} /></label>
          </div>
          <label>Airport name<input required value={draft.name} onChange={set("name")} /></label>
          <div className="form-row">
            <label>Region<input value={draft.region || ""} onChange={set("region")} /></label>
            <label>Sort order<input type="number" value={draft.sort_order || 1} onChange={set("sort_order")} /></label>
          </div>
          <label style={{ textTransform: "none" }}><span><input type="checkbox" checked={Boolean(draft.published)} onChange={set("published")} /> Published</span></label>
          <button className="btn" type="submit">{draft.id ? "Update airport" : "Add airport"}</button>
        </form>
        <div>
          {rows.map((row) => (
            <button key={row.id} type="button" className="panel" style={{ width: "100%", textAlign: "left", marginBottom: 10, cursor: "pointer" }} onClick={() => setDraft(row)}>
              <span className="pill">{row.code}</span>
              <strong style={{ display: "block", marginTop: 6 }}>{row.city}</strong>
              <span className="muted">{row.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function DomesticFareEditor() {
  const blank = {
    airline_name: "",
    airline_code: "",
    origin: "KTM",
    destination: "PKR",
    flight_number: "",
    depart_time: "",
    arrive_time: "",
    price_npr: 0,
    currency: "NPR",
    notes: "",
    published: true,
    sort_order: 1,
  };
  const [rows, setRows] = useState([]);
  const [draft, setDraft] = useState(blank);
  const [message, setMessage] = useState("");
  const load = () => base44.entities.DomesticFare.list("sort_order", 200).then(setRows);
  useEffect(() => { load(); }, []);
  const set = (key) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setDraft((current) => ({ ...current, [key]: value }));
  };
  const save = async (event) => {
    event.preventDefault();
    const payload = stripMeta({
      ...draft,
      origin: String(draft.origin || "").trim().toUpperCase(),
      destination: String(draft.destination || "").trim().toUpperCase(),
      price_npr: Number(draft.price_npr) || 0,
      sort_order: Number(draft.sort_order) || 1,
      published: Boolean(draft.published),
      currency: "NPR",
    });
    if (draft.id) await base44.entities.DomesticFare.update(draft.id, payload);
    else await base44.entities.DomesticFare.create(payload);
    setDraft(blank);
    setMessage("Desk fare saved. It appears on Nepal flight search when the sector matches.");
    load();
  };
  return (
    <section>
      <h1 style={{ fontSize: 42 }}>Domestic desk fares</h1>
      <p className="muted">Publish Nepal sector rates the desk can show while airline APIs are offline or not yet connected. Live airline results appear beside these when an API key is enabled.</p>
      {message && <p>{message}</p>}
      <div className="editor">
        <form className="form panel" onSubmit={save}>
          <div className="form-row">
            <label>Airline<input required value={draft.airline_name} onChange={set("airline_name")} /></label>
            <label>Code<input value={draft.airline_code || ""} onChange={set("airline_code")} /></label>
          </div>
          <div className="form-row">
            <label>Origin<input required value={draft.origin} onChange={set("origin")} /></label>
            <label>Destination<input required value={draft.destination} onChange={set("destination")} /></label>
          </div>
          <div className="form-row">
            <label>Flight no.<input value={draft.flight_number || ""} onChange={set("flight_number")} /></label>
            <label>Price (NRs)<input required type="number" value={draft.price_npr} onChange={set("price_npr")} /></label>
          </div>
          <div className="form-row">
            <label>Depart time<input value={draft.depart_time || ""} onChange={set("depart_time")} placeholder="07:15" /></label>
            <label>Arrive time<input value={draft.arrive_time || ""} onChange={set("arrive_time")} placeholder="07:40" /></label>
          </div>
          <label>Notes<textarea value={draft.notes || ""} onChange={set("notes")} /></label>
          <label style={{ textTransform: "none" }}><span><input type="checkbox" checked={Boolean(draft.published)} onChange={set("published")} /> Published</span></label>
          <button className="btn" type="submit">{draft.id ? "Update fare" : "Add fare"}</button>
        </form>
        <div>
          {rows.map((row) => (
            <button key={row.id} type="button" className="panel" style={{ width: "100%", textAlign: "left", marginBottom: 10, cursor: "pointer" }} onClick={() => setDraft(row)}>
              <span className="pill">{row.origin}→{row.destination}</span>
              <strong style={{ display: "block", marginTop: 6 }}>{row.airline_name} {row.flight_number}</strong>
              <span className="muted">NRs {Number(row.price_npr || 0).toLocaleString("en-NP")}</span>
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
              <td>
                {row.origin} → {row.destination || row.journey_title}
                {row.flight_snapshot ? <><br /><span className="muted">{row.flight_snapshot}</span></> : null}
                <br /><span className="muted">{row.message}</span>
              </td>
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
    const [stories, trips, people, settings, reviews, airports, airlines, fares] = await Promise.all([
      base44.entities.Story.list(),
      base44.entities.Journey.list(),
      base44.entities.Leader.list(),
      base44.entities.SiteSettings.filter({ key: "main" }),
      base44.entities.GoogleReview.list(),
      base44.entities.DomesticAirport.list(),
      base44.entities.AirlineProvider.list(),
      base44.entities.DomesticFare.list(),
    ]);
    if (!stories.length) await base44.entities.Story.bulkCreate(starterStories);
    if (!trips.length) await base44.entities.Journey.bulkCreate(starterJourneys);
    if (!people.length) await base44.entities.Leader.bulkCreate(starterLeaders);
    if (!settings.length) await base44.entities.SiteSettings.create(siteDefaults);
    if (!reviews.length) await base44.entities.GoogleReview.bulkCreate(starterGoogleReviews);
    if (!airports.length) await base44.entities.DomesticAirport.bulkCreate(starterAirports);
    if (!airlines.length) await base44.entities.AirlineProvider.bulkCreate(starterAirlineProviders);
    if (!fares.length) await base44.entities.DomesticFare.bulkCreate(starterDomesticFares);
    setMessage("Starter library ready, including Nepal airports, airline API slots, and desk fares.");
  };
  return (
    <section>
      <h1 style={{ fontSize: 48 }}>Good morning from Kathmandu.</h1>
      <p className="muted">
        Admins can upload the logo, rewrite the landing page, manage Google reviews and YouTube traveler videos,
        edit founder and CEO profiles, publish news and articles, price journeys in USD or NRs, and connect Nepal domestic airline API keys for live fares.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <Link className="btn" to="/admin/site">Edit landing page</Link>
        <Link className="btn ghost" to="/admin/reviews">Google reviews</Link>
        <Link className="btn ghost" to="/admin/videos">YouTube reviews</Link>
        <Link className="btn ghost" to="/admin/leaders">Edit profiles</Link>
        <Link className="btn ghost" to="/admin/journeys">Edit pricing</Link>
        <Link className="btn ghost" to="/admin/airlines">Domestic airline APIs</Link>
        <button className="btn ghost" type="button" onClick={seed}>Load starter library</button>
      </div>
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
          <Route path="site" element={<SiteEditor />} />
          <Route path="reviews" element={<GoogleReviewEditor />} />
          <Route path="videos" element={<ReviewVideoEditor />} />
          <Route path="stories" element={<StoryEditor />} />
          <Route path="journeys" element={<JourneyEditor />} />
          <Route path="airlines" element={<AirlineProviderEditor />} />
          <Route path="airports" element={<AirportEditor />} />
          <Route path="domestic-fares" element={<DomesticFareEditor />} />
          <Route path="leaders" element={<LeaderEditor />} />
          <Route path="inquiries" element={<Inquiries />} />
        </Routes>
      </main>
    </div>
  );
}

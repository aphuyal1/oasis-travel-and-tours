import { stars, youtubeEmbedId } from "@/data/library";
import { useGoogleReviews, useReviewVideos, useSiteSettings } from "@/lib/useContent";

export default function ReviewsSection() {
  const { settings } = useSiteSettings();
  const reviews = useGoogleReviews();
  const videos = useReviewVideos();
  const hasSocial = settings.facebook_url || settings.instagram_url || settings.tiktok_url;
  const hasGoogle = settings.google_reviews_url || settings.google_maps_embed_url || reviews.length;
  const hasVideos = videos.length > 0;

  if (!hasSocial && !hasGoogle && !hasVideos) return null;

  return (
    <section className="section reviews-section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Reviews</p>
            <h2>{settings.reviews_heading || "What travelers say"}</h2>
            <p className="muted" style={{ marginTop: 10 }}>{settings.reviews_intro}</p>
          </div>
          {settings.google_reviews_url ? (
            <a className="btn gold" href={settings.google_reviews_url} target="_blank" rel="noreferrer">
              Open Google reviews
            </a>
          ) : null}
        </div>

        {hasSocial ? (
          <div className="social-row">
            {settings.facebook_url ? <a className="social-chip" href={settings.facebook_url} target="_blank" rel="noreferrer">Facebook</a> : null}
            {settings.instagram_url ? <a className="social-chip" href={settings.instagram_url} target="_blank" rel="noreferrer">Instagram</a> : null}
            {settings.tiktok_url ? <a className="social-chip" href={settings.tiktok_url} target="_blank" rel="noreferrer">TikTok</a> : null}
          </div>
        ) : null}

        {settings.google_maps_embed_url ? (
          <div className="google-embed panel">
            <iframe
              title="Google Business page"
              src={settings.google_maps_embed_url}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        ) : null}

        {reviews.length ? (
          <div className="review-cards">
            {reviews.map((review) => (
              <article className="panel review-card" key={review.id || `${review.author_name}-${review.review_date}`}>
                <div className="stars" aria-label={`${review.rating} out of 5 stars`}>{stars(review.rating)}</div>
                <p>{review.review_text}</p>
                <footer>
                  <strong>{review.author_name}</strong>
                  <span>{review.review_date}</span>
                  {review.google_url ? (
                    <a href={review.google_url} target="_blank" rel="noreferrer">View on Google</a>
                  ) : settings.google_reviews_url ? (
                    <a href={settings.google_reviews_url} target="_blank" rel="noreferrer">Google</a>
                  ) : null}
                </footer>
              </article>
            ))}
          </div>
        ) : null}

        {hasVideos ? (
          <div style={{ marginTop: 28 }}>
            <h3 style={{ fontSize: 34, marginBottom: 14 }}>Traveler videos</h3>
            <div className="video-grid">
              {videos.map((video) => {
                const id = youtubeEmbedId(video.youtube_url);
                return (
                  <article className="panel video-card" key={video.id || video.youtube_url}>
                    {id ? (
                      <div className="video-frame">
                        <iframe
                          title={video.title}
                          src={`https://www.youtube.com/embed/${id}`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      </div>
                    ) : (
                      <a href={video.youtube_url} target="_blank" rel="noreferrer">{video.youtube_url}</a>
                    )}
                    <div>
                      <strong>{video.title}</strong>
                      {video.guest_name ? <p className="muted">{video.guest_name}</p> : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

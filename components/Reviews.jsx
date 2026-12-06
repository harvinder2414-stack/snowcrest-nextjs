import StarRating from "@/components/StarRating";

const SOURCE_NAME = { google: "Google", tripadvisor: "Tripadvisor" };

function short(text, max = 230) {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

// Rating badge for one platform: score, stars/bubbles, review count, link.
function SourceBadge({ data }) {
  const name = SOURCE_NAME[data.source];
  return (
    <a className="review-source" href={data.url} target="_blank" rel="noopener noreferrer">
      <span className="review-source-name">{name}</span>
      <span className="review-source-score">{data.rating.toFixed(1)}</span>
      {data.source === "tripadvisor" && data.ratingImage ? (
        // Tripadvisor requires its own bubble graphic where its rating is shown.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={data.ratingImage} alt={`${data.rating} of 5 bubbles on Tripadvisor`} width="100" height="20" loading="lazy" />
      ) : (
        <StarRating rating={data.rating} />
      )}
      <span className="review-source-count">{data.total} reviews</span>
    </a>
  );
}

function ReviewCard({ review }) {
  const name = SOURCE_NAME[review.source];
  return (
    <figure className="review-card">
      <div className="review-card-top">
        {review.source === "tripadvisor" && review.ratingImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={review.ratingImage} alt={`${review.rating} of 5 bubbles`} width="80" height="16" loading="lazy" />
        ) : (
          <StarRating rating={review.rating || 5} />
        )}
        <span className="review-card-source">{name}</span>
      </div>
      <blockquote>&ldquo;{short(review.text)}&rdquo;</blockquote>
      <figcaption>
        {review.authorUrl ? (
          <a href={review.authorUrl} target="_blank" rel="noopener noreferrer nofollow">{review.author}</a>
        ) : (
          <span>{review.author}</span>
        )}
        {review.when ? ` · ${review.when}` : ""}
        {!review.fallback && (
          <>
            {" · "}
            <a href={review.url} target="_blank" rel="noopener noreferrer nofollow">View on {name}</a>
          </>
        )}
      </figcaption>
    </figure>
  );
}

// Live reviews block. `data` comes from getReviews() in lib/reviews.js.
export default function Reviews({ data }) {
  return (
    <section className="section section--linen-soft" id="reviews">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Guest reviews</p>
          <h2>What guests say</h2>
          <p>
            {data.anyLive
              ? "Ratings and reviews come straight from Google and Tripadvisor."
              : "Ratings from our Google and Tripadvisor listings."}
          </p>
        </div>
        <div className="review-sources">
          <SourceBadge data={data.google} />
          <SourceBadge data={data.tripadvisor} />
        </div>
        <div className="review-grid">
          {data.featured.map((r, i) => (
            <ReviewCard key={`${r.source}-${i}`} review={r} />
          ))}
        </div>
      </div>
    </section>
  );
}

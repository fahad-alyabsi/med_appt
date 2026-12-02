
import { useState } from 'react';
import { Star } from 'lucide-react';
import { showNotification } from '../components/Notification';
import './Profile.css';

function GiveReviews() {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (rating === 0) {
      showNotification('Please select a rating.', 'error');
      return;
    }

    if (!review.trim()) {
      showNotification('Please write your review.', 'error');
      return;
    }

    console.log({
      rating,
      review
    });

    setSubmitted(true);
    showNotification('Thank you for your review!');
  };

  return (
    <section className="profile-section">
      <div className="profile-panel">
        <h2>Share Your Experience</h2>
        <p className="profile-description">
          Your feedback helps us improve our healthcare services.
        </p>

        {submitted && (
          <div className="review-success">
            Thank you! Your review has been submitted successfully.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label className="profile-label">Your Rating</label>

          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                disabled={submitted}
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} out of 5`}
                className={star <= rating ? 'star active' : 'star'}
              >
                <Star size={28} fill={star <= rating ? 'currentColor' : 'none'} />
              </button>
            ))}
          </div>

          <div className="form-group">
            <label htmlFor="review">Your Review</label>
            <textarea
              id="review"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Tell us about your experience..."
              rows="5"
              disabled={submitted}
              required
            />
          </div>

          <button
            type="submit"
            className="auth-submit"
            disabled={submitted}
          >
            {submitted ? 'Review Submitted' : 'Submit Review'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default GiveReviews;

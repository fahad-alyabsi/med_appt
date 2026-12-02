
import { useState } from 'react';
import { Star } from 'lucide-react';
import { showNotification } from '../components/Notification';
import './Profile.css';

function GiveReviews({ reportId, onSubmit, onClose }) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      showNotification('Please enter your name.', 'error');
      return;
    }

    if (rating === 0) {
      showNotification('Please select a rating.', 'error');
      return;
    }

    if (!review.trim()) {
      showNotification('Please write your review.', 'error');
      return;
    }

    onSubmit(reportId, {
      name: name.trim(),
      rating,
      review,
      date: new Date().toISOString()
    });

    showNotification('Thank you for your review!');
    onClose();
  };

  return (
    <section className="profile-section">
      <div className="profile-panel">
        <h2>Share Your Experience</h2>
        <p className="profile-description">
          Your feedback helps us improve our healthcare services.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="reviewer-name">Your Name</label>
            <input
              id="reviewer-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>

          <label className="profile-label">Your Rating</label>

          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} out of 5`}
                className={star <= rating ? 'star active' : 'star'}
              >
                <Star
                  size={28}
                  fill={star <= rating ? 'currentColor' : 'none'}
                />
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
              required
            />
          </div>

          <button type="submit" className="auth-submit">
            Submit Review
          </button>
        </form>
      </div>
    </section>
  );
}

export default GiveReviews;

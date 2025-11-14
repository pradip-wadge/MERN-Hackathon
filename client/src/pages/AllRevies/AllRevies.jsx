import React from "react";
import Navbar from "../../components/Navbar/Navbar";

const AllReviews = () => {
  // Dummy reviews data
  const reviews = [
    {
      _id: "1",
      username: "John Doe",
      rating: 8,
      reviewText: "Great movie! Loved the storyline and acting.",
    },
    {
      _id: "2",
      username: "Emily",
      rating: 9,
      reviewText: "Amazing cinematography. Highly recommended!",
    },
    {
      _id: "3",
      username: "Rahul",
      rating: 7,
      reviewText: "Good movie but the ending could be better.",
    },
  ];

  return (
    <div className="reviews-container">
        <Navbar/>

      <h2>All Reviews</h2>

      {reviews.length === 0 ? (
        <p>No reviews available.</p>
      ) : (
        reviews.map((review) => (
          <div key={review._id} className="review-card">
            <h3>{review.username}</h3>
            <p>
              <strong>Rating:</strong> ⭐ {review.rating}/10
            </p>
            <p>
              <strong>Review:</strong> {review.reviewText}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default AllReviews;

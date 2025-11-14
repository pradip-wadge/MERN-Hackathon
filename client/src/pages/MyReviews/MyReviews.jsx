import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import "./MyReviews.css";

export default function MyReviews() {
  const reviews = [
    {
      movie: "Titanic",
      rating: 9,
      review:
        "An emotionally charged masterpiece. Beautiful cinematography!",
      updatedAt: "2023-05-15",
    },
    {
      movie: "Avatar",
      rating: 8,
      review: "Groundbreaking visuals but the story is predictable.",
      updatedAt: "2023-04-22",
    },
    {
      movie: "Frozen",
      rating: 7,
      review:
        "Great animation and songs, but targeted more towards kids.",
      updatedAt: "2023-03-10",
    },
  ];

  const handleEdit = (movie) => {
    alert(`Edit clicked for ${movie}`);
  };

  const handleShare = (movie) => {
    alert(`Share clicked for ${movie}`);
  };

  const handleDelete = (movie) => {
    alert(`Delete clicked for ${movie}`);
  };

  return (
    <div>
      <Navbar />

      <div className="my-reviews-container">
        <h1>My Reviews</h1>

        {reviews.map((item, index) => (
          <div key={index} className="review-card">
            <h2 className="movie-title">
              {item.movie}{" "}
              <span className="rating-badge">{item.rating}/10</span>
            </h2>

            <p className="review-text">{item.review}</p>

            <p className="updated-date">
              Last updated: {item.updatedAt}
            </p>

            <div className="btn-row">
              <button
                className="edit-btn"
                onClick={() => handleEdit(item.movie)}
              >
                Edit
              </button>

              <button
                className="share-btn"
                onClick={() => handleShare(item.movie)}
              >
                Share
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(item.movie)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import axios from "axios";
import { useState, useEffect } from "react";

type Review = {
  id?: string | number;
  comment?: string;
};

type Props = {
  propertyId?: string | number;
};

const ReviewSection: React.FC<Props> = ({ propertyId }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      if (!propertyId) {
        setLoading(false);
        return;
      }
      try {
        const response = await axios.get(`/api/properties/${propertyId}/reviews`);
        setReviews(response.data as Review[]);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [propertyId]);

  if (loading) {
    return <p>Loading reviews...</p>;
  }

  return (
    <div>
      {reviews.map((review) => (
        <div key={review?.id ?? Math.random()}>
          <p>{review?.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default ReviewSection;
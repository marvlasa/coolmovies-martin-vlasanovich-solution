import type { NextPage } from 'next';
import { ReviewsPage } from '../components/templates';

/**
 * Reviews page using atomic design template
 * Clean, accessible, and maintainable
 */
const Reviews: NextPage = () => {
  return (
    <ReviewsPage 
      title="CoolMovies Reviews"
      subtitle="Discover amazing movies and share your thoughts"
    />
  );
};

export default Reviews;

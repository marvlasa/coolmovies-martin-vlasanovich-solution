import { Container, Typography, Button } from '@mui/material';
import Link from 'next/link';

export default function Home() {
  return (
    <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
      <Typography variant="h2" component="h1" gutterBottom>
        Movie Reviews App
      </Typography>
      <Typography variant="h5" color="text.secondary" sx={{ mb: 4 }}>
        Simple app to view and add movie reviews
      </Typography>
      <Link href="/reviews" passHref>
        <Button variant="contained" size="large">
          View Movie Reviews
        </Button>
      </Link>
    </Container>
  );
}

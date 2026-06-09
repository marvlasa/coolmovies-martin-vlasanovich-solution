import { Box, Button, Container, Typography } from '@mui/material';
import Link from 'next/link';
import AmbientGlow from '../components/AmbientGlow';

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        display: 'grid',
        placeItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <AmbientGlow />
      {/* Secondary corner glow */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          bottom: '-10%',
          right: '-10%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.07) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="md" sx={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <Typography variant="overline" component="p" sx={{ mb: 2, display: 'block' }}>
          Premium Film Reviews
        </Typography>

        <Typography
          variant="h2"
          component="h1"
          sx={{ mb: 3, fontSize: { xs: '2.4rem', sm: '3.5rem', md: '4.2rem' }, lineHeight: 1.1 }}
        >
          Movie Reviews App
        </Typography>

        <Typography
          variant="h5"
          color="text.secondary"
          sx={{
            mb: 6,
            fontWeight: 400,
            fontFamily: 'Inter, sans-serif',
            fontSize: { xs: '1rem', sm: '1.2rem' },
            maxWidth: 480,
            mx: 'auto',
            lineHeight: 1.7,
          }}
        >
          Simple app to view and add movie reviews
        </Typography>

        <Link href="/reviews" passHref>
          <Button variant="contained" size="large" sx={{ px: 5, py: 1.6, fontSize: '0.95rem' }}>
            View Movie Reviews
          </Button>
        </Link>

        <Box sx={{ mt: 10, width: 60, height: 1, bgcolor: 'divider', mx: 'auto' }} />
      </Container>
    </Box>
  );
}

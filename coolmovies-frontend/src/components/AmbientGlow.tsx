import { Box } from '@mui/material';

interface AmbientGlowProps {
  /** Use `fixed` positioning (page-level) instead of `absolute`. */
  fixed?: boolean;
}

/** Decorative violet radial-glow backdrop shared across pages. */
export default function AmbientGlow({ fixed = false }: AmbientGlowProps) {
  const position = fixed ? 'fixed' : 'absolute';
  return (
    <Box
      aria-hidden
      sx={{
        position,
        top: '-18%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 850,
        height: 600,
        borderRadius: '50%',
        background:
          'radial-gradient(ellipse at center, rgba(139,92,246,0.1) 0%, transparent 70%)',
        filter: 'blur(50px)',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}

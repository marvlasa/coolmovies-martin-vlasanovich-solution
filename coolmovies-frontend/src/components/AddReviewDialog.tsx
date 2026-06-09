import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Rating,
  TextField,
  Typography,
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setDialogOpen, setReviewForm } from '../store/slices/reviewsSlice';

interface AddReviewDialogProps {
  onSubmit: () => void;
}

export default function AddReviewDialog({ onSubmit }: AddReviewDialogProps) {
  const dispatch = useAppDispatch();
  const selectedMovie = useAppSelector((s) => s.movies.selectedMovie);
  const { reviewForm, isDialogOpen, submitting, submitError } = useAppSelector((s) => s.reviews);

  const close = () => dispatch(setDialogOpen(false));
  const canSubmit = reviewForm.title && reviewForm.body && reviewForm.rating > 0 && !submitting;

  return (
    <Dialog
      open={isDialogOpen}
      onClose={close}
      maxWidth="sm"
      fullWidth
      aria-labelledby="add-review-dialog-title"
      aria-describedby="add-review-dialog-description"
    >
      <DialogTitle id="add-review-dialog-title">
        Add Review for {selectedMovie?.title}
      </DialogTitle>

      <DialogContent id="add-review-dialog-description">
        {submitError && <Alert severity="error" sx={{ mb: 2.5 }}>{submitError}</Alert>}

        <TextField
          fullWidth
          label="Review Title"
          value={reviewForm.title}
          onChange={(e) => dispatch(setReviewForm({ title: e.target.value }))}
          sx={{ mb: 2.5, mt: 0.5 }}
          disabled={submitting}
        />

        <Box sx={{ mb: 2.5 }}>
          <Typography
            component="legend"
            id="rating-label"
            sx={{ fontSize: '0.8rem', color: 'neutral.400', mb: 1, letterSpacing: '0.06em', textTransform: 'uppercase' }}
          >
            Rating
          </Typography>
          <Rating
            value={reviewForm.rating}
            onChange={(_, value) => dispatch(setReviewForm({ rating: value ?? 0 }))}
            aria-labelledby="rating-label"
            name="movie-rating"
            disabled={submitting}
          />
        </Box>

        <TextField
          fullWidth
          multiline
          rows={4}
          label="Review"
          value={reviewForm.body}
          onChange={(e) => dispatch(setReviewForm({ body: e.target.value }))}
          sx={{ mb: 3 }}
          disabled={submitting}
        />

        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button variant="contained" onClick={onSubmit} disabled={!canSubmit}>
            {submitting ? 'Submitting…' : 'Submit Review'}
          </Button>
          <Button variant="outlined" onClick={close} disabled={submitting}>
            Cancel
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

import React, { FC, memo, useState } from 'react';
import { css } from '@emotion/react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Rating,
  IconButton,
} from '@mui/material';
import { Close } from '@mui/icons-material';

interface AddReviewDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (review: { title: string; body: string; rating: number }) => void;
  movieTitle: string;
  isSubmitting: boolean;
}

const AddReviewDialog: FC<AddReviewDialogProps> = ({
  open,
  onClose,
  onSubmit,
  movieTitle,
  isSubmitting,
}) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [rating, setRating] = useState<number | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleClose = () => {
    if (!isSubmitting) {
      resetForm();
      onClose();
    }
  };

  const resetForm = () => {
    setTitle('');
    setBody('');
    setRating(null);
    setErrors({});
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!title.trim()) {
      newErrors.title = 'Review title is required';
    }
    
    if (!body.trim()) {
      newErrors.body = 'Review content is required';
    }
    
    if (!rating) {
      newErrors.rating = 'Rating is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    
    onSubmit({
      title: title.trim(),
      body: body.trim(),
      rating: rating!,
    });
    
    resetForm();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape' && !isSubmitting) {
      handleClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="add-review-dialog-title"
      onKeyDown={handleKeyDown}
    >
      <DialogTitle id="add-review-dialog-title" css={styles.dialogTitle}>
        <Typography variant="h6" component="span">
          Add Review for &quot;{movieTitle}&quot;
        </Typography>
        <IconButton
          aria-label="Close dialog"
          onClick={handleClose}
          disabled={isSubmitting}
          css={styles.closeButton}
        >
          <Close />
        </IconButton>
      </DialogTitle>
      
      <DialogContent css={styles.dialogContent}>
        <Box css={styles.formField}>
          <Typography component="legend" variant="subtitle2" gutterBottom>
            Rating *
          </Typography>
          <Rating
            value={rating}
            onChange={(_, newValue) => {
              setRating(newValue);
              if (errors.rating) {
                setErrors(prev => ({ ...prev, rating: '' }));
              }
            }}
            size="large"
            aria-label="Movie rating"
          />
          {errors.rating && (
            <Typography variant="caption" color="error" css={styles.errorText}>
              {errors.rating}
            </Typography>
          )}
        </Box>

        <TextField
          autoFocus
          margin="dense"
          label="Review Title"
          fullWidth
          variant="outlined"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) {
              setErrors(prev => ({ ...prev, title: '' }));
            }
          }}
          error={!!errors.title}
          helperText={errors.title}
          disabled={isSubmitting}
          inputProps={{
            maxLength: 100,
            'aria-describedby': errors.title ? 'title-error' : undefined,
          }}
        />

        <TextField
          margin="dense"
          label="Review Content"
          fullWidth
          multiline
          rows={4}
          variant="outlined"
          value={body}
          onChange={(e) => {
            setBody(e.target.value);
            if (errors.body) {
              setErrors(prev => ({ ...prev, body: '' }));
            }
          }}
          error={!!errors.body}
          helperText={errors.body || `${body.length}/500 characters`}
          disabled={isSubmitting}
          inputProps={{
            maxLength: 500,
            'aria-describedby': errors.body ? 'body-error' : undefined,
          }}
          css={styles.textArea}
        />
      </DialogContent>
      
      <DialogActions css={styles.dialogActions}>
        <Button 
          onClick={handleClose} 
          disabled={isSubmitting}
          color="inherit"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isSubmitting || !title.trim() || !body.trim() || !rating}
          aria-label="Submit review"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Review'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const styles = {
  dialogTitle: css({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: '8px',
  }),
  closeButton: css({
    color: 'inherit',
  }),
  dialogContent: css({
    paddingTop: '8px !important',
  }),
  dialogActions: css({
    padding: '16px 24px',
  }),
  formField: css({
    marginBottom: '16px',
  }),
  errorText: css({
    display: 'block',
    marginTop: '4px',
  }),
  textArea: css({
    marginTop: '16px',
  }),
};

export default memo(AddReviewDialog);

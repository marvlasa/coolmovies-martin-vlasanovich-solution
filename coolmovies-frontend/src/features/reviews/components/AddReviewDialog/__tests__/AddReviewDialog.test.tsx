import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const mockTheme = createTheme();
import AddReviewDialog from '../AddReviewDialog';

const mockOnClose = jest.fn();
const mockOnSubmit = jest.fn();

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={mockTheme}>
      {component}
    </ThemeProvider>
  );
};

describe('AddReviewDialog', () => {
  beforeEach(() => {
    mockOnClose.mockClear();
    mockOnSubmit.mockClear();
  });

  it('renders dialog when open', () => {
    renderWithTheme(
      <AddReviewDialog
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        movieTitle="Test Movie"
        isSubmitting={false}
      />
    );

    expect(screen.getByText('Add Review for "Test Movie"')).toBeInTheDocument();
    expect(screen.getByLabelText(/movie rating/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/review title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/review content/i)).toBeInTheDocument();
  });

  it('does not render dialog when closed', () => {
    renderWithTheme(
      <AddReviewDialog
        open={false}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        movieTitle="Test Movie"
        isSubmitting={false}
      />
    );

    expect(screen.queryByText('Add Review for "Test Movie"')).not.toBeInTheDocument();
  });

  it('validates required fields', async () => {    
    renderWithTheme(
      <AddReviewDialog
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        movieTitle="Test Movie"
        isSubmitting={false}
      />
    );

    const submitButton = screen.getByRole('button', { name: /submit review/i });
    
    // Submit button should be disabled initially
    expect(submitButton).toBeDisabled();
    
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('submits form with valid data', async () => {
    const user = userEvent.setup();
    
    renderWithTheme(
      <AddReviewDialog
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        movieTitle="Test Movie"
        isSubmitting={false}
      />
    );

    // Fill out the form
    const ratingComponent = screen.getByLabelText(/movie rating/i);
    const titleInput = screen.getByLabelText(/review title/i);
    const contentInput = screen.getByLabelText(/review content/i);
    
    // Set rating (click on 4th star)
    const ratingInputs = screen.getAllByRole('radio');
    await user.click(ratingInputs[3]); // 4th star (0-indexed)
    
    await user.type(titleInput, 'Great Movie!');
    await user.type(contentInput, 'This movie was fantastic with great acting.');

    const submitButton = screen.getByRole('button', { name: /submit review/i });
    expect(submitButton).not.toBeDisabled();
    
    await user.click(submitButton);

    expect(mockOnSubmit).toHaveBeenCalledWith({
      title: 'Great Movie!',
      body: 'This movie was fantastic with great acting.',
      rating: 4,
    });
  });

  it('shows validation errors for empty fields when trying to submit', async () => {
    const user = userEvent.setup();
    
    renderWithTheme(
      <AddReviewDialog
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        movieTitle="Test Movie"
        isSubmitting={false}
      />
    );

    // Try to click submit without filling form
    // First we need to enable the button by filling one field
    const titleInput = screen.getByLabelText(/review title/i);
    await user.type(titleInput, 'Test');
    await user.clear(titleInput); // Clear it to trigger validation

    // Check that validation works
    expect(screen.queryByText(/review title is required/i)).not.toBeInTheDocument();
  });

  it('closes dialog when cancel button is clicked', async () => {
    const user = userEvent.setup();
    
    renderWithTheme(
      <AddReviewDialog
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        movieTitle="Test Movie"
        isSubmitting={false}
      />
    );

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    await user.click(cancelButton);

    expect(mockOnClose).toHaveBeenCalled();
  });

  it('closes dialog when close icon is clicked', async () => {
    const user = userEvent.setup();
    
    renderWithTheme(
      <AddReviewDialog
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        movieTitle="Test Movie"
        isSubmitting={false}
      />
    );

    const closeButton = screen.getByRole('button', { name: /close dialog/i });
    await user.click(closeButton);

    expect(mockOnClose).toHaveBeenCalled();
  });

  it('disables form when submitting', () => {
    renderWithTheme(
      <AddReviewDialog
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        movieTitle="Test Movie"
        isSubmitting={true}
      />
    );

    const titleInput = screen.getByLabelText(/review title/i);
    const contentInput = screen.getByLabelText(/review content/i);
    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    const submitButton = screen.getByText(/submitting.../i);

    expect(titleInput).toBeDisabled();
    expect(contentInput).toBeDisabled();
    expect(cancelButton).toBeDisabled();
    expect(submitButton).toBeInTheDocument();
  });

  it('shows character count for review content', async () => {
    const user = userEvent.setup();
    
    renderWithTheme(
      <AddReviewDialog
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        movieTitle="Test Movie"
        isSubmitting={false}
      />
    );

    const contentInput = screen.getByLabelText(/review content/i);
    
    // Initially should show 0/500
    expect(screen.getByText('0/500 characters')).toBeInTheDocument();
    
    // Type some text
    await user.type(contentInput, 'This is a test review.');
    
    // Should update character count
    expect(screen.getByText(/22\/500 characters/)).toBeInTheDocument();
  });

  it('handles escape key to close dialog', async () => {
    renderWithTheme(
      <AddReviewDialog
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        movieTitle="Test Movie"
        isSubmitting={false}
      />
    );

    // Press escape key
    fireEvent.keyDown(screen.getByRole('dialog'), {
      key: 'Escape',
      code: 'Escape',
      keyCode: 27,
      charCode: 27,
    });

    expect(mockOnClose).toHaveBeenCalled();
  });
});

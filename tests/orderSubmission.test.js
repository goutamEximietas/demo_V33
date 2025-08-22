import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import OrderSubmissionForm from '../src/components/OrderSubmissionForm';

jest.mock('axios');

describe('OrderSubmissionForm', () => {
  const onOrderSubmitted = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders form inputs and submit button', () => {
    render(<OrderSubmissionForm onOrderSubmitted={onOrderSubmitted} />);
    expect(screen.getByLabelText(/Item/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Quantity/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit order/i })).toBeInTheDocument();
  });

  test('validates form inputs', async () => {
    render(<OrderSubmissionForm onOrderSubmitted={onOrderSubmitted} />);
    fireEvent.change(screen.getByLabelText(/Item/i), { target: { value: '' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(await screen.findByText(/Item is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/Quantity must be at least 1/i)).toBeInTheDocument();
  });

  test('submits form successfully', async () => {
    axios.post.mockResolvedValue({ data: { id: '123', item: 'Test Item', quantity: 2 } });
    render(<OrderSubmissionForm onOrderSubmitted={onOrderSubmitted} />);
    fireEvent.change(screen.getByLabelText(/Item/i), { target: { value: 'Test Item' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    await waitFor(() => expect(onOrderSubmitted).toHaveBeenCalledWith(expect.objectContaining({ id: '123' })));
  });

  test('handles submission error', async () => {
    axios.post.mockRejectedValue({ response: { data: { message: 'Error submitting' } } });
    render(<OrderSubmissionForm onOrderSubmitted={onOrderSubmitted} />);
    fireEvent.change(screen.getByLabelText(/Item/i), { target: { value: 'Test Item' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(await screen.findByText(/Error submitting/i)).toBeInTheDocument();
  });
});

import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import OrderStatusTracker from '../src/components/OrderStatusTracker';

jest.mock('axios');

describe('OrderStatusTracker', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders message when no orderId provided', () => {
    render(<OrderStatusTracker orderId="" />);
    expect(screen.getByText(/please provide an order id/i)).toBeInTheDocument();
  });

  test('fetches and displays order status', async () => {
    axios.get.mockResolvedValue({ data: { status: 'Shipped' } });
    render(<OrderStatusTracker orderId="123" />);
    expect(screen.getByText(/loading order status/i)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText(/order status: shipped/i)).toBeInTheDocument());
  });

  test('handles fetch error', async () => {
    axios.get.mockRejectedValue({ response: { data: { message: 'Not found' } } });
    render(<OrderStatusTracker orderId="123" />);
    await waitFor(() => expect(screen.getByText(/not found/i)).toBeInTheDocument());
  });
});

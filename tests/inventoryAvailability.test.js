import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import InventoryAvailability from '../src/components/InventoryAvailability';

jest.mock('axios');

describe('InventoryAvailability', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders message when no itemId provided', () => {
    render(<InventoryAvailability itemId="" />);
    expect(screen.getByText(/please provide an item id/i)).toBeInTheDocument();
  });

  test('fetches and displays availability', async () => {
    axios.get.mockResolvedValue({ data: { available: true } });
    render(<InventoryAvailability itemId="item123" />);
    expect(screen.getByText(/loading inventory availability/i)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText(/availability: in stock/i)).toBeInTheDocument());
  });

  test('handles rate limit error', async () => {
    render(<InventoryAvailability itemId="item123" />);
    render(<InventoryAvailability itemId="item123" />); // second call quickly
    expect(await screen.findByText(/rate limit exceeded/i)).toBeInTheDocument();
  });

  test('handles fetch error', async () => {
    axios.get.mockRejectedValue({ response: { data: { message: 'Error fetching' } } });
    render(<InventoryAvailability itemId="item123" />);
    await waitFor(() => expect(screen.getByText(/error fetching/i)).toBeInTheDocument());
  });
});

import React, { useEffect, useState, useRef } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';

/**
 * InventoryAvailability component displays availability of an item by itemId.
 * Implements rate limiting to avoid excessive API calls.
 * Consumes /api/v1/inventory/{itemId} GET endpoint.
 */
const InventoryAvailability = ({ itemId }) => {
  const [availability, setAvailability] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const lastCallTimeRef = useRef(0);
  const RATE_LIMIT_MS = 5000; // 5 seconds

  useEffect(() => {
    if (!itemId) return;
    const now = Date.now();
    if (now - lastCallTimeRef.current < RATE_LIMIT_MS) {
      setError('Rate limit exceeded. Please wait before retrying.');
      return;
    }
    lastCallTimeRef.current = now;

    const fetchAvailability = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`/api/v1/inventory/${itemId}`);
        setAvailability(response.data.available);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch inventory availability');
      } finally {
        setLoading(false);
      }
    };

    fetchAvailability();
  }, [itemId]);

  if (!itemId) return <div>Please provide an item ID.</div>;
  if (loading) return <div>Loading inventory availability...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return <div>Availability: <strong>{availability ? 'In Stock' : 'Out of Stock'}</strong></div>;
};

InventoryAvailability.propTypes = {
  itemId: PropTypes.string.isRequired,
};

export default InventoryAvailability;

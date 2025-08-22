import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';

/**
 * OrderStatusTracker component fetches and displays the status of an order by orderId.
 * Consumes /api/v1/orders/{orderId} GET endpoint.
 */
const OrderStatusTracker = ({ orderId }) => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!orderId) return;
    const fetchStatus = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`/api/v1/orders/${orderId}`);
        setStatus(response.data.status);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch order status');
      } finally {
        setLoading(false);
      }
    };
    fetchStatus();
  }, [orderId]);

  if (!orderId) return <div>Please provide an order ID.</div>;
  if (loading) return <div>Loading order status...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return <div>Order Status: <strong>{status || 'Unknown'}</strong></div>;
};

OrderStatusTracker.propTypes = {
  orderId: PropTypes.string.isRequired,
};

export default OrderStatusTracker;

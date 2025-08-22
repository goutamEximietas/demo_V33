import React, { useState } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';

/**
 * OrderSubmissionForm component allows users to submit new orders.
 * Includes form validation and submission to /api/v1/orders POST endpoint.
 */
const OrderSubmissionForm = ({ onOrderSubmitted }) => {
  const [formData, setFormData] = useState({ item: '', quantity: 1 });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const validate = () => {
    const newErrors = {};
    if (!formData.item) newErrors.item = 'Item is required';
    if (!formData.quantity || formData.quantity < 1) newErrors.quantity = 'Quantity must be at least 1';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'quantity' ? Number(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await axios.post('/api/v1/orders', formData);
      onOrderSubmitted(response.data);
      setFormData({ item: '', quantity: 1 });
    } catch (error) {
      setSubmitError(error.response?.data?.message || 'Failed to submit order');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="item">Item:</label>
        <input
          type="text"
          id="item"
          name="item"
          value={formData.item}
          onChange={handleChange}
          aria-invalid={!!errors.item}
          aria-describedby="item-error"
          required
        />
        {errors.item && <span id="item-error" style={{ color: 'red' }}>{errors.item}</span>}
      </div>
      <div>
        <label htmlFor="quantity">Quantity:</label>
        <input
          type="number"
          id="quantity"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          min="1"
          aria-invalid={!!errors.quantity}
          aria-describedby="quantity-error"
          required
        />
        {errors.quantity && <span id="quantity-error" style={{ color: 'red' }}>{errors.quantity}</span>}
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit Order'}
      </button>
      {submitError && <div style={{ color: 'red' }}>{submitError}</div>}
    </form>
  );
};

OrderSubmissionForm.propTypes = {
  onOrderSubmitted: PropTypes.func.isRequired,
};

export default OrderSubmissionForm;

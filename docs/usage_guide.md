# Frontend Usage Guide

## Setup Instructions
1. Ensure Node.js v16+ is installed.
2. Clone the repository.
3. Run `npm install` to install dependencies.
4. Start the development server with `npm start`.

## Components Usage

### OrderSubmissionForm
- Path: `src/components/OrderSubmissionForm.jsx`
- Description: Form to submit new orders.
- Props:
  - `onOrderSubmitted`: function called with order data after successful submission.
- Usage:
```jsx
<OrderSubmissionForm onOrderSubmitted={(order) => console.log('Order submitted:', order)} />
```

### OrderStatusTracker
- Path: `src/components/OrderStatusTracker.jsx`
- Description: Displays the status of an order by order ID.
- Props:
  - `orderId`: string representing the order ID.
- Usage:
```jsx
<OrderStatusTracker orderId="12345" />
```

### InventoryAvailability
- Path: `src/components/InventoryAvailability.jsx`
- Description: Shows availability status of an inventory item.
- Props:
  - `itemId`: string representing the inventory item ID.
- Usage:
```jsx
<InventoryAvailability itemId="item123" />
```

## Offline Mode Support
- Offline data entry is supported via the `useOfflineSync` hook.
- Data is queued in localStorage and synchronized with the server when online.
- Sync status and errors can be monitored via the hook's returned state.

## Authentication
- Authentication is handled by `authService.js`.
- Tokens are stored securely in localStorage.
- Token refresh is automatic via the refresh endpoint.
- Login and logout functions are placeholders and should be integrated with OAuth2 provider.

## Testing
- Unit and integration tests are located in the `tests` directory.
- Tests use Jest and React Testing Library.
- Run tests with `npm test`.
- Aim for 80%+ coverage.

---

For detailed architecture, testing strategy, offline strategy, and other docs, refer to the `docs` folder.
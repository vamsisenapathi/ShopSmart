const React = require('react');

const CheckoutPage = ({ cartItems, onSubmit, loading }) => {
  return (
    <div data-testid="checkout-page">
      <button
        data-testid="submit-order"
        type="button"
        disabled={loading}
        onClick={() => onSubmit({ test: true })}
      >
        {loading ? 'Processing...' : 'Place Order'}
      </button>
    </div>
  );
};

module.exports = CheckoutPage;
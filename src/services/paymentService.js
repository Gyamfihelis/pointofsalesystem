/**
 * SwiftPOS Payment Service (Paystack Integration)
 * Unified handler for Card and Mobile Money payments (Ghana context).
 */

const PAYSTACK_PUB = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;

export const PaymentService = {
  /**
   * Initializes Paystack Inline Popup for checkout
   * @param {number} amount - Amount in GHS (will be converted to pesewas)
   * @param {string} email - Customer email for the transaction
   * @param {function} onSuccess - Callback when payment is successful
   * @param {function} onClose - Callback when user closes the popup
   */
  initializePaystack: (amount, email, onSuccess, onClose) => {
    if (!PAYSTACK_PUB || PAYSTACK_PUB.includes('your_public_key')) {
      console.error('Paystack Public Key not configured in .env file.');
      alert('Payment initialization failed: API key missing.');
      return;
    }

    // Load Paystack script dynamically if not present
    if (!window.PaystackPop) {
      const script = document.createElement('script');
      script.src = 'https://js.paystack.co/v1/inline.js';
      script.async = true;
      script.onload = () => PaymentService.openPopup(amount, email, onSuccess, onClose);
      document.body.appendChild(script);
    } else {
      PaymentService.openPopup(amount, email, onSuccess, onClose);
    }
  },

  openPopup: (amount, email, onSuccess, onClose) => {
    const handler = window.PaystackPop.setup({
      key: PAYSTACK_PUB,
      email: email || 'pos-customer@swiftpos.gh',
      amount: Math.round(amount * 100), // GHS to Pesewas
      currency: 'GHS', // Ghana Cedis
      channels: ['card', 'mobile_money'], // Enable MOMO for GH context
      metadata: {
        custom_fields: [
          {
            display_name: "POS Terminal ID",
            variable_name: "pos_terminal_id",
            value: "ST-001"
          }
        ]
      },
      callback: (response) => {
        // response.reference includes the transaction record
        console.log('Payment complete! Ref:', response.reference);
        if (onSuccess) onSuccess(response);
      },
      onClose: () => {
        console.log('Checkout window closed.');
        if (onClose) onClose();
      }
    });

    handler.openIframe();
  }
};

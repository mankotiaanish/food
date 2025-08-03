import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../../CartContext/CartContext';

const VerifyPaymentPage = () => {
  const { clearCart } = useCart();
  const { search } = useLocation();
  const navigate = useNavigate();
  const [statusMsg, setStatusMsg] = useState('Verifying payment…');

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

    const params = new URLSearchParams(search);
    const success = params.get('success');
    const session_id = params.get('session_id');

    // If payment was cancelled or missing session ID
    if (success !== 'true' || !session_id) {
      if (success === 'false') {
        // User explicitly cancelled
        navigate('/checkout', { replace: true });
        return;
      }
      setStatusMsg('Payment was not completed.');
      return;
    }

    // Confirm payment with backend
    axios
      .get('http://localhost:6061/api/orders/confirm', {
        params: { session_id },
        headers: authHeaders,
        withCredentials: true,
      })
      .then(() => {
        clearCart();
        navigate('/myorder', { replace: true });
      })
      .catch((err) => {
        console.error('Confirmation error:', err);
        setStatusMsg('There was an error confirming your payment.');
        clearCart(false);
      });
  }, [search, clearCart, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center text-white">
      <p>{statusMsg}</p>
    </div>
  );
};

export default VerifyPaymentPage;

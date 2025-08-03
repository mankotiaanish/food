import React, { createContext, useContext, useReducer, useEffect, useCallback, useState, useMemo } from 'react';
import axios from 'axios';

const CartContext = createContext();

// State shape: [ { _id, item: { _id, name, price, … }, quantity }, … ]
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'HYDRATE_CART':
      return action.payload;

    case 'ADD_ITEM': {
      const { _id, item, quantity } = action.payload;
      const exists = state.find(ci => ci._id === _id);
      if (exists) {
        return state.map(ci =>
          ci._id === _id ? { ...ci, quantity: ci.quantity + quantity } : ci
        );
      }
      return [...state, { _id, item, quantity }];
    }

    case 'UPDATE_ITEM': {
      const { _id, quantity } = action.payload;
      return state.map(ci =>
        ci._id === _id ? { ...ci, quantity } : ci
      );
    }

    case 'REMOVE_ITEM':
      return state.filter(ci => ci._id !== action.payload);

    case 'CLEAR_CART':
      return [];

    default:
      return state;
  }
};

const initializer = () => {
  try {
    return JSON.parse(localStorage.getItem('cart') || '[]');
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [cartItems, dispatch] = useReducer(cartReducer, [], initializer);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from server once on mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      setHydrated(true); // No token means no server hydration needed
      return;
    }
    axios
      .get('http://localhost:6061/api/cart', {
        withCredentials: true,
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => {
        dispatch({ type: 'HYDRATE_CART', payload: res.data });
        setHydrated(true);
      })
      .catch(err => {
        if (err.response?.status !== 401) console.error(err);
        setHydrated(true);
      });
  }, []);

  // Persist locally only after hydration completes
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem('cart', JSON.stringify(cartItems));
    }
  }, [cartItems, hydrated]);

  // Get token once per render
  const token = useMemo(() => localStorage.getItem('authToken'), []);

  const addToCart = useCallback(async (item, qty) => {
    // Optimistic update
    dispatch({ type: 'ADD_ITEM', payload: { _id: item._id, item, quantity: qty } });

    try {
      const res = await axios.post(
        'http://localhost:6061/api/cart',
        { itemId: item._id, quantity: qty },
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );
      // Update with server response (which may contain updated quantity or other data)
      dispatch({ type: 'UPDATE_ITEM', payload: res.data });
    } catch (error) {
      // Revert optimistic update on failure
      dispatch({ type: 'REMOVE_ITEM', payload: item._id });
      console.error('Failed to add item:', error);
    }
  }, [token]);

  const updateQuantity = useCallback(async (_id, qty) => {
    try {
      const res = await axios.put(
        `http://localhost:6061/api/cart/${_id}`,
        { quantity: qty },
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );
      dispatch({ type: 'UPDATE_ITEM', payload: res.data });
    } catch (error) {
      console.error('Failed to update quantity:', error);
    }
  }, [token]);

  const removeFromCart = useCallback(async _id => {
    try {
      await axios.delete(
        `http://localhost:6061/api/cart/${_id}`,
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );
      dispatch({ type: 'REMOVE_ITEM', payload: _id });
    } catch (error) {
      console.error('Failed to remove item:', error);
    }
  }, [token]);

  const clearCart = useCallback(async () => {
    try {
      await axios.post(
        'http://localhost:6061/api/cart/clear',
        {},
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );
      dispatch({ type: 'CLEAR_CART' });
    } catch (error) {
      console.error('Failed to clear cart:', error);
    }
  }, [token]);

  const totalItems = useMemo(() => cartItems.reduce((sum, ci) => sum + ci.quantity, 0), [cartItems]);
  const totalAmount = useMemo(() => cartItems.reduce((sum, ci) => {
    const price = ci?.item?.price ?? 0;
    const qty = ci?.quantity ?? 0;
    return sum + price * qty;
  }, 0), [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

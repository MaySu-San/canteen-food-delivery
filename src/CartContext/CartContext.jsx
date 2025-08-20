import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useCallback,
} from "react";
import axios from "axios";

const CartContext = createContext();

// handling cart action (add, remove, update)
const cartReducer = (state, action) => {
  switch (action.type) {
    case "HYDRATE_CART":
      return action.payload;
    case "ADD_ITEM": {
      const { _id, item, quantity } = action.payload;
      const exists = state.find((ci) => ci._id === _id);
      if (exists) {
        return state.map((ci) =>
          ci._id === _id ? { ...ci, quantity: ci.quantity + quantity } : ci
        );
      }
      return [...state, { _id, item, quantity }];
    }
    case "REMOVE_ITEM": {
      return state.filter((ci) => ci._id !== action.payload);
    }
    case "UPDATE_ITEM": {
      const { _id, quantity } = action.payload;
      return state.map((ci) => (ci._id === _id ? { ...ci, quantity } : ci));
    }
    case "CLEAR_CART":
      return [];
    default: {
      return state;
    }
  }
};
// initialize Cart from local storage
const initializer = () => {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  //persist cart state to localstroage
  const [cartItems, dispatch] = useReducer(cartReducer, [], initializer);
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // HYDRATE FROM SERVER API
  useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (!token) return; // optional: skip if no token

    axios
      .get("http://localhost:4000/api/cart", {
        withCredentials: true,
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => dispatch({ type: "HYDRATE_CART", payload: res.data }))
      .catch((err) => {
        if (err.response?.status !== 401) console.error(err);
      });
  }, []);

  //   // calculation total cost and total item count
  //   const cartTotal = cartItems.reduce(
  //     (total, item) => total + item.price * item.quantity,
  //     0
  //   );
  //   const totalItemsCount = cartItems.reduce(
  //     (total, item) => total + item.quantity,
  //     0
  //   );

  //   // format total items in power form
  //   const formatTotalItems = (num) => {
  //     if (num >= 1000) {
  //       return (num / 1000).toFixed(1) + "k";
  //     }
  //     return num;
  //   };

  // dispatcher wrapper with useCallBack for performance
  const addToCart = useCallback(async (item, qty) => {
    const token = localStorage.getItem("authToken");

    const res = await axios.post(
      "http://localhost:4000/api/cart",
      { itemId: item._id, quantity: qty },
      {
        withCredentials: true,
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    dispatch({ type: "ADD_ITEM", payload: res.data });
  }, []);

  // REMOVE ITEM
  const removeFromCart = useCallback(async (_id) => {
    const token = localStorage.getItem("authToken");

      await axios.delete(`http://localhost:4000/api/cart/${_id}`, {
        withCredentials: true,
        headers: { Authorization: `Bearer ${token}` },
      });

      dispatch({ type: "REMOVE_ITEM", payload: _id });
    
  }, []);

  // UPDATE QUANTITY
  const updateQuantity = useCallback(async (_id, qty) => {
    const token = localStorage.getItem("authToken");

      const res = await axios.put(
        `http://localhost:4000/api/cart/${_id}`,
        { quantity: qty },
        {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      dispatch({ type: "UPDATE_ITEM", payload: res.data });
    
  }, []);

  // CLEAR CART
  const clearCart = useCallback(async () => {
    const token = localStorage.getItem("authToken");

      await axios.post(
        "http://localhost:4000/api/cart/clear",
        {},
        {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      dispatch({ type: "CLEAR_CART" });
    
  }, []);

  // TOTALS
  const totalItems = cartItems.reduce((sum, ci) => sum + (ci.quantity || 0), 0);

  const totalAmount = cartItems.reduce((sum, ci) => {
    const price = Number(ci?.item?.price) || 0;
    const qty = ci?.quantity || 0;
    return sum + price * qty;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalAmount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

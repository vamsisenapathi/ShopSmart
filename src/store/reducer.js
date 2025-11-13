// store/reducer.js
import actionTypes from './actionTypes';

export const initialState = {
  cartItems: [],
  products: [],
  user: null,
  orders: [],
  loading: false,
  error: null,
  success: null
};

export const appReducer = (state = initialState, action) => {
  switch (action.type) {
    case actionTypes.ADD_TO_CART:
      if (!action.payload || !action.payload.id) {
        return state;
      }
      const existingItem = state.cartItems.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cartItems: state.cartItems.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cartItems: [...state.cartItems, { ...action.payload, quantity: 1 }]
      };
    
    case actionTypes.REMOVE_FROM_CART:
      return {
        ...state,
        cartItems: state.cartItems.filter(item => item.id !== action.payload)
      };
    
    case actionTypes.UPDATE_QUANTITY:
      return {
        ...state,
        cartItems: state.cartItems.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };
    
    case actionTypes.CLEAR_CART:
      return { ...state, cartItems: [] };
    
    case actionTypes.SET_PRODUCTS:
      return { ...state, products: action.payload };
    
    case actionTypes.SET_USER:
      return { ...state, user: action.payload };
    
    case actionTypes.SET_LOADING:
      return { ...state, loading: action.payload };
    
    case actionTypes.SET_ERROR:
      return { 
        ...state, 
        error: action.payload,
        success: null // Clear any success messages when showing error
      };
    
    case actionTypes.SET_SUCCESS:
      // Clear any existing notification before setting a new one
      return { 
        ...state,
        success: action.payload,
        error: null // Clear any error when showing success
      };
    
    case actionTypes.SET_ORDERS:
      return { ...state, orders: action.payload };
    
    default:
      return state;
  }
};
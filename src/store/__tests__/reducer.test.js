import { appReducer, initialState } from '../reducer';
import actionTypes from '../actionTypes';

describe('App Reducer', () => {
  test('returns initial state when state is undefined', () => {
    const state = appReducer(undefined, { type: '@@INIT' });
    expect(state).toEqual(initialState);
  });

  test('returns valid state for undefined state with any action', () => {
    const state = appReducer(undefined, { type: actionTypes.SET_USER, payload: { id: 1 } });
    expect(state.cartItems).toEqual([]);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
    expect(state.success).toBeNull();
    expect(state.orders).toEqual([]);
    expect(state.products).toEqual([]);
    expect(state.user).toEqual({ id: 1 });
  });

  test('preserves initial state structure for undefined state', () => {
    const state = appReducer(undefined, { type: 'RANDOM_ACTION' });
    expect(Object.keys(state).sort()).toEqual(Object.keys(initialState).sort());
  });

  test('returns state for unknown action', () => {
    const currentState = { ...initialState, user: { id: 1, name: 'Test' } };
    const state = appReducer(currentState, { type: '@@UNKNOWN' });
    expect(state).toEqual(currentState);
  });

  describe('Cart Actions', () => {
    test('handles ADD_TO_CART for new item', () => {
      const product = { id: 1, name: 'Test Product', price: 99.99 };
      const action = {
        type: actionTypes.ADD_TO_CART,
        payload: product
      };
      
      const newState = appReducer(initialState, action);
      
      expect(newState.cartItems).toHaveLength(1);
      expect(newState.cartItems[0]).toEqual({ ...product, quantity: 1 });
    });

    test('handles ADD_TO_CART with invalid payload', () => {
      const action = {
        type: actionTypes.ADD_TO_CART,
        payload: null
      };
      
      const newState = appReducer(initialState, action);
      // Should not add null/invalid items to cart
      expect(newState.cartItems).toHaveLength(0);
    });

    test('handles ADD_TO_CART with payload missing id', () => {
      const action = {
        type: actionTypes.ADD_TO_CART,
        payload: { name: 'Test Product', price: 99.99 } // Missing id
      };
      
      const newState = appReducer(initialState, action);
      // Should not add items without id to cart
      expect(newState.cartItems).toHaveLength(0);
    });

    test('handles ADD_TO_CART with existing items missing id', () => {
      const state = {
        ...initialState,
        cartItems: [
          { name: 'Product 1', price: 99.99 }, // Missing id
          { id: 1, name: 'Product 2', price: 149.99, quantity: 1 }
        ]
      };
      
      const action = {
        type: actionTypes.ADD_TO_CART,
        payload: { id: 1, name: 'Product 2', price: 149.99 }
      };
      
      const newState = appReducer(state, action);
      expect(newState.cartItems).toHaveLength(2);
      expect(newState.cartItems[1].quantity).toBe(2);
    });

    test('handles ADD_TO_CART for existing item', () => {
      const product = { id: 1, name: 'Test Product', price: 99.99, quantity: 1 };
      const state = {
        ...initialState,
        cartItems: [product]
      };
      
      const action = {
        type: actionTypes.ADD_TO_CART,
        payload: { id: 1, name: 'Test Product', price: 99.99 }
      };
      
      const newState = appReducer(state, action);
      
      expect(newState.cartItems).toHaveLength(1);
      expect(newState.cartItems[0].quantity).toBe(2);
    });

    test('handles REMOVE_FROM_CART', () => {
      const state = {
        ...initialState,
        cartItems: [
          { id: 1, name: 'Product 1', price: 99.99, quantity: 1 },
          { id: 2, name: 'Product 2', price: 149.99, quantity: 1 }
        ]
      };
      
      const action = {
        type: actionTypes.REMOVE_FROM_CART,
        payload: 1
      };
      
      const newState = appReducer(state, action);
      
      expect(newState.cartItems).toHaveLength(1);
      expect(newState.cartItems[0].id).toBe(2);
    });

    test('handles UPDATE_QUANTITY for existing item', () => {
      const state = {
        ...initialState,
        cartItems: [
          { id: 1, name: 'Product 1', price: 99.99, quantity: 1 }
        ]
      };
      
      const action = {
        type: actionTypes.UPDATE_QUANTITY,
        payload: { id: 1, quantity: 3 }
      };
      
      const newState = appReducer(state, action);
      
      expect(newState.cartItems[0].quantity).toBe(3);
    });

    test('handles UPDATE_QUANTITY for non-existing item', () => {
      const state = {
        ...initialState,
        cartItems: [
          { id: 1, name: 'Product 1', price: 99.99, quantity: 1 }
        ]
      };
      
      const action = {
        type: actionTypes.UPDATE_QUANTITY,
        payload: { id: 999, quantity: 3 }
      };
      
      const newState = appReducer(state, action);
      
      expect(newState.cartItems).toEqual(state.cartItems);
    });

    test('handles ADD_TO_CART for item with explicit quantity', () => {
      const product = { id: 1, name: 'Test Product', price: 99.99 };
      const state = {
        ...initialState,
        cartItems: [
          { ...product, quantity: 5 }
        ]
      };
      
      const action = {
        type: actionTypes.ADD_TO_CART,
        payload: product
      };
      
      const newState = appReducer(state, action);
      expect(newState.cartItems[0].quantity).toBe(6);
    });

    test('handles CLEAR_CART', () => {
      const state = {
        ...initialState,
        cartItems: [
          { id: 1, name: 'Product 1', price: 99.99, quantity: 1 },
          { id: 2, name: 'Product 2', price: 149.99, quantity: 2 }
        ]
      };
      
      const action = {
        type: actionTypes.CLEAR_CART
      };
      
      const newState = appReducer(state, action);
      
      expect(newState.cartItems).toHaveLength(0);
    });
  });

  describe('Product Actions', () => {
    test('handles SET_PRODUCTS', () => {
      const products = [
        { id: 1, name: 'Product 1' },
        { id: 2, name: 'Product 2' }
      ];
      
      const action = {
        type: actionTypes.SET_PRODUCTS,
        payload: products
      };
      
      const newState = appReducer(initialState, action);
      
      expect(newState.products).toEqual(products);
    });
  });

  describe('User Actions', () => {
    test('handles SET_USER', () => {
      const user = {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com'
      };
      
      const action = {
        type: actionTypes.SET_USER,
        payload: user
      };
      
      const newState = appReducer(initialState, action);
      
      expect(newState.user).toEqual(user);
    });
  });

  describe('Order Actions', () => {
    test('handles SET_ORDERS', () => {
      const orders = [
        { id: 1, items: [], total: 99.99 },
        { id: 2, items: [], total: 149.99 }
      ];
      
      const action = {
        type: actionTypes.SET_ORDERS,
        payload: orders
      };
      
      const newState = appReducer(initialState, action);
      
      expect(newState.orders).toEqual(orders);
    });
  });

  describe('Status Actions', () => {
    test('handles SET_LOADING', () => {
      const action = {
        type: actionTypes.SET_LOADING,
        payload: true
      };
      
      const newState = appReducer(initialState, action);
      
      expect(newState.loading).toBe(true);
    });

    test('handles SET_ERROR', () => {
      const error = 'Something went wrong';
      const action = {
        type: actionTypes.SET_ERROR,
        payload: error
      };
      
      const newState = appReducer(initialState, action);
      
      expect(newState.error).toBe(error);
    });

    test('handles SET_SUCCESS', () => {
      const message = 'Operation successful';
      const action = {
        type: actionTypes.SET_SUCCESS,
        payload: message
      };
      
      const newState = appReducer(initialState, action);
      
      expect(newState.success).toBe(message);
    });
  });

  test('handles unknown action type', () => {
    const action = {
      type: 'UNKNOWN_ACTION',
      payload: {}
    };
    
    const newState = appReducer(initialState, action);
    
    expect(newState).toEqual(initialState);
  });
});
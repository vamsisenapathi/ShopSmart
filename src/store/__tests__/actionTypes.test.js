import actionTypes from '../actionTypes';

describe('Action Types', () => {
  test('contains all required action types', () => {
    expect(actionTypes).toEqual({
      ADD_TO_CART: 'ADD_TO_CART',
      REMOVE_FROM_CART: 'REMOVE_FROM_CART',
      UPDATE_QUANTITY: 'UPDATE_QUANTITY',
      CLEAR_CART: 'CLEAR_CART',
      SET_PRODUCTS: 'SET_PRODUCTS',
      SET_USER: 'SET_USER',
      SET_LOADING: 'SET_LOADING',
      SET_ERROR: 'SET_ERROR',
      SET_SUCCESS: 'SET_SUCCESS',
      SET_ORDERS: 'SET_ORDERS'
    });
  });

  test('each action type has a unique value', () => {
    const values = Object.values(actionTypes);
    const uniqueValues = new Set(values);
    expect(values.length).toBe(uniqueValues.size);
  });

  test('action types are immutable', () => {
    const actionType = Object.keys(actionTypes)[0];
    expect(() => {
      actionTypes[actionType] = 'new value';
    }).toThrow();
    expect(Object.isFrozen(actionTypes)).toBe(true);
  });

  test('action types are non-empty strings', () => {
    Object.values(actionTypes).forEach(type => {
      expect(typeof type).toBe('string');
      expect(type.length).toBeGreaterThan(0);
    });
  });
});
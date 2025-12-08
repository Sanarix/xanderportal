import authReducer, { userLogged, userLoggedOut, userIsAdmin } from './authSlice';

describe('-> Тест AuthSlice', () => {
  const initialState = {
    userId: null,
    userName: '',
    password: '',
    isAdmin: false,
  };

  test('Имеет заданное начальное состояние', () => {
    expect(authReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  test('Обновляет состояние при userLogged', () => {
    const payload = { userId: 1, userName: 'John', password: '12345' };
    const newState = authReducer(initialState, userLogged(payload));
    expect(newState).toEqual({
      ...initialState,
      userId: 1,
      userName: 'John',
      password: '12345',
    });
  });

  test('Очищает userName при userLoggedOut', () => {
    const state = {
      userId: 1,
      userName: 'John',
      password: '12345',
      isAdmin: false,
    };
    const newState = authReducer(state, userLoggedOut());
    expect(newState.userName).toBe('');
  });

  test('Обновляет isAdmin при userIsAdmin', () => {
    const newState = authReducer(initialState, userIsAdmin(true));
    expect(newState.isAdmin).toBe(true);
  });
});

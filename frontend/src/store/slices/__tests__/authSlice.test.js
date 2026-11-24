import { describe, it, expect } from 'vitest';
import authReducer, {
    loginStart,
    loginSuccess,
    loginFailure,
    logout,
    registerSuccess
} from '../authSlice';

describe('authSlice Reducer', () => {
    const initialState = {
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
    };

    it('should handle initial state', () => {
        expect(authReducer(undefined, { type: 'unknown' })).toEqual(initialState);
    });

    it('should handle loginStart', () => {
        const actual = authReducer(initialState, loginStart());
        expect(actual.loading).toBe(true);
        expect(actual.error).toBeNull();
    });

    it('should handle loginSuccess', () => {
        const userObj = { _id: '123', name: 'John Doe', role: 'freelancer' };
        const actual = authReducer(initialState, loginSuccess(userObj));
        expect(actual.loading).toBe(false);
        expect(actual.user).toEqual(userObj);
        expect(actual.isAuthenticated).toBe(true);
    });

    it('should handle registerSuccess', () => {
        const userObj = { _id: '456', name: 'Jane Doe', role: 'client' };
        const actual = authReducer(initialState, registerSuccess(userObj));
        expect(actual.loading).toBe(false);
        expect(actual.user).toEqual(userObj);
        expect(actual.isAuthenticated).toBe(true);
    });

    it('should handle loginFailure', () => {
        const actual = authReducer(initialState, loginFailure('Invalid credentials'));
        expect(actual.loading).toBe(false);
        expect(actual.error).toBe('Invalid credentials');
    });

    it('should handle logout', () => {
        const loggedInState = {
            user: { name: 'John' },
            isAuthenticated: true,
            loading: false,
            error: null
        };
        const actual = authReducer(loggedInState, logout());
        expect(actual.user).toBeNull();
        expect(actual.isAuthenticated).toBe(false);
    });
});

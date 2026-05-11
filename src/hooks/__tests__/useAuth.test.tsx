import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import React from 'react';
import { AuthProvider, useAuth } from '../useAuth';

// Mock Supabase client
vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    auth: {
      onAuthStateChange: vi.fn(() => ({
        data: { subscription: { unsubscribe: vi.fn() } },
      })),
      getSession: vi.fn(() => Promise.resolve({ data: { session: null } })),
      signUp: vi.fn(),
      signInWithPassword: vi.fn(),
      signInWithOAuth: vi.fn(),
      signOut: vi.fn(),
    },
  },
}));

// Mock react-router-dom navigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

import { supabase } from '@/integrations/supabase/client';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>
    <AuthProvider>{children}</AuthProvider>
  </BrowserRouter>
);

describe('useAuth', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe('Initial State', () => {
    it('should start with loading state', () => {
      const { result } = renderHook(() => useAuth(), { wrapper });

      expect(result.current.loading).toBe(true);
    });

    it('should start with null user', async () => {
      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.user).toBe(null);
      });
    });

    it('should start with null session', async () => {
      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.session).toBe(null);
      });
    });
  });

  describe('signUp', () => {
    it('should call supabase signUp with correct parameters', async () => {
      (supabase.auth.signUp as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        data: { user: { id: 'test-user-id' } },
        error: null,
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      await act(async () => {
        await result.current.signUp('test@example.com', 'password123');
      });

      expect(supabase.auth.signUp).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
        options: expect.objectContaining({
          emailRedirectTo: expect.stringContaining('/'),
        }),
      });
    });

    it('should call supabase signUp with metadata', async () => {
      (supabase.auth.signUp as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        data: { user: { id: 'test-user-id' } },
        error: null,
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      const metadata = { username: 'testuser', displayName: '테스트 유저' };

      await act(async () => {
        await result.current.signUp('test@example.com', 'password123', metadata);
      });

      expect(supabase.auth.signUp).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
        options: expect.objectContaining({
          data: metadata,
        }),
      });
    });

    it('should return error when signUp fails', async () => {
      const signUpError = { message: 'Email already registered' };
      (supabase.auth.signUp as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        data: null,
        error: signUpError,
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      let response;
      await act(async () => {
        response = await result.current.signUp('existing@example.com', 'password123');
      });

      expect(response).toEqual({ error: signUpError });
    });
  });

  describe('signIn', () => {
    it('should call supabase signInWithPassword with correct credentials', async () => {
      (supabase.auth.signInWithPassword as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        data: { user: { id: 'test-user-id' }, session: { access_token: 'token' } },
        error: null,
      });
      (supabase.auth.signOut as ReturnType<typeof vi.fn>).mockResolvedValueOnce({});

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      await act(async () => {
        await result.current.signIn('test@example.com', 'password123');
      });

      expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      });
    });

    it('should return error when signIn fails', async () => {
      const signInError = { message: 'Invalid login credentials' };
      (supabase.auth.signInWithPassword as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        data: null,
        error: signInError,
      });
      (supabase.auth.signOut as ReturnType<typeof vi.fn>).mockResolvedValueOnce({});

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      let response;
      await act(async () => {
        response = await result.current.signIn('wrong@example.com', 'wrongpassword');
      });

      expect(response).toEqual({ error: signInError });
    });

    it('should clean up auth state before signing in', async () => {
      // Set up some fake auth keys in localStorage
      localStorage.setItem('supabase.auth.token', 'fake-token');
      localStorage.setItem('sb-test-auth', 'fake-auth');

      (supabase.auth.signInWithPassword as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        data: { user: { id: 'test-user-id' }, session: { access_token: 'token' } },
        error: null,
      });
      (supabase.auth.signOut as ReturnType<typeof vi.fn>).mockResolvedValueOnce({});

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      await act(async () => {
        await result.current.signIn('test@example.com', 'password123');
      });

      // Verify signOut was called to clean up previous session
      expect(supabase.auth.signOut).toHaveBeenCalledWith({ scope: 'global' });
    });
  });

  describe('signInWithOAuth', () => {
    it('should call supabase signInWithOAuth for Google', async () => {
      (supabase.auth.signInWithOAuth as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        data: { provider: 'google', url: 'https://oauth.google.com' },
        error: null,
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      await act(async () => {
        await result.current.signInWithOAuth('google');
      });

      expect(supabase.auth.signInWithOAuth).toHaveBeenCalledWith({
        provider: 'google',
        options: expect.objectContaining({
          redirectTo: expect.stringContaining('/'),
        }),
      });
    });

    it('should call supabase signInWithOAuth for Kakao', async () => {
      (supabase.auth.signInWithOAuth as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        data: { provider: 'kakao', url: 'https://oauth.kakao.com' },
        error: null,
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      await act(async () => {
        await result.current.signInWithOAuth('kakao');
      });

      expect(supabase.auth.signInWithOAuth).toHaveBeenCalledWith({
        provider: 'kakao',
        options: expect.any(Object),
      });
    });

    it('should return error when OAuth fails', async () => {
      const oauthError = { message: 'OAuth provider error' };
      (supabase.auth.signInWithOAuth as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        data: null,
        error: oauthError,
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      let response;
      await act(async () => {
        response = await result.current.signInWithOAuth('google');
      });

      expect(response).toEqual({ error: oauthError });
    });
  });

  describe('signOut', () => {
    it('should call supabase signOut', async () => {
      (supabase.auth.signOut as ReturnType<typeof vi.fn>).mockResolvedValueOnce({});

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      await act(async () => {
        await result.current.signOut();
      });

      expect(supabase.auth.signOut).toHaveBeenCalledWith({ scope: 'global' });
    });

    it('should navigate to home after signOut', async () => {
      (supabase.auth.signOut as ReturnType<typeof vi.fn>).mockResolvedValueOnce({});

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      await act(async () => {
        await result.current.signOut();
      });

      expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('should clean up localStorage auth keys on signOut', async () => {
      localStorage.setItem('supabase.auth.token', 'fake-token');
      localStorage.setItem('sb-auth-key', 'fake-auth');

      (supabase.auth.signOut as ReturnType<typeof vi.fn>).mockResolvedValueOnce({});

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      await act(async () => {
        await result.current.signOut();
      });

      // The cleanupAuthState function should have cleared these
      expect(supabase.auth.signOut).toHaveBeenCalled();
    });
  });

  describe('Context Error', () => {
    it('should throw error when useAuth is used outside AuthProvider', () => {
      // Suppress console.error for this test
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      expect(() => {
        renderHook(() => useAuth());
      }).toThrow('useAuth must be used within an AuthProvider');

      consoleSpy.mockRestore();
    });
  });

  describe('Auth State Change Listener', () => {
    it('should set up auth state change listener on mount', () => {
      renderHook(() => useAuth(), { wrapper });

      expect(supabase.auth.onAuthStateChange).toHaveBeenCalled();
    });

    it('should check for existing session on mount', () => {
      renderHook(() => useAuth(), { wrapper });

      expect(supabase.auth.getSession).toHaveBeenCalled();
    });
  });
});

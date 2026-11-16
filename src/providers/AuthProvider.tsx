import * as SecureStore from "expo-secure-store";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ApiError } from "../services/api";
import {
  getCurrentUser,
  login,
  register,
  type AuthResponse,
} from "../services/authService";
import type { LoginCredentials, RegisterData, User } from "../types/user";

const TOKEN_KEY = "growthtrack.auth.token";

interface AuthContextValue {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  sessionError: string | null;
  signIn(credentials: LoginCredentials): Promise<void>;
  signUp(details: RegisterData): Promise<void>;
  signOut(): Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function isUnauthorized(error: unknown) {
  return error instanceof ApiError && error.status === 401;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionError, setSessionError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const savedToken = await SecureStore.getItemAsync(TOKEN_KEY);
        if (!active) return;
        setToken(savedToken);

        if (savedToken) {
          try {
            const restoredUser = await getCurrentUser(savedToken);
            if (active) setUser(restoredUser);
          } catch (error) {
            if (isUnauthorized(error)) {
              await SecureStore.deleteItemAsync(TOKEN_KEY);
              if (!active) return;
              setToken(null);
            } else {
              setSessionError(
                error instanceof Error ? error.message : "Unable to restore session"
              );
            }
          }
        }
      } catch (error) {
        setSessionError(
          error instanceof Error ? error.message : "Unable to read saved session"
        );
      } finally {
        if (active) setIsLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const establishSession = useCallback(async (response: AuthResponse) => {
    await SecureStore.setItemAsync(TOKEN_KEY, response.data.token);
    setToken(response.data.token);
    setUser(response.data.user);
    setSessionError(null);
  }, []);

  const signIn = useCallback(
    async (credentials: LoginCredentials) => {
      await establishSession(await login(credentials));
    },
    [establishSession]
  );

  const signUp = useCallback(
    async (details: RegisterData) => {
      await establishSession(await register(details));
    },
    [establishSession]
  );

  const signOut = useCallback(async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    setToken(null);
    setUser(null);
    setSessionError(null);
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      isLoading,
      sessionError,
      signIn,
      signUp,
      signOut,
    }),
    [token, user, isLoading, sessionError, signIn, signUp, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

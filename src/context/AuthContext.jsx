import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signInAnonymously } from "firebase/auth";

import { auth } from "../firebase/firebase";

const AuthContext = createContext();

// Prevent duplicate anonymous sign-in requests
let anonymousSignInPromise = null;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setLoading(false);
        return;
      }

      setUser(null);

      // Automatically create an anonymous guest account
      if (!anonymousSignInPromise) {
        anonymousSignInPromise = signInAnonymously(auth)
          .catch((error) => {
            console.error("Anonymous login error:", error);
            setLoading(false);
          })
          .finally(() => {
            anonymousSignInPromise = null;
          });
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
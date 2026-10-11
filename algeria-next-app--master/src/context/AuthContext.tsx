"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { auth, rtdb } from "@/lib/firebase";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  User,
} from "firebase/auth";
import { ref, get, onValue } from "firebase/database";

type Role = "candidate" | "recruiter" | "admin" | "training_center" | "school" | null;

interface AuthContextType {
  user: User | null;
  role: Role;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<User>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  role: null,
  loading: true,
  signIn: async () => {},
  signUp: async () => ({} as User),
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<Role>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeRole: (() => void) | null = null;
    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const roleRef = ref(rtdb, `users/${firebaseUser.uid}/role`);
        // Use onValue instead of get so the role updates automatically
        // when registerCandidate/registerRecruiter writes it.
        const unsubscribe = onValue(roleRef, (snap) => {
          setRole(snap.exists() ? (snap.val() as Role) : null);
          setLoading(false);
        }, (error) => {
          console.error("Error fetching role:", error);
          setRole(null);
          setLoading(false);
        });
        unsubscribeRole = () => unsubscribe();
      } else {
        setRole(null);
        setLoading(false);
        if (unsubscribeRole) {
          unsubscribeRole();
          unsubscribeRole = null;
        }
      }
    });
    return () => {
      unsubscribeAuth();
      if (unsubscribeRole) {
        unsubscribeRole();
      }
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const cleanEmail = (email || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim().toLowerCase();
      await signInWithEmailAndPassword(auth, cleanEmail, password);
    } catch (error: any) {
      const isExpectedAuthError = [
        "auth/invalid-email",
        "auth/user-not-found",
        "auth/wrong-password",
        "auth/invalid-credential",
        "auth/too-many-requests",
      ].includes(error?.code);

      if (isExpectedAuthError) {
        console.warn("ℹ️ [Firebase SignIn]:", error?.code, error?.message);
      } else {
        console.error("🔥 [Firebase SignIn Error]:", error?.code, error?.message);
      }
      throw error;
    }
  };

  const signUp = async (email: string, password: string) => {
    try {
      const cleanEmail = (email || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim().toLowerCase();
      const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
      return cred.user;
    } catch (error: any) {
      const isExpectedAuthError = [
        "auth/invalid-email",
        "auth/email-already-in-use",
        "auth/weak-password",
      ].includes(error?.code);

      if (isExpectedAuthError) {
        console.warn("ℹ️ [Firebase SignUp]:", error?.code, error?.message);
      } else {
        console.error("🔥 [Firebase SignUp Error]:", error?.code, error?.message);
      }
      throw error;
    }
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

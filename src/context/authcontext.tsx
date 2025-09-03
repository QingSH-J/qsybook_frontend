"use client";

import { createContext, ReactNode, useContext} from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import { Session } from "next-auth";

type AuthContextType = {
    session: Session | null;
    status: "loading" | "authenticated" | "unauthenticated";
    signIn: typeof signIn;
    signOut: typeof signOut;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
    children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
    const { data: session, status } = useSession();
    
    const value = {
      session,
      status,
      signIn,
      signOut,
    };
  
    return (
      <AuthContext.Provider value={value}>
        {children}
      </AuthContext.Provider>
    );
  }

  export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined){
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
  }
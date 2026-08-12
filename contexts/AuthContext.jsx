"use client";
import { observeAuthState } from "@/firebase/auth";
import { getUserDocument } from "@/firebase/firestore/user";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
export const useAuth = () => {
  return useContext(AuthContext);
};

function Authprovider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    const unsubscribe = observeAuthState(async (user) => {
      if (user) {
        const userDocument = await getUserDocument(user.uid);
        setUserDetails(userDocument);
        setCurrentUser(user);
      } else {
        setUserDetails(null);
        setCurrentUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  
  const isAuthenticated = !!currentUser; // true or false
  // console.log(" current user : ", currentUser);

  return (
    <AuthContext.Provider
      value={{ currentUser, userDetails, loading, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default Authprovider;

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserProfile, DietaryTag } from '../types';

interface UserContextType {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  updateDietaryNeeds: (needs: DietaryTag[]) => void;
}

const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const updateDietaryNeeds = (needs: DietaryTag[]) => {
    if (profile) setProfile({ ...profile, dietaryNeeds: needs });
  };

  return (
    <UserContext.Provider value={{ profile, setProfile, updateDietaryNeeds }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}


'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface ProfileContextType {
  profileImage: string;
  setProfileImage: (url: string) => void;
  adminName: string;
  setAdminName: (name: string) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profileImage, setProfileImage] = useState("https://picsum.photos/seed/admin/200/200");
  const [adminName, setAdminName] = useState("Super Admin");

  // Optional: Load from localStorage on mount to persist across refreshes
  useEffect(() => {
    const savedImg = localStorage.getItem('admin_profile_img');
    const savedName = localStorage.getItem('admin_name');
    if (savedImg) setProfileImage(savedImg);
    if (savedName) setAdminName(savedName);
  }, []);

  const updateImage = (url: string) => {
    setProfileImage(url);
    localStorage.setItem('admin_profile_img', url);
  };

  const updateName = (name: string) => {
    setAdminName(name);
    localStorage.setItem('admin_name', name);
  };

  return (
    <ProfileContext.Provider value={{ profileImage, setProfileImage: updateImage, adminName, setAdminName: updateName }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
}

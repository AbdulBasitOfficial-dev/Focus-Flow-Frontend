import { useState, useEffect, useCallback } from "react";

const AVATAR_STORAGE_KEY = "focusflow_avatar";

// Avatar options
export const AVATAR_OPTIONS = [
  {
    id: "male",
    label: "Male",
    src: "/avatars/male.png",
    bgGradient: "from-indigo-500 to-violet-500",
  },
  {
    id: "female",
    label: "Female",
    src: "/avatars/female.png",
    bgGradient: "from-pink-500 to-rose-500",
  },
  {
    id: "default",
    label: "Initial",
    src: null, // Will show user initial instead
    bgGradient: "from-slate-600 to-slate-700",
  },
];

/**
 * Custom hook for avatar management with localStorage persistence
 */
export function useAvatar() {
  const [selectedAvatar, setSelectedAvatar] = useState(() => {
    try {
      const saved = localStorage.getItem(AVATAR_STORAGE_KEY);
      return saved || "default";
    } catch {
      return "default";
    }
  });

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(AVATAR_STORAGE_KEY, selectedAvatar);
      // Dispatch custom event for cross-component sync
      window.dispatchEvent(
        new CustomEvent("avatarChange", { detail: selectedAvatar }),
      );
    } catch (error) {
      console.error("Failed to save avatar preference:", error);
    }
  }, [selectedAvatar]);

  // Listen for changes from other components
  useEffect(() => {
    const handleAvatarChange = (event) => {
      if (event.detail !== selectedAvatar) {
        setSelectedAvatar(event.detail);
      }
    };

    window.addEventListener("avatarChange", handleAvatarChange);
    return () => window.removeEventListener("avatarChange", handleAvatarChange);
  }, [selectedAvatar]);

  // Get current avatar data
  const currentAvatar =
    AVATAR_OPTIONS.find((a) => a.id === selectedAvatar) || AVATAR_OPTIONS[2];

  // Function to change avatar
  const changeAvatar = useCallback((avatarId) => {
    if (AVATAR_OPTIONS.some((a) => a.id === avatarId)) {
      setSelectedAvatar(avatarId);
    }
  }, []);

  return {
    selectedAvatar,
    currentAvatar,
    changeAvatar,
    avatarOptions: AVATAR_OPTIONS,
  };
}

export default useAvatar;

import { useEffect } from "react";
import { defaultUser } from "../constants/defaultUser";
import { useStorageState } from "../hooks/useStorageState";
import { User } from "../types/user";
import { generateDefaultUsername } from "../utils";
import { UserContext } from "./UserContext";

export const UserContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useStorageState<User>(defaultUser, "user");

  // Ensure every user (including existing localStorage profiles without a name) has a username.
  useEffect(() => {
    if (!user.name || user.name.trim() === "") {
      setUser((prevUser) => ({
        ...prevUser,
        name: generateDefaultUsername(),
      }));
    }
  }, [setUser, user.name]);

  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
};

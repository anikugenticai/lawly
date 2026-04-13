"use client";

import React, { createContext, useContext, useState } from "react";
import { DEMO_ROLES, UserRole } from "./mockData";

interface RoleContextValue {
  userId: string;
  name: string;
  role: UserRole;
  setRoleIndex: (index: number) => void;
  roleIndex: number;
}

const RoleContext = createContext<RoleContextValue>({
  userId: DEMO_ROLES[0].userId,
  name: DEMO_ROLES[0].name,
  role: DEMO_ROLES[0].role,
  setRoleIndex: () => {},
  roleIndex: 0,
});

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const current = DEMO_ROLES[roleIndex];

  return (
    <RoleContext.Provider
      value={{
        userId: current.userId,
        name: current.name,
        role: current.role,
        setRoleIndex,
        roleIndex,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  return useContext(RoleContext);
}

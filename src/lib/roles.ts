// import { auth } from "@clerk/nextjs/server";

// import { Roles } from "@/types/globals";

// export const checkRole = (role: Roles) => {
//   const { sessionClaims } = auth();
//   console.log("sessionClaims", sessionClaims);
//   console.log("role", role);
//   return sessionClaims?.metadata.role === role;
// };

import { clerkClient } from "@clerk/nextjs/server";
import { auth } from "@clerk/nextjs/server";

export const checkRole = async (expectedRole: string) => {
  const { userId } = auth();
  if (!userId) return false;

  const user = await clerkClient.users.getUser(userId);
  const actualRole = user.publicMetadata?.role;

  return actualRole === expectedRole;
};

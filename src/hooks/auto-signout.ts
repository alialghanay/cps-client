import { signOut } from "next-auth/react";
import { toast } from "sonner";

export const autoSignOut = async () => {
  try {
    await signOut({ redirect: true, callbackUrl: "/auth/login" });
  } catch (error: any) {
    toast.error(error.message);
  }
};

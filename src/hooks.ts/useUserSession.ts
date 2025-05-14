import { onIdTokenChanged } from "@/lib/firebase/auth";
import { useEffect } from "react";
import { setCookie, deleteCookie } from "cookies-next";
import { User } from "firebase/auth";
import { useRouter } from "next/navigation";

export function useUserSession(initialUser: User | null) {
  const router = useRouter();
  useEffect(() => {
    return onIdTokenChanged(async (user) => {
      if (user) {
        const idToken = await user.getIdToken();
        await setCookie("__session", idToken);
      } else {
        await deleteCookie("__session");
      }
      if (initialUser?.uid === user?.uid) {
        return;
      }
      router.refresh();
    });
  }, [initialUser, router]);

  return initialUser;
}

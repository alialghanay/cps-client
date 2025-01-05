"use client";
import { Provider } from "react-redux";
// import { useRouter } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import store from "@/lib/store";
// import useNetworkStatus from "@/hooks/use-network-status.ts";
// import { useEffect } from "react";

export function Providers({
  children,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  //   const router = useRouter();
  //   const networkStatus = useNetworkStatus();
  //   useEffect(() => {
  //     if (!networkStatus) {
  //       router.push("/connection-error");
  //     }
  //   }, [networkStatus, router]);

  return (
    <SessionProvider>
      <Provider store={store}>{children}</Provider>
    </SessionProvider>
  );
}

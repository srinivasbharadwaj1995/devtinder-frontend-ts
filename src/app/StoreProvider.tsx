"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/lib/store";
import { fetchCurrentUser } from "@/lib/features/userSlice";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Create the store once per browser tab, not on every render
  const [store] = useState(makeStore);

  useEffect(() => {
    store.dispatch(fetchCurrentUser());
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}

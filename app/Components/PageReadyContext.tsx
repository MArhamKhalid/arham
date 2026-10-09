"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  ReactNode,
} from "react";

const PendingContext = createContext(0);
const ActionsContext = createContext<{
  register: () => void;
  unregister: () => void;
} | null>(null);

export function PageReadyProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState(0);

  // Stable actions: inka reference kabhi nahi badalta, is liye pages baar baar re-render nahi hote
  const actions = useMemo(
    () => ({
      register: () => setPending((p) => p + 1),
      unregister: () => setPending((p) => Math.max(0, p - 1)),
    }),
    []
  );

  return (
    <ActionsContext.Provider value={actions}>
      <PendingContext.Provider value={pending}>{children}</PendingContext.Provider>
    </ActionsContext.Provider>
  );
}

// Preloader isse pata karta hai kitne pages abhi load ho rahe hain
export function usePendingLoads() {
  return useContext(PendingContext);
}

// Har page isse call karega: loading true hai to Preloader wait karega
export function usePageReady(loading: boolean) {
  const actions = useContext(ActionsContext);

  useEffect(() => {
    if (!actions || !loading) return;
    actions.register();
    return () => actions.unregister();
  }, [loading, actions]);
}
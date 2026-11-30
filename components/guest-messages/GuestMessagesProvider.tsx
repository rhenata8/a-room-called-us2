"use client";

import {
  ConvexProvider,
  ConvexReactClient,
  useMutation,
  usePaginatedQuery,
} from "convex/react";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api } from "@/convex/_generated/api";
import type { Doc } from "@/convex/_generated/dataModel";

type GuestMessage = Pick<Doc<"guestMessages">, "_id" | "content" | "submittedAt">;

type GuestMessagesContextValue = {
  messages: GuestMessage[];
  messagesLoaded: boolean;
  isAvailable: boolean;
  submitMessage: ((content: string) => Promise<void>) | null;
};

const unavailableValue: GuestMessagesContextValue = {
  messages: [],
  messagesLoaded: false,
  isAvailable: false,
  submitMessage: null,
};

const GuestMessagesContext = createContext<GuestMessagesContextValue>(unavailableValue);
const CONVEX_URL = process.env.NEXT_PUBLIC_CONVEX_URL?.trim();
const PAGE_SIZE = 32;

function SyncedGuestMessages({ children }: { children: ReactNode }) {
  const { results, status, loadMore } = usePaginatedQuery(
    api.guestMessages.list,
    {},
    { initialNumItems: PAGE_SIZE },
  );
  const insertMessage = useMutation(api.guestMessages.submit);

  useEffect(() => {
    if (status === "CanLoadMore") loadMore(PAGE_SIZE);
  }, [loadMore, status]);

  const value = useMemo<GuestMessagesContextValue>(
    () => ({
      messages: results.map(({ _id, content, submittedAt }) => ({
        _id,
        content,
        submittedAt,
      })),
      messagesLoaded: status === "Exhausted",
      isAvailable: true,
      submitMessage: async (content) => {
        await insertMessage({ content });
      },
    }),
    [insertMessage, results, status],
  );

  return (
    <GuestMessagesContext.Provider value={value}>
      {children}
    </GuestMessagesContext.Provider>
  );
}

function ConnectedGuestMessages({
  children,
  url,
}: {
  children: ReactNode;
  url: string;
}) {
  const [client, setClient] = useState<ConvexReactClient | null>(null);

  useEffect(() => {
    let convexClient: ConvexReactClient | null = null;
    const setupTimer = window.setTimeout(() => {
      convexClient = new ConvexReactClient(url);
      setClient(convexClient);
    }, 0);

    return () => {
      window.clearTimeout(setupTimer);
      if (convexClient) void convexClient.close();
    };
  }, [url]);

  if (!client) {
    return (
      <GuestMessagesContext.Provider value={unavailableValue}>
        {children}
      </GuestMessagesContext.Provider>
    );
  }

  return (
    <ConvexProvider client={client}>
      <SyncedGuestMessages>{children}</SyncedGuestMessages>
    </ConvexProvider>
  );
}

export function GuestMessagesProvider({ children }: { children: ReactNode }) {
  if (!CONVEX_URL) {
    return (
      <GuestMessagesContext.Provider value={unavailableValue}>
        {children}
      </GuestMessagesContext.Provider>
    );
  }

  return <ConnectedGuestMessages url={CONVEX_URL}>{children}</ConnectedGuestMessages>;
}

export function useGuestMessages() {
  return useContext(GuestMessagesContext);
}

"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { TOPICS, type Topic } from "@/lib/content";

type Ctx = {
  topic: Topic;
  setTopic: (t: Topic) => void;
  scope: string;
  setScope: (s: string) => void;
};

const TopicContext = createContext<Ctx>({
  topic: TOPICS[0],
  setTopic: () => {},
  scope: "",
  setScope: () => {},
});

export function TopicProvider({ children }: { children: ReactNode }) {
  const [topic, setTopic] = useState<Topic>(TOPICS[0]);
  const [scope, setScope] = useState("");
  return (
    <TopicContext.Provider value={{ topic, setTopic, scope, setScope }}>{children}</TopicContext.Provider>
  );
}

export const useTopic = () => useContext(TopicContext);

/** A link to the contact form that preselects what the visitor asked for. */
export function TopicLink({
  topic,
  className,
  children,
}: {
  topic: Topic;
  className?: string;
  children: ReactNode;
}) {
  const { setTopic } = useTopic();
  return (
    <a href="#contact" className={className} onClick={() => setTopic(topic)}>
      {children}
    </a>
  );
}

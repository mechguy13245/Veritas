"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { TOPICS, type Topic } from "@/lib/content";

const TopicContext = createContext<{ topic: Topic; setTopic: (t: Topic) => void }>({
  topic: TOPICS[0],
  setTopic: () => {},
});

export function TopicProvider({ children }: { children: ReactNode }) {
  const [topic, setTopic] = useState<Topic>(TOPICS[0]);
  return <TopicContext.Provider value={{ topic, setTopic }}>{children}</TopicContext.Provider>;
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

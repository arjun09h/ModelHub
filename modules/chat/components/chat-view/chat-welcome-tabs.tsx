"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CHAT_TAB_MESSAGE } from "../../constant";

const chatTabs = CHAT_TAB_MESSAGE;

type Props = {
  userName?: string;
  onMessageSelect?: (message: { id: string; text: string }) => void;
};

const ChatWelcomeTabs = ({
  userName = "John Doe",
  onMessageSelect,
}: Props) => {
  const [activeTab, setActiveTab] = useState(0);

  const firstName = userName.trim().split(/\s+/)[0] || "there";
  const formattedName =
    firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

  const activeMessages = chatTabs[activeTab]?.messages ?? [];

  return (
    <div className="w-full flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl flex flex-col items-center gap-7">

        {/* Welcome Heading */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            What can I help you with today, {formattedName}?
          </h2>
          <p className="text-sm text-muted-foreground">
            Choose a category or start with one of these suggestions.
          </p>
        </div>

        {/* Tab List */}
        <div className="flex flex-wrap justify-center gap-2">
          {chatTabs.map((tab, index) => (
            <Button
              key={tab.tabName}
              variant={activeTab === index ? "default" : "outline"}
              onClick={() => setActiveTab(index)}
              className="gap-2 rounded-full px-4"
            >
              <tab.icon className="h-4 w-4" />
              {tab.tabName}
            </Button>
          ))}
        </div>

        {/* Active Tab Messages */}
        <div className="w-full rounded-xl border border-border bg-card overflow-hidden">
          {activeMessages.map((message, index) => (
            <div key={message.id}>
              <button
                type="button"
                onClick={() => onMessageSelect?.(message)}
                className="w-full flex items-center justify-between gap-3 px-4 py-4 text-left text-sm text-card-foreground transition-colors hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{message.text}</span>
                <span className="text-muted-foreground shrink-0">↗</span>
              </button>

              {index < activeMessages.length - 1 && <Separator />}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ChatWelcomeTabs;

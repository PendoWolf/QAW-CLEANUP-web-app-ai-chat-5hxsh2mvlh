/// <reference types="vite/client" />

// Pendo agent analytics. The Pendo agent is loaded by its install snippet, so it
// may be missing (for example when the snippet isn't on the page).
interface Window {
  pendo?: {
    trackAgent: (
      eventType: "prompt" | "agent_response" | "user_reaction",
      metadata: {
        agentId: string;
        conversationId: string;
        messageId: string;
        content: string;
        modelUsed?: string;
        suggestedPrompt?: boolean;
        toolsUsed?: string[];
        fileUploaded?: boolean;
      },
    ) => void;
  };
}

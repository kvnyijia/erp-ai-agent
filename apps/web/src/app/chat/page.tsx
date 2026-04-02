import { ChatWorkspace } from "@/components/ChatWorkspace";
import { PageHeader } from "@/components/PageHeader";

export default function ChatPage() {
  return (
    <div className="page-stack">
      <PageHeader
        title="Chat"
        description="Ask the ERP assistant for order, customer, and revenue questions with native tool-calling."
      />
      <ChatWorkspace />
    </div>
  );
}


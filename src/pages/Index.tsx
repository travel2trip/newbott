import { useState, useEffect } from "react";
import ChatInterface from "@/components/ChatInterface";
import { Loader2 } from "lucide-react";

const Index = () => {
  const [knowledgeBase, setKnowledgeBase] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadKnowledge = async () => {
      try {
        const response = await fetch("/knowledge.txt");
        if (!response.ok) {
          throw new Error("Failed to load knowledge base");
        }
        const text = await response.text();
        setKnowledgeBase(text);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load knowledge");
      } finally {
        setIsLoading(false);
      }
    };

    loadKnowledge();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading knowledge base...</p>
        </div>
      </div>
    );
  }

  if (error || !knowledgeBase) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <p className="text-destructive mb-2">Error</p>
          <p className="text-muted-foreground">{error || "No knowledge base found"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <ChatInterface knowledgeBase={knowledgeBase} />
    </div>
  );
};

export default Index;

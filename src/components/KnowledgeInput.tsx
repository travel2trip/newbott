import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Brain, ArrowRight, Sparkles } from "lucide-react";

interface KnowledgeInputProps {
  onSubmit: (knowledge: string) => void;
}

const KnowledgeInput = ({ onSubmit }: KnowledgeInputProps) => {
  const [knowledge, setKnowledge] = useState("");

  const handleSubmit = () => {
    if (knowledge.trim()) {
      onSubmit(knowledge.trim());
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 mb-6 glow">
            <Brain className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-3">
            <span className="text-gradient">Knowledge Bot</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Provide your information below, and I'll answer any questions based on it
          </p>
        </div>

        {/* Input Card */}
        <div className="glass rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Paste your knowledge base
            </span>
          </div>
          
          <Textarea
            value={knowledge}
            onChange={(e) => setKnowledge(e.target.value)}
            placeholder="Enter the information you want the chatbot to know about...

Example:
- Company policies and FAQs
- Product documentation
- Personal notes or research
- Any text-based information"
            className="min-h-[240px] bg-secondary/50 border-border/50 focus:border-primary/50 resize-none text-foreground placeholder:text-muted-foreground/60 rounded-xl"
          />

          <div className="flex items-center justify-between mt-6">
            <span className="text-xs text-muted-foreground">
              {knowledge.length} characters
            </span>
            <Button
              onClick={handleSubmit}
              disabled={!knowledge.trim()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 gap-2 rounded-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              Start Chatting
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Footer hint */}
        <p className="text-center text-xs text-muted-foreground/60 mt-6">
          Your information stays private and is only used for this session
        </p>
      </div>
    </div>
  );
};

export default KnowledgeInput;

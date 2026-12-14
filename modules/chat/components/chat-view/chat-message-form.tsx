import React, { useState } from 'react'
import { useAiModels } from '../../hooks/use-ai-models';
import { Textarea } from '@/components/ui/textarea';
import { Spinner } from '@/components/ui/spinner';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { ModelSelector } from './model-sector';

const ChatMessageForm = ({ initialMessage, onMessageChange }) => {
    const { data: models, isPending } = useAiModels();
    const [selectedModel, setSelectedModel] = useState(models?.models[0].id);
    const [message, setMessage] = useState("");
    const handleSubmit = async () => { };
   
return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-2">
        <form
            onSubmit={handleSubmit}
            className="w-full rounded-2xl border border-input bg-background shadow-sm transition-shadow focus-within:shadow-md"
        >
            {/* Main Input Container */}
            <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter Your Message Here..."
                onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit();
                    }
                }}
                className="min-h-25 max-h-62.5 resize-none border-0 bg-transparent px-4 py-4 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />

            {/* Toolbar */}
            <div className="flex items-center justify-between gap-3 px-3 pb-3">
                {/* Left side Tool */}
                <div className="flex items-center gap-2">
                    {isPending ? (
                        <Spinner className="h-4 w-4" />
                    ) : (
                        <ModelSelector
                            models={models?.models}
                            selectedModelId={selectedModel}
                            onModelSelect={setSelectedModel}
                            className="h-9 w-50 text-xs"
                        />
                    )}
                </div>

                {/* Submit Button */}
                <Button
                    type="submit"
                    disabled={!message.trim()}
                    size="icon"
                    variant={message.trim() ? "default" : "ghost"}
                    aria-label="Send message"
                    title={
                        message.trim()
                            ? "Send message"
                            : "Enter a message to enable"
                    }
                    className="h-9 w-9 rounded-full shrink-0"
                >
                    <Send className="h-4 w-4" />
                    <span className="sr-only">Send Message</span>
                </Button>
            </div>
        </form>
    </div>
)

}

export default ChatMessageForm

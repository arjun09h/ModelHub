"use client"
import { useState } from "react";
import { Check, ChevronDown, Info, Search, Sparkle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogHeader,
} from "@/components/ui/dialog";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

export function ModelSelector({
    models,
    selectedModelId,
    onModelSelect,
    className
}) {
    const [open, setOpen] = useState(false);
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [selectedForDetails, setSelectedForDetails] = useState(null);
    const [searchQuery, setsearchQuery] = useState("");

    const selectedModel = models.find((m) => m.id == selectedModelId);
    const formatContextLength = (length) => {
        if (length >= 1000000) return `${(length / 1000000).toFixed(0)} M`;
        if (length >= 1000) return `${(length / 1000).toFixed(1)} K`;
        return length.toString();
    }
    const isModelFree = (model) => {
        return (
            model.pricing.prompt === '0' &&
            model.pricing.completion === '0' &&
            model.pricing.request === '0'
        )
    }
    const openModelDetails = (model, e) => {
        e.stopPropagation();
        setSelectedForDetails(model);
        setDetailsOpen(true);
    }

    const filteredModels = models.filter((model) => {
        const query = searchQuery.toLowerCase();
        return (
            model.name.toLowerCase().includes(query) ||
            model.description.toLowerCase().includes(query) ||
            model.id.toLowerCase().includes(query) ||
            model.architecture.modality.toLowerCase().includes(query)
        )
    })

    return (
        <>
            {/* Model Selector */}
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger
                    render={
                        <Button
                            variant="outline"
                            className={cn(
                                "flex items-center justify-between gap-3 px-3 max-w-[220px]",
                                className
                            )}
                        >
                            <span className="flex items-center gap-2 min-w-0">
                                <Sparkle className="h-4 w-4 shrink-0" />
                                <span className="truncate min-w-0">
                                    {selectedModel?.name || "Select a model"}
                                </span>
                            </span>

                            <ChevronDown className="h-4 w-4 shrink-0" />
                        </Button>
                    }
                />

                <PopoverContent className="w-90 p-0" align="start">
                    <div className="p-3 space-y-3">
                        <div>
                            <h4 className="font-semibold text-sm">Choose a model</h4>
                            <p className="text-xs text-muted-foreground">
                                Select an AI model for your conversation.
                            </p>
                        </div>

                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search models..."
                                value={searchQuery}
                                onChange={(e) => setsearchQuery(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                    </div>

                    <Separator />

                    {/* Model List */}
                    <ScrollArea className="h-75">
                        <div className="p-2 space-y-1">
                            {filteredModels.map((model) => (
                                <div
                                    key={model.id}
                                    className={cn(
                                        "flex items-center justify-between gap-2 rounded-lg p-3 cursor-pointer transition-colors hover:bg-muted",
                                        selectedModelId === model.id && "bg-muted"
                                    )}
                                    onClick={() => {
                                        onModelSelect(model.id);
                                        setOpen(false);
                                    }}
                                >
                                    <div className="min-w-0 flex-1 space-y-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span className="text-sm font-medium truncate">
                                                {model.name}
                                            </span>

                                            {isModelFree(model) && (
                                                <Badge variant="secondary">Free</Badge>
                                            )}
                                        </div>

                                        <p className="text-xs text-muted-foreground line-clamp-2">
                                            {model.description}
                                        </p>

                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <span>
                                                {model.architecture.modality}
                                            </span>
                                            <span>•</span>
                                            <span>
                                                {formatContextLength(model.context_length)} context
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-1 shrink-0">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={(e) => openModelDetails(model, e)}
                                        >
                                            <Info className="h-4 w-4" />
                                        </Button>

                                        {selectedModelId === model.id && (
                                            <Check className="h-4 w-4 text-primary" />
                                        )}
                                    </div>
                                </div>
                            ))}

                            {filteredModels.length === 0 && (
                                <div className="py-8 text-center text-sm text-muted-foreground">
                                    No models found.
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </PopoverContent>
            </Popover>

            {/* Model Details Dialog */}
            <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>

                <DialogContent className="max-w-2xl p-0 gap-0">
                    <DialogHeader className="p-6 pb-4">
                        <DialogTitle className="flex items-center gap-2 text-xl">
                            <Sparkle className="h-5 w-5" />
                            {selectedForDetails?.name}
                        </DialogTitle>
                        <DialogDescription>
                            Detailed information about this AI model
                        </DialogDescription>
                    </DialogHeader>

                    {selectedForDetails && (
                        <ScrollArea className="max-h-[75vh]">
                            <div className="px-6 pb-6 space-y-7">

                                {/* Context & Capabilities */}
                                <section className="space-y-4">
                                    <h3 className="font-semibold text-lg">
                                        Context & Capabilities
                                    </h3>

                                    <div className="grid grid-cols-2 gap-5">
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Context Length
                                            </p>
                                            <p className="text-lg font-semibold">
                                                {formatContextLength(selectedForDetails.context_length)} tokens
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Max Completion Tokens
                                            </p>
                                            <p className="text-lg font-semibold">
                                                {selectedForDetails.top_provider?.max_completion_tokens
                                                    ? formatContextLength(selectedForDetails.top_provider.max_completion_tokens) + " tokens"
                                                    : "Not specified"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Modality
                                            </p>
                                            <p className="text-lg font-semibold">
                                                {selectedForDetails.architecture?.modality || "Unknown"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Tokenizer
                                            </p>
                                            <p className="text-lg font-semibold">
                                                {selectedForDetails.architecture?.tokenizer || "Unknown"}
                                            </p>
                                        </div>
                                    </div>
                                </section>

                                <Separator />

                                {/* Supported Modalities */}
                                <section className="space-y-4">
                                    <h3 className="font-semibold text-lg">
                                        Supported Modalities
                                    </h3>

                                    <div className="grid grid-cols-2 gap-5">
                                        <div className="space-y-2">
                                            <p className="text-sm text-muted-foreground">
                                                Input Modalities
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {(selectedForDetails.architecture?.input_modalities ?? []).map((modality) => (
                                                    <Badge key={modality} variant="outline">
                                                        {modality}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <p className="text-sm text-muted-foreground">
                                                Output Modalities
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {(selectedForDetails.architecture?.output_modalities ?? []).map((modality) => (
                                                    <Badge key={modality} variant="outline">
                                                        {modality}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <Separator />

                                {/* Pricing */}
                                <section className="space-y-4">
                                    <h3 className="font-semibold text-lg">Pricing</h3>

                                    {isModelFree(selectedForDetails) ? (
                                        <Badge variant="secondary">Free</Badge>
                                    ) : (
                                        <div className="grid grid-cols-2 gap-5">
                                            <div>
                                                <p className="text-sm text-muted-foreground">
                                                    Prompt Price
                                                </p>
                                                <p className="font-semibold">
                                                    ${(
                                                        Number(selectedForDetails.pricing.prompt) * 1000000
                                                    ).toFixed(2)} / 1M tokens
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-sm text-muted-foreground">
                                                    Completion Price
                                                </p>
                                                <p className="font-semibold">
                                                    ${(
                                                        Number(selectedForDetails.pricing.completion) * 1000000
                                                    ).toFixed(2)} / 1M tokens
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </section>

                                <Separator />

                                {/* Provider Information */}
                                <section className="space-y-4">
                                    <h3 className="font-semibold text-lg">
                                        Provider Information
                                    </h3>

                                    <div className="flex items-center justify-between gap-3">
                                        <p className="text-sm text-muted-foreground">
                                            Content Moderation
                                        </p>

                                        <Badge variant="secondary">
                                            {selectedForDetails.top_provider?.is_moderated === undefined
                                                ? "Unknown"
                                                : selectedForDetails.top_provider.is_moderated
                                                    ? "Enabled"
                                                    : "Disabled"}
                                        </Badge>
                                    </div>
                                </section>

                                <Separator />

                                {/* Model ID */}
                                <section className="space-y-2">
                                    <h3 className="font-semibold text-lg">Model ID</h3>

                                    <div className="rounded-md bg-muted p-3">
                                        <p className="text-sm font-medium break-all">
                                            {selectedForDetails.id}
                                        </p>
                                    </div>
                                </section>

                            </div>
                        </ScrollArea>
                    )}
                </DialogContent>

            </Dialog>
        </>
    );

}
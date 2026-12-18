
"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { isToday, isYesterday, isWithinInterval, subDays } from "date-fns";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import UserButton from "@/modules/authentication/components/user-button";

import {
    PlusIcon,
    SearchIcon,
    EllipsisIcon,
    Trash,
} from "lucide-react";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type SidebarChat = {
    id: string;
    name: string;
    updatedAt: Date | string;
    lastMessage?: string | null;
};

type ChatGroupKey = "today" | "yesterday" | "lastWeek" | "older";

type ChatGroups = Record<ChatGroupKey, SidebarChat[]>;

type ChatItemProps = {
    chat: SidebarChat;
    isActive: boolean;
    onDelete: (chatId: string) => void;
};

type ChatGroupProps = {
    label: string;
    chats: SidebarChat[];
    activeChatId: string | null;
    onDelete: (chatId: string) => void;
};

type ChatSidebarProps = {
    user: any;
    chats?: SidebarChat[];
};

const DATE_GROUPS: { key: ChatGroupKey; label: string }[] = [
    { key: "today", label: "Today" },
    { key: "yesterday", label: "Yesterday" },
    { key: "lastWeek", label: "Last 7 Days" },
    { key: "older", label: "Older" },
];

const groupChatByDate = (chats: SidebarChat[]): ChatGroups => {
    const groups: ChatGroups = {
        today: [],
        yesterday: [],
        lastWeek: [],
        older: [],
    };

    const now = new Date();

    chats.forEach((chat) => {
        const date = new Date(chat.updatedAt);

        // Ignore chats with invalid dates.
        if (isNaN(date.getTime())) return;

        if (isToday(date)) {
            groups.today.push(chat);
        } else if (isYesterday(date)) {
            groups.yesterday.push(chat);
        } else if (
            isWithinInterval(date, {
                start: subDays(now, 7),
                end: now,
            })
        ) {
            groups.lastWeek.push(chat);
        } else {
            groups.older.push(chat);
        }
    });

    return groups;
};

function ChatItem({ chat, isActive, onDelete }: ChatItemProps) {
    return (
        <div
            className={cn(
                "group flex items-center justify-between rounded-lg px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors",
                isActive && "bg-sidebar-accent"
            )}
        >
            <Link
                href={`/chat/${chat.id}`}
                className="min-w-0 flex-1 truncate"
            >
                {chat.name}
            </Link>

            <DropdownMenu>
                <DropdownMenuTrigger
                    render={
                        <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                        >
                            <EllipsisIcon className="size-4" />
                        </Button>
                    }
                />

                <DropdownMenuContent align="end">
                    <DropdownMenuItem
                        onClick={() => onDelete(chat.id)}
                        className="text-destructive"
                    >
                        <Trash className="mr-2 size-4" />
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}

function ChatGroup({
    label,
    chats,
    activeChatId,
    onDelete,
}: ChatGroupProps) {
    if (chats.length === 0) return null;

    return (
        <div className="mb-4">
            <div className="px-3 py-2 text-xs font-medium text-muted-foreground">
                {label}
            </div>

            {chats.map((chat) => (
                <ChatItem
                    key={chat.id}
                    chat={chat}
                    isActive={activeChatId === chat.id}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}

const ChatSidebar = ({ user, chats = [] }: ChatSidebarProps) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
    const pathname = usePathname();
    const router = useRouter();
    const [isModelOpen, setIsModelOpen] = useState(false);
    const activeChatId = pathname.startsWith("/chat/")
        ? pathname.split("/")[2]
        : null;

    // Filter chats based on search query.
    const filteredChats = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        if (!query) return chats;

        return chats.filter((chat) => {
            const nameMatches =
                chat.name?.toLowerCase().includes(query) ?? false;

            const messageMatches =
                chat.lastMessage?.toLowerCase().includes(query) ?? false;

            return nameMatches || messageMatches;
        });
    }, [searchQuery, chats]);

    // Group filtered chats by date.
    const groupedChats = useMemo(
        () => groupChatByDate(filteredChats),
        [filteredChats]
    );

    // TODO: Implement chat deletion using a server action.
    const handleDelete = (chatId: string) => {
        setSelectedChatId(chatId);
        setIsModelOpen(true);
    };

    return (
        <div className="flex flex-col h-full w-80 border-r border-border bg-sidebar">

            {/* Header */}
            <div className="flex items-center justify-center border-b border-sidebar-border px-4 py-3">
                <Image
                    src="/logo.png"
                    alt="ModelHub"
                    width={100}
                    height={200}
                    priority
                    className="rounded-md object-cover"
                />
            </div>

            {/* Search and New Chat */}
            <div className="flex flex-col gap-4 p-4 border-b border-border">

                <div className="flex items-center gap-2">
                    <SearchIcon className="h-4 w-4 text-muted-foreground" />

                    <Input
                        placeholder="Search messages"
                        className="pl-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />

                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery("")}
                            aria-label="Clear search"
                            className="text-muted-foreground hover:text-foreground"
                        >
                            ✕
                        </button>
                    )}
                </div>

                <Link href="/" className="w-full">
                    <Button variant="default" className="w-full">
                        <PlusIcon className="mr-2 h-4 w-4" />
                        New chat
                    </Button>
                </Link>
            </div>

            {/* Chat List */}
            <div className="flex-1 overflow-y-auto px-2">

                {filteredChats.length === 0 ? (
                    <div className="text-center text-sm text-muted-foreground py-8">
                        {searchQuery
                            ? "No Chats found"
                            : "No Chats Yet"}
                    </div>
                ) : (
                    DATE_GROUPS.map((group) => (
                        <ChatGroup
                            key={group.key}
                            label={group.label}
                            chats={groupedChats[group.key]}
                            activeChatId={activeChatId}
                            onDelete={handleDelete}
                        />
                    ))
                )}
            </div>

            {/* User Profile */}
            <div className="p-4 flex items-center gap-3 border-t border-sidebar-border">
                <UserButton user={user} />

                <span className="flex-1 text-sm text-sidebar-foreground truncate">
                    {user?.email}
                </span>
            </div>
        </div>
    );
};

export default ChatSidebar;

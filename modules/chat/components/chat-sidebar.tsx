"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import UserButton from "@/modules/authentication/components/user-button";
import { PlusIcon, SearchIcon, EllipsisIcon, Trash } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useMemo, type ComponentProps } from "react";
import { isToday, isYesterday, isWithinInterval, subDays } from "date-fns";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { usePathname } from "next/navigation";
import { Chat } from "@/lib/generated/prisma/client";


const DATE_GROUPS =[
    {key:"today",label:"Today"},
    {key:"yesterday",label:"Yesterday"},
    {key:"lastWeek",label:"Last 7 Days"},
    {key:"older",label:"Older"},
]


const groupChatByDate = (chats:any) => {
    const group = { today: [], yesterday: [], lastWeek: [], older: [] };
    const now = new Date();
    chats.forEach((chat:any) => {
        const date = new Date(chat.cretedAt)
        if (isToday(date)) group.today.push(chat);
        else if (isYesterday(date)) group.yesterday.push(chat);
        else if (isWithinInterval(date, { start: subDays(now, 7), end: now })) group.earlierThisWeek.push(chat);
        else group.older.push(chat);
    });
    return group;
};

function ChatItem({ chat, isActive, onDelete }) {
    return (
        <div
            className={cn(
                "group flex items-center justify-between rounded-lg px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors",
                isActive && "bg-sidebar-accent"
            )}
        >
            {/* Chat navigation */}
            <Link
                href={`/chat/${chat.id}`}
                className="min-w-0 flex-1 truncate"
            >
                {chat.title}
            </Link>

            {/* Dropdown menu */}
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

function ChatGroup({label, chats, activeChatId, onDelete}){
    
}


const ChatSidebar = ({ user, chats }: any) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
    const pathname = usePathname();
    const activeChat = pathname.startsWith("/chat/") ? pathname.split("/")[2] : null;
    const [selectedChatId, setSelectedChatId] = useState(null);
    const [isModelOpen, setIsModelOpen] = useState(false);

    const filteredChats = useMemo(() => {
        if (!searchQuery) return chats;
        const query = searchQuery.toLowerCase();
        return chats.filter(
            (chat: any) =>
                chat.title.toLowerCase().includes(query) ||
                chat.messages.toLowerCase().includes(query) ||
                chat.username?.toLowerCase().includes(query)
        );
    }, [searchQuery]);

    const groupedChats = useMemo(() => {
        const groups: Record<string, Chat[]> = {};
        filteredChats.forEach((chat) => {
            const group = getDateGroupLabel(chat.updatedAt);
            if (!groups[group]) groups[group] = [];
            groups[group].push(chat);
        });
        return groups;
    }, [filteredChats]);



    return (
        <div className="flex flex-col h-full w-80 border-r border-border bg-sidebar">
            {/* Header */}
            <div className="flex items-center justify-center border-b border-sidebar-border px-4 py-3">
                <Image
                    src="/logo.png"
                    alt="ModelHub"
                    width={100}
                    height={200}
                    loading="eager"
                    className="rounded-md object-cover"
                />
            </div>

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
                            onClick={() => setSearchQuery("")}
                        >
                            ❌
                        </button>
                    )}
                </div>
                <Button
                    variant="default"
                    className="w-full"
                >
                    <PlusIcon className="mr-2 h-4 w-4" />
                    New chat
                </Button>
            </div>



            <div className="p-4 flex items-center gap-3  border-t border-sidebar-border">
                <UserButton user={user} />
                <span className="flex-1 text-sm text-sidebar-foreground truncate ">{user?.email}</span>
            </div>
        </div>
    );
};

export default ChatSidebar;

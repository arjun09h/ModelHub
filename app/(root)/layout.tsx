
import { Suspense } from "react";
import Header from "@/components/header";
import { requireAuth } from "@/modules/authentication/actions";
import ChatSidebar from "@/modules/chat/components/chat-sidebar";
import React from "react";
import { getAllChat } from "@/modules/chat/action";

const layout = ({ children }: { children: React.ReactNode }) => {
    
    return (
        <Suspense fallback={<div>Loading ModelHub...</div>}>
            <AuthenticatedLayout>
                {children}
            </AuthenticatedLayout>
        </Suspense>
    );
};

async function AuthenticatedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await requireAuth();
    const { data: chats } = await getAllChat();
    const formattedChats = chats?.map((chat) => ({
        id: chat.id,
        name: chat.title, // Use your actual database field
        lastMessage: chat.messages[0]?.content ?? "No messages yet",
        updatedAt: chat.updatedAt,
    }));
    return (
        <div className="flex h-screen overflow-hidden">
            <ChatSidebar user={session.user} chats={formattedChats ?? []} />
            <main className="flex flex-1 min-h-0 flex-col overflow-hidden">
                <Header />
                {children}
            </main>
        </div>
    );
}

export default layout;

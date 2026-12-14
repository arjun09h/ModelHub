
import { Suspense } from "react";
import { getCurrentUser } from "@/modules/authentication/actions";
import ChatMeassageView from "@/modules/chat/components/chat-view/chat-message-view";

export default function Home() {
    return (
        <Suspense fallback={<div>Loading chat...</div>}>
            <HomeContent />
        </Suspense>
    );
}

async function HomeContent() {
    const user = await getCurrentUser();

    return <ChatMeassageView user={user} />;
}

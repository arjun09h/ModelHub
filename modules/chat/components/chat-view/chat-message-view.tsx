"use client"
import React, { useState } from 'react'
import ChatWelcomeTabs from './chat-welcome-tabs';
import ChatMessageForm from './chat-message-form';

const ChatMeassageView = ({user}) => {
    const [selectedMessage,setSelectedMessage] = useState("");
    const handleMessageSelect = (message)=>{
        setSelectedMessage(message);
    }
    const handleMessageChange = ()=>{
        setSelectedMessage("");
    }
  
return (
    <div className="flex flex-1 min-h-0 w-full flex-col overflow-hidden">
    {/* Welcome Section */}
    <div className="flex-1 min-h-0 flex items-center justify-center overflow-y-auto">
        <ChatWelcomeTabs
            userName={user?.name}
            onMessageSelect={handleMessageSelect}
        />
    </div>

    {/* Message Form */}
    <div className="w-full shrink-0">
        <ChatMessageForm
            initialMessage={selectedMessage}
            onMessageChange={handleMessageChange}
        />
    </div>
</div>
);

}

export default ChatMeassageView ;

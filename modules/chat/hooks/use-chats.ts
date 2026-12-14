import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createChatWithMessage, getAllChat, getChatById, deleteChat } from "../action";
import { useRouter } from "next/navigation";
import { toast } from "sonner"

export const useGetAllChats = () => {
    return useQuery({
        queryKey: ["chats"],
        queryFn: getAllChat
    })
}

export const useGetChatById = (chatId: string) => {
    return useQuery({
        queryKey: ["chats", chatId],
        queryFn: () => getChatById(chatId)
    })
}


export const getCreateChat = () => {
    const queryClient = useQueryClient();
    const router = useRouter();
    return useMutation({
        mutationFn: createChatWithMessage,
        onSuccess: (res: any) => {
            if (res.success && res.data) {
                queryClient.invalidateQueries({ queryKey: ['chats'] });
                router.push(`/chat/${res.data.id}?autoTrigger=true`);
            }
        },
        onError: (error: Error) => {
            console.error("Error Creating Chat ", error);
            toast.error("Failed to Create Chat");
        }
    })
}

export const getDeleteChat = (chatId: string) => {
    const queryClient = useQueryClient();
    const router = useRouter();
    return useMutation({
        mutationFn: deleteChat,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['chats'] });
            router.push(`/`);
        },
        onError: () => {
            toast.error("Failed to Delete Chat");
        }
    })
}
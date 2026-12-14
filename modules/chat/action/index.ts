"use server"

import { prisma } from "@/lib/db";
import { MessageRole, MessageType } from "@/lib/generated/prisma/enums";
import { getCurrentUser } from "@/modules/authentication/actions"
import { revalidatePath } from "next/cache";

interface IcreateChatWithMessage {
    content: string,
    model: string
}
export async function createChatWithMessage({ content, model }: IcreateChatWithMessage) {
    try {
        const user = await getCurrentUser();
        if (!user) {
            return { success: false, message: "unauthorized" }
        }
        const title = content.slice(0, 50) + (content.length > 50 ? "..." : "");
        const  chat = await prisma.chat.create({
            data:{
                title,
                model,
                userId:user?.id,
                messages:{
                    create:{
                        content,
                        model,
                        messageRole:MessageRole.USER,
                        messageType:MessageType.NORMAL,
                        
                    }
                }
                
            },
            include:{
                messages:true
            }
        });
        revalidatePath("/","page");
        return{
            success:true,
            data:chat
        }

    } catch (error) {
        console.error("Error Creating Chat ",error);
        return{
            success:false,
            message:"failed to create chat "
        };
    }
}

export async function getAllChat() {
    try {
        const user = await getCurrentUser();
        if(!user){
            return {success: false, message: "unauthorized" }
        }
        const chats = await prisma.chat.findMany({
            where:{userId:user?.id},
            include:{messages:true},
            orderBy:{createdAt:"desc"}
        })
         return{
            success:true,
            data:chats
        }
    } catch (error) {
        console.error("Error Fetching Chats ",error);
        return{
            success:false,
            message:"failed to fetch chats "
        };
    }
}
export async function getChatById(chatId:string) {
    try {
        const user = await getCurrentUser();
        if(!user) return{success:false,message:"unauthorized"}
        const chat = await prisma.chat.findUnique({
            where:{id:chatId,userId:user?.id},
            include:{messages:true}
        });
         return{
            success:true,
            data:chat
        }

    } catch (error) {
        console.error("Error Fetching Chat ",error);
        return{
            success:false,
            message:"failed to fetch chat "
        };
    }
}

export async function deleteChat(chatId:string) {
     try {
        const user = await getCurrentUser();
        if(!user) return{success:false,message:"unauthorized"}
        const chat = await prisma.chat.delete({
            where:{id:chatId,userId:user?.id}
        });
        if(!chat) return{
            success:false,
            message:"Chat Not Found"
        }
         return{
            success:true,
        }

    } catch (error) {
        console.error("Error Deleting Chat ",error);
        return{
            success:false,
            message:"failed to deleting chat "
        };
    }
}
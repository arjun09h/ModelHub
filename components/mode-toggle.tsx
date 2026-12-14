"use client"
import React from "react";
import { Sun, Moon, Sunrise, Sunset } from "lucide-react";
import { useTheme } from "next-themes";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {Button} from "@/components/ui/button";

export function ModeToggle(){
    const {setTheme, theme} = useTheme();
    return(
        <Button variant="ghost" size="icon" onClick={()=>setTheme(theme==='light'? "dark":"light")}>
            {
                theme ==="light"? <Sunset size="size-5"/>: <Sunrise size="size-5" />
            }
        </Button>
    )
}
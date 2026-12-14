'use client'

import { useState } from "react";
import { LogOut, CreditCard, Settings, User as UserIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge, badgeVariants } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import type { VariantProps } from "class-variance-authority";

type BadgeVariant = VariantProps<typeof badgeVariants>["variant"];

type User = {
    id: string;
    name: string;
    email: string;
    image?: string | null;
    createdAt: Date;
    updatedAt: Date;
};

type UserButtonProps = {
    user: User | null;
    onLogout?: () => void;
    onSettings?: () => void;
    onProfile?: () => void;
    onBilling?: () => void;
    showBadge?: boolean;
    badgeText?: string;
    badgeVariant?: BadgeVariant;
    size?: "sm" | "md" | "lg";
    showEmail?: boolean;
    showMemberSince?: boolean;
};

export default function UserButton({
    user,
    onLogout,
    onSettings,
    onProfile,
    onBilling,
    showBadge = true,
    badgeText = "Pro",
    badgeVariant = "default",
    size = "md",
    showEmail = true,
    showMemberSince = true,
}: UserButtonProps) {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const onSignedOut = async () => {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/sign-in");
                },
            },
        });
    };

    const handleLogout = async () => {
        setIsLoading(true);
        try {
            if (onLogout) {
                await onLogout();
            } else {
                await onSignedOut();
            }
        } catch (error) {
            console.error("Logout Error : ", error);
        } finally {
            setIsLoading(false);
        }
    };

    // Get User Initials For Avatar Fallback
    const getUserInitials = (name: string, email: string): string => {
        if (name) {
            return name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2);
        }
        if (email) {
            return email.split("@")[0].split(".")[0].toUpperCase().slice(0, 2);
        }
        return "U";
    };

    // Format Member Since Date
    const formatMembersSince = (date: Date | string | null | undefined): string => {
    if (!date) return "Unknown";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Unknown";
    }

    return new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric",
    }).format(parsedDate);
};

    // Avatar sizes
    const avatarSizes = {
        sm: "h-8 w-8",
        md: "h-10 w-10",
        lg: "h-12 w-12",
    };

    if (!user) {
        return null;
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                disabled={isLoading}
                className={`relative inline-flex items-center justify-center border border-transparent outline-none select-none transition-all ${avatarSizes[size]} rounded-full p-0 hover:bg-accent disabled:pointer-events-none disabled:opacity-50`}
            >
                <Avatar className={avatarSizes[size]}>
                    <AvatarImage
                        src={user.image || ""}
                        alt={user.name || "User Avatar"}
                    />
                    <AvatarFallback className="bg-primary text-primary-foreground font-medium">
                        {getUserInitials(user.name, user.email)}
                    </AvatarFallback>
                </Avatar>
                {showBadge && (
                    <Badge
                        variant={badgeVariant}
                        className="absolute -bottom-1 -right-1 h-5 px-1 text-xs"
                    >
                        {badgeText}
                    </Badge>
                )}
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-64" align="end">
                <DropdownMenuGroup>
                    <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-2">
                            <div className="flex items-center space-x-3">
                                <Avatar className="h-12 w-12">
                                    <AvatarImage
                                        src={user.image || ""}
                                        alt={user.name || "User Avatar"}
                                    />
                                    <AvatarFallback className="bg-primary text-primary-foreground font-medium">
                                        {getUserInitials(user.name, user.email)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none">
                                        {user.name || "User"}
                                    </p>
                                    {showEmail && user.email && (
                                        <p className="text-xs leading-none text-muted-foreground">
                                            {user.email}
                                        </p>
                                    )}
                                    {showBadge && (
                                        <Badge
                                            variant={badgeVariant}
                                            className="w-fit"
                                        >
                                            {badgeText}
                                        </Badge>
                                    )}
                                </div>
                            </div>
                            {showMemberSince && (
                                <p className="text-xs text-muted-foreground">
                                    Member Since {formatMembersSince(user.createdAt)}
                                </p>
                            )}
                        </div>
                    </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />


                {onProfile && (
                    <DropdownMenuItem
                        className="cursor-pointer"
                        onClick={onProfile}
                    >
                        <UserIcon className="mr-2 h-4 w-4" />
                        Profile
                    </DropdownMenuItem>

                )}
                {onBilling && (
                    <DropdownMenuItem
                        className="cursor-pointer"
                        onClick={onBilling}
                    >
                        <CreditCard className="mr-2 h-4 w-4" />
                        Billing
                    </DropdownMenuItem>

                )}
                {onSettings && (
                    <DropdownMenuItem
                        className="cursor-pointer"
                        onClick={onSettings}
                    >
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                    </DropdownMenuItem>

                )}

                <DropdownMenuSeparator />

                <DropdownMenuItem
                    onClick={handleLogout}
                    disabled={isLoading}
                    className="text-destructive cursor-pointer focus:text-destructive"
                >
                    <LogOut className="mr-2 h-4 w-4" />
                    {isLoading ? "Logging out..." : "Log out"}
                </DropdownMenuItem>

            </DropdownMenuContent>
        </DropdownMenu>
    );

}

import { Suspense } from "react";
import { requireUnAuth } from "@/modules/authentication/actions";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <AuthContent>{children}</AuthContent>
        </Suspense>
    );
}

async function AuthContent({
    children,
}: {
    children: React.ReactNode;
}) {
    await requireUnAuth();

    return <>{children}</>;
}
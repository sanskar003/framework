import type React from "react";
import { useAuthStore, type UserRole } from "../store/authStore"
import { Outlet } from "react-router-dom";

export interface IHasAccessProps {
    allowedRoles: UserRole[];
    children?: React.ReactNode;
    fallback?: React.ReactNode;
}

export default function HasAccess({allowedRoles, children, fallback=null}: IHasAccessProps){
    const currentRole = useAuthStore((state) => state.user?.role)

    if (!currentRole || !allowedRoles.includes(currentRole)) {
        return <>{fallback}</>;
    }

    return children ? <>{children}</> : <Outlet />
}


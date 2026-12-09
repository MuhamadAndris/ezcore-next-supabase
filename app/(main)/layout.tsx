import AppMobileSidebar from "@/components/ui/app-mobile-sidebar"
import { AppSidebar } from "@/components/ui/app-sidebar"
import { ReactNode } from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"

export default function mainLayout({ children }: { children: ReactNode }) {
    return (
        <TooltipProvider>
            <SidebarProvider defaultOpen={false}>
                <AppSidebar />
                <AppMobileSidebar />
                {children}
            </SidebarProvider>
        </TooltipProvider>
    )
}

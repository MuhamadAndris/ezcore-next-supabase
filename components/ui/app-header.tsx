"use client"

import { IconDotsVertical, ReactNode } from "@tabler/icons-react"
import BackButton from "./back-button"
import { cn } from "@/lib/utils"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useFullscreen } from "@/contexts/fullscreen-context"
import { Button } from "./button"

interface AppHeaderProps {
    children?: ReactNode
    title?: string
    className?: string
}

export default function AppHeader({
    children,
    title,
    className,
}: AppHeaderProps) {
    const { isFullscreen, toggle } = useFullscreen()
    return (
        <nav
            className={cn(
                "bg-popover py-2 px-4 flex flex-col gap-2 sticky top-0 md:z-50 border-b",
                className
            )}
        >
            <div className="lg:container lg:mx-auto flex items-center justify-between gap-3">
                <div className="flex-1 flex gap-2 items-center">
                    <BackButton />

                    {title && <h2 className="font-medium">{title}</h2>}
                </div>
                {children}
                <DropdownMenu>
                    <DropdownMenuTrigger
                        render={
                            <Button variant="ghost" size="icon">
                                <IconDotsVertical />
                            </Button>
                        }
                    />
                    <DropdownMenuContent>
                        <DropdownMenuGroup>
                            <DropdownMenuLabel>View</DropdownMenuLabel>
                            <DropdownMenuCheckboxItem
                                onCheckedChange={toggle}
                                checked={isFullscreen}
                            >
                                Full screen
                            </DropdownMenuCheckboxItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </nav>
    )
}

export function AppHeaderAction({
    children,
    className,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div className={cn("flex gap-1", className)} {...props}>
            {children}
        </div>
    )
}

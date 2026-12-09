import AppHeader, { AppHeaderAction } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import useFullscreen from "@/hooks/use-full-screen"

import { IconDotsVertical, IconSearch } from "@tabler/icons-react"

interface HeaderProps {
    onSearch?: (open: boolean) => void
}

export function Header({ onSearch }: HeaderProps) {
    // utils
    const { isFullscreen, toggle } = useFullscreen()
    return (
        <AppHeader title="0E1 - Aeon Sentul" className="z-50">
            <AppHeaderAction>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onSearch?.(true)}
                >
                    <IconSearch />
                </Button>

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
            </AppHeaderAction>
        </AppHeader>
    )
}

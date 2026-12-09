import AppHeader, { AppHeaderAction } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { IconSearch } from "@tabler/icons-react"

interface HeaderProps {
    onSearch?: (open: boolean) => void
}

export function Header({ onSearch }: HeaderProps) {
    // utils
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
            </AppHeaderAction>
        </AppHeader>
    )
}

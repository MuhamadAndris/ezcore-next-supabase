import { IconCalendar, IconChevronDown } from "@tabler/icons-react"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from "@/components/ui/drawer"

import { formatDate } from "@/lib/format"
import { memo, useEffect, useState } from "react"
import {
    Item,
    ItemMedia,
    ItemContent,
    ItemDescription,
    ItemTitle,
    ItemActions,
} from "@/components/ui/item"
import { isToday } from "date-fns"
import { useIsMobile } from "@/hooks/use-mobile"
import { Button } from "@/components/ui/button"
import dynamic from "next/dynamic"
import { Badge } from "@/components/ui/badge"

interface SelectDateProps {
    value: Date
    onValueChange: (date: Date) => void
    label?: string
}

const Calendar = dynamic(() =>
    import("@/components/ui/calendar").then((mod) => mod.Calendar)
)

const SelectDate = memo(({ value, onValueChange, label }: SelectDateProps) => {
    const [open, setOpen] = useState(false)
    const [date, setDate] = useState<Date>(value)

    const isMobile = useIsMobile()

    const handleSave = () => {
        setOpen(false)
        onValueChange(date)
    }

    useEffect(() => {
        if (!open) {
            setDate(value)
        }
    }, [open, value])

    return (
        <>
            <Item
                className="
                    cursor-pointer
                    border
                    
                    border-border/70
                    bg-popover
                    hover:bg-muted/50
                    
                    md:bg-muted/70 
                    md:hover:bg-muted
                    
                    dark:bg-muted/30
                    dark:hover:bg-muted/50
                    dark:md:hover:bg-muted/60
                "
                onClick={() => setOpen(true)}
            >
                <ItemMedia
                    variant={isMobile ? "icon" : "image"}
                    className="text-muted-foreground"
                >
                    <IconCalendar />
                </ItemMedia>
                <ItemContent>
                    <ItemDescription className="text-xs">
                        {label ?? "Tanggal"}
                        {isToday(value) && (
                            <Badge className="ml-2 text-[10px] px-1 py-0.5 h-4">
                                hari ini
                            </Badge>
                        )}
                    </ItemDescription>
                    <ItemTitle className="text-sm">
                        {formatDate(value)}
                    </ItemTitle>
                </ItemContent>
                <ItemActions>
                    <IconChevronDown
                        className="text-muted-foreground"
                        size={isMobile ? 15 : 20}
                    />
                </ItemActions>
            </Item>

            <Drawer
                open={open}
                onOpenChange={setOpen}
                showSwipeHandle={isMobile}
                swipeDirection={isMobile ? "down" : "right"}
            >
                <DrawerContent>
                    <DrawerHeader>
                        <DrawerTitle>Pilih Tanggal</DrawerTitle>
                    </DrawerHeader>
                    <div className="flex-1 min-h-0 overflow-y-auto">
                        <Calendar
                            className="w-fit mx-auto bg-popover [--cell-size:--spacing(10)] sm:[--cell-size:--spacing(12)]"
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            required={true}
                            onDayClick={(day, modifiers, e) => {
                                if (e.detail === 2) {
                                    handleSave()
                                }
                            }}
                        />
                    </div>
                    <DrawerFooter className="flex-row justify-end">
                        <DrawerClose
                            render={<Button variant="outline">Batal</Button>}
                        />
                        <Button onClick={handleSave}>Simpan</Button>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        </>
    )
})

SelectDate.displayName = "SelectDate"

export default SelectDate

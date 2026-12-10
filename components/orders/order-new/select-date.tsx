import { IconCalendar, IconChevronDown } from "@tabler/icons-react"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from "@/components/ui/drawer"

import { devLog } from "@/lib/utils"
import { formatDate } from "@/lib/format"
import { memo, useState } from "react"
import {
    Item,
    ItemMedia,
    ItemContent,
    ItemDescription,
    ItemTitle,
    ItemActions,
} from "@/components/ui/item"
import { isBefore, isToday, startOfDay } from "date-fns"
import { useIsMobile } from "@/hooks/use-mobile"
import { Button } from "@/components/ui/button"
import dynamic from "next/dynamic"

interface SelectDateProps {
    defaultDate?: Date
    onSelect?: (date: Date | undefined) => void
}

const SelectDate = memo(
    ({ defaultDate = new Date(), onSelect }: SelectDateProps) => {
        devLog("render select date")

        const Calendar = dynamic(() =>
            import("@/components/ui/calendar").then((mod) => mod.Calendar)
        )

        const [open, setOpen] = useState(false)
        const [date, setDate] = useState<Date>(defaultDate)
        const [selected, setSelected] = useState<Date>(defaultDate)

        const isMobile = useIsMobile()

        const handleSave = () => {
            setOpen(false)
            setSelected(date)
            onSelect?.(selected)
        }

        const dateDesc = () => {
            if (isToday(date)) return " · Hari ini"

            const isYesterday = isBefore(
                startOfDay(date),
                startOfDay(new Date())
            )
            if (isYesterday) return " · Kemarin"
        }

        return (
            <>
                <Item
                    className="border border-border/50 bg-muted/30 cursor-pointer"
                    onClick={() => setOpen(true)}
                >
                    <ItemMedia
                        variant={isMobile ? "icon" : "image"}
                        className="text-muted-foreground"
                    >
                        <IconCalendar />
                    </ItemMedia>
                    <ItemContent>
                        <ItemDescription className="text-xs md:text-sm">
                            Tanggal {dateDesc()}
                        </ItemDescription>
                        <ItemTitle className="text-sm">
                            {formatDate(selected)}
                        </ItemTitle>
                    </ItemContent>
                    {!isMobile && (
                        <ItemActions>
                            <IconChevronDown className="text-muted-foreground" />
                        </ItemActions>
                    )}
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
                                className="size-full object-contain bg-popover mx-auto lg:bg-accent-foreground"
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                required={true}
                            />
                        </div>
                        <DrawerFooter>
                            <Button onClick={handleSave}>Simpan</Button>
                            <DrawerClose
                                render={
                                    <Button variant="outline">Batal</Button>
                                }
                            />
                        </DrawerFooter>
                    </DrawerContent>
                </Drawer>
            </>
        )
    }
)

SelectDate.displayName = "SelectDate"

export default SelectDate

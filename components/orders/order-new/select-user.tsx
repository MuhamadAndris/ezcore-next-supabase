"use client"

import {
    Field,
    FieldContent,
    FieldDescription,
    FieldLabel,
    FieldTitle,
} from "@/components/ui/field"
import {
    Item,
    ItemMedia,
    ItemContent,
    ItemDescription,
    ItemTitle,
    ItemActions,
} from "@/components/ui/item"
import { IconUser, IconChevronDown } from "@tabler/icons-react"
import { useIsMobile } from "@/hooks/use-mobile"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from "@/components/ui/drawer"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button"
import { memo, useEffect, useRef, useState } from "react"
import useUser from "@/hooks/user/use-user"
import { cn, devError } from "@/lib/utils"

type User = {
    id: number
    name: string
}

interface SelectUserProps {
    storeId: number
    value: User | undefined
    onValueChange: (v: User | undefined) => void
    label?: string
    initialUsers?: User[]
    className?: string
}

const SelectUser = memo(
    ({
        label = "Penjual",
        storeId,
        initialUsers = [],
        value,
        onValueChange,
        className,
    }: SelectUserProps) => {
        const { getUserByStore } = useUser()
        const isMobile = useIsMobile()

        const [users, setUsers] = useState<User[]>(initialUsers)
        const [selectedId, setSelectedId] = useState<string>(String(value?.id))

        const [open, setOpen] = useState(false)
        const [loading, setLoading] = useState(false)

        const fetchedRef = useRef(false)

        const handleFetch = async () => {
            if (users.length > 0 || fetchedRef.current || loading) return

            try {
                setLoading(true)
                fetchedRef.current = true

                const results = await getUserByStore(storeId)

                if (results) setUsers(results)
            } catch (error) {
                devError("Gagal mengambil data user:", error)
            } finally {
                setLoading(false)
                fetchedRef.current = false
            }
        }

        const handleSave = () => {
            setOpen(false)

            const newUserSelected = users.find(
                (u) => u.id === Number(selectedId)
            )
            if (!newUserSelected) return

            onValueChange(newUserSelected)
        }

        useEffect(() => {
            if (!open) {
                setSelectedId(String(value?.id))
            }
        }, [open, value?.id])

        return (
            <>
                <Item
                    className={cn(
                        `cursor-pointer
                        border
                        
                        border-border/70
                        bg-popover
                        hover:bg-muted/50
                        
                        md:bg-muted/70 
                        md:hover:bg-muted
                        
                        dark:bg-muted/30
                        dark:hover:bg-muted/50
                        dark:md:hover:bg-muted/60`,
                        className
                    )}
                    onClick={() => {
                        setOpen(true)
                        handleFetch()
                    }}
                    onMouseEnter={handleFetch}
                >
                    <ItemMedia
                        variant={isMobile ? "icon" : "image"}
                        className="text-muted-foreground"
                    >
                        <IconUser />
                    </ItemMedia>

                    <ItemContent>
                        <ItemDescription className="text-xs">
                            {label}
                        </ItemDescription>

                        <ItemTitle className="text-sm">{value?.name}</ItemTitle>
                    </ItemContent>

                    <ItemActions>
                        <IconChevronDown
                            size={isMobile ? 15 : 20}
                            className="text-muted-foreground"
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
                            <DrawerTitle>{label}</DrawerTitle>
                        </DrawerHeader>

                        <div className="flex-1 scroll-fade overflow-y-auto p-4">
                            {loading ? (
                                <p className="text-sm text-muted-foreground">
                                    Memuat data...
                                </p>
                            ) : (
                                <RadioGroup
                                    value={selectedId}
                                    onValueChange={setSelectedId}
                                    className="gap-2"
                                >
                                    {users.length > 0 ? (
                                        users.map((user) => {
                                            const id = String(user.id)

                                            return (
                                                <FieldLabel
                                                    key={id}
                                                    htmlFor={id}
                                                    onDoubleClick={handleSave}
                                                    onKeyDown={(e) =>
                                                        e.key === "Enter" &&
                                                        handleSave()
                                                    }
                                                >
                                                    <Field orientation="horizontal">
                                                        <FieldContent>
                                                            <FieldTitle>
                                                                {user.name}
                                                            </FieldTitle>
                                                            <FieldDescription>
                                                                Pilih sebagai
                                                                penjual
                                                            </FieldDescription>
                                                        </FieldContent>

                                                        <RadioGroupItem
                                                            value={id}
                                                            id={id}
                                                        />
                                                    </Field>
                                                </FieldLabel>
                                            )
                                        })
                                    ) : (
                                        <p className="text-muted-foreground">
                                            User tidak ada!
                                        </p>
                                    )}
                                </RadioGroup>
                            )}
                        </div>

                        <DrawerFooter className="flex-row justify-end">
                            <DrawerClose
                                render={
                                    <Button variant="outline">Batal</Button>
                                }
                            />
                            <Button
                                onClick={handleSave}
                                disabled={loading || users.length < 1}
                            >
                                Simpan
                            </Button>
                        </DrawerFooter>
                    </DrawerContent>
                </Drawer>
            </>
        )
    }
)

SelectUser.displayName = "SelectUser"

export default SelectUser

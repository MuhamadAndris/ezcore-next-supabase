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
import { memo, useRef, useState } from "react"
import useUser from "@/hooks/user/use-user"
import { devError } from "@/lib/utils"

type User = {
    id: number
    name: string
}

interface SelectUserProps {
    storeId: number
    defaultUser?: User
    initialUsers?: User[]
    onSelect?: (userId: number) => void
}

const SelectSaler = memo(
    ({ storeId, onSelect, defaultUser, initialUsers = [] }: SelectUserProps) => {
        const { getUserByStore } = useUser()
        const isMobile = useIsMobile()

        const [users, setUsers] = useState<User[]>(initialUsers)
        const [selectedId, setSelectedId] = useState<string>(
            defaultUser?.id !== undefined ? String(defaultUser.id) : ""
        )

        const [userSelected, setUserSelected] = useState<User | undefined>()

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

            setUserSelected(newUserSelected)
            onSelect?.(newUserSelected.id)
        }

        return (
            <>
                <Item
                    className="border border-border/50 bg-muted/30 cursor-pointer"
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
                        <ItemDescription className="text-xs md:text-sm">
                            Penjual
                        </ItemDescription>

                        <ItemTitle className="text-sm">
                            {userSelected?.name ?? defaultUser?.name}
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
                            <DrawerTitle>Pilih Penjual</DrawerTitle>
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
                                    {users.map((user) => {
                                        const id = String(user.id)

                                        return (
                                            <FieldLabel key={id} htmlFor={id}>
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
                                    })}
                                </RadioGroup>
                            )}
                        </div>

                        <DrawerFooter>
                            <Button onClick={handleSave} disabled={loading}>
                                Simpan
                            </Button>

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

SelectSaler.displayName = "SelectSaler"

export default SelectSaler

"use client"

import BackButton from "@/components/ui/back-button"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item"

import { SearchButton } from "@/components/ui/search"
import { cn } from "@/lib/utils"
import {
    IconBackspace,
    IconDeviceFloppy,
    IconLetterC,
    IconMinus,
    IconPhotoOff,
    IconPlus,
} from "@tabler/icons-react"
import { Dispatch, ReactNode, SetStateAction, useState } from "react"

export default function CasierPage() {
    const [searchDialog, setSearchDialog] = useState(false)
    const [keyword, setKeyword] = useState("")
    const [showKeyboard, setShowKeyboard] = useState(true)

    return (
        <div className="w-full">
            <div className="w-full space-y-3 h-full flex flex-col md:flex-row">
                <div className="space-y-2 flex-1 overflow-y-auto">
                    {/* Header */}
                    <div className="sticky top-0 z-10 w-full bg-popover px-5 py-2.5 border-b border-b-border mb-0 flex justify-between gap-3">
                        <div className="flex items-center gap-2 flex-1">
                            <BackButton />

                            <h1 className="font-semibold text-xl">
                                Order Page
                            </h1>
                        </div>
                        <div>
                            <SearchButton
                                isSearchOpen={searchDialog}
                                onClick={() => {
                                    setShowKeyboard(true)
                                    setSearchDialog((prev) => !prev)
                                }}
                            />
                        </div>
                    </div>

                    <CommandDialog
                        open={searchDialog}
                        onOpenChange={setSearchDialog}
                        className="top-4 md:translate-x-0 md:left-4"
                    >
                        <Command shouldFilter={false} className="">
                            <CommandInput
                                value={keyword}
                                readOnly={showKeyboard}
                                placeholder="Cari Produk..."
                                onValueChange={setKeyword}
                            />
                            <CommandList>
                                <CommandEmpty>
                                    Produk tidak ditemukan!
                                </CommandEmpty>
                                <CommandGroup>
                                    <CommandItem>
                                        <ProductItem />
                                    </CommandItem>
                                </CommandGroup>
                            </CommandList>
                        </Command>
                    </CommandDialog>

                    <div className="px-5 py-3">
                        <p className="text-muted-foreground">Daftar Item</p>
                        <div className="space-y-2">
                            <CartItem />
                        </div>
                    </div>
                </div>

                <div className="z-60 grid grid-rows-[auto_1fr] bg-popover border-border border-l">
                    <Item className="rounded-none border-y-border">
                        <ItemContent className="gap-0">
                            <ItemDescription>2 barang</ItemDescription>
                            <ItemTitle>
                                Rp
                                <span className="font-bold text-2xl">
                                    500.000
                                </span>
                            </ItemTitle>
                        </ItemContent>
                        <ItemActions>
                            <Button size="lg">
                                <IconDeviceFloppy />
                                Simpan
                            </Button>
                        </ItemActions>
                    </Item>
                    {/* Keyboard */}
                    {showKeyboard && (
                        <Keyboard
                            onClose={() => setShowKeyboard(false)}
                            onAdd={() => setSearchDialog(true)}
                            onValueChange={setKeyword}
                        />
                    )}
                </div>
            </div>
        </div>
    )
}

export function CartItem() {
    return (
        <ProductItem>
            <ItemActions className="gap-3">
                <Button variant="outline" size="icon">
                    <IconMinus />
                </Button>
                <span className="font-bold">10</span>
                <Button variant="outline" size="icon">
                    <IconPlus />
                </Button>
            </ItemActions>
        </ProductItem>
    )
}

export function ProductItem({ children }: { children?: ReactNode }) {
    return (
        <Item className="bg-popover border-border">
            <ItemMedia variant="image">
                <IconPhotoOff className="text-muted" />
            </ItemMedia>
            <ItemContent>
                <ItemTitle>VOJA BLUE S</ItemTitle>
                <ItemDescription>Rp156.000</ItemDescription>
            </ItemContent>
            {children}
        </Item>
    )
}

const keys = [
    "1",
    "2",
    "3",
    "REMOVE",

    "4",
    "5",
    "6",
    "CLEAR",

    "7",
    "8",
    "9",
    "ADD",

    "ABC",
    "0",
    "000",
]

interface KeyboardProps {
    onAdd?: () => void
    onValueChange?: Dispatch<SetStateAction<string>>
    onClose?: () => void
}
export function Keyboard({ onAdd, onValueChange, onClose }: KeyboardProps) {
    const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
    }

    const handleKeyPress = (key: string) => {
        switch (key) {
            case "CLEAR":
                onValueChange?.("")
                break

            case "REMOVE":
                onValueChange?.((prev) => prev.slice(0, -1))
                break

            case "ADD":
                onAdd?.()
                break

            case "ABC":
                onClose?.()
                break

            default:
                onValueChange?.((prev) => prev + key)
                break
        }
    }

    const handleKeyDisable = (key: string) => {
        if (key === "ADD") return !onAdd
        if (key === "ABC") return !onClose

        return !onValueChange
    }

    return (
        <div className="h-70 p-3 md:h-full lg:hidden">
            <div className="grid grid-cols-4 grid-rows-4 gap-2 h-full">
                {keys.map((k) => (
                    <Button
                        key={k}
                        variant={k === "ADD" ? "default" : "outline"}
                        className={cn(
                            "w-full h-full active:bg-muted/50!",
                            k === "ADD" && "row-span-2 active:bg-primary/70!"
                        )}
                        onMouseDown={handleMouseDown}
                        onClick={() => handleKeyPress(k)}
                        disabled={handleKeyDisable(k)}
                    >
                        {k === "REMOVE" ? (
                            <IconBackspace />
                        ) : k === "ADD" ? (
                            <IconPlus />
                        ) : k === "CLEAR" ? (
                            <IconLetterC />
                        ) : (
                            k
                        )}
                    </Button>
                ))}
            </div>
        </div>
    )
}

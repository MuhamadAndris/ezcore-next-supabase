"use client"

import CartItem from "@/components/orders/casier/casier-cart"
import Keyboard from "@/components/orders/casier/casier-keyboard"
import ProductItem from "@/components/orders/casier/product-item"
import AppHeader, { AppHeaderAction } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import {
    Command,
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
    ItemTitle,
} from "@/components/ui/item"
import { useMessage } from "@/contexts/message-context"
import useProducts from "@/hooks/product/use-products"
import useFullscreen from "@/hooks/use-full-screen"

import { cn, devLog } from "@/lib/utils"
import { Product } from "@/schemas/product.schema"
import {
    IconAspectRatio,
    IconDeviceFloppy,
    IconSearch,
} from "@tabler/icons-react"
import React, { useEffect, useRef, useState } from "react"

type CartType = {
    product: Product
    qty: number
}

export default function CasierPage() {
    devLog("r casier page")
    const { isFullscreen, toggle } = useFullscreen()
    const { products, onSearch, isLoading } = useProducts()
    const { showMessage } = useMessage()
    const [searchDialog, setSearchDialog] = useState(false)
    const [keyword, setKeyword] = useState("")
    const [readonly, setReadonly] = useState(true)
    const searchRef = useRef<HTMLInputElement>(null)
    const [activeKey, setActiveKey] = useState("")
    const [selected, setSelected] = useState<string | undefined>()
    const [cart, setCart] = useState<CartType[]>([])

    const handleSelect = (id: string) => {
        const product = products.find((p) => p.id === Number(id))
        if (!product) return

        setCart((prev) => {
            const exists = prev.some((c) => c.product.id === product.id)

            if (exists)
                return prev.map((c) =>
                    c.product.id === product.id
                        ? {
                              ...c,
                              qty: c.qty + 1,
                          }
                        : c
                )

            return [
                {
                    qty: 1,
                    product: product,
                },
                ...prev,
            ]
        })

        setKeyword("")
        showMessage("Ditambahkan")
        setSearchDialog(false)
    }

    const handlePhysicalKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
        const key = e.key

        if (/^[a-zA-Z0-9]$/.test(key)) {
            setReadonly(false)
            setActiveKey(key)
        }
    }

    const handleOnclose = () => {
        setSearchDialog(true)
        setReadonly(false)
        searchRef.current?.focus()
    }

    const handleOnAdd = () => {
        setReadonly(true)

        if (!searchDialog) {
            setSearchDialog(true)
            return
        }
        // produk tidak ditemukan: hapus keyword
        if (products.length === 0) {
            setKeyword("")
            searchRef.current?.focus()
            return
        }

        // sama seperti menekan Enter
        searchRef.current?.dispatchEvent(
            new KeyboardEvent("keydown", { key: "Enter", bubbles: true })
        )
    }

    const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
        undefined
    )

    useEffect(() => () => clearTimeout(timeoutRef.current), [])

    useEffect(() => {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = setTimeout(() => onSearch(keyword), 800)
    }, [keyword, onSearch, timeoutRef])

    return (
        <div className="w-full grid grid-rows-[1fr_auto] md:grid-cols-[1fr_auto]">
            {/* Cart */}
            <div
                className={cn(
                    "relative",
                    searchDialog ? "overflow-y-hidden" : "overflow-y-auto "
                )}
            >
                {/* Header */}
                <AppHeader title="Order Page">
                    <AppHeaderAction>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSearchDialog(true)}
                        >
                            <IconSearch />
                        </Button>
                        <Button
                            variant={isFullscreen ? "outline" : "ghost"}
                            onClick={toggle}
                        >
                            <IconAspectRatio />
                        </Button>
                    </AppHeaderAction>
                </AppHeader>

                {/* item */}
                <div>
                    <div className="px-5 py-3">
                        <p className="text-muted-foreground">Daftar Item</p>
                        <div className="space-y-2">
                            {cart.map((c) => (
                                <CartItem
                                    key={c.product.id}
                                    product={c.product}
                                    className="bg-popover border-border"
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Search dialog */}
                {searchDialog && (
                    <div
                        className={cn(
                            "z-40 fixed md:absolute top-0 right-0 h-dvh p-10 w-full bg-black/10 backdrop-blur-sm flex justify-center items-start"
                        )}
                        onClick={() => setSearchDialog(false)}
                    >
                        <Command
                            shouldFilter={false}
                            value={selected}
                            onValueChange={setSelected}
                            className="w-full h-auto max-h-110 md:max-h-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <CommandInput
                                isLoading={isLoading}
                                ref={searchRef}
                                autoFocus
                                value={keyword}
                                readOnly={readonly}
                                onKeyDown={handlePhysicalKey}
                                onKeyUp={() => setActiveKey("")}
                                placeholder="Cari Produk..."
                                onValueChange={setKeyword}
                            />
                            <CommandList className="max-h-max">
                                <CommandEmpty>
                                    Produk tidak ditemukan!
                                </CommandEmpty>
                                <CommandGroup
                                    className="h-full"
                                    heading="Ketuk produk untuk menambahkan"
                                >
                                    {products.map((p) => (
                                        <CommandItem
                                            key={p.id}
                                            value={String(p.id)}
                                            onSelect={handleSelect}
                                        >
                                            <ProductItem product={p} />
                                        </CommandItem>
                                    ))}
                                </CommandGroup>
                            </CommandList>
                        </Command>
                    </div>
                )}
            </div>

            {/* keyboard panel */}
            <div className="w-full min-w-100 z-50">
                <div className="h-full grid grid-rows-[auto_1fr] bg-popover border-border border-l">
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
                    <Keyboard
                        activeKey={activeKey}
                        onClose={handleOnclose}
                        onAdd={handleOnAdd}
                        onValueChange={(key) => {
                            setReadonly(true)
                            setSearchDialog(true)
                            setKeyword(key)
                            if (searchDialog) searchRef.current?.focus()
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

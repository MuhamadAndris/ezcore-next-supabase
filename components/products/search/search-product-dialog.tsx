import ProductItem from "@/components/orders/order-new/product-item"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import { useMessage } from "@/contexts/message-context"
import useSearchProductDialog from "@/hooks/product/use-search-product-dialog"
import { Product } from "@/schemas/product.schema"
import { IconShoppingCartPlus } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Ref } from "react"
import { Badge } from "@/components/ui/badge"
import { useIsMobile } from "@/hooks/use-mobile"

interface SearchProductDialogProps {
    open: boolean
    onSelect?: (product: Product) => void
    onOpenChange?: (open: boolean) => void
    className?: string
    inputRef?: Ref<HTMLInputElement | null>
}

export default function SearchProductDialog({
    onSelect,
    open,
    onOpenChange,
    inputRef,
    className,
}: SearchProductDialogProps) {
    const { products, isLoading, keyword, setKeyword } =
        useSearchProductDialog()
    const { showMessage } = useMessage()

    const isMobile = useIsMobile()
    const delay = isMobile ? 300 : 0

    const handleSelect = (id: string) => {
        const product = products.find((p) => p.id === Number(id))
        if (!product || !onSelect) return

        onSelect(product)
        setKeyword("")

        setTimeout(() => {
            handleClose()
            showMessage("Ditambahkan", IconShoppingCartPlus)
        }, delay)
    }

    const handleClose = () => {
        onOpenChange?.(false)
    }

    if (!open) return null

    const productListKey = products.map((product) => product.id).join(":")

    return (
        <div
            className={cn(
                "flex justify-center items-start",
                "z-40 fixed md:absolute top-0 right-0",
                "bg-black/10 md:bg-popover backdrop-blur-sm",
                "h-dvh w-full",

                "pt-20 md:pt-15 pb-30 md:pb-5 px-10 md:px-1",
                className
            )}
            onClick={handleClose}
        >
            <Command
                key={productListKey}
                shouldFilter={false}
                className="w-full h-auto max-h-full md:max-h-full md:bg-transparent"
                onClick={(e) => e.stopPropagation()}
            >
                <div className={cn("grid grid-cols-[1fr_auto] items-center")}>
                    <CommandInput
                        ref={inputRef}
                        isLoading={isLoading}
                        autoFocus
                        onKeyDown={() =>
                            dispatchEvent(
                                new KeyboardEvent("keydown", {
                                    key: "Enter",
                                    bubbles: true,
                                })
                            )
                        }
                        value={keyword}
                        placeholder="Cari Produk..."
                        onValueChange={setKeyword}
                    />

                    <Button
                        variant="ghost"
                        className="md:hidden text-primary hover:text-primary/70 hover:bg-transparent! cursor-pointer"
                        onClick={handleClose}
                    >
                        Tutup
                    </Button>
                </div>

                <CommandList className="max-h-max">
                    <CommandEmpty className="text-muted-foreground">
                        Produk tidak ditemukan!
                    </CommandEmpty>

                    <CommandGroup
                        className="h-full"
                        heading={
                            products.length > 0 &&
                            "Ketuk produk untuk menambahkan"
                        }
                    >
                        {products.map((p) => (
                            <CommandItem
                                className="dark:bg-transparent dark:border-0 data-selected:bg-muted/80! dark:data-selected:data-selected:bg-muted! data-selected:ring data-selected:ring-border p-0"
                                key={p.id}
                                value={String(p.id)}
                                onSelect={handleSelect}
                            >
                                <ProductItem product={p}>
                                    <Badge variant="secondary">Stok: 12</Badge>
                                </ProductItem>
                            </CommandItem>
                        ))}
                    </CommandGroup>
                </CommandList>
            </Command>
        </div>
    )
}

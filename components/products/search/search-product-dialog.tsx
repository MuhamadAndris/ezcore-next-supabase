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
import { useIsMobile } from "@/hooks/use-mobile"
import { Product } from "@/schemas/product.schema"
import { IconShoppingCartPlus } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

interface SearchProductDialogProps {
    open: boolean
    onSelect?: (product: Product) => void
    onOpenChange?: (open: boolean) => void
}

export default function SearchProductDialog({
    onSelect,
    open,
    onOpenChange,
}: SearchProductDialogProps) {
    const { products, isLoading, selected, setSelected, keyword, setKeyword } =
        useSearchProductDialog()
    const isMobile = useIsMobile()
    const { showMessage } = useMessage()

    const handleSelect = (id: string) => {
        const product = products.find((p) => p.id === Number(id))
        if (!product || !onSelect) return

        onSelect(product)
        showMessage("Ditambahkan", IconShoppingCartPlus)
        setKeyword("")
        handleClose()
    }

    const handleClose = () => {
        if (!isMobile) return
        onOpenChange?.(false)
    }

    if (!open) return null

    return (
        <div
            className={cn(
                "z-40 fixed md:absolute top-0 right-0 h-dvh pt-20 md:pt-18 pb-10 md:pb-5 px-10 md:px-5 w-full bg-black/10 backdrop-blur-sm flex justify-center items-start"
            )}
            onClick={handleClose}
        >
            <Command
                shouldFilter={false}
                value={selected}
                onValueChange={setSelected}
                className="w-full h-auto max-h-110 md:max-h-full"
                onClick={(e) => e.stopPropagation()}
            >
                <div
                    className={cn(
                        isMobile && "grid grid-cols-[1fr_auto] items-center"
                    )}
                >
                    <CommandInput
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

                    {isMobile && (
                        <Button
                            variant="ghost"
                            className="text-primary hover:text-primary/70 hover:bg-transparent! cursor-pointer"
                            onClick={handleClose}
                        >
                            Tutup
                        </Button>
                    )}
                </div>

                <CommandList className="max-h-max">
                    <CommandEmpty>Produk tidak ditemukan!</CommandEmpty>

                    <CommandGroup
                        className="h-full"
                        heading={
                            products.length > 0 &&
                            "Ketuk produk untuk menambahkan"
                        }
                    >
                        {products.map((p) => (
                            <CommandItem
                                className="gap-0"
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
    )
}

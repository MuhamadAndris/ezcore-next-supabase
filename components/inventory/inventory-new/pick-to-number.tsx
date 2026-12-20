import { Button } from "@/components/ui/button"
import {
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
} from "@/components/ui/drawer"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item"
import { toast } from "@/components/ui/toast"
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { useModal } from "@/contexts/modal-context"
import { useIsMobile } from "@/hooks/use-mobile"
import { compressImage } from "@/lib/image"
import { cn, devError } from "@/lib/utils"
import {
    IconCameraPlus,
    IconCameraRotate,
    IconChevronDown,
    IconReceipt,
    IconX,
} from "@tabler/icons-react"
import Image from "next/image"
import React, { ChangeEvent, memo, useEffect, useRef, useState } from "react"

interface PickToNumber extends React.ComponentProps<typeof Item> {
    to: string | undefined
    onToChage: (to: string | undefined) => void
    img: File | undefined
    onImgChange: (file: File | undefined) => void
    label?: string
}

const PickToNumber = memo(
    ({
        to,
        onToChage,
        img,
        onImgChange,
        className,
        label,
        ...props
    }: PickToNumber) => {
        const { openModal } = useModal()
        const isMobile = useIsMobile()
        const [open, setOpen] = useState(false)
        const [value, setValue] = useState(to ?? "")
        const uploadRef = useRef<HTMLInputElement | null>(null)
        const [imagePath, setImagePath] = useState<string | null>(null)
        const [file, setFile] = useState<File | undefined>(img)
        const [keyboardInset, setKeyboardInset] = useState(0)

        useEffect(() => {
            if (!isMobile) {
                setKeyboardInset(0)
                return
            }

            const viewport = window.visualViewport
            const updateKeyboardInset = () => {
                const visibleHeight = viewport?.height ?? window.innerHeight
                const offsetTop = viewport?.offsetTop ?? 0

                setKeyboardInset(
                    Math.max(0, window.innerHeight - visibleHeight - offsetTop)
                )
            }

            updateKeyboardInset()
            viewport?.addEventListener("resize", updateKeyboardInset)
            viewport?.addEventListener("scroll", updateKeyboardInset)
            window.addEventListener("resize", updateKeyboardInset)

            return () => {
                viewport?.removeEventListener("resize", updateKeyboardInset)
                viewport?.removeEventListener("scroll", updateKeyboardInset)
                window.removeEventListener("resize", updateKeyboardInset)
            }
        }, [isMobile])

        const hanldeChange = async (e: ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0]

            if (!file) return

            try {
                const compressed = await toast.promise(compressImage(file), {
                    loading: "Memperkecil ukuran gambar...",
                    success: {
                        description: "Berhasil diperkecil",
                        timeout: 1000,
                    },
                    error: {
                        description: "Gagal memperkecil ukuran gambar!",
                        timeout: 3000,
                    },
                })

                // max 2 mb
                if (compressed.size > 2 * 1024 * 1024) {
                    toast.add({
                        type: "error",
                        title: "Ukuran foto maximal 2 MB",
                    })
                    return
                }

                setFile(compressed)
                setImagePath(URL.createObjectURL(compressed))
            } catch (err) {
                devError(err)
            } finally {
                e.target.value = ""
            }
        }

        const handleSave = () => {
            if (!value?.trim()) return

            onToChage(value.trim())
            onImgChange(file)
            setOpen(false)
        }

        useEffect(() => {
            if (!open) {
                setValue(to ?? "")
                setFile(img)
                setImagePath(img ? URL.createObjectURL(img) : null)
            }
        }, [open, to, img])

        return (
            <>
                <Item
                    {...props}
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
                    onClick={() => setOpen(true)}
                >
                    <ItemMedia
                        variant={isMobile ? "icon" : "image"}
                        className="text-muted-foreground"
                    >
                        <IconReceipt />
                    </ItemMedia>
                    <ItemContent>
                        <ItemDescription className="text-xs">
                            {label ?? "Surat Jalan"}
                        </ItemDescription>
                        <ItemTitle className="text-foreground">
                            {to && to}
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
                    <DrawerContent
                        style={
                            isMobile
                                ? { bottom: `${keyboardInset}px` }
                                : undefined
                        }
                    >
                        <DrawerHeader>{label ?? "Surat Jalan"}</DrawerHeader>
                        <FieldGroup className="p-5">
                            <Field>
                                <FieldLabel htmlFor="toNumber">
                                    Nomor
                                </FieldLabel>
                                <Input
                                    autoFocus
                                    inputMode="numeric"
                                    id="toNumber"
                                    placeholder="Contoh: 000710220"
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") handleSave()
                                    }}
                                    value={value}
                                    onChange={(e) => setValue(e.target.value)}
                                />
                            </Field>
                            <div>
                                <Field>
                                    <FieldLabel htmlFor="toImage">
                                        Foto
                                    </FieldLabel>
                                    <input
                                        id="toImage"
                                        ref={uploadRef}
                                        type="file"
                                        hidden
                                        onChange={hanldeChange}
                                        capture="environment"
                                        accept="image/png, image/webp, image/jpg"
                                    />
                                </Field>

                                <div className="flex items-center gap-2">
                                    {/* Preview */}
                                    {imagePath && (
                                        <div className="relative">
                                            <div
                                                className="relative aspect-square w-20! border rounded-md border-border overflow-hidden transition-all"
                                                onClick={() =>
                                                    openModal(
                                                        <DialogContent>
                                                            <DialogHeader>
                                                                <DialogTitle>
                                                                    Foto Surat
                                                                    Jalan
                                                                </DialogTitle>
                                                            </DialogHeader>
                                                            <div className="relative aspect-square w-full">
                                                                <Image
                                                                    alt="preview Image"
                                                                    src={
                                                                        imagePath
                                                                    }
                                                                    sizes="352px"
                                                                    className="object-contain"
                                                                    fill
                                                                />
                                                            </div>
                                                        </DialogContent>
                                                    )
                                                }
                                            >
                                                <Image
                                                    alt="surat jalan"
                                                    src={imagePath}
                                                    fill
                                                    sizes="80px"
                                                    className="object-contain hover:scale-115"
                                                />
                                            </div>

                                            <Tooltip>
                                                <TooltipTrigger
                                                    render={
                                                        <Button
                                                            onClick={() => {
                                                                setFile(
                                                                    undefined
                                                                )
                                                                setImagePath(
                                                                    null
                                                                )
                                                            }}
                                                            size="icon-xs"
                                                            variant="destructive"
                                                            className="absolute -top-2 -right-2 rounded-full"
                                                        >
                                                            <IconX />
                                                        </Button>
                                                    }
                                                />
                                                <TooltipContent>
                                                    Hapus foto
                                                </TooltipContent>
                                            </Tooltip>
                                        </div>
                                    )}

                                    {/* pick image btn */}
                                    <Button
                                        variant="outline"
                                        aria-label="Unggah foto surat jalan"
                                        onClick={() =>
                                            uploadRef.current?.click()
                                        }
                                    >
                                        {imagePath ? (
                                            <IconCameraRotate />
                                        ) : (
                                            <IconCameraPlus />
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </FieldGroup>
                        <DrawerFooter className="flex-row justify-end">
                            <DrawerClose
                                render={
                                    <Button variant="outline">Batal</Button>
                                }
                            />
                            <Button onClick={handleSave} disabled={!value}>
                                Simpan
                            </Button>
                        </DrawerFooter>
                    </DrawerContent>
                </Drawer>
            </>
        )
    }
)

PickToNumber.displayName = "PickToNumber"

export default PickToNumber

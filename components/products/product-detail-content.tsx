"use client"

import { Product } from "@/schemas/product.schema"
import { Button } from "../ui/button"
import Image from "next/image"
import { IconEdit, IconShare, IconTrash } from "@tabler/icons-react"
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemTitle,
} from "../ui/item"
import { formatNumber } from "@/lib/format"
import React from "react"
import AppHeader, { AppHeaderAction } from "../ui/app-header"
import { Card, CardContent, CardFooter } from "../ui/card"
import { useCopy } from "@/hooks/use-copy"

interface DetailProductProps {
    product: Product
}

export default function ProductDetailContent({ product }: DetailProductProps) {
    return (
        <div className="w-full">
            <AppHeader title="Detail Produk">
                <AppHeaderAction>
                    <Button variant="outline" size="icon">
                        <IconShare />
                    </Button>
                </AppHeaderAction>
            </AppHeader>

            <ProductInformation
                product={product}
                className="md:m-5 rounded-none md:rounded-2xl"
            />

            <div className="fixed bottom-0 right-0 w-full flex justify-end gap-4 bg-popover border-t py-2 px-4">
                <Button variant="destructive">
                    <IconTrash /> Hapus
                </Button>
                <Button variant="outline">
                    <IconEdit />
                    Ubah
                </Button>
            </div>
        </div>
    )
}

interface ProductInformationProps extends React.ComponentProps<"div"> {
    product: Product
}
export function ProductInformation({
    product,
    ...props
}: ProductInformationProps) {
    const productDesc = [
        product.brand,
        product.name,
        product.color,
        product.size,
    ]
        .filter(Boolean)
        .join(" ")

    const { copyText } = useCopy()

    return (
        <Card {...props}>
            <CardContent className="md:grid md:grid-cols-2 gap-2 flex-1 max-w-200 mx-auto">
                {/* Image */}
                <div className="relative mb-4">
                    <Image
                        src="https://s1.lojelcdn.com/wp-content/uploads/2017/11/Lojel-Voja-WarmGray-Front-Small.jpg"
                        alt="dummy Image"
                        className="object-contain mx-auto"
                        height={500}
                        width={500}
                    />
                </div>

                {/* info */}
                <div className="space-y-1 h-full flex flex-col gap-4">
                    <div className="flex-1 space-y-4">
                        {/* SKU */}
                        {/* <span className="flex gap-2 items-center rounded-sm text-sm">
                            <span className="text-muted-foreground">SKU</span>
                            <span>{product.sku}</span>
                            <Button
                                variant="outline"
                                size="icon-xs"
                                onClick={handleCopy}
                            >
                                {copied ? <IconCheck /> : <IconCopy />}
                            </Button>
                        </span> */}

                        <Item className="p-0">
                            <ItemContent>
                                <ItemDescription>Deskripsi</ItemDescription>
                                <ItemTitle className="font-bold text-xl text-foreground">
                                    {productDesc}
                                </ItemTitle>
                            </ItemContent>
                        </Item>

                        <Item className="p-0">
                            <ItemContent>
                                <ItemDescription>Harga</ItemDescription>
                                <ItemTitle className="font-bold text-2xl text-foreground">
                                    Rp. {formatNumber(product.normalPrice)}
                                </ItemTitle>
                            </ItemContent>
                            <ItemActions>0 terjual</ItemActions>
                        </Item>

                        <Item className="p-0">
                            <ItemContent>
                                <ItemDescription>SKU</ItemDescription>
                                <ItemTitle
                                    onClick={() => copyText(product.sku)}
                                >
                                    {product.sku}
                                </ItemTitle>
                            </ItemContent>
                        </Item>

                        <Item className="p-0">
                            <ItemContent>
                                <ItemDescription>Kategori</ItemDescription>
                                <ItemTitle>{product.category}</ItemTitle>
                            </ItemContent>
                        </Item>

                        <Item className="p-0">
                            <ItemContent>
                                <ItemDescription>Sub-Kategori</ItemDescription>
                                <ItemTitle>{product.subCategory}</ItemTitle>
                            </ItemContent>
                        </Item>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export function ProductInformationFooter({
    children,
    ...props
}: React.ComponentProps<"div">) {
    return <CardFooter {...props}>{children}</CardFooter>
}

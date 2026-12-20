"use client"

import CartItem from "@/components/orders/order-new/cart-item"

export default function IncomingClient() {
    return (
        <div className="mt-5">
            <p className="text-muted-foreground">Daftar Produk</p>
            <div>
                <CartItem
                    item={{
                        product: {
                            brand: "tes",
                            category: "",
                            color: "",
                            id: 2,
                            name: "",
                            normalPrice: 9000,
                            size: "small",
                            sku: "090",
                            subCategory: "",
                        },
                        qty: 1,
                    }}
                />
            </div>
        </div>
    )
}

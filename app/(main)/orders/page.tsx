"use client"

import OrderHistory from "@/components/orders/order-history/order-history"
import AppHeader, { AppHeaderAction } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import LinkButton from "@/components/ui/link-button"
import { OrderPageProvider } from "@/contexts/order/order-page-context"

import { IconPlus } from "@tabler/icons-react"

export default function orderPage() {
    return (
        <OrderPageProvider>
            <section className="w-full overflow-y-auto pb-10 md:pb-0">
                <AppHeader title="Riwayat Transaksi">
                    <AppHeaderAction>
                        <LinkButton
                            href="/orders/new"
                            size="icon"
                            aria-label="Buat order"
                        >
                            <IconPlus />
                        </LinkButton>
                    </AppHeaderAction>
                </AppHeader>

                <div className="md:p-4">
                    <OrderHistory />
                </div>
            </section>
        </OrderPageProvider>
    )
}

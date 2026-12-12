import type { Metadata } from "next"
import OrderHistory from "@/components/orders/order-history/order-history"
import AppHeader, { AppHeaderAction } from "@/components/ui/app-header"
import LinkButton from "@/components/ui/link-button"
import { ModalProvider } from "@/contexts/modal-context"
import { OrderPageProvider } from "@/contexts/order/order-page-context"
import { getOrdersQuery } from "@/lib/query/order"
import { createClient } from "@/lib/server"
import { devError } from "@/lib/utils"
import { Order } from "@/schemas/order.schema"
import { IconPlus } from "@tabler/icons-react"

export const metadata: Metadata = {
    title: "Riwayat Transaksi",
}

export default async function OrderPage() {
    let initialOrders: Record<string, Order[]> = {}
    let hasError = false

    try {
        const supabase = await createClient()
        initialOrders = await getOrdersQuery(supabase)
    } catch (err) {
        devError(err)
        hasError = true
    }

    return (
        <ModalProvider>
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
                        <OrderHistory
                            initialOrders={initialOrders}
                            shouldFetchOnMount={hasError}
                        />
                    </div>
                </section>
            </OrderPageProvider>
        </ModalProvider>
    )
}

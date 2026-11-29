"use client"

import OrderHistory from "@/components/orders/list-order/order-list"
import AppHeader, { AppHeaderAction } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"

import { IconPlus } from "@tabler/icons-react"
import Link from "next/link"

export default function orderPage() {
    return (
        <section className="w-full overflow-y-auto pb-10 md:pb-0">
            <AppHeader title="Riwayat Transaksi">
                <AppHeaderAction>
                    <Link href="/orders/new">
                        <Button>
                            <IconPlus />
                        </Button>
                    </Link>
                </AppHeaderAction>
            </AppHeader>

            <div className="p-4 space-y-6">
                <OrderHistory />
            </div>
        </section>
    )
}

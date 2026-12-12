import type { Metadata } from "next"
import OrderNewClient from "@/components/orders/order-new/order-new-client"
import { getUsersByStoreQuery, StoreUser } from "@/lib/query/user"
import { createClient } from "@/lib/server"
import { devError } from "@/lib/utils"

export const metadata: Metadata = {
    title: "Order Baru",
}

const DEFAULT_STORE_ID = 1
const DEFAULT_USER: StoreUser = {
    id: 1,
    name: "Muhamad Andris",
}

export default async function CasierPage() {
    let initialUsers: StoreUser[] = []

    try {
        const supabase = await createClient()
        initialUsers = await getUsersByStoreQuery(DEFAULT_STORE_ID, supabase)
    } catch (err) {
        devError(err)
    }

    return (
        <OrderNewClient
            storeId={DEFAULT_STORE_ID}
            defaultUser={DEFAULT_USER}
            initialUsers={initialUsers}
        />
    )
}

import { createClient } from "@/lib/client"
import { devError } from "@/lib/utils"
import type { SupabaseClient } from "@supabase/supabase-js"

export type StoreUser = {
    id: number
    name: string
}

export async function getUsersByStoreQuery(
    storeId: number,
    supabaseClient?: SupabaseClient
): Promise<StoreUser[]> {
    const supabase = supabaseClient ?? createClient()

    try {
        const { data, error } = await supabase
            .from("userStores")
            .select("users (id, name)")
            .eq("storeId", storeId)

        if (error) throw error

        if (!data) return []

        return data.flatMap((row) => {
            const user = row.users as unknown as StoreUser | null
            return user ? [user] : []
        })
    } catch (err) {
        devError(err)
        throw err
    }
}

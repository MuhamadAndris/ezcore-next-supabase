import { toast } from "@/components/ui/toast"
import { createClient } from "@/lib/client"
import { devError } from "@/lib/utils"
import { useRef } from "react"

const supabse = createClient()

const CACHE_DURATION = 5 * 60 * 1000 // 5 MENIT

const useUser = () => {
    const lastFetchRef = useRef<number | null>(null)

    const getUserByStore = async (storeId: number) => {
        const lastFetch = lastFetchRef.current

        if (lastFetch !== null) {
            const elapsed = Date.now() - lastFetch

            if (elapsed < CACHE_DURATION) return null
        }

        try {
            const { data, error } = await supabse
                .from("userStores")
                .select("users (id, name)")
                .eq("storeId", storeId)

            if (error) throw error

            if (!data) {
                toast.add({
                    type: "error",
                    description: "User tidak ditemukan!",
                })
                return null
            }

            lastFetchRef.current = Date.now()
            return data.flatMap((row) => {
                const store = row.users as unknown as {
                    id: number
                    name: string
                } | null
                return store ? [store] : []
            })
        } catch (err) {
            devError(err)
            toast.add({
                type: "error",
                description: "Gagal memuat daftar user!",
            })
            return null
        }
    }

    return {
        getUserByStore,
    }
}

export default useUser

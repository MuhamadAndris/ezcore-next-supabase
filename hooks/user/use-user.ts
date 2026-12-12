import { toast } from "@/components/ui/toast"
import { getUsersByStoreQuery, StoreUser } from "@/lib/query/user"
import { devError } from "@/lib/utils"
import { useCallback, useRef } from "react"

const CACHE_DURATION = 5 * 60 * 1000 // 5 MENIT

const useUser = () => {
    const cacheRef = useRef<
        Map<number, { data: StoreUser[]; fetchedAt: number }>
    >(new Map())

    const getUserByStore = useCallback(async (storeId: number) => {
        const cached = cacheRef.current.get(storeId)

        if (cached && Date.now() - cached.fetchedAt < CACHE_DURATION) {
            return cached.data
        }

        try {
            const users = await getUsersByStoreQuery(storeId)

            cacheRef.current.set(storeId, {
                data: users,
                fetchedAt: Date.now(),
            })

            return users
        } catch (err) {
            devError(err)
            toast.add({
                type: "error",
                description: "Gagal memuat daftar user!",
            })
            return null
        }
    }, [])

    return {
        getUserByStore,
    }
}

export default useUser

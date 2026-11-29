import { useMessage } from "@/contexts/message-context"
import { devError } from "@/lib/utils"

export function useCopy() {
    const { showMessage } = useMessage()
    const copyText = async (
        value: string,
        message: string = "Berhasil di salin"
    ) => {
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(value)
            } else {
                const textarea = document.createElement("textarea")

                textarea.value = value
                textarea.style.position = "fixed"
                textarea.style.opacity = "0"

                document.body.appendChild(textarea)
                textarea.select()

                const success = document.execCommand("copy")
                document.body.removeChild(textarea)

                if (!success) throw new Error("Copy failed")
                showMessage(message)
            }
        } catch (error) {
            devError("Gagal menyalin:", error)
        }
    }

    return {
        copyText,
    }
}

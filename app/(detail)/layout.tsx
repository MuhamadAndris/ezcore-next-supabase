import { ReactNode } from "react"
import { MessageProvider } from "@/contexts/message-context"
import { ModalProvider } from "@/contexts/modal-context"

export default function layoutDetailPage({
    children,
}: {
    children: ReactNode
}) {
    return (
        <ModalProvider>
            <MessageProvider>{children}</MessageProvider>
        </ModalProvider>
    )
}

import { ReactNode } from "react"
import { MessageProvider } from "@/contexts/message-context"
import { ModalProvider } from "@/contexts/modal-context"
import { TransactionProvider } from "@/contexts/transaction-context"

export default function layoutDetailPage({
    children,
}: {
    children: ReactNode
}) {
    return (
        <ModalProvider>
            <TransactionProvider>
                <MessageProvider>{children}</MessageProvider>
            </TransactionProvider>
        </ModalProvider>
    )
}

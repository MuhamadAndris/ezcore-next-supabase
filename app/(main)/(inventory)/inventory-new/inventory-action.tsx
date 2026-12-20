"use client"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { cn } from "@/lib/utils"
import { memo } from "react"

type ActionType = "Incoming" | "Return"

interface InventoryActioin {
    action?: ActionType
    onActionChange?: (action: ActionType) => void
}

const InventoryAction = memo(({ action, onActionChange }: InventoryActioin) => {
    return (
        <ButtonGroup>
            <Button
                variant={action === "Incoming" ? "default" : "outline"}
                className={cn(action !== "Incoming" && "bg-popover")}
                onClick={() => {
                    onActionChange?.("Incoming")
                    action = "Incoming"
                }}
            >
                Datang Barang
            </Button>
            <Button
                variant={action === "Return" ? "default" : "outline"}
                className={cn(action !== "Return" && "bg-popover")}
                onClick={() => {
                    onActionChange?.("Return")
                    action = "Return"
                }}
            >
                Return
            </Button>
        </ButtonGroup>
    )
})

InventoryAction.displayName = "Inventory Action"

export default InventoryAction

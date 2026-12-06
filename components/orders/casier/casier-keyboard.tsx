"use client"

import { Button } from "@/components/ui/button"
import { devLog } from "@/lib/utils"
import { IconBackspace, IconPlus, IconLetterC } from "@tabler/icons-react"
import { cn } from "cn"
import { Dispatch, SetStateAction, memo } from "react"

const keys = [
    "1",
    "2",
    "3",
    "REMOVE",

    "4",
    "5",
    "6",
    "CLEAR",

    "7",
    "8",
    "9",
    "ADD",

    "ABC",
    "0",
    "000",
]

interface KeyboardProps {
    onAdd?: () => void
    onValueChange?: Dispatch<SetStateAction<string>>
    onClose?: () => void
    activeKey?: string
}
const Keyboard = memo(
    ({ onAdd, onValueChange, onClose, activeKey }: KeyboardProps) => {
        devLog("r keyboard")

        const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
            e.preventDefault()
        }

        const handleKeyPress = (key: string) => {
            switch (key) {
                case "CLEAR":
                    onValueChange?.("")
                    break

                case "REMOVE":
                    onValueChange?.((prev) => prev.slice(0, -1))
                    break

                case "ADD":
                    onAdd?.()
                    break

                case "ABC":
                    onClose?.()
                    break

                default:
                    onValueChange?.((prev) => prev + key)
                    break
            }
        }

        const handleKeyDisable = (key: string) => {
            if (key === "ADD") return !onAdd
            if (key === "ABC") return !onClose
        }

        return (
            <div className="h-70 p-3 md:h-full">
                <div className="grid grid-cols-4 grid-rows-4 gap-2 h-full">
                    {keys.map((k) => (
                        <Button
                            key={k}
                            variant={k === "ADD" ? "default" : "outline"}
                            className={cn(
                                "w-full h-full active:bg-muted/50! text-xl",
                                k === "ADD" &&
                                    "row-span-2 active:bg-primary/70!",

                                activeKey === k && "bg-muted/50!"
                            )}
                            onMouseDown={handleMouseDown}
                            onClick={() => handleKeyPress(k)}
                            disabled={handleKeyDisable(k)}
                        >
                            {k === "REMOVE" ? (
                                <IconBackspace />
                            ) : k === "ADD" ? (
                                <IconPlus />
                            ) : k === "CLEAR" ? (
                                <IconLetterC />
                            ) : (
                                k
                            )}
                        </Button>
                    ))}
                </div>
            </div>
        )
    }
)

Keyboard.displayName = "Keyboard"

export default Keyboard

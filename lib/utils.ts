import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import z from "zod"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function devLog(...args: unknown[]) {
    if (process.env.NODE_ENV === "development") {
        console.log(...args)
    }
}

export function devError(...args: unknown[]) {
    if (process.env.NODE_ENV !== "development") return

    for (const arg of args) {
        if (arg instanceof z.ZodError) {
            devLog("Error form ZOD")
            console.table(
                arg.issues.map((issue) => ({
                    field: issue.path.join(".") || "(root)",
                    message: issue.message,
                    code: issue.code,
                }))
            )
        } else {
            console.error(arg)
        }
    }
}

export function generateFileName(file: File): string {
    const fileExt = file.name.split(".").pop()
    return `${crypto.randomUUID()}.${fileExt}`
}

export function generateInitial(text: string, length: number = 2) {
    return text
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, length)
}

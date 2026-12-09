import imageCompression from "browser-image-compression"
import { clsx, type ClassValue } from "clsx"
import { format } from "date-fns"
import { id } from "date-fns/locale"
import { twMerge } from "tailwind-merge"
import z from "zod"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function formatNumber(value: number): string {
    return value.toLocaleString("id-ID")
}

export function parseNumber(value: string): number {
    return Number(value.replace(/\./g, ""))
}

export function formatDate(
    date: Date | string,
    newFormat: string = "PPP"
): string {
    return format(new Date(date), newFormat, {
        locale: id,
    })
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

export async function compressImage(file: File) {
    const options = {
        maxSizeMB: 0.5,
        maxWidthOrHeight: 1600,
        useWebWorker: true,
    }

    const compressedFile = await imageCompression(file, options)

    return compressedFile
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

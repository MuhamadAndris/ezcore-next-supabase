import imageCompression from "browser-image-compression"

export async function compressImage(file: File) {
    const options = {
        maxSizeMB: 0.5,
        maxWidthOrHeight: 1600,
        useWebWorker: true,
    }

    const compressedFile = await imageCompression(file, options)

    return compressedFile
}

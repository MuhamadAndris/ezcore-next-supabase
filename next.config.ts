import type { NextConfig } from "next"

const nextConfig: NextConfig = {
    allowedDevOrigins: ["10.196.170.104"],

    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "sjglaaiwrbfcjivwufes.supabase.co",
                pathname: "/storage/v1/object/sign/paymentProofs/**",
            },
            {
                protocol: "https",
                hostname: "dynamic.zacdn.com",
            },
            {
                protocol: "https",
                hostname: "https://dynamic.zacdn.com",
            },
            {
                protocol: "https",
                hostname: "s1.lojelcdn.com",
            },
        ],
    },
}

export default nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
    eslint: {
        ignoreDuringBuilds:true,
    },
    images: {
        
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'lh3.googleusercontent.com'
            },
            {
                protocol: 'https',
                hostname: 'avatars.githubusercontent.com'
            },
            {
                protocol: 'https',
                hostname: 's2.coinmarketcap.com'
            },
            {
                protocol: 'https',
                hostname: 'cryptocoinsbazar.com'
            },
            {
                protocol: 'https',
                hostname: 'elpcoinx.com'
            },
            {
                protocol: 'https',
                hostname: 'cdn.pixbay.com'
            },
            {
                protocol: 'https',
                hostname: 'coin-images.coingecko.com'
            }
        ]
    }
};

export default nextConfig;

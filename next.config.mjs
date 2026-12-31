/** @type {import('next').NextConfig} */
// const nextConfig = {};
const nextConfig = {
  // About is hidden until the pastor bios are ready
  async redirects() {
    return [{ source: "/about", destination: "/", permanent: false }];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        port: '',
        pathname: '/vi/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        port: '',
        pathname: '/vi/**',
      },
    ],
  },
};


export default nextConfig;

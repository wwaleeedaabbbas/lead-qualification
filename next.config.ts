import type { NextConfig } from "next";
const nextConfig:NextConfig={experimental:{cpus:2},poweredByHeader:false,
  // The public site serves this demo at pixelaisolutions.com/lead-qualification/ through a pass-through that strips the prefix.
  assetPrefix:'/lead-qualification'};
export default nextConfig;

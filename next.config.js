/**
 * next.config.js
 * -----------------------------------------------------------------------
 * Kept minimal on purpose. `reactStrictMode` is on so double-invoked
 * effects in dev surface accidental side effects early (e.g. a chart
 * hook that isn't cleaning up its animation frame).
 */
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

module.exports = nextConfig;

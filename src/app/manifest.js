/** Web app manifest: lets the site be installed on a phone or desktop and open like an app. */
export default function manifest() {
  return {
    name: "Loyanox Mentor",
    short_name: "Loyanox",
    description: "Track internship tasks, progress and mentor feedback in one place.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff", // title bar colour of the installed app (matches the app header)
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
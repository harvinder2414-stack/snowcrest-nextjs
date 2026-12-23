// Web app manifest: lets phones show the site's name, colours and icon when it is
// added to the home screen.
export default function manifest() {
  return {
    name: "Hotel Luxe Vista Dalhousie By Snow Crest",
    short_name: "Luxe Vista",
    description: "Mountain view hotel in Banikhet near Dalhousie, Himachal Pradesh.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f3ec",
    theme_color: "#201e1c",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

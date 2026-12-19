import "@dustwave/site-shell/share-links-browser";
import "@dustwave/site-shell/share-bar-browser";

const host = document.querySelector(".event-share");
const url = document.querySelector('link[rel="canonical"]').href;
globalThis.DustWaveShareBar.mount(
  host,
  { title: host.dataset.title, url },
  {
    image: {
      brand: "Dust Wave Microcinema",
      background: "#fbfbf8",
      ink: "#202019",
      accent: "#273bd9",
      mark: "/assets/microcinema-mark.svg",
    },
    icons: "/assets/share-icons.svg",
    labels: JSON.parse(host.dataset.labels),
  },
);

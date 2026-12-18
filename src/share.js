import "@dustwave/site-shell/share-links-browser";
import "@dustwave/site-shell/share-bar-browser";

const host = document.querySelector(".event-share");
const url = document.querySelector('link[rel="canonical"]').href;
globalThis.DustWaveShareBar.mount(
  host,
  { title: host.dataset.title, url },
  {
    icons: "/assets/share-icons.svg",
    labels: JSON.parse(host.dataset.labels),
  },
);

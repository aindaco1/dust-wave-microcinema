import { turnstileOptions } from "@dustwave/admin-shell/turnstile";

const host = document.querySelector(".cf-turnstile");
if (host) {
  Object.assign(host.dataset, turnstileOptions(host));
  const script = document.createElement("script");
  script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
  document.head.append(script);
}

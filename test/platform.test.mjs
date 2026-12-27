import test from "node:test";
import { assertConsumerPin } from "@dustwave/test-core/consumer-pin";
test("shared code and lockfile retain the reviewed immutable platform pin", () => {
  assertConsumerPin({
    root: process.cwd(),
    expectedCommit: "d8fdb413a260dc63e1158dffd100caad18ecc63a",
    packages: {
      "worker-core": "0.28.0",
      "admin-shell": "0.34.0",
      "site-shell": "0.11.0",
      "test-core": "0.9.0",
    },
    lockfiles: [
      {
        path: "package-lock.json",
        packages: {
          "shared/dust-wave-platform/packages/worker-core": "0.28.0",
          "shared/dust-wave-platform/packages/admin-shell": "0.34.0",
          "shared/dust-wave-platform/packages/site-shell": "0.11.0",
          "shared/dust-wave-platform/packages/test-core": "0.9.0",
        },
      },
    ],
  });
});

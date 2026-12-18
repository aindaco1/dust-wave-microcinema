import test from "node:test";
import { assertConsumerPin } from "@dustwave/test-core/consumer-pin";
test("shared code and lockfile retain the reviewed immutable platform pin", () => {
  assertConsumerPin({
    root: process.cwd(),
    expectedCommit: "9896d00f06027e77a16f2a703115f39eef1c8916",
    packages: {
      "worker-core": "0.23.0",
      "admin-shell": "0.24.0",
      "site-shell": "0.9.0",
      "test-core": "0.9.0",
    },
    lockfiles: [
      {
        path: "package-lock.json",
        packages: {
          "shared/dust-wave-platform/packages/worker-core": "0.23.0",
          "shared/dust-wave-platform/packages/admin-shell": "0.24.0",
          "shared/dust-wave-platform/packages/site-shell": "0.9.0",
          "shared/dust-wave-platform/packages/test-core": "0.9.0",
        },
      },
    ],
  });
});

import test from "node:test";
import { assertConsumerPin } from "@dustwave/test-core/consumer-pin";
test("shared code and lockfile retain the reviewed immutable platform pin", () => {
  assertConsumerPin({
    root: process.cwd(),
    expectedCommit: "abdff82bf5fea872cd8e249a5ca01e8e12b6cc56",
    packages: {
      "worker-core": "0.23.0",
      "admin-shell": "0.24.0",
      "site-shell": "0.10.1",
      "test-core": "0.9.0",
    },
    lockfiles: [
      {
        path: "package-lock.json",
        packages: {
          "shared/dust-wave-platform/packages/worker-core": "0.23.0",
          "shared/dust-wave-platform/packages/admin-shell": "0.24.0",
          "shared/dust-wave-platform/packages/site-shell": "0.10.1",
          "shared/dust-wave-platform/packages/test-core": "0.9.0",
        },
      },
    ],
  });
});

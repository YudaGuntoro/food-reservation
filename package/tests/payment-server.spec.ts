import { test, expect } from "@playwright/test";
import { POST } from "../src/app/api/payments/sandbox/route";
import { GET } from "../src/app/api/payments/sandbox/status/route";

test("payment endpoints remain disabled", async () => {
  expect((await POST(new Request("http://localhost/api/payments/sandbox", { method: "POST" }))).status).toBe(404);
  expect((await GET(new Request("http://localhost/api/payments/sandbox/status"))).status).toBe(404);
});

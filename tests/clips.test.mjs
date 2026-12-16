import test from "node:test";
import assert from "node:assert/strict";
import { serveClip } from "../worker/clips.mjs";

function fixture(knownSize = true) {
  const methods = [];
  let cancelled = false;
  const env = {
    ASSETS: {
      async fetch(request) {
        methods.push(request.method);
        const headers = { "Content-Type": "video/mp4" };
        if (knownSize) headers["Content-Length"] = "10";
        if (request.method === "HEAD") return new Response(null, { headers });
        const chunks = ["012", "34", "56", "78", "9"];
        return new Response(new ReadableStream({
          pull(controller) {
            if (chunks.length) controller.enqueue(new TextEncoder().encode(chunks.shift()));
            else controller.close();
          },
          cancel() { cancelled = true; },
        }), { headers });
      },
    },
  };
  return {
    methods,
    cancelled: () => cancelled,
    send(range, method = "GET") {
      const headers = range ? { Range: range } : {};
      return serveClip(new Request("https://test.invalid/work/clips/demo.mp4", { method, headers }), env);
    },
  };
}

test("full GET streams the clip, HEAD only requests metadata", async () => {
  const { send, methods } = fixture();
  for (const range of [undefined, "bytes=-", "bytes=0-1,4-6"]) {
    const full = await send(range);
    assert.equal(full.status, 200);
    assert.equal(full.headers.get("Accept-Ranges"), "bytes");
    assert.equal(await full.text(), "0123456789");
  }
  const head = await send("bytes=1-2", "HEAD");
  assert.equal(methods.at(-1), "HEAD");
  assert.equal(head.status, 200);
  assert.equal(head.headers.get("Content-Length"), "10");
  assert.equal(head.body, null);
});

test("ranges span chunks, support suffixes and clamp the end", async () => {
  for (const [range, bounds, expected] of [
    ["2-6", "2-6", "23456"], ["7-", "7-9", "789"], ["-3", "7-9", "789"],
    ["8-99", "8-9", "89"], ["-12", "0-9", "0123456789"],
  ]) {
    const response = await fixture().send("bytes=" + range);
    assert.equal(response.status, 206);
    assert.equal(response.headers.get("Content-Range"), "bytes " + bounds + "/10");
    assert.equal(response.headers.get("Content-Length"), String(expected.length));
    assert.equal(await response.text(), expected);
  }
});

test("Safari probe cancels the rest of the clip and sets Workers stream length", async (t) => {
  let length;
  globalThis.FixedLengthStream = class extends TransformStream {
    constructor(size) { super(); length = size; }
  };
  t.after(() => { delete globalThis.FixedLengthStream; });
  const { send, cancelled } = fixture();
  const response = await send("bytes=0-1");
  assert.equal(await response.text(), "01");
  assert.equal(length, 2);
  assert.equal(cancelled(), true);
});

test("unsatisfiable ranges return 416", async () => {
  for (const range of ["10-", "9-8", "-0"]) {
    const response = await fixture().send("bytes=" + range);
    assert.equal(response.status, 416);
    assert.equal(response.headers.get("Content-Range"), "bytes */10");
    assert.equal(response.body, null);
  }
});

test("assets with no Content-Length can still be sliced", async () => {
  const response = await fixture(false).send("bytes=-4");
  assert.equal(response.headers.get("Content-Range"), "bytes 6-9/10");
  assert.equal(await response.text(), "6789");
});

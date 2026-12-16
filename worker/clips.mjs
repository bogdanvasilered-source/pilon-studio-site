// ASSETS can ignore Range. Forward full responses as streams and only retain the
// current chunk when serving part of a clip. terminate() also cancels the source.
function sliceBody(body, start, end) {
  let offset = 0;
  const slice = new TransformStream({
    transform(chunk, controller) {
      const from = Math.max(0, start - offset);
      const to = Math.min(chunk.byteLength, end + 1 - offset);
      if (from < to) controller.enqueue(chunk.subarray(from, to));
      offset += chunk.byteLength;
      if (offset > end) controller.terminate();
    },
  });
  const stream = body.pipeThrough(slice);
  // Workers ignores Content-Length on arbitrary streams. This tells the runtime
  // the exact length for Safari, with backpressure and cancellation preserved.
  return globalThis.FixedLengthStream
    ? stream.pipeThrough(new globalThis.FixedLengthStream(end - start + 1))
    : stream;
}

export async function serveClip(request, env) {
  const head = request.method === "HEAD";
  const fetchAsset = () => env.ASSETS.fetch(new Request(request.url, {
    method: request.method,
    headers: { "Accept-Encoding": "identity" },
  }));
  let asset = await fetchAsset();
  if (asset.status !== 200 || asset.headers.has("Content-Encoding")) return asset;

  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  // Ignore unsupported ranges and If-Range (send the complete representation).
  const range = !head && !request.headers.has("If-Range") &&
    /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get("Range") ?? "");
  if (!range || !(range[1] || range[2]) || !asset.body) {
    return new Response(head ? null : asset.body, { headers });
  }

  const length = headers.get("Content-Length");
  let size = Number(length);
  if (length === null || !Number.isSafeInteger(size) || size < 0) {
    // Some ASSETS implementations omit the size. Count without buffering,
    // then reopen the static asset only if we actually need to send data.
    size = 0;
    for await (const chunk of asset.body) size += chunk.byteLength;
    asset = null;
  }
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end) {
    await asset?.body.cancel();
    headers.set("Content-Range", `bytes */${size}`);
    headers.delete("Content-Length");
    return new Response(null, { status: 416, headers });
  }

  asset ??= await fetchAsset();
  if (asset.status !== 200 || !asset.body || asset.headers.has("Content-Encoding")) return asset;
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(sliceBody(asset.body, start, end), { status: 206, headers });
}

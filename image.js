const maxStoredLength = 7e6, maxImageEdge = 3000;
function readDataURL(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error || new Error("\u65E0\u6CD5\u8BFB\u53D6\u56FE\u7247\u3002"));
    reader.readAsDataURL(blob);
  });
}

function measureImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve([image.naturalWidth, image.naturalHeight]);
    image.onerror = () => reject(new Error("\u65E0\u6CD5\u89E3\u7801\u8FD9\u5F20\u56FE\u7247\uFF0C\u8BF7\u6362\u4E00\u5F20 PNG / JPG / WebP \u56FE\u7247\u3002"));
    image.src = dataUrl;
  });
}

export async function prepareImage(file) {
  const type = String(file.type || "").toLowerCase();
  if (!type.startsWith("image/")) throw new Error("\u8BF7\u9009\u62E9\u56FE\u7247\u6587\u4EF6\uFF08PNG\u3001JPG\u3001WebP \u7B49\uFF09\u3002");
  if (file.size > 96 * 1024 * 1024) throw new Error("\u56FE\u7247\u8D85\u8FC7 96 MB\uFF0C\u8BF7\u5148\u538B\u7F29\u3002");
  let bitmap = null;
  if (typeof createImageBitmap === "function") {
    try {
      bitmap = await createImageBitmap(file);
    } catch (error) {
      void error;
    }
  }
  if (!bitmap) {
    const dataUrl = await readDataURL(file);
    const natural = await measureImage(dataUrl);
    return { dataUrl, natural, name: file.name, persisted: dataUrl.length <= maxStoredLength };
  }
  try {
    const originalEdge = Math.max(bitmap.width, bitmap.height);
    const edges = originalEdge <= maxImageEdge ? [maxImageEdge] : [maxImageEdge, 2200, 1500];
    let prepared = null;
    for (const edge of edges) {
      const scale = Math.min(1, edge / originalEdge);
      const width = Math.max(1, Math.round(bitmap.width * scale));
      const height = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = new OffscreenCanvas(width, height);
      const painter = canvas.getContext("2d");
      if (!painter) throw new Error("\u65E0\u6CD5\u5904\u7406\u8FD9\u5F20\u56FE\u7247\u3002");
      painter.drawImage(bitmap, 0, 0, width, height);
      let blob = await canvas.convertToBlob({ type: "image/png" });
      if (blob.size > 26e5) {
        const alternative = await canvas.convertToBlob({ type: "image/webp", quality: 0.92 }).catch(() => null);
        if (alternative && alternative.size < blob.size) blob = alternative;
      }
      const dataUrl = await readDataURL(blob);
      prepared = { dataUrl, natural: [width, height], name: file.name, persisted: dataUrl.length <= maxStoredLength };
      if (prepared.persisted) break;
    }
    return prepared;
  } finally {
    if (typeof bitmap.close === "function") bitmap.close();
  }
}


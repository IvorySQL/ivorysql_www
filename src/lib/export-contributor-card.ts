/**
 * Client-side PNG export for IvorySQL Portrait Contributor Cards.
 * Exports a side-by-side 1200x820 diptych (Front left, Back right)
 * with embedded base64 avatars and studio lighting.
 */

async function fetchAsDataUrl(url: string): Promise<string | null> {
  try {
    const response = await fetch(url, { mode: "cors" });
    if (!response.ok) return null;
    const blob = await response.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("FileReader failed"));
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

async function cloneAndInlineSvg(svgElement: SVGSVGElement): Promise<string> {
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");

  const images = Array.from(clone.querySelectorAll("image"));
  await Promise.all(
    images.map(async (img) => {
      const href =
        img.getAttribute("href") ||
        img.getAttributeNS("http://www.w3.org/1999/xlink", "href");
      if (!href || href.startsWith("data:")) return;

      const resolvedUrl = href.startsWith("http")
        ? href
        : `${window.location.origin}${href.startsWith("/") ? href : `/${href}`}`;

      const dataUrl = await fetchAsDataUrl(resolvedUrl);
      if (dataUrl) {
        img.setAttribute("href", dataUrl);
        img.removeAttributeNS("http://www.w3.org/1999/xlink", "href");
      } else {
        img.remove();
      }
    }),
  );

  const serializer = new XMLSerializer();
  return serializer.serializeToString(clone);
}

function loadSvgImage(svgMarkup: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgMarkup], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

export async function exportContributorCardPng(options: {
  frontSvg: SVGSVGElement;
  backSvg: SVGSVGElement;
  filename: string;
  theme: "light" | "dark";
}): Promise<void> {
  const { frontSvg, backSvg, filename, theme } = options;

  const [frontMarkup, backMarkup] = await Promise.all([
    cloneAndInlineSvg(frontSvg),
    cloneAndInlineSvg(backSvg),
  ]);

  const [frontImg, backImg] = await Promise.all([
    loadSvgImage(frontMarkup),
    loadSvgImage(backMarkup),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 820;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }

  // Studio backdrop
  const bgGradient = ctx.createLinearGradient(0, 0, 1200, 820);
  if (theme === "dark") {
    bgGradient.addColorStop(0, "#070C18");
    bgGradient.addColorStop(0.5, "#0B1325");
    bgGradient.addColorStop(1, "#060B15");
  } else {
    bgGradient.addColorStop(0, "#F9F7F2");
    bgGradient.addColorStop(0.5, "#F1F5FB");
    bgGradient.addColorStop(1, "#EAEFF7");
  }
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, 1200, 820);

  const glow = ctx.createRadialGradient(600, 380, 40, 600, 380, 560);
  if (theme === "dark") {
    glow.addColorStop(0, "rgba(59, 130, 246, 0.16)");
    glow.addColorStop(1, "rgba(59, 130, 246, 0)");
  } else {
    glow.addColorStop(0, "rgba(37, 99, 235, 0.08)");
    glow.addColorStop(1, "rgba(37, 99, 235, 0)");
  }
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1200, 820);

  // Side-by-side portrait diptych (420:580 aspect ratio)
  const cardWidth = 468;
  const cardHeight = Math.round((cardWidth * 580) / 420); // 646
  const gap = 56;
  const startX = (1200 - (cardWidth * 2 + gap)) / 2;
  const startY = 66;

  ctx.save();
  ctx.shadowColor =
    theme === "dark" ? "rgba(0, 0, 0, 0.58)" : "rgba(15, 23, 42, 0.16)";
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 20;
  ctx.drawImage(frontImg, startX, startY, cardWidth, cardHeight);
  ctx.drawImage(backImg, startX + cardWidth + gap, startY, cardWidth, cardHeight);
  ctx.restore();

  ctx.fillStyle =
    theme === "dark" ? "rgba(148, 163, 184, 0.65)" : "rgba(71, 85, 105, 0.65)";
  ctx.font =
    '500 16px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
  ctx.textAlign = "center";
  ctx.fillText("IVORYSQL COMMUNITY PASS · ivorysql.org", 600, 774);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => {
      if (result) resolve(result);
      else reject(new Error("PNG encoding failed"));
    }, "image/png");
  });

  const downloadUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = downloadUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
}

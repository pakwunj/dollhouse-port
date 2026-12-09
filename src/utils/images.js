// Generates a tasteful placeholder image (as a data URI) when a project has no image yet.
export function placeholder(label = "Your image", hue = 340, w = 800, h = 600) {
  const safe = String(label).replace(/[<&>]/g, "");
  // wrap the label onto lines of ~16 characters
  const lines = safe.split(" ").reduce((a, word) => {
    const last = a[a.length - 1];
    if (last && (last + " " + word).length <= 16) a[a.length - 1] = last + " " + word;
    else a.push(word);
    return a;
  }, []).slice(0, 4);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="hsl(${hue},70%,86%)"/><stop offset="1" stop-color="hsl(${(hue + 40) % 360},65%,70%)"/></linearGradient>
<pattern id="p" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="28" fill="rgba(255,255,255,.18)"/></pattern></defs>
<rect width="100%" height="100%" fill="url(#g)"/><rect width="100%" height="100%" fill="url(#p)"/>
${lines.map((l, i) => `<text x="50%" y="${50 + (i - (lines.length - 1) / 2) * 11}%" text-anchor="middle" dominant-baseline="middle" font-family="Georgia,serif" font-style="italic" font-size="${Math.round(w / 15)}" fill="hsl(${hue},55%,26%)">${l}</text>`).join("")}</svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

export const coverOf = (p) => p.cover || placeholder(p.title, p.accent ?? 340);
export const galleryOf = (p) =>
  (p.gallery?.length ? p.gallery : [{ src: null, caption: "" }]).map((g, i) => ({
    src: g.src || placeholder(g.caption || `${p.title} · ${i + 1}`, ((p.accent ?? 340) + i * 25) % 360),
    caption: g.caption || "",
  }));

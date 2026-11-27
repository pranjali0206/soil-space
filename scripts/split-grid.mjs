// Split an image grid (equal frames separated by white gutters, white outer
// margin) into separate WebP files. Frame edges are detected from the image —
// a row/column counts as gutter when EVERY pixel in it is near-white — so no
// pixel positions are assumed. Each frame is then trimmed of any leftover
// white edge (plus 1px against anti-aliased seams).
//
// Usage: node scripts/split-grid.mjs <grid.png> <outDir> <name1> <name2> ...
//        (names in reading order: left→right, top→bottom)
import sharp from 'sharp'
import path from 'node:path'

const [src, outDir, ...names] = process.argv.slice(2)
const WHITE = 245 // min channel value treated as "white"
const MIN_SPAN = 50 // ignore slivers between gutters

const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H, channels: C } = info
const minCh = (x, y) => {
  const i = (y * W + x) * C
  return Math.min(data[i], data[i + 1], data[i + 2])
}

/** content spans along one axis: runs of lines that are NOT entirely white */
function spans(len, isWhiteLine) {
  const out = []
  let start = -1
  for (let i = 0; i <= len; i++) {
    const content = i < len && !isWhiteLine(i)
    if (content && start < 0) start = i
    if (!content && start >= 0) {
      if (i - start >= MIN_SPAN) out.push([start, i - 1])
      start = -1
    }
  }
  return out
}
const colWhite = (x0, x1, y0, y1) => (x) => {
  for (let y = y0; y <= y1; y++) if (minCh(x, y) < WHITE) return false
  return true
}
const rowWhite = (x0, x1) => (y) => {
  for (let x = x0; x <= x1; x++) if (minCh(x, y) < WHITE) return false
  return true
}

const cols = spans(W, colWhite(0, W - 1, 0, H - 1))
const rows = spans(H, rowWhite(0, W - 1))
console.log(`grid ${W}x${H}: ${cols.length} cols ${JSON.stringify(cols)}, ${rows.length} rows ${JSON.stringify(rows)}`)
if (cols.length * rows.length !== names.length) {
  console.error(`expected ${names.length} frames, found ${cols.length * rows.length}`)
  process.exit(1)
}

let n = 0
for (const [y0, y1] of rows) {
  for (const [x0, x1] of cols) {
    // trim leftover white edges inside the frame
    let [l, r, t, b] = [x0, x1, y0, y1]
    while (l < r && colWhite(0, 0, t, b)(l)) l++
    while (r > l && colWhite(0, 0, t, b)(r)) r--
    while (t < b && rowWhite(l, r)(t)) t++
    while (b > t && rowWhite(l, r)(b)) b--
    // 1px inset against anti-aliased seams
    l++, t++, r--, b--
    const name = names[n++]
    const out = path.join(outDir, name)
    const res = await sharp(src)
      .extract({ left: l, top: t, width: r - l + 1, height: b - t + 1 })
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(out)
    console.log(`${n} → ${name}: frame x${l}-${r} y${t}-${b} → ${res.width}x${res.height}, ${Math.round(res.size / 1024)} KB`)
  }
}

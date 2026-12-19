# Zero-Upload Client-Side Architecture Notes

This reference documents the browser-local techniques used across [CZC Tools](https://czcai.cc/tools/).

## 1. Binary-Search Target-KB Image Compression
Rather than guessing a fixed JPEG/WebP quality factor, target-size compression runs a bounded binary search (`6–8` iterations) over `canvas.toBlob(cb, mimeType, q)` with `q ∈ [0.05, 0.96]`:
- If `blob.size <= targetBytes`, move `low = q` and retain the highest-quality passing candidate.
- If `blob.size > targetBytes`, move `high = q`.
- If even `q = 0.05` exceeds `targetBytes`, downscale canvas dimensions proportionally and repeat once.

## 2. Verified EXIF & GPS Metadata Removal
Smartphone photos frequently embed `APP1` EXIF segments containing GPS latitude/longitude, camera serial hints, and orientation tags (`0x0112`):
- Parse orientation and metadata risk groups (`GPS`, `Device/Software`, `Camera`) from the raw `ArrayBuffer` before stripping.
- Decode pixel bitmap via `createImageBitmap` / `<img>` respecting orientation (`8 → 0` normalization), draw onto an offscreen `<canvas>`, and re-encode via `toBlob()`.
- Canvas re-encoding emits a clean bitstream without original `APP1` EXIF segments, which is re-parsed client-side to verify `0` residual EXIF tags prior to export.

## 3. Client-Side PDF Watermarking & Merging (`pdf-lib` + `pdf.js`)
- `pdf.js` renders live interactive page previews onto `<canvas>` inside the browser.
- `pdf-lib` mutates the original `Uint8Array` PDF bytes in memory (embedding PNG/JPG logo `XObject`s, tiled rotated text transforms, page rotation degrees, or copied page ranges) and triggers a local `Blob` download (`URL.createObjectURL`).
- No bytes leave the browser tab.

## 4. Client-Side 4×6 Thermal Shipping Label Cropping (`288 × 432 pt`)
Carrier PDFs from USPS, eBay, Etsy, Poshmark, UPS, FedEx, and Amazon contain private buyer names, phone numbers, and street addresses laid out on 8.5×11 US Letter or A4 sheets:
- `pdf.js` renders page bitmaps locally to detect ink bounding boxes and support carrier-specific presets (stripping packing slips and white margins).
- `pdf-lib` embeds cropped page regions onto exact `288 × 432 pt` (`4.00 × 6.00 in` / `101.6 × 152.4 mm`) output pages with automatic 90° landscape rotation and configurable thermal safe margins, keeping vector barcode streams crisp for 203/300 DPI printers (Rollo, Zebra, MUNBYN, DYMO 4XL).

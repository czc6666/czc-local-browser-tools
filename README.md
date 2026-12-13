# CZC Local Browser Tools — Privacy-First Client-Side Utility Suite

A curated suite of **15 browser-local Image, PDF, and Developer utilities** plus printable event layout tools — engineered so every file stays on your own device.

- **Live Web Suite (EN)**: [https://czcai.cc/tools/en/](https://czcai.cc/tools/en/)
- **Live Web Suite (中文)**: [https://czcai.cc/tools/](https://czcai.cc/tools/)
- **Interactive Hugging Face Space Demo**: [browser-image-cropper-studio](https://huggingface.co/spaces/iamczc/browser-image-cropper-studio)
- **CZC Studio Homepage**: [https://czcai.cc/](https://czcai.cc/)

---

## Why Browser-Local?

Most online PDF and image utilities upload user documents—IDs, invoices, contracts, personal photos with GPS EXIF data—to remote servers. Every utility in CZC Tools executes locally using standard browser APIs (`HTML5 Canvas`, `pdf-lib`, `pdf.js`, `JSZip`, and `FileReader`), with **zero backend file uploads** and **no account required**.

---

## Tool Index & Local Engines

### Image Tools (8)
| Tool | Key Capabilities | Local Engine | Live Link |
| :--- | :--- | :--- | :--- |
| **Image Cropper** | Interactive crop box, 90° rotate/flip, social aspect ratios, PNG/JPG/WebP | Canvas 2D | [Open](https://czcai.cc/tools/en/cropper/) |
| **Image Compressor** | Visual quality slider + binary-search target-KB auto-fit + batch ZIP | Canvas + JSZip | [Open](https://czcai.cc/tools/en/compressor/) |
| **Background Remover** | Multi-color eyedropper, edge feathering, 1-click ID photo backdrop swap | Pixel flood-fill Canvas | [Open](https://czcai.cc/tools/en/bg-remover/) |
| **Rounded Corner & Circle** | Independent 4-corner radii, stroke borders, drag-zoom avatar export | Canvas clip paths | [Open](https://czcai.cc/tools/en/rounded-corner/) |
| **Image Stitcher** | Vertical, horizontal, and 2-column grid stitching with padding & radius | Canvas layout | [Open](https://czcai.cc/tools/en/stitcher/) |
| **Format Converter** | PNG / JPG / WebP / multi-size 32+64 `.ico` Favicon export + batch ZIP | Canvas + ICO encoder | [Open](https://czcai.cc/tools/en/converter/) |
| **HEIC Converter** | iPhone `.heic` / `.heif` local decoding to JPG / PNG / WebP | Local HEIC decoder | [Open](https://czcai.cc/tools/en/heic-converter/) |
| **EXIF Metadata Remover** | 3-tier privacy risk scan (GPS / Device / Camera) + verified 0-EXIF ZIP | Binary parser + Canvas | [Open](https://czcai.cc/tools/en/exif-remover/) |

### PDF Tools (4)
| Tool | Key Capabilities | Local Engine | Live Link |
| :--- | :--- | :--- | :--- |
| **PDF Watermark** | Text/Logo seal, 9-grid + drag positioning, brick tiling, page ranges | `pdf-lib` + `pdf.js` | [Open](https://czcai.cc/tools/en/pdf-watermark/) |
| **PDF Merge & Split** | Multi-file append queue, per-file page sub-ranges, 3 split modes + ZIP | `pdf-lib` + `JSZip` | [Open](https://czcai.cc/tools/en/pdf-merge/) |
| **PDF Rotate** | Per-page independent 90° rotation + batch duplex even-page 180° | `pdf-lib` + `pdf.js` | [Open](https://czcai.cc/tools/en/pdf-rotate/) |
| **Image to PDF** | Drag-sort, per-image rotate, Contain vs Cover crop, A4/Letter margins | `pdf-lib` | [Open](https://czcai.cc/tools/en/image-to-pdf/) |

### Developer Tools (3)
| Tool | Key Capabilities | Live Link |
| :--- | :--- | :--- |
| **JSON Formatter** | Code/Tree view toggle, click-to-copy JSONPath, Escape/Unescape, error line highlight | [Open](https://czcai.cc/tools/en/json-formatter/) |
| **Text Diff** | Ignore-case, Changes-Only context folding, prev/next hunk nav, Unified `.diff` export | [Open](https://czcai.cc/tools/en/text-diff/) |
| **QR Code Generator** | Center logo upload (auto-H ECC), Square/Rounded/Dots SVG & PNG, vCard | [Open](https://czcai.cc/tools/en/qr-generator/) |

### Companion Printable Event & Classroom Tools (SeatCard Studio)
- **Wedding & Event Seating Chart Maker (18×24 PDF)**: [https://czcai.cc/seating-chart-maker/](https://czcai.cc/seating-chart-maker/)
- **Batch Table Number Maker (1–60)**: [https://czcai.cc/table-number-maker/](https://czcai.cc/table-number-maker/)
- **8-Up Folded Place Card Maker**: [https://czcai.cc/place-card-maker/](https://czcai.cc/place-card-maker/)
- **Classroom Seating Chart Maker**: [https://czcai.cc/classroom-seating-chart/](https://czcai.cc/classroom-seating-chart/)

---

## Verify Zero File Uploads Yourself

1. Open any tool page on [czcai.cc/tools/en/](https://czcai.cc/tools/en/).
2. Open browser DevTools (`F12`) → **Network** tab (or turn on Airplane Mode after page load).
3. Paste or drop a local image or PDF, edit, and export.
4. Confirm zero outbound file upload requests (`POST`/`PUT`) are sent. You can also run the lightweight audit snippet in [`scripts/check-zero-upload.js`](scripts/check-zero-upload.js) directly in DevTools Console.

See [`docs/zero-upload-architecture.md`](docs/zero-upload-architecture.md) for engineering notes on EXIF stripping, binary-search target-KB compression, and client-side `pdf-lib` watermarking.

## License

Documentation and verification scripts in this repository are released under the [MIT License](LICENSE).

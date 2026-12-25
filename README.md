# CZC Local Browser Tools — Privacy-First Client-Side Utility Suite

A curated suite of **19 browser-local Image, PDF, Shipping Label, and Developer/Data utilities** — engineered so every file stays strictly on your own device.

- **Live Web Suite (EN)**: [https://czcai.cc/tools/](https://czcai.cc/tools/)
- **Live Web Suite (中文)**: [https://czcai.cc/tools/zh/](https://czcai.cc/tools/zh/)
- **Featured Tools**: [PDF to 4×6 Shipping Label Cropper](https://czcai.cc/tools/en/pdf-to-4x6-label/) · [PDF to Booklet](https://czcai.cc/tools/en/pdf-to-booklet/) · [PDF Poster Splitter](https://czcai.cc/tools/en/pdf-poster-splitter/) · [CSV to QBO Converter](https://czcai.cc/tools/en/csv-to-qbo/)
- **Interactive Hugging Face Space Demos**:
  - [pdf-to-4x6-shipping-label-cropper](https://huggingface.co/spaces/iamczc/pdf-to-4x6-shipping-label-cropper)
  - [browser-image-cropper-studio](https://huggingface.co/spaces/iamczc/browser-image-cropper-studio)
- **CZC Studio Homepage**: [https://czcai.cc/](https://czcai.cc/)

---

## Why Browser-Local?

Most online PDF, shipping label, and image utilities upload sensitive user documents—buyer shipping addresses, IDs, invoices, contracts, and personal photos with GPS EXIF data—to remote servers. Every utility in CZC Tools executes locally using standard browser APIs (`HTML5 Canvas`, `pdf-lib`, `pdf.js`, `JSZip`, and `FileReader`), with **zero backend file uploads** and **no account required**.

---

## Tool Index & Local Engines (19 Tools)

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

### PDF & Shipping Label Tools (7)
| Tool | Key Capabilities | Local Engine | Live Link |
| :--- | :--- | :--- | :--- |
| **PDF to 4×6 Shipping Label Cropper** | Crop 8.5×11 / A4 USPS, eBay, Etsy, Poshmark, UPS & FedEx labels to exact 4×6 in (`288×432 pt`) thermal PDFs, auto-rotate 90°, multi-page batch, vector barcode output | `pdf-lib` + `pdf.js` | [Open](https://czcai.cc/tools/en/pdf-to-4x6-label/) |
| **PDF to Booklet** | Saddle-stitch 2-up booklet imposition (4-page signatures, duplex flip presets, A4/Letter print-ready PDF) | `pdf-lib` + `pdf.js` | [Open](https://czcai.cc/tools/en/pdf-to-booklet/) |
| **PDF Poster Splitter** | Split large PDFs or blueprints into multi-page printable poster tiles (2×2 up to 5×5) with overlap & cut marks | `pdf-lib` + `pdf.js` | [Open](https://czcai.cc/tools/en/pdf-poster-splitter/) |
| **PDF Watermark** | Text/Logo seal, 9-grid + drag positioning, brick tiling, page ranges | `pdf-lib` + `pdf.js` | [Open](https://czcai.cc/tools/en/pdf-watermark/) |
| **PDF Merge & Split** | Multi-file append queue, per-file page sub-ranges, 3 split modes + ZIP | `pdf-lib` + `JSZip` | [Open](https://czcai.cc/tools/en/pdf-merge/) |
| **PDF Rotate** | Per-page independent 90° rotation + batch duplex even-page 180° | `pdf-lib` + `pdf.js` | [Open](https://czcai.cc/tools/en/pdf-rotate/) |
| **Image to PDF** | Drag-sort, per-image rotate, Contain vs Cover crop, A4/Letter margins | `pdf-lib` | [Open](https://czcai.cc/tools/en/image-to-pdf/) |

### Developer & Data Tools (4)
| Tool | Key Capabilities | Live Link |
| :--- | :--- | :--- |
| **CSV to QBO Converter** | Convert bank & credit card CSV statements into QuickBooks Desktop `.qbo` Web Connect files locally | [Open](https://czcai.cc/tools/en/csv-to-qbo/) |
| **JSON Formatter** | Code/Tree view toggle, click-to-copy JSONPath, Escape/Unescape, error line highlight | [Open](https://czcai.cc/tools/en/json-formatter/) |
| **Text Diff** | Ignore-case, Changes-Only context folding, prev/next hunk nav, Unified `.diff` export | [Open](https://czcai.cc/tools/en/text-diff/) |
| **QR Code Generator** | Center logo upload (auto-H ECC), Square/Rounded/Dots SVG & PNG, vCard | [Open](https://czcai.cc/tools/en/qr-generator/) |

---

## Companion Browser Studios

- **SeatCard Studio** — Free printable wedding & classroom seating charts (18×24 PDF), batch table numbers (1–60), 8-up folded place cards, and table tent cards:
  - [Wedding & Event Seating Chart Maker](https://czcai.cc/seating-chart-maker/) · [Table Number Maker](https://czcai.cc/table-number-maker/) · [Place Card Maker](https://czcai.cc/place-card-maker/) · [Table Tent Card Maker](https://czcai.cc/tent-card-maker/) · [Classroom Seating Chart](https://czcai.cc/classroom-seating-chart/)
- **CraftChart Studio** — Free browser-local craft pattern studio with printable PDF & SVG export (stained glass, crochet, quilt, and photo-to-stencil):
  - [Stained Glass Pattern Maker](https://czcai.cc/craft/) · [Crochet Pattern Maker](https://czcai.cc/craft/crochet-pattern-maker/) · [Quilt Pattern Maker](https://czcai.cc/craft/quilt-pattern-maker/) · [Photo to Stencil](https://czcai.cc/craft/photo-to-stencil/)

---

## Verify Zero File Uploads Yourself

1. Open any tool page on [czcai.cc/tools/](https://czcai.cc/tools/).
2. Open browser DevTools (`F12`) → **Network** tab (or turn on Airplane Mode after page load).
3. Paste or drop a local image, shipping label, or PDF, edit, and export.
4. Confirm zero outbound file upload requests (`POST`/`PUT`) are sent. You can also run the lightweight audit snippet in [`scripts/check-zero-upload.js`](scripts/check-zero-upload.js) directly in DevTools Console.

See [`docs/zero-upload-architecture.md`](docs/zero-upload-architecture.md) for engineering notes on EXIF stripping, binary-search target-KB compression, client-side `pdf-lib` watermarking, and 4×6 thermal shipping label cropping.

## License

Documentation and verification scripts in this repository are released under the [MIT License](LICENSE).

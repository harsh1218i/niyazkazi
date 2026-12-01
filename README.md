# KMR Associates website

Single-page site for KMR Associates (arbitration, valuation, cost accounting & compliance,
financial consulting). Built with Next.js 16 (App Router), React 19 and Sass.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build && npm run start
```

## Where things live

- `src/library/content.js` – all service copy (edit text here).
- `src/app/` – layout, metadata, page and global styles (`globals.scss`).
- `src/components/` – header, hero, service sections, about, enquiry form, footer.

## Enquiry form

The enquiry form validates input but is **not connected to any backend yet**. Set
`ENQUIRY_ENDPOINT` in `src/components/Enquiry.js` (or replace the submit handler) once a
real contact address or form endpoint is available.

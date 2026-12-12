# BUKTI BUILD — Loading Screen Tip v1

- Slug: `u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb`
- Dibangun: Sabtu 12 Des 2026 ~13:41 WIB
- Status: **BELUM submit, BELUM push** (sesuai perintah — build + tes lokal saja)

## Entry terkunci (74 karakter, 13 kata)

```
Set your phone to Do Not Disturb; even your problems deserve office hours.
```

## Cara bangun (bertahap)

1. `main.ts` v1 — Node-only, tanpa dependency; nulis entry persis ke
   `/output/entry.txt` (bisa dialihkan via `OUTPUT_PATH`/argumen buat tes),
   self-check ≤25 kata sebelum nulis.
2. Tes v1 di `/tmp/loading-v1-test1/entry.txt` — lolos:
   `chars: 74 words: 13/25`, file 74 byte.
3. EDIT perkuat `main.ts` — kunci persis 74 kar / 13 kata, cek satu baris,
   tanpa whitespace berlebih/awal-akhir, wajib titik akhir, lalu read-back
   byte-for-byte (tanpa newline tambahan) setelah nulis.
4. Tes 2x — hasil identical (lihat di bawah).

## Bukti tes 2x identical

```
$ OUTPUT_PATH=/tmp/loading-v1-run1/entry.txt node main.ts
entry: Set your phone to Do Not Disturb; even your problems deserve office hours.
chars: 74 words: 13/25
wrote: /tmp/loading-v1-run1/entry.txt (74 bytes, read-back OK)

$ OUTPUT_PATH=/tmp/loading-v1-run2/entry.txt node main.ts
entry: Set your phone to Do Not Disturb; even your problems deserve office hours.
chars: 74 words: 13/25
wrote: /tmp/loading-v1-run2/entry.txt (74 bytes, read-back OK)

$ diff /tmp/loading-v1-run1/entry.txt /tmp/loading-v1-run2/entry.txt
IDENTICAL

$ sha256sum /tmp/loading-v1-run1/entry.txt /tmp/loading-v1-run2/entry.txt
d2e010f442f377a2ca01a5a211d3296e2f5a74345623e09d038ec0251dfd1758  /tmp/loading-v1-run1/entry.txt
d2e010f442f377a2ca01a5a211d3296e2f5a74345623e09d038ec0251dfd1758  /tmp/loading-v1-run2/entry.txt
```

## File

- `main.ts` — program entry (Node-only)
- `README.md` — badge Node/words/chars/MIT + cara jalan
- `LICENSE` — MIT
- `BUKTI-SUBMIT.md` — file ini

## Langkah berikutnya (belum dikerjakan)

Submit ke make.fun + push GitHub menunggu perintah parent.

# Lyrics Romanizer (DMS lyrics provider)

Lirik dari LRCLIB + ejaan Latin (romaji/pinyin/romanisasi) di belakang teks asli.

## Konfigurasi — `config.json`

```json
{
  "pinyinTones": true,
  "showOriginal": true
}
```

- `pinyinTones` — nada pinyin (wǒ ài nǐ). `false` untuk tanpa nada (wo ai ni).
- `showOriginal` — `true`: `原詞 (romaji)`. `false`: hanya romanisasi.

## Cara kerja

1. `fetch.py` dipanggil DMS dengan `{"title","artist","album","duration"}` di stdin.
2. Lirik diambil dari LRCLIB (utamakan yang tersinkron).
3. Tiap baris dideteksi aksaranya lalu diromanisasi:
   - kana/kanji → `cutlet` (romaji)
   - Hangul → `korean-romanizer`
   - Han → `pypinyin`
   - Kiril/Arab/Thai → `unidecode`
4. Baris `[length:m:ss]` ditambahkan supaya DMS menganggap lirik ini "verified"
   (dicocokkan dengan durasi track). Tanpa itu, lirik word-sync dari provider
   lain (Better Lyrics/KuGou) menang dan romanisasi tidak muncul.
5. Provider ini didaftarkan paling awal di Settings → Media → Lyrics sources,
   jadi saat skor sama, romanisasi yang dipakai.

## Batasan

- Hanya sinkron per baris; highlight per kata dari provider word-sync tidak dipakai.
- Romanisasi Arab/Thai dari `unidecode` masih kasar.

## Setelah mengubah script/config

```bash
rm -rf ~/.cache/dms/lyrics
dms restart
```

Cache lirik per track disimpan 14 hari.

## Dependensi (venv lokal)

```bash
uv pip install --python .venv/bin/python cutlet fugashi unidic-lite pypinyin korean-romanizer unidecode
```

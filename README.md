# viet-text-check

A read-only UTF-8 and Unicode linter for Vietnamese translation files, documentation and source code. Runs on **Node.js 20+** with no dependencies.

Hai chữ **ế** có thể nhìn giống nhau nhưng dùng các dãy mã Unicode khác nhau. Điều này có thể làm phép so sánh chuỗi thất bại. Công cụ chỉ ra vị trí cần kiểm tra và giữ nguyên tệp của bạn.

## Thử ngay / Quick start

[Download ZIP](https://github.com/kentomomota1412-beep/viet-text-check/archive/refs/heads/main.zip), extract it, then run these commands inside the project folder. Không cần cài gói npm.

```sh
node check.mjs example.txt
node check.mjs --json README.md example.txt
node --test check.test.mjs
```

The example deliberately contains two issues. Line 1 uses precomposed **Huế**. Line 2 uses the letter e followed by two combining marks. Line 3 contains a zero-width space.

```text
"example.txt":2:3 NON_NFC
"example.txt":3:3 ZERO_WIDTH_SPACE
```

Kiểm tra tệp của bạn bằng cách thay `example.txt` bằng đường dẫn thật. Đọc lại văn bản tại vị trí được báo trước khi quyết định chỉnh sửa. Dấu gạch nối mềm hoặc khoảng trắng vô hình có thể được thêm có chủ đích.

## Integrate in a build

Run `node check.mjs --json path/to/vi.json path/to/guide.md` after Node is available. Supply explicit file paths. Use `--` before filenames starting with a dash. Output is an array of objects with a file path and a findings array. File contents are never printed.

| Exit | Meaning |
| --- | --- |
| 0 | No findings or help requested |
| 1 | Text needs review, including invalid UTF-8 |
| 2 | Bad arguments or at least one unreadable path |

| Code | What to check |
| --- | --- |
| NON_NFC | First code point that differs from Unicode NFC on each affected line |
| ZERO_WIDTH_SPACE, SOFT_HYPHEN | Invisible spacing or optional word break |
| INTERIOR_BOM | U+FEFF after one optional file signature |
| REPLACEMENT_CHARACTER | Literal U+FFFD, possibly from an earlier decoding failure |
| NUL | Embedded zero byte, possibly binary data |
| INVALID_UTF8, READ_ERROR | File-level problem without line or column |

Lines and columns start at 1. Columns count Unicode code points, not screen cells. CRLF counts as one line break. The tool reads each file into memory and checks raw text, including comments. It does not expand JSON escape sequences, detect all encoding mistakes, check spelling or rewrite files. Use it on small text files.

## Contributing

[Open an issue](https://github.com/kentomomota1412-beep/viet-text-check/issues) in English or Vietnamese with a short synthetic example, expected finding and Node version. Use Unicode escape sequences for invisible characters. For code changes, add a focused test and run the suite above.

[MIT License](LICENSE)

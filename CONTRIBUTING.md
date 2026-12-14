# Contributing to viet-text-check

Vietnamese and English are welcome. Bạn có thể góp ý bằng tiếng Việt.

## Reproduce a problem / Báo lỗi

[Report a bug / Báo lỗi](https://github.com/kentomomota1412-beep/viet-text-check/issues/new?title=Bug%3A%20&body=Node%20version%20and%20OS%20%2F%20Phi%C3%AAn%20b%E1%BA%A3n%20Node%20v%C3%A0%20h%E1%BB%87%20%C4%91i%E1%BB%81u%20h%C3%A0nh%0A%0ACommand%20%2F%20L%E1%BB%87nh%20%C4%91%C3%A3%20ch%E1%BA%A1y%0A%0ASynthetic%20example%20with%20Unicode%20escapes%20%2F%20V%C3%AD%20d%E1%BB%A5%20gi%E1%BA%A3%20d%C3%B9ng%20m%C3%A3%20Unicode%0A%0AExpected%20finding%20and%20exit%20code%20%2F%20K%E1%BA%BFt%20qu%E1%BA%A3%20mong%20%C4%91%E1%BB%A3i%0A%0AActual%20output%20%2F%20K%E1%BA%BFt%20qu%E1%BA%A3%20th%E1%BB%B1c%20t%E1%BA%BF%0A%0APlease%20remove%20private%20data.%20Vui%20l%C3%B2ng%20b%E1%BB%8F%20d%E1%BB%AF%20li%E1%BB%87u%20ri%C3%AAng%20t%C6%B0.)

1. Run `node --version` and `node check.mjs --json example.txt`. The example intentionally returns exit code 1.
2. Include the smallest input that shows the issue. Write invisible characters as escapes such as `\u200B`.
3. Give the expected rule, line, column and exit code. State your OS and Node version.

Use invented data. Do not attach customer files, credentials or private paths. Chỉ dùng dữ liệu giả và xóa thông tin riêng tư trước khi gửi.

## Make a change

1. Fork the repository and create a branch from `main`. Keep the change focused on one behavior.
2. Use a current Node.js LTS release. No dependency installation is required.
3. Add a regression case in `check.test.mjs` and run `node --test check.test.mjs` from the project root.
4. Check both plain and JSON output. Include tests for expected exit codes. The command must never write to input files or print their contents.
5. Open a pull request with the problem, change, verification steps and any remaining limitations. Link a related issue if one exists.

For documentation changes, open the relevant links and follow the example from a clean checkout. The project uses the [MIT license](LICENSE).

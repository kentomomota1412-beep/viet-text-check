# viet-text-check · Roadmap

These are proposed improvements. Priorities will depend on reproducible reports. Các hướng dưới đây sẽ được điều chỉnh theo phản hồi thực tế.

## v0.1.0

Read-only UTF-8 validation, Unicode findings, plain text and JSON output, and exit codes for automation.

## Next experiments

- **Standard input.** Accept piped UTF-8 without an intermediate file. Compare exit codes and findings with file input on Windows and Linux.
- **Rule selection.** Let projects allow intentional soft hyphens without hiding malformed UTF-8. Test invalid rule names and JSON output.
- **Editor integration.** Evaluate a documented diagnostic format using emoji, combining marks and CRLF line endings. Verify column mapping in a real editor.

## What would help?

Try a synthetic translation file containing composed and decomposed Vietnamese. Tell us whether the reported position helped you find the difference.

[Report a bug / Báo lỗi](https://github.com/kentomomota1412-beep/viet-text-check/issues/new?title=Bug%3A%20&body=Node%20version%20and%20OS%20%2F%20Phi%C3%AAn%20b%E1%BA%A3n%20Node%20v%C3%A0%20h%E1%BB%87%20%C4%91i%E1%BB%81u%20h%C3%A0nh%0A%0ACommand%20%2F%20L%E1%BB%87nh%20%C4%91%C3%A3%20ch%E1%BA%A1y%0A%0ASynthetic%20example%20with%20Unicode%20escapes%20%2F%20V%C3%AD%20d%E1%BB%A5%20gi%E1%BA%A3%20d%C3%B9ng%20m%C3%A3%20Unicode%0A%0AExpected%20finding%20and%20exit%20code%20%2F%20K%E1%BA%BFt%20qu%E1%BA%A3%20mong%20%C4%91%E1%BB%A3i%0A%0AActual%20output%20%2F%20K%E1%BA%BFt%20qu%E1%BA%A3%20th%E1%BB%B1c%20t%E1%BA%BF%0A%0APlease%20remove%20private%20data.%20Vui%20l%C3%B2ng%20b%E1%BB%8F%20d%E1%BB%AF%20li%E1%BB%87u%20ri%C3%AAng%20t%C6%B0.) · [Suggest an improvement](https://github.com/kentomomota1412-beep/viet-text-check/issues/new)

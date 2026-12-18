# makefun-iban-validator

[![make.fun bounty](https://make.fun/badge/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![make.fun hunter](https://make.fun/badge/hunter/arshavin2310.svg)](https://make.fun/profile/arshavin2310)

Fast bulk IBAN checksum validator in Node for the make.fun bounty `u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9`.

Reads one candidate IBAN per line from `/input/<id>.in`, strips spaces, uppercases, checks length 15-34, the `[A-Z]{2}[0-9]{2}[A-Z0-9]+` pattern and the mod-97 checksum in a single byte pass, and writes `<CC> VALID` or `<CC> INVALID` (`XX INVALID` when there are fewer than two leading ASCII letters) per line to `/output/<id>.out`. With no `/input` file it reads stdin and writes stdout.

Sample:

```text
GB82 WEST 1234 5698 7654 32  ->  GB VALID
DE89 3704 0044 0532 0130 00  ->  DE VALID
12345                         ->  XX INVALID
```

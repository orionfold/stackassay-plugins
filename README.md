# stackassay-plugins

The Stack Assay plugin marketplace for Claude Code and Codex.

| Plugin | What it does | Price |
| --- | --- | --- |
| [`stackassay`](plugins/stackassay) | **Signal**: paste a post or link and get its claims sorted into ignore, watch, test and decide, judged against the lab's public claims ledger of recorded runs | Free |

Install in Claude Code:

```
/plugin marketplace add orionfold/stackassay-plugins
/plugin install stackassay@stackassay
```

Planned: a lab skill that answers from the public research data, a Stack fit skill, and in this marketplace only, one
licensed plugin per paid Stack with an `npm` source on the Stack Assay registry.

Nothing private goes in this repo: skills describe usage; graders, checks and code stay in the licensed packages.

## Licence

Copyright 2026 Orionfold LLC. The plugins in this repository are licensed under the Apache License, Version 2.0
(see `LICENSE`). The claims ledger the Signal skill reads is published by Stack Assay under CC BY 4.0. "Stack Assay"
and its mark are not licensed by this file.

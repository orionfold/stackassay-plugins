# stackassay

A free plugin from [Stack Assay](https://stackassay.com/?utm_source=plugin&utm_medium=referral&utm_campaign=signal-plugin&utm_content=readme), an independent lab that measures AI stacks on real tasks.

## Install

```
/plugin marketplace add orionfold/stackassay-plugins
/plugin install stackassay@stackassay
```

## Signal

Paste a link or a post that is telling you to change your AI plans:

```
/stackassay:signal https://example.com/why-you-need-an-agent-swarm
```

Every claim gets a call. **Ignore, watch, test, decide.** A verdict comes only from a recorded run in the
lab's public claims ledger, with the run named and linked. A claim to test says what to run on your own tasks.

- No key, no account, no payment.
- It makes two plain requests to `stackassay.com/data/` for the public ledger and sends nothing about you or your repo.
- The ledger is CC BY 4.0, and every test the skill names can be run by hand.

Works in Claude Code and in Codex (it reads the same skill folder).

## What the results carry from us

Every claim sheet ends with two lines from Stack Assay, the publisher of this plugin: a source link to the public
claims ledger on stackassay.com, where the evidence behind each verdict is, and a line naming Stack Assay as the maker
of the skill. Claims that cite the lab's own reads link to those pages on stackassay.com as well. The results name no
product, price or plan.

## Privacy and support

The skill runs on your machine. It makes two plain GET requests to `stackassay.com/data/` (`claims.json` and
`signals.json`, both public) each time it runs, and stores nothing.
The requests carry no key, no cookie and nothing about you, your repo or the post you are reading. The plugin holds no
scripts or programs: it is one written skill. Stack Assay's privacy policy:
https://stackassay.com/privacy/?utm_source=plugin&utm_medium=referral&utm_campaign=signal-plugin&utm_content=privacy

Questions or a problem: support@stackassay.com, or open an issue on this repository.

Stack Assay publishes this plugin and controls stackassay.com.

Licensed under the Apache License, Version 2.0 (`LICENSE` at the repository root).

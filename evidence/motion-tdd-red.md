# Editorial motion test red state

- Recorded after the human selected `editorial`
- Command: `bun test`
- Exit code: `1`
- Result: `4 pass`, `1 fail`, `1 error`
- Expected failure: `Cannot find module '../src/motion/editorial-motion'`

The motion contract was executed before the motion function or `QuoteReel` composition existed.

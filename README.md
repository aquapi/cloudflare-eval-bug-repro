Cloudflare eval bug repro.
```console
$ pnpm dev
error when starting dev server:
EvalError: Code generation from strings disallowed for this context
    at null.<anonymous> (workers/runner-worker/index.js:100:4) {
  plugin: 'vite-plugin-cloudflare:dev',
  hook: 'configureServer',
  [cause]: undefined
}
[ELIFECYCLE] Command failed with exit code 1.
```

---
title: "Building with jihoo2 takes fewer tools now"
lang: en
---

I’ve been cutting down on the external tools the [jihoo2](https://github.com/jihoo-language/jihoo2) compiler needs.

The default backend, `tinyasm`, generates machine code. I’ve also built a linker into the compiler to turn that code into an executable. With the current development version, ordinary Linux builds no longer need LLVM, a C compiler, or an external linker. That even holds when [rebuilding the compiler itself](https://github.com/jihoo-language/jihoo2#without-llvm).

I’m also adding a `wasm32` target for WebAssembly.

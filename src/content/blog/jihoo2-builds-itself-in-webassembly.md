---
title: "Building jihoo2 with jihoo2 inside WebAssembly"
description: "I built the compiler on Linux, then ran it inside WebAssembly to compile the same source again. The two files matched byte for byte."
pubDate: 2026-12-12
heroImage: "../../assets/nixchan/nixchan-rainy-coding-01.png"
draft: true
---

I [wrote in Threads](/threads/#note-jihoo2-build-tools-and-wasm32) that I was adding a `wasm32` target to jihoo2. The compiler is itself a jihoo2 program, and it could already [build itself on Linux](https://github.com/jihoo-language/jihoo2/blob/6cb9f5da10a8fcb61139d606826c3254e73cae48/docs/internals/self-hosting.md). **If I compile the compiler to a `.wasm` file and feed it its own source, do I get the same file back?**

## Using the first file as the compiler

First, I used the Linux build of jihoo2 to compile `compiler/main.jh` into `stage1.wasm`. Then I ran that file in Node.js and asked it to compile the same source with the same flags.

```text
jihoo2 on Linux + compiler/main.jh → stage1.wasm
stage1.wasm     + compiler/main.jh → stage2.wasm
```

WASI is the interface a WebAssembly program uses to ask its host to do things like read and write files. I told [the runner in the repository](https://github.com/jihoo-language/jihoo2/blob/6cb9f5da10a8fcb61139d606826c3254e73cae48/scripts/wasi.cjs) which directories held the compiler source and the standard library, and where to put the result.

[The test](https://github.com/jihoo-language/jihoo2/blob/6cb9f5da10a8fcb61139d606826c3254e73cae48/tests/wasm_host.py) reads both files in full and compares them. This was the last line in the log.

```text
WASI stages are byte-identical
```

## Building a Linux executable inside WebAssembly

For the next comparison, I gave both compilers a one-line program.

```text
fn main() { println("hello from WASI") }
```

Each compiler built three files from that line. One was a WebAssembly module. The other two were Linux executables, one for x86_64 and one for aarch64. **For each target, the two compilers produced exactly the same bytes.**

WASI Preview 1 can’t start a child process to run an external linker. That’s where [the linker I put inside jihoo2](https://github.com/jihoo-language/jihoo2/blob/6cb9f5da10a8fcb61139d606826c3254e73cae48/README.md#without-llvm) comes in. `tinyasm` generates machine code and the linker turns it into a Linux executable. With `--freestanding`, the result is a static executable that makes Linux system calls directly, without libc.

A separate built-in backend writes the [WebAssembly module](https://github.com/jihoo-language/jihoo2/blob/6cb9f5da10a8fcb61139d606826c3254e73cae48/docs/language/webassembly.md) directly. A standalone module like this one needs neither LLVM nor the WASI SDK to build.

The limit on child processes also applies to `jihoo run`. Inside WASI I use `jihoo build` to write the file, then run the result on the host.

## Try the comparison

This is the [December 12 development snapshot](https://github.com/jihoo-language/jihoo2/tree/6cb9f5da10a8fcb61139d606826c3254e73cae48), after [v0.5.0](https://github.com/jihoo-language/jihoo2/releases/tag/v0.5.0). On Linux with Graft, Python 3.11 or later and Node.js 24, run these two commands from the repository root.

```sh
graft task dev
python3 tests/wasm_host.py --compiler out/dev-jihoo --selfhost
```

Leave off `--selfhost` and the comparison stops with the greeting. Add it back and `stage1.wasm` finishes the test by compiling its own source.

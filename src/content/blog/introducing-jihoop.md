---
title: "Introducing jihoop with 42 and 44"
description: "I gave a jihoop program two extra words and the answer went from 42 to 44. How much of the answer did the compiler know before I ran it?"
pubDate: 2026-12-16
heroImage: "../../assets/jihoop-rabbit.png"
---

I built a small programming language called [jihoop](https://jihoop-lang.github.io/jihoop/). It runs on Linux and WebAssembly. I wrote [the compiler](https://github.com/jihoop-lang/jihoop/blob/v0.2.0/compiler/main.jp) in jihoop, too. Open the [playground](https://jihoop-lang.github.io/jihoop/#playground) and that compiler runs in your browser.

In jihoop I can lay out a record in memory and point to it with a raw pointer. I can also give a value a handful of possible shapes and use `match` to handle each one. The compiler checks that I’ve covered every case. I still have to keep track of the memory behind my pointers.

Pick **Option pipelines** and you’ll see `answer = 42`. On Linux I built [the same program](https://github.com/jihoop-lang/jihoop/blob/v0.2.0/examples/option.jp) once and ran it twice, adding two words the second time. The first command builds the compiler from the root of [the repository](https://github.com/jihoop-lang/jihoop/tree/v0.2.0).

```sh
./dev
out/jihoop build examples/option.jp -o out/option
out/option
# answer = 42
out/option red blue
# answer = 44
```

Both runs used the same executable. To see how it got 42, I opened the compiler’s intermediate code. Where I expected to find a multiplication, I found the number 42.

## Where did the multiplication go?

```text
fn double(n: i64) -> i64 { n * 2 }
```

Here’s the line in `main` that uses it.

```text
let base = comptime { Some(21) |> map(double) |> value_or(0) }
```

The pipe `|>` passes the value on its left as the first argument to the function on its right. Start with 21 wrapped in `Some`. The call to `map(double)` doubles the number inside and gives back `Some(42)`. Then `value_or(0)` takes the 42 out. If we started with `None`, the empty case, the result would be 0.

The word that decides *when* this happens is **`comptime`**. It asks the compiler to evaluate everything inside the braces as it builds the program. I ran `out/jihoop emit-core examples/option.jp` and got this first instruction in `main`.

```text
%1 = const 42
```

`double` is an ordinary function. The type `Option` and both functions that work on it, `map` and `value_or`, fit in [one library file](https://github.com/jihoop-lang/jihoop/blob/v0.2.0/lib/option.jp). Its first declaration takes a single line.

```text
type Option(T) = None | Some(T)
```

Here’s the body of `value_or`. These two lines inside `match` cover every shape an `Option` can take.

```text
match x {
    None => fallback
    Some(n) => n
}
```

The example uses `value_or` with two different types. For the label it prints, `T` is a pointer to a string (`*u8`). For the number it adds, `T` is a 64-bit integer (`i64`).

## The other two arrive at runtime

The argument count `argc` that `main` receives includes the program name. For `out/option red blue`, that makes three.

```text
let extra = if argc == 1 { Option(i64).None } else { Some(argc - 1) }
```

With no extra words, `extra` is `None` and `value_or(extra, 0)` returns 0. With two words it takes the 2 out of `Some(2)`. Add that to the 42 already in the executable and you get 44.

## Try replacing 21 with argc

In the playground, change `Some(21)` to `Some(argc)` and run it. Here’s what [jihoop 0.2.0](https://github.com/jihoop-lang/jihoop/releases/tag/v0.2.0) says.

```text
examples/option.jp:7:32: error: unknown name argc
```

That same name works on the very next line. But `argc` only gets its value when the program starts, so it’s out of reach inside `comptime`.

Now keep `argc` and **delete just the word `comptime`**. Leave the braces and `double` alone. The browser supplies only the program name, so the answer is 2. What happens if you run the edited program with `red blue` on Linux? Double the three arguments and add the two extra words. This time the answer is 8.

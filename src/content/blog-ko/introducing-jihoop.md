---
title: "42와 44로 소개하는 프로그래밍 언어 jihoop"
description: "jihoop으로 쓴 프로그램에 단어 두 개를 건넸더니 답이 42에서 44로 바뀌었어요. 프로그램을 실행하기 전에 컴파일러는 답을 어디까지 알고 있었을까요?"
pubDate: 2026-12-16
translatedFrom: 2026-12-16
heroImage: "../../assets/jihoop-rabbit.png"
---

[jihoop](https://jihoop-lang.github.io/jihoop/)이라는 작은 프로그래밍 언어를 만들었어요. 리눅스와 WebAssembly에서 돌아가고, [컴파일러](https://github.com/jihoop-lang/jihoop/blob/v0.2.0/compiler/main.jp)도 jihoop으로 썼어요. 지금 [플레이그라운드](https://jihoop-lang.github.io/jihoop/#playground)를 열면 그 컴파일러가 브라우저에서 실행돼요.

jihoop에서는 구조체를 만들고 포인터로 메모리를 직접 다뤄요. 포인터가 가리키는 메모리가 여전히 유효한지는 프로그래머가 챙겨야 해요. 한편 값이 가질 수 있는 여러 형태를 타입으로 정의하고, `match`로 각각을 처리할 수도 있어요. 이때는 컴파일러가 빠뜨린 경우가 없는지 검사해 줘요.

**옵션과 파이프라인** 예제를 고르면 `answer = 42`가 나와요. 리눅스에서 [같은 프로그램](https://github.com/jihoop-lang/jihoop/blob/v0.2.0/examples/option.jp)을 한 번 빌드하고, 두 번째 실행에만 단어를 두 개 더 건네 봤어요. [저장소](https://github.com/jihoop-lang/jihoop/tree/v0.2.0) 최상위 디렉터리에서 `./dev`를 실행하면 먼저 컴파일러가 만들어져요.

```sh
./dev
out/jihoop build examples/option.jp -o out/option
out/option
# answer = 42
out/option red blue
# answer = 44
```

두 번 다 같은 실행 파일을 썼어요. 42를 어떻게 구했는지 보려고 컴파일러가 만든 중간 코드를 열었더니, 정작 곱셈이 있어야 할 자리에 42가 그대로 적혀 있었어요.

## 곱셈은 어디로 갔을까요?

```text
fn double(n: i64) -> i64 { n * 2 }
```

`main`에서 이 함수를 쓰는 줄이에요.

```text
let base = comptime { Some(21) |> map(double) |> value_or(0) }
```

`|>`는 왼쪽 결과를 오른쪽 함수의 첫 번째 인자로 넘겨요. `Some(21)`에는 21이 들어 있어요. `map(double)`이 안에 든 수를 두 배로 만들어 `Some(42)`를 돌려주고, `value_or(0)`이 42를 꺼내요. 처음부터 값이 없는 `None`으로 시작했다면 마지막에 0을 받았을 거예요.

계산 시점을 정하는 건 `comptime`이에요. 중괄호 안의 식을 프로그램을 빌드할 때 미리 계산해 달라는 뜻이에요. `out/jihoop emit-core examples/option.jp`로 확인한 `main`의 첫 명령은 이래요.

```text
%1 = const 42
```

`double`은 평범한 함수예요. 값을 담는 `Option`과 그 값을 다루는 `map`, `value_or`도 [라이브러리 한 파일](https://github.com/jihoop-lang/jihoop/blob/v0.2.0/lib/option.jp)에 들어 있어요. `Option`의 정의는 이 한 줄이 전부예요.

```text
type Option(T) = None | Some(T)
```

그 아래에 있는 `value_or` 함수의 본문이에요. `Option`이 가질 수 있는 두 가지 모양이 `match` 안에 그대로 나타나요.

```text
match x {
    None => fallback
    Some(n) => n
}
```

이 예제에서는 `value_or`를 두 가지 타입에 써요. 출력할 문구를 꺼낼 때 `T`는 문자열을 가리키는 포인터(`*u8`)이고, 더할 숫자를 꺼낼 때는 64비트 정수(`i64`)예요.

## 나머지 2는 실행할 때

`main`이 받는 `argc`는 프로그램 이름까지 센 인자 개수예요. `out/option red blue`라면 세 개죠.

```text
let extra = if argc == 1 { Option(i64).None } else { Some(argc - 1) }
```

단어가 없으면 `extra`는 `None`이라서 `value_or(extra, 0)`이 0을 돌려줘요. 두 단어를 건넸을 때는 `Some(2)`에서 2를 꺼내요. 실행 파일에 들어 있던 42에 이 값을 더해서 44가 나온 거예요.

## 21을 argc로 바꿔 보기

플레이그라운드에서 `Some(21)`을 `Some(argc)`로 바꾸고 실행해 보세요. [jihoop 0.2.0](https://github.com/jihoop-lang/jihoop/releases/tag/v0.2.0)은 이렇게 답해요.

```text
examples/option.jp:7:32: error: unknown name argc
```

바로 다음 줄에서는 잘 쓰던 `argc`인데도 이름을 모른다고 해요. `argc`는 프로그램이 시작돼야 알 수 있는 값이라 `comptime` 안에서는 쓸 수 없어요.

이번에는 `argc`를 그대로 두고 **`comptime` 한 단어만 지워 보세요.** 중괄호도, `double`도 그대로 둬요. 브라우저에서는 프로그램 이름 하나만 세니까 답이 2가 돼요. 같은 수정본을 리눅스에서 `red blue`와 함께 실행하면 어떻게 될까요? 인자 수 3을 두 배로 만들고 단어 수 2를 더해서, 이번에는 8이 나와요.

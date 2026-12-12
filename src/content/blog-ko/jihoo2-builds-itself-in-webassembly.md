---
title: "WebAssembly에서 jihoo2로 jihoo2를 빌드했어요"
description: "Linux에서 만든 컴파일러를 WebAssembly에서 실행해 같은 소스를 다시 빌드했어요. 두 번의 빌드로 나온 파일은 한 바이트도 다르지 않았어요."
pubDate: 2026-12-12
translatedFrom: 2026-12-12
heroImage: "../../assets/nixchan/nixchan-rainy-coding-01.png"
draft: true
---

[지난 스레드](/ko/threads/#note-jihoo2-build-tools-and-wasm32)에서 jihoo2에 `wasm32` 타깃을 추가하고 있다고 썼어요. jihoo2 컴파일러는 그 자체가 jihoo2 프로그램이라 Linux에서는 이미 [자기 소스를 직접 빌드할 수 있었어요](https://github.com/jihoo-language/jihoo2/blob/6cb9f5da10a8fcb61139d606826c3254e73cae48/docs/internals/self-hosting.md). **그럼 컴파일러를 `.wasm` 파일로 만든 뒤, 그 파일에 자기 소스를 건네면 똑같은 파일이 나올까요?**

## 첫 번째 파일을 컴파일러로 쓰기

먼저 Linux용 jihoo2로 `compiler/main.jh`를 빌드해 `stage1.wasm`을 만들었어요. 그다음 Node.js에서 이 파일을 실행하고, 같은 소스를 같은 옵션으로 빌드하게 했어요.

```text
jihoo2 (Linux) + compiler/main.jh → stage1.wasm
stage1.wasm    + compiler/main.jh → stage2.wasm
```

WebAssembly 프로그램이 호스트에 파일 읽기나 쓰기 같은 일을 요청할 때 쓰는 인터페이스가 WASI예요. [저장소에 있는 실행 스크립트](https://github.com/jihoo-language/jihoo2/blob/6cb9f5da10a8fcb61139d606826c3254e73cae48/scripts/wasi.cjs)에 컴파일러 소스와 표준 라이브러리, 결과를 저장할 디렉터리를 지정해 줬어요.

[테스트](https://github.com/jihoo-language/jihoo2/blob/6cb9f5da10a8fcb61139d606826c3254e73cae48/tests/wasm_host.py)는 두 파일을 통째로 읽어 비교해요. 테스트 로그의 마지막 줄이 답을 알려 줘요.

```text
WASI stages are byte-identical
```

## WebAssembly에서 Linux 실행 파일 만들기

이번에는 컴파일러 소스 대신 한 줄짜리 프로그램을 넣었어요.

```text
fn main() { println("hello from WASI") }
```

Linux용 컴파일러와 WASI용 컴파일러로 각각 파일 세 개를 만들었어요. 하나는 WebAssembly 모듈이고, 나머지 둘은 x86_64와 aarch64에서 실행할 Linux 프로그램이에요. **같은 타깃끼리 짝지어 비교하니 세 쌍 모두 바이트 단위로 일치했어요.**

WASI Preview 1에서는 자식 프로세스를 띄울 수 없어서 외부 링커를 실행할 수 없어요. 이때 [jihoo2에 내장한 링커](https://github.com/jihoo-language/jihoo2/blob/6cb9f5da10a8fcb61139d606826c3254e73cae48/README.md#without-llvm)가 제 몫을 해요. `tinyasm`이 기계어를 만들면 이 링커가 Linux 실행 파일로 묶어 줘요. `--freestanding`을 주면 libc 없이 Linux 시스템 호출을 직접 쓰는 정적 실행 파일이 나와요.

[WebAssembly 모듈](https://github.com/jihoo-language/jihoo2/blob/6cb9f5da10a8fcb61139d606826c3254e73cae48/docs/language/webassembly.md)은 별도의 내장 백엔드가 직접 만들어요. 이 예제처럼 모듈 하나를 만들 때는 LLVM이나 WASI SDK도 필요 없어요.

자식 프로세스를 띄울 수 없다는 제약은 `jihoo run`에도 적용돼요. WASI 안에서는 `jihoo build`로 파일을 만들고, 실행은 밖에서 호스트가 맡아요.

## 직접 비교해 보기

이 글은 [v0.5.0](https://github.com/jihoo-language/jihoo2/releases/tag/v0.5.0) 이후인 [12월 12일 개발판](https://github.com/jihoo-language/jihoo2/tree/6cb9f5da10a8fcb61139d606826c3254e73cae48)을 기준으로 썼어요. Linux에 Graft, Python 3.11 이상, Node.js 24가 있다면 저장소 루트에서 두 명령으로 확인할 수 있어요.

```sh
graft task dev
python3 tests/wasm_host.py --compiler out/dev-jihoo --selfhost
```

`--selfhost`를 빼면 인사말을 출력하는 프로그램까지만 비교해요. 이 옵션을 붙이면 마지막에 `stage1.wasm`이 자기 소스를 다시 빌드해요.

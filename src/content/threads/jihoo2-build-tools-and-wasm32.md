---
title: "jihoo2 빌드에 필요한 도구를 줄이고 있어요"
pubDate: 2026-12-12
lang: ko
draft: false
---

요즘 [jihoo2](https://github.com/jihoo-language/jihoo2) 컴파일러가 외부 도구에 맡기던 일을 하나씩 직접 처리하도록 바꾸고 있어요.

기계어를 만드는 건 기본 백엔드인 `tinyasm`이 맡고, 그 결과를 실행 파일로 묶는 링커도 컴파일러 안에 넣었어요. 그래서 지금 개발 중인 버전으로는 일반적인 Linux 프로그램을 빌드할 때 LLVM이나 C 컴파일러, 외부 링커가 필요 없어요. [jihoo2 컴파일러 자체를 다시 빌드할 때](https://github.com/jihoo-language/jihoo2#without-llvm)도 마찬가지예요.

한편으로는 WebAssembly용 `wasm32` 타깃도 추가하고 있어요.

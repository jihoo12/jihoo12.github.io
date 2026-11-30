---
title: "ASL: 타입이 공간이라면, 함수는 무엇일까?"
description: "점 두 개를 맞바꾸는 함수가 왜 거부될까? 유한 위상공간을 타입으로 쓰는 ASL을 소개하고, 그 덕분에 프로그램이 알아챌 수 있는 것들을 살펴봅니다. 이어 붙이기의 실패, 구멍, 그리고 수는 같지만 모양이 다른 두 공간."
pubDate: 2026-11-21
updatedDate: 2026-11-30
translatedFrom: 2026-11-30
---

**[ASL(Alexandrov Section Lambda)](https://github.com/jihoo12/asl)**은 타입을 유한 위상공간으로, 함수를 그 공간 사이의 연속함수로 다루는 작은 순수 함수형 언어입니다. 말로만 들으면 추상적이니, 이 글에서는 몇 줄짜리 프로그램 네 개를 돌려 보고 인터프리터가 뭐라고 답하는지 보겠습니다. 아래 출력은 모두 커밋 [`b16c392`](https://github.com/jihoo12/asl/tree/b16c3926be0676d766c7867732b682399739f2fd)의 Rust 인터프리터에서 나온 것입니다.

## 점 두 개를 바꾸는 함수가 없는 이유

ASL의 기본 타입 `S`에는 `lo`와 `hi`라는 점이 있고, `lo < hi`라는 순서가 있습니다. ASL의 유한 공간은 순서가 있는 점들의 집합이고, 알렉산드로프 위상을 씁니다. 어떤 점을 포함하는 열린 집합은 그 점보다 위에 있는 점도 모두 포함합니다. 이 위상에서는 연속이라는 것이 순서를 보존한다는 것과 같습니다. 즉, `x ≤ y`라면 `f(x) ≤ f(y)`여야 합니다.

그래서 `S -> S` 함수는 세 가지뿐입니다. 항상 `lo`를 반환하거나, 항상 `hi`를 반환하거나, 입력을 그대로 반환하는 함수입니다. 두 점을 맞바꾸는 표를 적을 수는 있습니다.

```text
let swap = tab S -> S { lo => S.hi, hi => S.lo };
```

하지만 인터프리터는 이를 거부하고, 어떤 두 점의 관계가 깨졌는지 알려 줍니다.

```text
<stdin>:1:12: nonmonotone map: S.lo <= S.hi, but S.hi is not <= S.lo
```

대부분의 언어에서 타입은 값의 집합입니다. ASL에서는 값의 집합에 더해 **값들 사이의 관계**까지가 타입이고, 함수는 둘 다 지켜야 합니다.

## 조각마다 맞아도 전체에서는 틀릴 수 있다

함수를 작은 열린 조각마다 따로 정의하고, `sew`로 이어 붙일 수 있습니다. ASL에서 이 조각은 *별(star)* 입니다. `Star(X, p)`는 점 `p`와 그보다 위에 있는 점들로 이루어집니다. 아래 공간에는 `west`와 `east`가 있고, 둘 다 `seam` 아래에 있습니다.

```text
space Joint { west < seam, east < seam };
let w = tab Star(Joint, west) -> S { west => S.lo, seam => S.hi };
let e = \x : Star(Joint, east) => S.hi;
let lamp = sew Joint -> S { west => w, east => e };
show lamp(Joint.seam);   // S.hi
```

`sew`가 성공하려면 별들이 공간 전체를 덮어야 하고, 두 별이 겹치는 곳에서는 조각들이 같은 값을 내야 합니다. 여기서는 `seam`에서만 겹치고 둘 다 `S.hi`를 내므로, 두 조각을 모두 만족하는 연속함수가 정확히 하나 생깁니다.

재미있는 경우는 조각 하나하나는 멀쩡한데 이어 붙이기가 실패할 때입니다. [이중 덮개 예제](https://github.com/jihoo12/asl/blob/b16c3926be0676d766c7867732b682399739f2fd/examples/rejected/double-cover.asl)는 삼각형의 각 꼭짓점 별에서 두 겹 덮개의 "층"을 하나씩 고릅니다. 두 겹침에서 선택이 정해지고, 한 바퀴를 다 돌면 마지막 겹침에서 답이 어긋납니다.

```text
examples/rejected/double-cover.asl:23:62: overlap conflict at Circle.ca: chart 'a' gives Cover.ca1, chart 'c' gives Cover.ca0
```

다른 층에서 시작해도 두 답이 서로 바뀔 뿐입니다. 덮개가 고리를 따라 한 번 꼬여 있어서 어떤 선택도 통하지 않습니다. *부분에서 가능하다*와 *전체에서 가능하다*의 차이가 여기서는 줄과 칸 번호가 붙은 오류로 나타납니다.

## 구멍 세기

`betti`는 차원별 구멍의 개수인 베티 수를 계산합니다. [삼각형 예제](https://github.com/jihoo12/asl/blob/b16c3926be0676d766c7867732b682399739f2fd/examples/descent.asl)는 삼각형의 경계로 원을 만들고, 지역 함수 세 개를 이어 붙여 한 칸 회전시킨 뒤 몇 가지를 묻습니다.

```text
betti(Circle) = [1, 1]
betti(Circle * Circle) = [1, 2, 1]
homotopy = no
```

원은 한 덩어리이고 고리가 하나 있습니다. 원과 원의 곱인 토러스에는 독립적인 고리 두 개와 2차원 클래스 하나가 있습니다. 마지막 줄은 이 회전을 *유한한 함수 공간 안에서* 항등함수로 변형할 수 있는지 묻습니다. 그 공간에서는 한 단계마다 모든 출력이 같은 방향으로 움직여야 해서, 답은 '아니오'입니다.

## 수는 같아도 모양은 다르다

베티 수만으로는 공간을 구별할 수 없습니다. 실사영평면과, 원과 2차원 구면의 쐐기합은 둘 다 `[1, 1, 1]`입니다. 둘 다 1차에 0이 아닌 클래스가 정확히 하나씩 있습니다. ASL에는 이를 위한 타입이 있습니다. `H(X, k)`는 `X`의 mod 2 계수 `k`차 코호몰로지 클래스들의 공간입니다. 그러니 그 클래스를 받아 제곱하는 함수를 쓸 수 있습니다.

```text
let squareRP = \u : H(RP2, 1) => cup(u, u);
let squareWedge = \u : H(Wedge, 1) => cup(u, u);
show squareRP(gen[RP2, 1, 0]);       // H(RP2, 2){g0}
show squareWedge(gen[Wedge, 1, 0]);  // H(Wedge, 2){0}
```

사영평면에서는 제곱이 2차의 0이 아닌 클래스가 됩니다. 쐐기합에서는 0입니다. 1차 클래스가 원에서 왔는데, 원에는 2차에 아무것도 없기 때문입니다. 수는 같은데 곱셈이 다르니, 두 공간은 같은 공간이 아닙니다.

[같은 프로그램](https://github.com/jihoo12/asl/blob/b16c3926be0676d766c7867732b682399739f2fd/examples/projective-plane.asl)은 한 걸음 더 나아갑니다. 두 공간을 현수하면 모든 컵곱이 0이 되어 제곱으로는 더 이상 구별할 수 없습니다. 그래도 스틴로드 제곱 `Sq¹`으로는 구별할 수 있습니다. 사영평면을 백만 번 현수한 공간에도 `Sq¹`을 적용해서, 그렇게 큰 공간을 직접 만들지 않고 1,000,002차의 0이 아닌 클래스를 얻습니다.

## 그 뒤로 달라진 것

이 글을 처음 쓸 때 인터프리터가 할 수 있던 것은 앞의 세 절까지였습니다. 그 뒤로 ASL은 그보다 훨씬 커졌습니다. 지금 [README](https://github.com/jihoo12/asl#readme)에는 Massey 곱, Adams E₂ 페이지, 대수적 May 스펙트럴 시퀀스 등이 들어 있습니다. 예를 하나 들면, 위수 4와 4,096인 순환군의 분류공간은 mod 2 코호몰로지 환이 서로 동형입니다. 하지만 ASL은 1차 생성원을 몇 개 써야 0이 아닌 Massey 곱이 나오는지로 둘을 구별합니다.

그 부분은 한 단락으로 다룰 내용이 아닙니다. 이 글에서 보여주고 싶었던 것은 출발점입니다. 타입에 순서가 붙으면, 평범한 함수만으로도 꼬임이나 구멍, 환의 모양 같은 것을 알아챌 수 있습니다.

## 직접 해보기

저장소를 받은 뒤, Nix로 실행할 수 있습니다.

```sh
nix run path:. -- examples/descent.asl
nix run path:. -- examples/projective-plane.asl
```

Cargo로도 됩니다. 표준 입력으로 한 줄짜리 프로그램을 넘길 수도 있습니다.

```sh
cargo run --offline -- examples/projective-plane.asl
printf '%s\n' 'show (\x : S => x)(S.hi);' | cargo run --quiet --offline -- -
```

인터프리터는 Rust 표준 라이브러리만 씁니다. 계산은 유한하지만 점이 늘수록 공간 사이의 함수 수가 빠르게 커지므로, 예제는 작게 유지합니다.

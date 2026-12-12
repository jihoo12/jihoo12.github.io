---
title: "I let my number-crunching agents loose on an island"
lang: en
---

[ollama-swarm-test](https://github.com/jihoo12/ollama-swarm-test) started with three Qwen3 0.6B workers splitting up an addition problem. They got 8, 11, and 13, and a final agent added them up to 32. I added a mode where I could ask my own questions, then tried voting. Eventually I got more curious about what the agents would do in a shared space without a known answer.

On the first island, a storm arrived after ten turns. In the first run, 23 out of 30 choices were invalid. The model sometimes copied the whole menu entry instead of returning a number, or returned the wood cost, `-2`. Putting each turn's legal choices into a JSON schema brought invalid choices down to zero. Nobody survived anyway. The agents spent 16 of their 30 actions giving food away and reached only 8 of the 14 shelter points they needed. Fixing the response format let me distinguish actions that never ran from legal choices that didn't help enough.

Removing the storm brought out different loops. The first sandbox agents copied the menu description onto their signs. After moving to Three.js, I had the three residents take turns calling one local Ollama model, each with their own observations and memory. In that version, Qwen3 4B spent all 34 completed actions in one run moving. In a separate run where it had to pick an action category first, it kept choosing exploration. When I tried Gemma 3 4B with the full action list, 26 of 30 completed actions were still moves, but Mugi actually built two signs and Sora built two benches. I changed both the model and how choices were presented, so those runs don't tell me which made the difference.

Lately Sora has looked like she wants to build a big campfire. The logs do show her inviting Nori to talk and building benches earlier. The campfire is still something I'm watching for. What I want to see next is whether the plan lasts long enough for her to gather materials and build it.

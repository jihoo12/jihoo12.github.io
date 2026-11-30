---
title: "From NixOS to Linux Mint + Graft: What I’m Changing and What I’m Keeping"
description: "Moving to Linux Mint and ext4, and bringing what I learned about reproducible development environments into Graft."
pubDate: 2026-11-30
---

For my next setup, I’m going with **Linux Mint on ext4**. For each project’s development environment, I’m going to try [Graft](https://github.com/graft-os/graft), the package manager I’m building.

What I liked about NixOS was having my configuration in code. I could come back later and see what I’d changed, or start from the same configuration on a new machine. I want to keep that habit. This time, though, I’m focusing on a smaller question: when I reopen a project, how quickly can I get the tools I need?

**I’ve settled on ext4 for the filesystem.** Btrfs snapshots are tempting, but this time I want to spend less time setting up the filesystem. I’ll use Timeshift in RSYNC mode for system restore points and back up my working files separately.

**I’ll try Graft for development environments first.** APT will handle Mint’s system updates, and I’ll use Graft to put together the tools each project needs. What I’m most looking forward to is using packages that distributions already build while recording the exact versions in `graft.lock`. Using Graft day to day should turn up rough edges that the README examples don’t reveal. Those are the things I’d like to fix first.

I’m keeping my old NixOS configurations. They’re a record of the problems I ran into and how I solved them. Nixchan is staying, too. She already has her [new hoodie](/ko/comics/nixchan-graft-hoodie/). Now it’s my setup’s turn to move.

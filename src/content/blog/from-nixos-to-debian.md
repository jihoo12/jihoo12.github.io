---
title: "Six Months on NixOS, Then Debian"
description: "After six months on NixOS, I tried Linux Mint, ran into display and input method problems, and installed Debian with KDE Plasma."
pubDate: 2026-11-30
heroImage: "../../assets/nixchan/nixchan-debian-plasma.png"
draft: true
---

I finished installing Linux Mint, rebooted, and got no picture. The first time I booted the install USB, I hadn’t gotten a graphical desktop either. Compatibility mode had gotten me far enough to run the installer, so I thought I was past that problem. Instead, I was looking at a black screen again. In the end I installed Debian and went with KDE Plasma.

## After six months on NixOS

I used NixOS for about six months. My favorite part was keeping configuration in code. I could come back later and read what I’d changed, and I could leave a file in each project that said what tools it needed.

Over time, though, I got tired of working with Nix. I still liked the habit of writing down my setup, but I wanted to spend less energy getting my work environment ready. I decided to try Linux Mint for my everyday work.

## Getting past the first hurdle in compatibility mode

When I booted the Mint live ISO normally, the graphical desktop never appeared. I selected compatibility mode from the boot menu, got a desktop, and finished the installation that way.

On the installed system, the next thing I wanted to set up was the input method. I clicked Install in the settings, but it didn’t install. I tried rebooting, only to get no picture from the installed system either. That’s where I decided to stop trying Mint. I didn’t find out why the input method wouldn’t install or whether the two display problems had the same cause. What I did learn was that getting the installer onscreen in compatibility mode didn’t tell me whether the installed system would be usable day to day.

## What stays with Debian and what goes into Graft

I installed **Debian with KDE Plasma** next. That’s as far as the switch has gone: Debian is installed, and managing my development environments with Graft is still something I have to try.

I plan to leave Debian’s system packages and updates to APT, then use [Graft](https://github.com/graft-os/graft), the package manager I’m building, to put together each project’s development tools. One habit I picked up from using NixOS was not relying on my memory for which tools a project needs when I come back to it. I’d like to keep that habit on a different operating system.

I’m going to use this journal as the first test. I want to put the Node and npm the site needs in a dev shell, install the dependencies in a fresh checkout, and build the site. Just getting a shell prompt isn’t enough. If I can rebuild the site this post lives on without my old Nix configuration, I’ll have brought over something I actually wanted to keep.

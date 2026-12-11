---
title: "Ubuntu on ASUS Zenbook UZ303LN"
lang: en
originallyPublished:
  site: "skagedal"
  url: "https://skagedal.wordpress.com/2015/05/01/ubuntu-on-asus-zenbook-uz303ln/"
---

I have a new laptop, an ASUS Zenbook UX303LN. Here I’ll document the steps I’ve taken to configure my operating system of choice.

## Installing Ubuntu

- [Download](http://www.ubuntu.com/download/desktop) Ubuntu Desktop 15.04, 64-bit version.
- I used [Rufus](https://rufus.akeo.ie/) on Windows to create a bootable USB stick from the ISO file, it worked nicely.
- To boot from the USB stick, I had to enter BIOS (press F2 while the ASUS logo is showing) and change boot order – see [this answer on Super User](http://superuser.com/a/512108/213956).

Everything went smoothly (and *so* quickly!) with the installation, except that I almost couldn’t see what was happening due to Ubuntu not recognizing the high DPI.

## High DPI issues

- Follow [these instructions](http://askubuntu.com/a/472266) to configure Unity and some common programs for high DPI.

Ubuntu Gnome might be a better choice for HiDPI-support.

## Touch pad

- As of today, you’ll need to install a driver from a PPA to support things like double-finger scrolling. Follow [these instructions](http://ubuntuforums.org/showthread.php?t=2253069&page=10&p=13276069#post13276069).

## Touch screen

This actually worked out of the box on a system level. I didn’t think it did at first, after attempting some “obvious” things like scrolling in Firefox/Chromium, but then suddenly, when wiping a hair from the screen, I was selecting text in Emacs!

- To enable touch scrolling in Chromium, start it with `chromium-browser --touch-events=enabled` once.

*(To be continued?)*

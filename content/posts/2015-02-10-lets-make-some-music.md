---
title: "Let’s make some music!"
tags: ["linux", "music"]
lang: en
originallyPublished:
  site: "skagedal"
  url: "https://skagedal.wordpress.com/2015/02/10/lets-make-some-music/"
---

I’ve started playing around with [Ardour 3](http://ardour.org/), the very impressive free software Digital Audio Workstation. I thought I’d document my adventures a little bit.

My system is Ubuntu GNOME 14.10, with vanilla kernel. I hope to switch to a low-latency kernel soon, if I’m not mistaken it should be possible to install the one that comes with Ubuntu Studio rather easily. For now, the only modification I’ve done to the system is to add my user to the “audio” group in order to get real-time capabilities, as described [in the Ardour manual](http://manual.ardour.org/setting-up-your-system/platform-specifics/ubuntu-linux/).

First version I’ve tried is 3.5.380~dfsg-3, the one that comes packaged with Ubuntu 14.10. Seems to work fine mostly, but there is one irritating bug: it keeps complaining upon loading sessions that it can’t find certain MIDI files of regions that I’ve deleted, and on one occasion it lost a sequence that I had composed. It seems that there has been some relevant bugfixes, so I thought I’d try the latest verison.

Getting the build dependencies installed was done using the commands:

`$ sudo apt-get install libjack-jackd2-dev\
$ sudo apt-get build-dep ardour3\`

I had to install libjack-jackd-dev manually because the “build-dep” got confused over something otherwise. After this, my downloaded Ardour 3.5.403 [built](http://ardour.org/building_linux.html) without problems with `waf configure; waf`.

However, I’m having weird crashes with this version. I’m guessing the build wasn’t so problem-free after all, possibly having something to do with Ardour’s rather [complicated dependencies](http://ardour.org/current_dependencies.html)? Or something bad with the build. So I’m thinking my next step will be to try the binary distribution on ardour.org.

*Update 2015-02-19:* So I did, and indeed the binary distribution of 3.5.403 was much more stable, none of the “random” crashes. But still some bad bugs, it crashes when I try to import a MIDI file, and other MIDI-related weird behavior. It seems the MIDI import bug [has been fixed](http://tracker.ardour.org/view.php?id=6015). So now I’m going for the git version. It’s more fun anyway when you can contribute useful bug reports and possibly, maybe even patches. Two more packages had to be installed, `libtag1-dev librubberband-dev` and now I’m buildilng.

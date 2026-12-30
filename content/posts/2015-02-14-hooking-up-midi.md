---
title: "Hooking up MIDI"
tags: ["linux", "music"]
lang: en
originallyPublished:
  site: "skagedal"
  url: "https://skagedal.wordpress.com/2015/02/14/hooking-up-midi/"
---

Continuing [my adventures in making music on a Linux system](/posts/2015-02-10-lets-make-some-music), I ordered an [USB MIDI cable](http://www.cableworld.se/adaptrar/audio-adapter/usb-midi-kabel-2-meter.asp) to hook up my good old [Roland D20](http://www.vintagesynth.com/roland/d20.php) to the computer as a MIDI input device, and got it in the mail today. So how do I set things up so that a press on the keyboard makes sound from the software synthesizer in Ardour? Things have to work at the following levels:

1. Hardware level: The cables plugged in correctly.
2. Drivers level: The Linux sound driver architecture, ALSA, recognizing the USB device and getting some MIDI events.
3. Middleware level: The MIDI signal operating in the JACK audio server.
4. Software level: Ardour getting the MIDI from JACK.
5. Plugin level: Ardour routing the MIDI to the plugin.

Even the first level had me a bit confused for a bit. The cable labeled “IN” should be put in port labeled “OUT” on the synth, right? But the instructions on the packaging claimed otherwise. Turned out they were wrong though, and right was right.

To make sure things were working at the drivers level, I found some programs, [KMidimon](http://kmidimon.sourceforge.net/) and [GMIDImonitor](http://home.gna.org/gmidimonitor/), that help with just seeing that MIDI data is arriving to ALSA. Both of these were packaged for Ubuntu. I got no action in GMIDImonitor and could not find any way of configuring it in the UI, Kmidimon seems a more developed piece of software. Here, I clicked “connect all devices”, and presto, a whole bunch of MIDI Clock events sent by the synth appeared. These could easily be filtered out, and I could then see the Note on events sent when pressing a key on the keyboard. Nice. The cable works.

Getting to level 3 wass more complicated than I would really like it to be. As the [Ardour manual explains](http://manual.ardour.org/setting-up-your-system/setting-up-midi/midi-on-linux/), you have to apply some special magic to get the MIDI from ALSA to JACK. Different magic depending on which version of JACK you’re running, and this was not made less confusing by the fact that JACK servers with a major verison number of 0 are referred to as “JACK 1” and servers with a major version number of 1 are referred to as “JACK 2”. Turns out I was running “JACK 2” and therefore had to use a special bridging software, [a2jmidid](http://home.gna.org/a2jmidid/). Now, instead of letting Ardour start JACK, as I have been doing up to now, I need to first start JACK with Qjackctl, then run a2jmidid, then run Ardour. The instructions mention how to configure Qjackctl to automatically run a2jmidid after starting JACK, but that didn’t work for me, caused a freeze, I had to kill Qjackctl and it seemed to leave the system in a bad state.

But when everything is set up correctly, it works! I can easily hook up the keyboard to the right track in Ardour using the input connector thing. Nice!

After decreasing JACK’s buffer size in Qjackctl (256 works fine), playing around with the software synths is a lot of fun. I guess I should use that low-latency kernel.

*Update:* Ah, googled the qjackctl/a2jmidid problem and [it](https://community.ardour.org/node/7267) [seems](http://www.rncbc.org/drupal/node/212) there needs to be a trailing ampersand to the command line. Indeed, that works. The Ardour manual should be fixed.

*Update 2015-02-19:* Submitted a [pull request](https://github.com/Ardour/manual/pull/14) for the Ardour manual, and a [bug report](http://tracker.ardour.org/view.php?id=6167) since I couldn’t build the manual with jekyll (after working around [buggy Ubuntu package](https://bugs.launchpad.net/ubuntu/+source/jekyll/+bug/1422020)).

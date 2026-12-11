---
title: "Liferea: First impressions"
lang: en
originallyPublished:
  site: "skagedal"
  url: "https://skagedal.wordpress.com/2013/04/24/liferea-first-impressions/"
---

Like many others, I’m on the lookout for a good Google Reader replacement, now that it’s closing down. Mostly I’ve been looking at the various web based alternatives, but I haven’t been quite happy with what I’ve found. Also, I’d love to take this opportunity to move from proprietary, closed-source “cloud” services to something where the control is more in my hands. If I still want a web based solution, the best answer is probably to set up [Tiny Tiny RSS](http://tt-rss.org/) on a server. But I was thinking I should also check out the available desktop solutions; after all I no longer commute and mostly read blogs back home at the computer anyway.

So I’ve tried [Liferea](http://lzone.de/liferea/), which seems to be the top notch RSS reader based on the GNOME stack of libraries.

Here are some random notes on my first impressions.

- Installation is obviously not a problem since I’m running Ubuntu and Liferea is packaged.
- When Liferea is first started, it has a selection of feeds pre-loaded. Apparently I’m supposed to be interested in Slashdot, Ars Technica and a couple of other things. I guess it might be a good idea to give a few suggestions for the user who has never seen an RSS feed before, but for many users this will just be annoying. Maybe it would be better to present the new user with a start screen with a few options: 1. No Feeds, 2. Example Feeds, 3. Import Feeds? Anyway, it’s rather easy to just right click the Example Feeds and delete it.
- Importing feeds was nice and easy. It chugged through my Google Reader opml (141 subscriptions) rather quickly. One nitpick: The “Import Feed List” dialog did by default only look for files named ‘\*.opml’. The file exported by Google Takeout has an .xml ending, so you’ll have to change the filter so it looks at all files. ([patch submitted](https://sourceforge.net/p/liferea/patches/219/))
- Now, I have 1839 unread items, including some from 20051. There does not seem to be a way to mark the messages I’ve already read in Google Reader as read – in fact, this information is not exported in the Google Takeout bundle (which otherwise is nice, since it contains my shared, starred, annotated, “liked” items as JSON files), So, I have to find a simple way to mark all these old messages as read. I can simply sort the “Unread” folder by date and, I thought, select the first one, go forward to april 2013 or whenever I want to start reading and shift-click to select… no, that didn’t work. How to do this? Seems like shift-click *should* work.
- Now, I’m discovering that you can connect your Liferea to Google Reader directly, which then syncs your read messages – bingo! But this of course will stop working when Google Reader stops working. but it is promised [things should keep working locally](http://lzone.de/Google+Reader+Shutting+Down).
- Now, I’ll just try to feel at home with the user interface and keyboard shortcuts…
- To be continued, but so far seems nice!

1 You might say “now would be a good time to unsubscribe from blogs that still has entries from 2005 among their latest 20-or-so posts”. But I’d rather keep it – if this person suddenly decides to blog, I want it to show up in my RSS reader!

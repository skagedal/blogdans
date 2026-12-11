---
title: "Wikimedia RSS feeds"
lang: en
originallyPublished:
  site: "skagedal"
  url: "https://skagedal.wordpress.com/2012/10/18/wikimedia-rss-feeds/"
---

[Since 2006](http://en.wikipedia.org/w/index.php?title=User:Skagedal/Fafafa&oldid=46601967), I’ve been running a [script](http://en.wikipedia.org/wiki/User:Skagedal/Fafafa) that generates an RSS feed of the daily Featured Articles from Wikipedia. I also added support (separate feeds) for Picture of the Day, Selected Anniversaries and Wikiquote’s Quote of the Day. [In 2008](http://en.wikipedia.org/w/index.php?title=User:Skagedal/Fafafa&diff=prev&oldid=256936026), this generated too much server traffic for [helgo.net](http://helgo.net/) to handle, so I got an account on the [Wikimedia Toolserver](http://toolserver.org/) to host the feeds. They’ve been mostly doing fine, only requiring modification a couple of times when formatting has changed on Wikipedia (although there could be improvements), but a few times maintenance has been required because things have changed on the Toolserver. It’s sort of annoying because I don’t really read the feeds myself anymore, and I rarely see any sign of anyone else using them, so the incentive for me to do this work is low. Now I heard the future of the Toolserver might be in question, and also the script stopped working again because of some changes in how the job schedulling works, so I grew tired, stopped the script and replaced the RSS with a message:

> This feed is now closed. I don’t have time to do maintainance, and now apparently the toolserver, where the feeds are hosted, is going away\*. Unsure if anyone even use these feeds any more? Feel free to drop me a line at skagedal at gmail dot com. Sorry for any inconvenience! Kind regards, Simon

And *now* y’all are e-mailing! Thank you for many kind words! 🙂 Some of you also had some ideas. Anyway, instead of replying everyone, I thought I’d put up a note here so that we can work out a replacment. There [is another version](http://www.marco.org/2009/05/10/rss-feed-for-wikipedias-daily-featured-articles) being hosted by [Marco Arment](http://www.marco.org/about), which might also have some benifits, but it’s only for the Featured Articles.

My code is hosted [at Github](https://github.com/skagedal/fafafa), licensed under GNU GPL (might change this to MIT). Feel free to work on it and/or host it somewhere else or help me out with access to a server that has Python, good bandwidth and a nice administrator. (I have some other places I could possibly host it, but it requires some work and I don’t really have time.)

Best regards!

\* I might have misunderstood this about the Toolserver by the way, haven’t really followed the discussions very closely.

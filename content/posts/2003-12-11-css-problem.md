---
title: "CSS-problem"
lang: sv
originallyPublished:
  site: "Simons blogg"
  url: "http://helgo.net/simon/weblog/pivot/entry.php?id=61"
---

Helt lätt är det ju inte att fippla till det precis som man vill ha det, samtidigt som man vill behålla html som är vettig. Så det ser fint ut i gamla läsare också. Ett exempel. Huvudet till varje sån här blogginläggsruta skulle jag vilja var gjort som typ:

```
<h2 class="title">Värsta stylesheetkillen</h2>
<h3 class="date">2003-12-10, 04:30</h3>
```

Men då blir det alltid ett fånigt avstånd mellan! Typ:

## Värsta stylesheetkillen

### 2003-12-10, 04:30

Hur får man bort det då? Frågar han rakt ut i tomma intet. Hmm.

Just nu använder jag i stället `<div>`-taggen, och ingen gammal `<h2>`. Men då förlorar man ju lite av det där med fin-i-gamla-läsare.

Dessutom vill jag ju ha sådär så att datumet ligger där till höger. Det har jag löst genom att sätta attributet `float` till `right`. Men då måste datumet ligga före överskriften. Och det verkar inte funka att få `h2`-ar att flyta!

Vad missar jag? Kan man liksom få en `<h2>` att bete sig precis som en `<div>`?

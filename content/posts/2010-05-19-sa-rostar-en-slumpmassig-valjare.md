---
title: "Så röstar en slumpmässig väljare"
tags: ["kompass", "politix", "python"]
lang: sv
originallyPublished:
  site: "Tjohej tjohej"
  url: "https://tjohejtjohej.blogspot.com/2010/05/sa-rostar-en-slumpmassig-valjare.html"
---

[SvD](http://blogg.svd.se/svdse?id=19355):s [politiska kompass](http://www.svd.se/nyheter/politik/valet2010/Valkompassen/) har varit dagens meme på Twitter. Det verkar vara samma som för någon vecka sedan publicerades av [Läkartidningen](http://www.lakartidningen.se/valkompassen/). Folk har noterat att de har fått märkligt höga poäng på SD - trots att de skattat "sympatiserar helt" på påståendet "Invandringen berikar Sverige", och även angett detta område som ett av de tre viktigaste. Det verkar också stört omöjligt att få höga poäng på Piratpartiet - inte ens dess partiledare [Rick Falckving](http://blogg.tianmi.info/2010/05/19/forljugen-valkompass/#comment-6765)e lyckas med att få (pp) att komma något annat än sist! Många borgerliga väljare verkade få Folkpartiet i topp; själv fick jag Vänsterpartiet, vilket väl inte känns helt åt skogen, även om det är mycket mer sannolikt att jag röstar på Miljöpartiet.

Så jag fick för mig att göra ett litet test: Om man ger slumpmässig indata till den politiska kompassen, vad får man för svar?

[Tydligen](http://blogg.tianmi.info/2010/05/19/forljugen-valkompass/#comment-6767) så får man inte kryssa i mer än ett visst antal "vet ej". Jag valde därför att bara slumpa mellan alternativen "Sympatiserar helt", "Sympatiserar", "Emot", "Helt emot". Och sedan slumpvis välja tre områden som är viktiga.

Fyrtio körningar har jag orkat med att köra, och tycker mig notera en konvergens mot ett resultat. Så här ser den slumpmässiga väljarens partisympatier ut:

![](/images/archive/tjohej-tjohej/slumpmassigaresultat.png)

Vänsterpartibiaset är markant, en stor majoritet av testkörningarna vanns av (v). Orkar inte räkna nu, vill sova.

Vad betyder då dessa resultat? Vet inte riktigt. Är min metodik sund? Visar detta på något reellt överhuvudtaget? Har jag gjort tillräckligt många mätningar? Någon statsvetenskaplig utbildning har jag inte, dock viss statistisk kompetens, men jag är extremt trött och vill publicera detta då jag inte orkar lägga någon mer tid på det, men jag tar hemskt gärna emot alla sorters kommentarer. Kontrollera gärna eller bygg vidare på min data, eller gör något annat som är roligare.

- [Politikerkompassens resultat](http://helgo.net/simon/random/kompass/resultat.ods) (OpenOffice calc)
- [Slumpvalsgenererarprogram](http://helgo.net/simon/random/kompass/svd_valkompass.py) (Python)
- [Output från ovan](http://helgo.net/simon/random/kompass/svd_valkompass_output.txt) (alltså, det slumpmässiga input jag matade in i politikerkompassen)

# KONCEPT – Luften

**Mål (en sak):** eleven ska kunna vad luft består av och varför syret i luften spelar roll vid förbränning, rost och fotosyntes.

**Målgrupp:** kemi åk 4–6 (10–12 år, läskunniga).

**Kärnmekanik (touch först):** en scen ritas i koden (luftens cirkeldiagram, ett ljus under glas med en rostig spik, ett träd med lungor) och eleven trycker på ett av tre stora svarskort. Ett tryck = ett svar, inget drag, inget scroll.

**5-minuterssession:** 3 nivåer × 5 uppgifter = 15 frågor, 15 stjärnor.

**Belöning barnet kan berätta om:** "Jag vet att luft är 78 delar kväve och 21 delar syre, och att ljuset slocknar när syret tar slut."

**Vad barnet lär:** luftens sammansättning (kväve, syre, argon, koldioxid), syrets roll vid förbränning och rost, fotosyntesen som ger syre tillbaka.

**Lgr22:** KE.4-6.1.4 "Luftens egenskaper och sammansättning." (ordagrant).

**Varför det funkar på iPad:** allt ryms på en skärm, tre kort med minst 76 px höjd, frågan skrivs OCH läses upp (förinspelad mp3, ingen talsyntes), fel kostar ingen stjärna och rätt svar pulserar efter två försök.

## Testplan (mätbara krav)

1. Spelbar med bara fingrar: hela rundan 15/15 via `Input.dispatchTouchEvent` på driftsatt URL.
2. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i 1024×768, 768×1024, 390×844, 1440×900.
3. Svensk text i barnets nivå: korta frågor, förklaring efter varje svar, inga engelska ord.
4. Återkoppling + nytt försök: fel 1 ger ledtråd utan stjärnförlust, fel 2 visar rätt svar med puls.
5. Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter om barn.
6. Korrekt fakta: 78 % kväve, 21 % syre, ~1 % argon/övrigt; förbränning ger koldioxid + vatten; rost kräver syre och vatten; fotosyntes tar koldioxid och ger syre. `verify.cjs` mot handskrivet facit.
7. Ljud: 54 mp3 (Malin, ElevenLabs), `grep -c speechSynthesis` = 0.
8. Kottens hörn tomt i start, spel och slut, tre storlekar.

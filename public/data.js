/* Luften – data och ALL text appen säger, inklusive ihopsatta meningar.
   generate.py läser filen med node och plockar ut exakt samma strängar som appen
   talar, så varje mening får en mp3-fil. Lgr22 KE.4-6.1.4. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'Luften vi andas',
      scen: 'blandning',
      intro: 'Nivå 1. Luften vi andas. Vad finns i luften?',
      fel1: 'Inte riktigt. Titta på cirkeln: den största biten är en gas som nästan alla andra gaser gömmer sig i.',
      uppgifter: [
        { q: 'Vilken gas finns det mest av i luften?', svar: ['Kväve', 'Syre', 'Koldioxid'], ratt: 0,
          bra: 'Rätt! Ungefär 78 av 100 delar luft är kväve. Det är den vanligaste gasen i luften omkring oss.',
          fel2: 'Kväve är den vanligaste gasen: ungefär 78 av 100 delar. Syre är bara ungefär 21 delar.' },
        { q: 'Hur stor del av luften är syre?', svar: ['Ungefär 21 av 100 delar', 'Ungefär 78 av 100 delar', 'Ungefär 1 av 100 delar'], ratt: 0,
          bra: 'Rätt! Ungefär 21 av 100 delar av luften är syre. Det är syret vi andas in och använder i kroppen.',
          fel2: 'Syre är ungefär 21 av 100 delar. Den stora delen, 78 delar, är kväve.' },
        { q: 'Vilken gas behöver kroppen för att få energi?', svar: ['Syre', 'Kväve', 'Helium'], ratt: 0,
          bra: 'Rätt! Kroppen använder syre när maten omvandlas till energi. Därför måste vi andas hela tiden.',
          fel2: 'Kroppen behöver syre. Kväve andas vi in också, men kroppen använder det inte.' },
        { q: 'Vilken gas andas vi ut extra mycket av?', svar: ['Koldioxid', 'Kväve', 'Vätgas'], ratt: 0,
          bra: 'Rätt! När kroppen använder syre bildas koldioxid, som vi andas ut. Det är därför luften i ett litet rum blir sämre.',
          fel2: 'Vi andas ut koldioxid. Den bildas när kroppen använder syre för att få energi.' },
        { q: 'Vad består resten av luften av, när kväve och syre är räknade?', svar: ['Argon och små mängder andra gaser', 'Bara syre', 'Bara vatten'], ratt: 0,
          bra: 'Rätt! Den sista delen, ungefär 1 av 100, är mest argon och lite koldioxid och andra gaser.',
          fel2: 'Resten är argon och små mängder av andra gaser, till exempel koldioxid.' }
      ]
    },
    {
      namn: 'Eld och luft',
      scen: 'laga',
      intro: 'Nivå 2. Eld och luft. Vad händer när något brinner eller rostar?',
      fel1: 'Inte riktigt. Tänk på vad ett ljus behöver för att brinna, och vad som händer med en gammal cykel.',
      uppgifter: [
        { q: 'Vad behöver ett ljus för att brinna?', svar: ['Syre', 'Kväve', 'Koldioxid'], ratt: 0,
          bra: 'Rätt! Eld behöver syre. Därför slocknar ljuset när syret under glaset tar slut.',
          fel2: 'Eld behöver syre. Kväve och koldioxid släcker lågan i stället.' },
        { q: 'Vad händer med ett brinnande ljus som ställs under ett glas?', svar: ['Det slocknar när syret tar slut', 'Det brinner starkare och starkare', 'Det brinner för alltid'], ratt: 0,
          bra: 'Rätt! Lågan använder syret i glaset, och när syret är slut slocknar den. Vattnet stiger en bit upp i glaset.',
          fel2: 'Ljuset slocknar när syret under glaset är förbrukat. Det finns bara en begränsad mängd luft där inne.' },
        { q: 'Vad bildas när ett ljus brinner?', svar: ['Koldioxid och vattenånga', 'Bara syre', 'Kväve och helium'], ratt: 0,
          bra: 'Rätt! Vaxet reagerar med syre och bildar koldioxid och vattenånga. Båda försvinner ut i luften.',
          fel2: 'Det bildas koldioxid och vattenånga. Vaxet och syret har reagerat och blivit nya ämnen.' },
        { q: 'Varför rostar en cykel som står ute?', svar: ['Järnet reagerar med syre och vatten', 'Järnet reagerar med kväve', 'Järnet smälter av solen'], ratt: 0,
          bra: 'Rätt! Järnet reagerar med både syre och vatten och bildar rost. Därför rostar cyklar mest i regn och fukt.',
          fel2: 'Rost bildas när järn möter syre och vatten samtidigt. Kväve gör ingen rost.' },
        { q: 'Varför slocknar en brasa när man lägger en blöt filt över den?', svar: ['Syret kommer inte fram', 'Filtens vatten brinner upp', 'Det blir för kallt i luften'], ratt: 0,
          bra: 'Rätt! Filten stänger ute syret, och då kan elden inte fortsätta. Samma sak händer när man kväver en eld med sand.',
          fel2: 'Elden får inget syre när filten ligger över. Utan syre slocknar den.' }
      ]
    },
    {
      namn: 'Luft i naturen',
      scen: 'lungan',
      intro: 'Nivå 3. Luft i naturen. Hur håller växterna luften i balans?',
      fel1: 'Inte riktigt. Tänk på vad ett träd gör med luften en solig dag, och vad som händer när mycket brinner.',
      uppgifter: [
        { q: 'Vad tar en växt upp från luften när den gör socker med hjälp av solljus?', svar: ['Koldioxid', 'Syre', 'Kväve'], ratt: 0,
          bra: 'Rätt! Växten tar upp koldioxid genom bladen och använder den tillsammans med vatten och solljus.',
          fel2: 'Växten tar upp koldioxid. Syre och kväve används inte i fotosyntesen.' },
        { q: 'Vad ger växten tillbaka till luften?', svar: ['Syre', 'Koldioxid', 'Argon'], ratt: 0,
          bra: 'Rätt! När växten gör socker bildas syre som den släpper ut. Det är syret vi andas.',
          fel2: 'Växten släpper ut syre. Koldioxiden tar den upp i stället.' },
        { q: 'Varför sägs skogen vara viktig för luften?', svar: ['Träden bildar syre och tar upp koldioxid', 'Träden bildar kväve', 'Träden tar upp allt syre'], ratt: 0,
          bra: 'Rätt! Träden tar upp koldioxid och bildar syre. Samtidigt binder de kolet i stammen under lång tid.',
          fel2: 'Träden tar upp koldioxid och bildar syre. De tar inte upp syre hela dagen – det gör de mest på natten.' },
        { q: 'Vad händer med syret när bensin brinner i en bilmotor?', svar: ['Syret används och det bildas koldioxid', 'Syret blir fler', 'Syret förvandlas till kväve'], ratt: 0,
          bra: 'Rätt! Bensin reagerar med syre och bildar koldioxid och vattenånga. Därför blir luften sämre där många bilar kör.',
          fel2: 'Syret används när bensinen brinner, och det bildas koldioxid. Syre blir inte fler av förbränning.' },
        { q: 'Vad är luft?', svar: ['En blandning av flera gaser', 'Ett enda grundämne', 'En vätska som vi inte ser'], ratt: 0,
          bra: 'Rätt! Luft är en blandning av kväve, syre, argon och små mängder andra gaser. Därför är luft inte ett grundämne.',
          fel2: 'Luft är en blandning av flera gaser: mest kväve och syre, plus lite argon och koldioxid.' }
      ]
    }
  ];

  var FRASER = {
    start: 'Luften. Läs frågan och tryck på svaret som stämmer. Du får en ledtråd om du väljer fel.',
    klarniva: 'Snyggt! Nu går vi vidare till nästa nivå.',
    klar: 'Alla nivåer är klara! Nu vet du vad luften består av.'
  };

  G.LF = { nivaer: nivaer, FRASER: FRASER, ANTAL: 15 };
})();

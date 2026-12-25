/**
 * ZENTRALE DATENDATEI FÜR DEN LEBENSLAUF VON ALIAKSANDR SAFRONENKA
 * ----------------------------------------------------------------
 * Zukünftige Erweiterung (z. B. bis zur Bewerbung an der ETH Zürich):
 * - Neue Wettbewerbe einfach als neues Objekt in `ACHIEVEMENTS` einfügen.
 * - Neue Halbjahresnoten einfach in `GRADE_PROGRESSION` ergänzen (z. B. { term: '10.1', gpa: 1.1 }).
 * - Neue Softwareprojekte einfach in `PROJECTS` ergänzen.
 * Alle Zähler, Filter, Zeitleisten, Grafiken und Detailansichten aktualisieren sich automatisch.
 */

export const PROFILE = {
  name: 'Aliaksandr Safronenka',
  role: 'Schüler der 10. Klasse · MINT-Spezialgymnasium Berlin',
  subtitle: 'Akademisches Dossier · Mathematik, Informatik, Schach, Quant-Trading & Softwareentwicklung',
  school: 'Heinrich-Hertz-Gymnasium, Berlin',
  birthDate: '25.02.2010',
  birthPlace: 'Gomel, Belarus',
  location: 'Schmohlstraße 2, Berlin',
  phone: '+49 1525 9608282',
  email: 'kronberg.personal@gmail.com',
  github: 'https://github.com/kronberg-a',
  githubHandle: 'github.com/kronberg-a',
  statement:
    'Systematische Spitzenleistung an der Schnittstelle von Mathematik, analytischem Wettkampfschach, Quantitative Trading, Naturwissenschaften und eigenständiger Softwareentwicklung – mit klarem Fokus auf ein künftiges Studium im MINT-Spitzenbereich.'
};

/**
 * Halbjahresdurchschnitte der Mittelstufe am Heinrich-Hertz-Gymnasium.
 * Neue Halbjahre (10.1, 10.2, 11.1, ...) einfach anhängen!
 */
export const GRADE_PROGRESSION = [
  { term: '7.1', gpa: 2.0, note: 'Einstieg am MINT-Spezialgymnasium' },
  { term: '7.2', gpa: 1.6, note: 'Erster deutlicher Leistungssprung (−0,4)' },
  { term: '8.1', gpa: 1.7, note: 'Stabile Spitzenleistungen in allen Kernfächern' },
  { term: '8.2', gpa: 1.6, note: 'Konstante Festigung im Einserbereich' },
  { term: '9.1', gpa: 1.4, note: 'Weiterer Ausbau akademischer Stärke' },
  { term: '9.2', gpa: 1.2, note: 'Abschluss Schuljahr 2025/26 (08.07.2026)' },
  { term: '10.1', gpa: null, note: 'Laufendes Halbjahr' }
];

export const EDUCATION = [
  {
    period: '08/2023 – heute',
    institution: 'Heinrich-Hertz-Gymnasium',
    location: 'Berlin',
    subtitle: 'Staatliches Gymnasium mit mathematisch-naturwissenschaftlichem Spezialprofil (derzeit 10. Klasse)',
    highlight: 'Ø 1,2 (Steigerung von 2,0)',
    details:
      'Vertiefter Unterricht in Mathematik, Informatik und Naturwissenschaften. Kontinuierliche Leistungssteigerung um 0,8 Notenpunkte von Klasse 7.1 (2,0) bis zum Abschluss der 9. Klasse (1,2).'
  },
  {
    period: '09/2023 – heute',
    institution: 'Mathematische Schüler*innengesellschaft „Leonhard Euler“ (MSG)',
    location: 'Berliner Universitäten',
    subtitle: 'Außerschulische Begabtenförderung in Mathematik (Humboldt-Universität & Partner)',
    highlight: 'Universitäre Förderung',
    details:
      'Langjährige wöchentliche Förderung weit über den regulären Schulstoff hinaus: Beweistechniken, Zahlentheorie, Kombinatorik, Geometrie und Vorbereitung auf nationale und internationale Mathematikwettbewerbe.'
  },
  {
    period: '11/2021 – 07/2023',
    institution: 'Grundschule am Hamburger Platz',
    location: 'Berlin',
    subtitle: 'Klassenstufe 5 und 6',
    highlight: 'Ø 1,0',
    details:
      'Abschluss der Grundschulzeit mit perfektem Notendurchschnitt unmittelbar nach dem Schulwechsel aus Belarus und rascher Beherrschung der deutschen Sprache.'
  },
  {
    period: '09/2016 – 10/2021',
    institution: 'Gymnasium Nr. 75',
    location: 'Minsk, Belarus',
    subtitle: 'Klassenstufen 1 bis 5',
    highlight: 'Ø 1,0 · Schüler des Jahres',
    details:
      'Durchgängig Bestleistungen (Ø 1,0), Auszeichnung als „Schüler des Jahres“ (05/2020) sowie landesweiter 1. Platz beim Forschungswettbewerb.'
  }
];

export const CATEGORIES = [
  { id: 'all', label: 'Alle Bereiche', icon: 'spark' },
  { id: 'math', label: 'Mathematik', icon: 'math' },
  { id: 'chess', label: 'Schach', icon: 'chess' },
  { id: 'science', label: 'Naturwissenschaften', icon: 'science' },
  { id: 'informatics', label: 'Informatik', icon: 'informatics' },
  { id: 'award', label: 'Anerkennungen', icon: 'award' },
  { id: 'sport', label: 'Zusätzliche Leistung', icon: 'sport' }
];

/**
 * Alle Wettbewerbe und Auszeichnungen mit detaillierter dreistufiger Einordnung:
 * - importance: Warum genau dieser Wettbewerb für die akademische/persönliche Entwicklung wichtig ist
 * - challenge: Warum die Teilnahme anspruchsvoll und selektiv ist
 * - impact: Warum die erreichte Platzierung außergewöhnlich stark ist
 */
export const ACHIEVEMENTS = [
  // ==================== MATHEMATIK ====================
  {
    id: 'lndm-2026',
    category: 'math',
    categoryLabel: 'Mathematik',
    date: '11/2026',
    exactDate: '20.11.–21.11.2026',
    sortKey: 202611,
    tier: 'national',
    tierLabel: 'Bundesebene',
    isFirstPlace: false,
    isTop5National: true,
    title: 'Lange Nacht der Mathematik 2026/2027',
    location: 'Deutschlandweit',
    badge: 'BUNDESPODIUM · 3. Platz deutschlandweit',
    shortMetric: '3. Platz · Bund',
    summary:
      'Bundesweiter mehrstufiger Mathematik-Ausdauerwettbewerb über eine gesamte Nacht mit strengen Verifikationsrunden.',
    explanation: {
      importance:
        'Trainiert wie kaum ein anderes Format ausdauerndes, präzises mathematisches Problemlösen unter Zeitdruck sowie strukturierte Teamarbeit an ungewohnten, nicht-standardisierten Fragestellungen.',
      challenge:
        'Hunderte Schulen und tausende Schülerinnen und Schüler aus ganz Deutschland treten parallel an. Erst wenn alle zehn Aufgaben einer Runde fehlerfrei gelöst sind, wird die nächste Runde freigeschaltet – bereits ein einziger Denkfehler blockiert den gesamten Fortschritt.',
      impact:
        'Ein 3. Platz im bundesweiten Gesamtvergleich belegt außergewöhnliche mathematische Kreativität, hohe Fehlertoleranz-Disziplin und mentale Belastbarkeit auf nationalem Spitzenniveau.'
    }
  },
  {
    id: 'bolyai-2023',
    category: 'math',
    categoryLabel: 'Mathematik',
    date: '11/2023',
    exactDate: '11/2023',
    sortKey: 202311,
    tier: 'national',
    tierLabel: 'Bundesebene',
    isFirstPlace: false,
    isTop5National: true,
    title: 'Internationaler Mathematik-Teamwettbewerb „Bolyai“ (Deutsche Etappe)',
    location: 'Berlin / Deutschland',
    badge: 'BUNDESPODIUM · 3. Platz deutschlandweit',
    shortMetric: '3. Platz · Bund',
    summary:
      'Renommierter internationaler Teamwettbewerb für logisches Kombinieren, strategische Aufgabenteilung und Beweisideen.',
    explanation: {
      importance:
        'Fördert gemeinsames mathematisches Argumentieren, schnelles Erkennen von Mustern und das kritische Überprüfen von Lösungswegen im Team – Schlüsselkompetenzen für Forschung und Studium.',
      challenge:
        'Die Aufgaben weichen stark vom Schulstoff ab und verlangen eigenständige kombinatorische und algebraische Ansätze unter engem Zeitlimit gegen die stärksten MINT-Teams Deutschlands.',
      impact:
        'Mit dem 3. Platz auf Bundesebene gelang eine unmittelbare Podiumsplatzierung im deutschlandweiten Spitzenfeld.'
    }
  },
  {
    id: 'kaenguru-2025',
    category: 'math',
    categoryLabel: 'Mathematik',
    date: '03/2025',
    exactDate: '03/2025',
    sortKey: 202503,
    tier: 'national',
    tierLabel: 'Bundesweiter Wettbewerb',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Känguru der Mathematik 2025',
    location: 'Berlin',
    badge: 'SPITZENPREIS · 1. Preis (132 Punkte)',
    shortMetric: '1. Preis · 132 Pkt.',
    summary:
      'International koordinierter Einzelwettbewerb für logisches Denken, Problemlösegeschwindigkeit und Fehlerfreiheit.',
    explanation: {
      importance:
        'Schärft abstraktes Denken, Risikobewertung und mathematische Intuition ohne Hilfsmittel in einer strengen Einzelprüfung.',
      challenge:
        'Falsche Antworten führen zu Punktabzug, während die Aufgaben im letzten Drittel (5-Punkte-Aufgaben) anspruchsvolle olympiadeähnliche Ideen in wenigen Minuten erfordern.',
      impact:
        '132 Punkte und der damit verbundene 1. Preis gehören zu den obersten Prozenten aller bundesweiten Teilnehmenden der Altersstufe.'
    }
  },
  {
    id: 'pangea-2026',
    category: 'math',
    categoryLabel: 'Mathematik',
    date: '2025/2026',
    exactDate: 'Schuljahr 2025/2026',
    sortKey: 202605,
    tier: 'state',
    tierLabel: 'Landesfinale',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Pangea-Mathematikwettbewerb',
    location: 'Berlin',
    badge: 'LANDESFINALE · Finalist der Landesrunde',
    shortMetric: 'Landesfinalist',
    summary:
      'Dreistufiger bundesweiter Mathematikwettbewerb mit strikter Qualifikationshürde über Vor- und Zwischenrunde.',
    explanation: {
      importance:
        'Verbindet klassische Schulmathematik mit anspruchsvollen Knobel- und Transferaufgaben über mehrere Qualifikationsstufen hinweg.',
      challenge:
        'Nur ein kleiner Bruchteil der Teilnehmenden übersteht sowohl die Vorrunde als auch die selektive Zwischenrunde und qualifiziert sich für das Landesfinale.',
      impact:
        'Der Einzug in die Finalrunde auf Landesebene bestätigt konstant abrufbare Leistung über mehrere Prüfungsstufen hinweg.'
    }
  },
  {
    id: 'tdm-2025',
    category: 'math',
    categoryLabel: 'Mathematik',
    date: '05/2025',
    exactDate: '05/2025',
    sortKey: 202505,
    tier: 'state',
    tierLabel: 'Landesebene Berlin',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Berliner Tag der Mathematik (Mathefest-Wettbewerb)',
    location: 'Berlin',
    badge: 'TOP 10 LANDESWEIT · 8. Platz in Berlin',
    shortMetric: '8. Platz · Berlin',
    summary:
      'Traditionsreicher berlinweiter Mathematik-Teamwettbewerb der Berliner Universitäten mit offenen Beweisaufgaben.',
    explanation: {
      importance:
        'Führt frühzeitig an universitäres mathematisches Schreiben heran: Gefordert sind keine reinen Zahlenantworten, sondern sauber begründete, vollständige Lösungswege.',
      challenge:
        'Die Bewertung erfolgt durch Hochschulmathematikerinnen und -mathematiker nach strengen fachlichen Kriterien im direkten Vergleich aller Berliner Gymnasien.',
      impact:
        'Platz 8 in ganz Berlin bedeutet eine Top-10-Platzierung in einem hochkompetitiven Feld aus Spezial- und Leistungsteams der Hauptstadt.'
    }
  },
  {
    id: 'tdm-2026',
    category: 'math',
    categoryLabel: 'Mathematik',
    date: '04/2026',
    exactDate: '25.04.2026',
    sortKey: 202604,
    tier: 'state',
    tierLabel: 'Landesebene Berlin',
    isFirstPlace: false,
    isTop5National: false,
    title: '29. Berliner Tag der Mathematik 2026',
    location: 'Freie Universität Berlin',
    badge: 'LANDESWETTBEWERB · Teamwettbewerb FU Berlin',
    shortMetric: 'Teamwettbewerb',
    summary:
      'Erneute Teilnahme am berlinweiten Universitätswettbewerb in der Mittelstufenwertung (Klassen 9/10).',
    explanation: {
      importance:
        'Vertieft das mathematische Beweisen auf fortgeschrittenem Mittelstufenniveau direkt im universitären Umfeld der FU Berlin.',
      challenge:
        'In der Klassenstufe 9/10 treten die leistungsstärksten Teams Berlins in mehrstündigen, offenen Beweis- und Konstruktionsaufgaben gegeneinander an.',
      impact:
        'Kontinuierliche Präsenz auf universitärem Wettbewerbsniveau für das Heinrich-Hertz-Gymnasium (genaue Teamplatzierung bei Bedarf nach Teamname ergänzbar).'
    }
  },
  {
    id: 'kaenguru-minsk',
    category: 'math',
    categoryLabel: 'Mathematik',
    date: 'bis 11/2021',
    exactDate: 'bis 11/2021',
    sortKey: 202111,
    tier: 'school',
    tierLabel: 'Schulebene (International)',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Känguru der Mathematik (Minsk)',
    location: 'Gymnasium Nr. 75, Minsk, Belarus',
    badge: 'PODIUMSPLATZ · 3. Platz in der Schule',
    shortMetric: '3. Platz · Schule',
    summary:
      'Früher mathematischer Wettbewerbserfolg im internationalen Känguru-Format bereits während der Schulzeit in Belarus.',
    explanation: {
      importance:
        'Legte bereits in jungen Jahren den Grundstein für strukturiertes logisches Denken und Freude an mathematischen Herausforderungen.',
      challenge:
        'Hohes mathematisches Grundniveau an einem belarussischen Gymnasium mit starker interner Konkurrenz.',
      impact:
        'Die frühe Podiumsplatzierung zeigt die langfristige Kontinuität der mathematischen Begabung über zwei Schulsysteme hinweg.'
    }
  },

  // ==================== SCHACH ====================
  {
    id: 'dsm-2026',
    category: 'chess',
    categoryLabel: 'Schach',
    date: '05/2026',
    exactDate: '17.05.–20.05.2026',
    sortKey: 202605.5,
    tier: 'national',
    tierLabel: 'Bundesfinale',
    isFirstPlace: false,
    isTop5National: true,
    title: 'Deutsche Schulschachmeisterschaft 2025/2026 (WK II)',
    location: 'Willingen',
    badge: 'TOP 5 DEUTSCHLANDWEIT · 5. Platz im Bund',
    shortMetric: '5. Platz · Bund',
    summary:
      'Höchste nationale Schulschach-Meisterschaft Deutschlands in der Wettkampfklasse II nach vorherigem Berliner Meistertitel.',
    explanation: {
      importance:
        'Schach auf nationaler Ebene schult langfristige strategische Planung, tiefes Variantenrechnen, Entscheidungsfindung unter Zeitdruck und emotionale Ruhe.',
      challenge:
        'Ausschließlich die amtierenden Landessieger aller 16 Bundesländer qualifizieren sich für das mehrtägige Bundesfinale in Willingen.',
      impact:
        'Ein 5. Platz deutschlandweit gehört zur absoluten nationalen Spitze und zeigt eine deutliche Steigerung gegenüber den Vorjahren (18. → 13. → 5. Platz im Bund).'
    }
  },
  {
    id: 'bsm-2026',
    category: 'chess',
    categoryLabel: 'Schach',
    date: '03/2026',
    exactDate: '11.03.2026',
    sortKey: 202603.5,
    tier: 'state',
    tierLabel: 'Landesmeister Berlin',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Berliner Schulschachmeisterschaft 2025/2026 (WK II)',
    location: 'Berlin',
    badge: 'BERLINER MEISTER · 1. Platz in der Stadt',
    shortMetric: '1. Platz · Berlin',
    summary:
      'Offizielle Landesmeisterschaft der Berliner Schulen in der Wettkampfklasse II mit direkter Qualifikation zum Bundesfinale.',
    explanation: {
      importance:
        'Verbindet individuelle analytische Höchstleistung mit Teamverantwortung, da jeder einzelne Brett-Punkt über das Gesamtergebnis der Schulmannschaft entscheidet.',
      challenge:
        'In Berlin herrscht eine der höchsten Leistungsdichten im deutschen Jugendschach – ein einziger Ausrutscher kann den Titel kosten.',
      impact:
        'Der souveräne 1. Platz sicherte den Berliner Meistertitel und das Ticket für das Bundesfinale in Willingen.'
    }
  },
  {
    id: 'potsdam-2025',
    category: 'chess',
    categoryLabel: 'Schach',
    date: '12/2025',
    exactDate: '27.12.–30.12.2025',
    sortKey: 202512,
    tier: 'regional',
    tierLabel: 'Überregionales Turnier',
    isFirstPlace: true,
    isTop5National: false,
    title: '38. Potsdamer Weihnachtsopen',
    location: 'Potsdam',
    badge: 'TURNIERSIEGER · 1. Platz',
    shortMetric: '1. Platz · Sieger',
    summary:
      'Traditionsreiches viertägiges klassisches Schach-Open mit langen Bedenkzeiten und starkem überregionalem Teilnehmerfeld.',
    explanation: {
      importance:
        'Klassische Langpartien über vier aufeinanderfolgende Tage fordern höchste Konzentrationsfähigkeit, tiefes Eröffnungswissen und Endspielpräzision.',
      challenge:
        'Offene Turniere verlangen Konstanz über viele Runden gegen erfahrene Vereinsspielerinnen und -spieler verschiedenster Alters- und Leistungsklassen.',
      impact:
        'Der Gesamtsieg (1. Platz) in einem etablierten mehrtägigen Open belegt herausragende Einzelstärke und Turniernerven.'
    }
  },
  {
    id: 'wilhelmstadt-2025',
    category: 'chess',
    categoryLabel: 'Schach',
    date: '11/2025',
    exactDate: '08.11.2025',
    sortKey: 202511,
    tier: 'state',
    tierLabel: 'Turniersieg Berlin',
    isFirstPlace: true,
    isTop5National: false,
    title: '7. Wilhelmstadt Schüler-Schachturnier',
    location: 'Berlin',
    badge: 'TURNIERSIEGER · 1. Platz',
    shortMetric: '1. Platz · Sieger',
    summary:
      'Etabliertes Berliner Schüler-Einzelturnier mit hohem taktischem Tempo und dichtem Teilnehmerfeld.',
    explanation: {
      importance:
        'Trainiert schnelle Mustererkennung, präzise Taktik unter verkürzter Bedenkzeit und konsequente Chancenverwertung.',
      challenge:
        'In Schnell- und Schülerturnieren mit vielen Runden an einem Tag entscheidet kompromisslose Wachsamkeit ohne Regenerationspausen.',
      impact:
        'Der 1. Platz krönte eine dominante Einzelvorstellung ohne Leistungseinbruch über den gesamten Turniertag.'
    }
  },
  {
    id: 'bvs-2025',
    category: 'chess',
    categoryLabel: 'Schach',
    date: '06/2025',
    exactDate: '06/2025',
    sortKey: 202506,
    tier: 'state',
    tierLabel: 'Landesmeister Berlin',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Berliner Vereinslose Schachmeisterschaft (2025)',
    location: 'Berlin',
    badge: 'BERLINER MEISTER · 1. Platz (3. Titel in Folge)',
    shortMetric: '1. Platz · Berlin',
    summary:
      'Erneute souveräne Titelverteidigung auf Berliner Stadtebene – dritter aufeinanderfolgender Sieg in dieser Meisterschaftsserie.',
    explanation: {
      importance:
        'Zeigt die Fähigkeit, Erfolge nicht nur einmalig zu erzielen, sondern unter Erwartungsdruck dauerhaft zu bestätigen.',
      challenge:
        'Als Titelverteidiger treffen gegnerische Spielerinnen und Spieler besonders vorbereitet und hochmotiviert auf das Spitzenbrett.',
      impact:
        'Drei Titel in Folge (2023, 2024, 2025) dokumentieren eine außergewöhnliche Konstanz und Dominanz im Berliner Schach.'
    }
  },
  {
    id: 'dm-2025',
    category: 'chess',
    categoryLabel: 'Schach',
    date: '05/2025',
    exactDate: '05/2025',
    sortKey: 202505.2,
    tier: 'national',
    tierLabel: 'Bundesfinale',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Deutsche Mannschafts-Schachmeisterschaft (2025)',
    location: 'Aurich',
    badge: 'BUNDESFINALE · Top 15 deutschlandweit (13. Platz)',
    shortMetric: '13. Platz · Bund',
    summary:
      'Bundesfinale der besten qualifizierten Schul- und Jugendmannschaften aus ganz Deutschland.',
    explanation: {
      importance:
        'Vermittelt wertvolle Erfahrung auf nationalem Spitzenniveau gegen die besten Nachwuchsteams aller Bundesländer.',
      challenge:
        'Bereits die Qualifikation über den Berliner Landesmeistertitel ist hochselektiv; vor Ort warten durchweg erfahrene Turnier- und Kaderspieler.',
      impact:
        'Mit Platz 13 im Bund gelang eine klare Steigerung um 5 Plätze gegenüber dem Vorjahr und der Sprung in die Top 15 Deutschlands.'
    }
  },
  {
    id: 'bm-2025',
    category: 'chess',
    categoryLabel: 'Schach',
    date: '03/2025',
    exactDate: '03/2025',
    sortKey: 202503.2,
    tier: 'state',
    tierLabel: 'Landesmeister Berlin',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Berliner Mannschafts-Schachmeisterschaft (2025)',
    location: 'Berlin',
    badge: 'BERLINER MEISTER · 1. Platz (Titelverteidigung)',
    shortMetric: '1. Platz · Berlin',
    summary:
      'Erfolgreiche Verteidigung des Berliner Mannschaftstitels und erneute Qualifikation für die Deutsche Meisterschaft.',
    explanation: {
      importance:
        'Stärkt strategische Teamkoordination, Verlässlichkeit unter Wettkampfdruck und Führungsverantwortung am Brett.',
      challenge:
        'Die Berliner Spitzenmannschaften treten auf höchstem regionalem Niveau an und verzeihen keine Schwächephasen.',
      impact:
        'Der erneute 1. Platz untermauerte die Spitzenstellung in Berlin und ermöglichte die Teilnahme am Bundesfinale in Aurich.'
    }
  },
  {
    id: 'bvs-2024',
    category: 'chess',
    categoryLabel: 'Schach',
    date: '06/2024',
    exactDate: '06/2024',
    sortKey: 202406,
    tier: 'state',
    tierLabel: 'Landesmeister Berlin',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Berliner Vereinslose Schachmeisterschaft (2024)',
    location: 'Berlin',
    badge: 'BERLINER MEISTER · 1. Platz (Titelverteidigung)',
    shortMetric: '1. Platz · Berlin',
    summary:
      'Erfolgreiche Titelverteidigung auf Berliner Stadtebene im Sommer 2024.',
    explanation: {
      importance:
        'Festigt die eigenständige Turniervorbereitung und mentale Stabilität in entscheidenden Schlussrunden.',
      challenge:
        'Wiederholte Siege in großen offenen Feldern erfordern konstant hohe Präzision über jede einzelne Runde.',
      impact:
        'Der zweite 1. Platz in Folge bestätigte, dass der Erstlingserfolg kein Zufall, sondern Ergebnis systematischer Stärke war.'
    }
  },
  {
    id: 'dm-2024',
    category: 'chess',
    categoryLabel: 'Schach',
    date: '04/2024',
    exactDate: '04/2024',
    sortKey: 202404,
    tier: 'national',
    tierLabel: 'Bundesfinale',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Deutsche Mannschafts-Schachmeisterschaft (2024)',
    location: 'München',
    badge: 'BUNDESFINALE · Top 20 deutschlandweit (18. Platz)',
    shortMetric: '18. Platz · Bund',
    summary:
      'Erste Qualifikation und Teilnahme an einer Deutschen Meisterschaft im Mannschaftsschach.',
    explanation: {
      importance:
        'Erster großer Meilenstein auf nationaler Bühne und Ausgangspunkt einer beeindruckenden dreijährigen Leistungskurve (18. → 13. → 5. Platz im Bund).',
      challenge:
        'Das Debüt gegen die landesweit besten Mannschaften Deutschlands in München verlangte sofortige Anpassung an höchstes nationales Turnierniveau.',
      impact:
        'Die Top-20-Platzierung im Bund beim ersten nationalen Start legte das Fundament für alle folgenden Bundeserfolge.'
    }
  },
  {
    id: 'bm-2024',
    category: 'chess',
    categoryLabel: 'Schach',
    date: '02/2024',
    exactDate: '02/2024',
    sortKey: 202402,
    tier: 'state',
    tierLabel: 'Landesmeister Berlin',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Berliner Mannschafts-Schachmeisterschaft (2024)',
    location: 'Berlin',
    badge: 'BERLINER MEISTER · 1. Platz in der Stadt',
    shortMetric: '1. Platz · Berlin',
    summary:
      'Erster Berliner Mannschaftsmeistertitel und erstmalige Qualifikation für die Deutsche Meisterschaft.',
    explanation: {
      importance:
        'Beweist die rasche Integration in ein leistungsstarkes Team und unmittelbaren sportlichen Beitrag auf Spitzenniveau.',
      challenge:
        'Gegen etablierte Berliner Schulen und Teams durchzusetzen, erfordert über alle Runden hinweg eine nahezu fehlerfreie Bilanz.',
      impact:
        'Der 1. Platz in Berlin markierte den Beginn einer mehrjährigen Siegesserie auf Landesebene.'
    }
  },
  {
    id: 'bvs-2023',
    category: 'chess',
    categoryLabel: 'Schach',
    date: '11/2023',
    exactDate: '11/2023',
    sortKey: 202311.2,
    tier: 'state',
    tierLabel: 'Landesmeister Berlin',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Berliner Vereinslose Schachmeisterschaft (2023)',
    location: 'Berlin',
    badge: 'BERLINER MEISTER · 1. Platz in der Stadt',
    shortMetric: '1. Platz · Berlin',
    summary:
      'Erster Berliner Stadtmeistertitel unmittelbar nach dem Wechsel ans Heinrich-Hertz-Gymnasium.',
    explanation: {
      importance:
        'Stärkt Selbstvertrauen und analytische Wettkampferfahrung im deutschen Turniersystem.',
      challenge:
        'Hohe Teilnehmerzahlen und unberechenbare Spielstile im offenen Berliner Feld verlangen hohe Flexibilität.',
      impact:
        'Direkter Durchmarsch auf Platz 1 in Berlin – Auftakt zu insgesamt sechs Berliner Meistertiteln.'
    }
  },

  // ==================== NATURWISSENSCHAFTEN ====================
  {
    id: 'chemie-2026',
    category: 'science',
    categoryLabel: 'Naturwissenschaften',
    date: '03/2026',
    exactDate: '18.03.2026',
    sortKey: 202603,
    tier: 'state',
    tierLabel: 'Landesrunde Berlin',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Bundeswettbewerb „Chemie – die stimmt!“ 2025/2026',
    location: 'Berlin',
    badge: 'TOP 6 LANDESWEIT · 6. Platz Landesrunde',
    shortMetric: '6. Platz · Land',
    summary:
      'Renommierter bundesweiter Chemiewettbewerb (Vorstufe zur Internationalen ChemieOlympiade) für Klassen 9 und 10.',
    explanation: {
      importance:
        'Fördert tiefgehendes naturwissenschaftliches Verständnis, eigenständiges Erschließen chemischer Reaktionsmechanismen und fächerübergreifendes MINT-Denken jenseits reiner Mathematik.',
      challenge:
        'Nach erfolgreicher Hausaufgabenrunde treten in der Klausur-Landesrunde die stärksten Nachwuchschemikerinnen und -chemiker Berlins an Aufgaben weit oberhalb des regulären Unterrichtsniveaus an.',
      impact:
        'Platz 6 in der Berliner Landesrunde belegt Spitzenkompetenz in einem anspruchsvollen naturwissenschaftlichen Kernfach.'
    }
  },
  {
    id: 'forschung-2018',
    category: 'science',
    categoryLabel: 'Naturwissenschaften',
    date: '05/2018',
    exactDate: '05/2018',
    sortKey: 201805,
    tier: 'national',
    tierLabel: 'Landesebene (Republik Belarus)',
    isFirstPlace: true,
    isTop5National: true,
    title: 'Wettbewerb für Forschung & wissenschaftliche Arbeiten',
    location: 'Minsk, Belarus',
    badge: 'LANDESSIEGER · 1. Platz in der Republik Belarus',
    shortMetric: '1. Platz · Republik',
    summary:
      'Eigenständige wissenschaftliche Forschungsarbeit und Fachvortrag zum Thema „Lärmbelästigung in Großstädten“.',
    explanation: {
      importance:
        'Schult schon sehr früh wissenschaftliches Arbeiten: Literaturrecherche, Hypothesenbildung, Datenauswertung und überzeugendes Präsentieren vor einer Fachjury.',
      challenge:
        'Die Teilnehmerinnen und Teilnehmer müssen eine eigenständige Forschungsarbeit schriftlich ausarbeiten und in einer mündlichen Verteidigung vor Gutachtern bestehen.',
      impact:
        'Der 1. Platz auf Ebene der gesamten Republik Belarus ist eine außergewöhnlich frühe Auszeichnung für wissenschaftliche Neugier und Präsentationsstärke.'
    }
  },
  {
    id: 'kolosok-2021',
    category: 'science',
    categoryLabel: 'Naturwissenschaften',
    date: 'bis 11/2021',
    exactDate: 'bis 11/2021',
    sortKey: 202110,
    tier: 'school',
    tierLabel: 'Schulebene (International)',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Naturwissenschaftswettbewerb „Kolosok“',
    location: 'Minsk, Belarus',
    badge: 'MEHRFACHER SPITZENPLATZ · 1. & 2. Platz in der Schule',
    shortMetric: '1. & 2. Platz · Schule',
    summary:
      'Fächerübergreifender Naturwissenschaftswettbewerb in Biologie, Physik, Geografie und Chemie.',
    explanation: {
      importance:
        'Weckt und vertieft das vernetzte Verständnis naturwissenschaftlicher Phänomene über einzelne Schulfächer hinweg.',
      challenge:
        'Verlangt breites naturwissenschaftliches Allgemein- und Detailwissen sowie schnelle Transferleistung auf ungewohnte Alltagsphänomene.',
      impact:
        'Wiederholte 1. und 2. Plätze belegen früh ausgeprägte Breite und Verlässlichkeit in den Naturwissenschaften.'
    }
  },

  // ==================== INFORMATIK ====================
  {
    id: 'biber-2024',
    category: 'informatics',
    categoryLabel: 'Informatik',
    date: '09/2024',
    exactDate: '09/2024',
    sortKey: 202409,
    tier: 'school',
    tierLabel: 'Bundesweiter Wettbewerb',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Bundesweiter Informatikwettbewerb „Informatik-Biber“ (2024)',
    location: 'Heinrich-Hertz-Gymnasium, Berlin',
    badge: 'SCHULSIEGER · 1. Platz am MINT-Spezialgymnasium',
    shortMetric: '1. Platz · Schule',
    summary:
      'Deutschlands größter Schülerwettbewerb im Bereich Informatik (organisiert von BWINF) – erneuter Schulsieg.',
    explanation: {
      importance:
        'Fördert algorithmisches Denken, Abstraktionsvermögen, Datenstrukturen und systematische Problemlösung – zentrale Grundlagen der modernen Informatik.',
      challenge:
        'An einem mathematisch-naturwissenschaftlichen Spezialgymnasium wie dem Heinrich-Hertz-Gymnasium ist das interne Leistungsniveau in Informatik außerordentlich hoch.',
      impact:
        'Die Verteidigung des 1. Platzes an einer der führenden MINT-Schulen Berlins unterstreicht herausragende algorithmische Stärke.'
    }
  },
  {
    id: 'biber-2023',
    category: 'informatics',
    categoryLabel: 'Informatik',
    date: '11/2023',
    exactDate: '11/2023',
    sortKey: 202311.1,
    tier: 'school',
    tierLabel: 'Bundesweiter Wettbewerb',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Bundesweiter Informatikwettbewerb „Informatik-Biber“ (2023)',
    location: 'Heinrich-Hertz-Gymnasium, Berlin',
    badge: 'SCHULSIEGER · 1. Platz am MINT-Spezialgymnasium',
    shortMetric: '1. Platz · Schule',
    summary:
      'Direkter Schulsieg beim bundesweiten Informatik-Biber bereits im ersten Jahr am Heinrich-Hertz-Gymnasium.',
    explanation: {
      importance:
        'Testet logisch-algorithmische Kompetenz unter Zeitdruck an realitätsnahen Informatik-Fragestellungen ohne reines Auswendiglernen.',
      challenge:
        'Schnelle, fehlerfreie Analyse komplexer Logik- und Optimierungsprobleme gegen starke MINT-Mitschülerinnen und -Mitschüler.',
      impact:
        'Sofortiger 1. Platz in der Schule – und Startpunkt für zwei aufeinanderfolgende Schulsiege (2023 & 2024).'
    }
  },
  {
    id: 'infomaus-2021',
    category: 'informatics',
    categoryLabel: 'Informatik',
    date: 'bis 11/2021',
    exactDate: 'bis 11/2021',
    sortKey: 202109,
    tier: 'school',
    tierLabel: 'Schulebene (International)',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Informatikwettbewerb „Info-Maus“',
    location: 'Minsk, Belarus',
    badge: 'MEHRFACHER PODIUMSPLATZ · 2. & 3. Platz in der Schule',
    shortMetric: '2. & 3. Platz · Schule',
    summary:
      'Früher Informatik- und Logikwettbewerb mit wiederholten Podiumsplatzierungen.',
    explanation: {
      importance:
        'Führte schon früh an formale Logik, Kodierung und algorithmische Denkweisen heran.',
      challenge:
        'Verlangte strukturiertes Denken in abstrakten Aufgabenstellungen jenseits des regulären Schulcurriculums.',
      impact:
        'Belegt gemeinsam mit den späteren Informatik-Biber-Siegen und eigenen Softwareprojekten eine jahrelange, konsequente Entwicklung in der Informatik.'
    }
  },

  // ==================== ANERKENNUNGEN ====================
  {
    id: 'empfang-2026',
    category: 'award',
    categoryLabel: 'Anerkennungen',
    date: '07/2026',
    exactDate: '07/2026 (Schuljahr 2025/2026)',
    sortKey: 202607,
    tier: 'award',
    tierLabel: 'Schulische Spitzenauszeichnung',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Einladung zum „Empfang der Besten“ (2026)',
    location: 'Heinrich-Hertz-Gymnasium, Berlin',
    badge: 'ERNEUTE AUSZEICHNUNG · 2. Einladung in Folge',
    shortMetric: 'Empfang d. Besten',
    summary:
      'Erneute persönliche Ehrung durch die Schulleitung des Heinrich-Hertz-Gymnasiums für herausragende Gesamtleistungen im Schuljahr 2025/2026.',
    explanation: {
      importance:
        'Bestätigt die Nachhaltigkeit schulischer und außerschulischer Spitzenleistung: Nicht ein einzelnes starkes Jahr, sondern kontinuierliche Exzellenz auf höchstem Niveau wird gewürdigt.',
      challenge:
        'Am Berliner MINT-Spezialgymnasium ist die Leistungsdichte außergewöhnlich hoch – sich zwei Jahre in Folge für diesen kleinen Kreis der Besten zu qualifizieren, verlangt durchgehende Höchstleistung.',
      impact:
        'Die zweite Einladung in Folge (07/2025 & 07/2026) krönt ein herausragendes Schuljahr mit Zeugnisdurchschnitt Ø 1,2, Bundesfinale im Schach (5. Platz) sowie Spitzenplätzen in Chemie und Mathematik.'
    }
  },
  {
    id: 'empfang-2025',
    category: 'award',
    categoryLabel: 'Anerkennungen',
    date: '07/2025',
    exactDate: '07/2025 (Schuljahr 2024/2025)',
    sortKey: 202507,
    tier: 'award',
    tierLabel: 'Schulische Spitzenauszeichnung',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Einladung zum „Empfang der Besten“ (2025)',
    location: 'Heinrich-Hertz-Gymnasium, Berlin',
    badge: 'AUSZEICHNUNG · Spitzenleistungen des Schuljahres',
    shortMetric: 'Empfang d. Besten',
    summary:
      'Exklusive jährliche Ehrung durch die Schulleitung des Heinrich-Hertz-Gymnasiums für herausragende Gesamtleistungen im Schuljahr 2024/2025.',
    explanation: {
      importance:
        'Würdigt nicht nur einzelne Noten, sondern das Zusammenspiel aus akademischer Exzellenz, Wettbewerbsengagement und Vorbildwirkung.',
      challenge:
        'An einem Berliner Spezialgymnasium mit sehr hoher Leistungsdichte erhalten nur ausgewählte Schülerinnen und Schüler diese persönliche Einladung.',
      impact:
        'Offizielle Anerkennung der außergewöhnlichen Leistungsbreite in Mathematik, Schach, Informatik und schulischer Entwicklung.'
    }
  },
  {
    id: 'schueler-des-jahres-2020',
    category: 'award',
    categoryLabel: 'Anerkennungen',
    date: '05/2020',
    exactDate: '05/2020',
    sortKey: 202005,
    tier: 'award',
    tierLabel: 'Höchste Schulauszeichnung',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Auszeichnung als „Schüler des Jahres“',
    location: 'Gymnasium Nr. 75, Minsk, Belarus',
    badge: 'HÖCHSTE EHRUNG · Schüler des Jahres',
    shortMetric: 'Schüler d. Jahres',
    summary:
      'Auszeichnung als herausragendster Schüler des gesamten Gymnasiums aufgrund von Noten (Ø 1,0) und Wettbewerbserfolgen.',
    explanation: {
      importance:
        'Bestätigt schon früh hohe Selbstdisziplin, Lernbereitschaft und außergewöhnliche Leistungsfähigkeit über alle Fächer hinweg.',
      challenge:
        'Die Auszeichnung wird schulweit nur einmal jährlich vergeben und verlangt exzellente Ergebnisse in sämtlichen Disziplinen.',
      impact:
        'Beweist, dass Spitzenleistung kein kurzfristiger Trend, sondern ein durchgängiges persönliches Prinzip ist.'
    }
  },

  // ==================== ZUSÄTZLICHE LEISTUNG ====================
  {
    id: 'crosslauf-2026',
    category: 'sport',
    categoryLabel: 'Zusätzliche Leistung',
    date: '10/2026',
    exactDate: '07.10.2026',
    sortKey: 202610,
    tier: 'state',
    tierLabel: 'Landesebene Berlin',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Crosslauf Berlin 2026/2027',
    location: 'Berlin',
    badge: 'TOP 5 BERLINWEIT · 5. Platz & Finalqualifikation',
    shortMetric: '5. Platz · Finale',
    summary:
      'Berliner Schul-Crosslauf-Wettbewerb im anspruchsvollen Gelände mit direkter Qualifikation für das Berliner Finale.',
    explanation: {
      importance:
        'Sportliche Ausdauer und körperliche Leistungsfähigkeit bilden den idealen Ausgleich zu intensiver geistiger Arbeit und stärken Willenskraft sowie Stressresistenz.',
      challenge:
        'Gegen hunderte sportlich trainierte Schülerinnen und Schüler Berlins verlangt Crosslauf hohe Tempohärte, Kraftausdauer und taktisches Laufvermögen im Gelände.',
      impact:
        'Platz 5 berlinweit und die direkte Finalqualifikation unterstreichen Vielseitigkeit, Disziplin und Leistungsbereitschaft weit über akademische Fächer hinaus.'
    }
  },
  {
    id: 'projektwoche-schach-24-25',
    category: 'sport',
    categoryLabel: 'Zusätzliche Leistung',
    date: '2024/2025',
    exactDate: 'Projektwoche Schuljahr 2024/2025',
    sortKey: 202506.5,
    tier: 'award',
    tierLabel: 'Engagement & Leitung',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Organisation & Leitung des Schach-Vereins (Projektwoche 2024/25)',
    location: 'Heinrich-Hertz-Gymnasium, Berlin',
    badge: 'EIGENINITIATIVE · Erneute Projektleitung (2. Jahr in Folge)',
    shortMetric: 'Projektleitung · 24/25',
    summary:
      'Erneute eigenverantwortliche Planung, Organisation und Leitung des Schach-Vereins im Rahmen der schulischen Projektwoche am Heinrich-Hertz-Gymnasium.',
    explanation: {
      importance:
        'Vertieft Führungsverantwortung, didaktische Vermittlung strategischen Denkens und langfristiges Engagement für die Schulgemeinschaft.',
      challenge:
        'Auf Basis der Erfahrungen aus dem Vorjahr ein strukturiertes, mehrtägiges Trainings- und Turnierprogramm für unterschiedliche Spielstärken weiterzuentwickeln und souverän zu leiten.',
      impact:
        'Die erneute Übernahme der Projektleitung im zweiten Schuljahr in Folge belegt nachhaltige Verlässlichkeit und hohe Akzeptanz innerhalb der Schule.'
    }
  },
  {
    id: 'projektwoche-schach-23-24',
    category: 'sport',
    categoryLabel: 'Zusätzliche Leistung',
    date: '2023/2024',
    exactDate: 'Projektwoche Schuljahr 2023/2024',
    sortKey: 202406.5,
    tier: 'award',
    tierLabel: 'Engagement & Leitung',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Organisation & Leitung des Schach-Vereins (Projektwoche 2023/24)',
    location: 'Heinrich-Hertz-Gymnasium, Berlin',
    badge: 'EIGENINITIATIVE · Projektleitung & Aufbau',
    shortMetric: 'Projektleitung · 23/24',
    summary:
      'Erstmalige eigenständige Konzeption, Organisation und Durchführung eines Schach-Vereins während der Projektwoche am Heinrich-Hertz-Gymnasium.',
    explanation: {
      importance:
        'Schult schon früh Eigeninitiative, Gruppenführung, Zeitmanagement und das verständliche Erklären anspruchsvoller analytischer Konzepte.',
      challenge:
        'Bereits kurz nach dem Wechsel ans Gymnasium eigenverantwortlich ein komplettes Projektwochen-Angebot aufzubauen und Mitschülerinnen und Mitschüler zu betreuen.',
      impact:
        'Der erfolgreiche Auftakt legte den Grundstein für die Fortführung im darauffolgenden Schuljahr und zeigt gelebte Führungsstärke neben eigenen Turniererfolgen.'
    }
  }
];

/**
 * Software- & Webprojekte (direkt auf Basis der jeweiligen READMEs & Projektdateien).
 */
export const PROJECTS = [
  {
    id: 'integram',
    name: 'Integram',
    tagline: 'Interaktive Offline-Lernapp für Analysis, Geometrie, Lineare Algebra, Stochastik & Mathe*',
    context: 'Open-Source Web- & Android-App',
    status: 'Live · GitHub Pages & Android',
    url: 'https://kronberg-a.github.io/Integram/',
    repoUrl: 'https://github.com/kronberg-a/Integram',
    urlLabel: 'Integram öffnen',
    tech: ['TypeScript', 'React', 'Vite', 'Capacitor', 'KaTeX', 'Canvas / SVG / WebGL'],
    description:
      'Eine offline-fähige Lern-App im interaktiven Brilliant-Stil für fortgeschrittene Mathematik (Analysis / Calculus 1–3, Geometrie, Lineare Algebra, Stochastik & Mathe*). Statt starrer Texte vermittelt Integram mathematische Konzepte über Einstiegsprobleme, lückenlose code- und vektorbasierte Beweis-Animationen, ein durchsuchbares Nachschlagewerk (Spickzettel) sowie ein eigenes Mastery-, Spaced-Repetition- und Schwächen-Radar-System.',
    highlights: [
      'Mathematische Beweis- & Funktionsanimationen direkt per Canvas, SVG, WebGL und lokalem KaTeX',
      'Komplett offline-fähig mit lokaler Fortschritts- und Mastery-Persistenz',
      'Konzipiert für Web, PWA und native Android-Auslieferung via Capacitor'
    ]
  },
  {
    id: 'chesslines',
    name: 'Chesslines',
    tagline: 'Kostenloser interaktiver Schach-Eröffnungstrainer mit Engine-Analyse',
    context: 'Veröffentlichte Webanwendung',
    status: 'Live · chesslines.de',
    url: 'https://chesslines.de/',
    repoUrl: 'https://github.com/kronberg-a/Chesslines',
    urlLabel: 'chesslines.de öffnen',
    tech: ['JavaScript', 'Node.js', 'Stockfish Engine', 'Chess.js', 'Chessboard.js', 'PWA'],
    description:
      'Eine produktive, frei zugängliche Web-Plattform zum systematischen Erstellen, Speichern und Trainieren eigener Schach-Eröffnungsrepertoires. Verbindet eigene Turniererfahrung mit praktischer Softwareentwicklung inklusive integrierter Stockfish-Bewertung und Live-Evaluationsleiste.',
    highlights: [
      'Integration der Stockfish-Schachengine mit Echtzeit-Evaluationsleiste',
      'Interaktives Repertoire-Aufbau- und Zug-für-Zug-Trainingssystem',
      'Eigener Node.js-Server sowie Web-Manifest für mobilfreundliche Nutzung'
    ]
  },
  {
    id: 'quant-trading',
    name: 'Quant-Trading & Strategien',
    tagline: 'Eigenständige Entwicklung systematischer & quantitativer Handelsstrategien',
    context: 'Algorithmische Finanzforschung',
    status: 'Portfolio · GitHub',
    url: 'https://github.com/kronberg-a',
    urlLabel: 'Strategien auf GitHub ansehen',
    tech: ['Quantitative Trading', 'Algorithmische Strategien', 'Statistik & Wahrscheinlichkeit', 'Datenanalyse'],
    description:
      'Ausgeprägtes Interesse an Quantitative Trading und datengetriebenen Finanzmärkten: Eigenständige Konzeption, Modellierung und systematische Entwicklung zahlreicher Handelsstrategien auf Basis mathematischer und statistischer Ansätze. Die entwickelten Strategien und Experimente sind über das GitHub-Profil dokumentiert.',
    highlights: [
      'Entwicklung zahlreicher regelbasierter und quantitativer Trading-Strategien',
      'Verbindung von mathematischer Modellierung, Risikoabwägung und Programmierung',
      'Dokumentation und Weiterentwicklung der Strategien auf GitHub (github.com/kronberg-a)'
    ]
  },
  {
    id: 'erudite',
    name: 'Erudite',
    tagline: 'Local-First Vokabel- & Lese-Lernanwendung ohne Accountzwang',
    context: 'Open-Source Web-App & PWA',
    status: 'Live · GitHub Pages',
    url: 'https://kronberg-a.github.io/Erudite/',
    repoUrl: 'https://github.com/kronberg-a/Erudite',
    urlLabel: 'Erudite öffnen',
    tech: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Local-First PWA'],
    description:
      'Eine datenschutzfreundliche, lokal laufende Vokabel- und Sprachlern-Webanwendung, die sowohl als installierbare Android-PWA als auch als eigenständiges Standalone-Bundle direkt per Datei funktioniert – ganz ohne Benutzerkonto oder API-Schlüssel.',
    highlights: [
      'Local-First-Architektur: Vokabeln und Lernfortschritt bleiben offline im Browser',
      'Artikel-Import, Online-Übersetzungen und integrierte Sprachausgabe',
      'Dual-Build-Architektur für Vite-Entwicklung und direkt ausführbare Standalone-Bundles'
    ]
  }
];

export const LANGUAGES = [
  { name: 'Deutsch', level: 'C1', percent: 94, label: 'Verhandlungssicher' },
  { name: 'Englisch', level: 'C1', percent: 92, label: 'Verhandlungssicher' },
  { name: 'Russisch', level: 'Muttersprache', percent: 100, label: 'Muttersprache' },
  { name: 'Französisch', level: 'A2', percent: 42, label: 'Grundkenntnisse' }
];

export const INTERESTS = [
  {
    icon: 'chess',
    title: 'Wettkampfschach',
    text: 'Langjährige Turnier-, Einzel- und Mannschaftserfahrung auf Berliner Landes- und deutscher Bundesebene.'
  },
  {
    icon: 'code',
    title: 'MINT, Quant-Trading & Softwareentwicklung',
    text: 'Mathematik, Informatik, Entwicklung quantitativer Trading-Strategien sowie eigenständige Realisierung von Web- und Lernanwendungen.'
  },
  {
    icon: 'globe',
    title: 'Geschichte, Politik & Gesellschaft',
    text: 'Analytisches Interesse an historischen Entwicklungen, politischen Systemen und gesellschaftlichen Zusammenhängen.'
  },
  {
    icon: 'sport',
    title: 'Brazilian Jiu-Jitsu & Ausdauersport',
    text: 'Aktives Vereinsmitglied bei „Fightzone Berlin“ sowie leistungsorientierter Ausdauersport (Crosslauf).'
  }
];

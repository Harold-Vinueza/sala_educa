/* ==========================================================================
   SALA — dictionary.js
   Vocabulario en Lectura Fácil (1 oración corta) en 4 idiomas (ES, EN, PT, IT).
   Ilustraciones SVG expresivas y juveniles de contraste "SÍ es" vs "NO es"
   que se adaptan automáticamente a los 4 perfiles visuales vía CSS vars.
   ========================================================================== */

(function (global) {
  "use strict";

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]/g, "")
      .trim();
  }

  const DICTIONARY = {
    fotosintesis: {
      id: "fotosintesis",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="86" r="64" fill="var(--yes-soft)"/>' +
        '<circle cx="48" cy="38" r="18" fill="var(--yes-color)"/>' +
        '<g stroke="var(--yes-color)" stroke-width="3.5" stroke-linecap="round">' +
        '<line x1="48" y1="10" x2="48" y2="16"/><line x1="48" y1="60" x2="48" y2="66"/>' +
        '<line x1="20" y1="38" x2="26" y2="38"/><line x1="70" y1="38" x2="76" y2="38"/>' +
        '<line x1="66" y1="54" x2="94" y2="74" stroke-dasharray="5 5"/>' +
        '</g>' +
        '<path d="M98 77 L88 75 L94 67 Z" fill="var(--yes-color)"/>' +
        '<path d="M132 122 L132 68" stroke="var(--svg-ink)" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M132 94 C102 90 94 66 128 62 C134 74 134 84 132 94 Z" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<path d="M132 82 C164 78 172 54 136 52 C130 64 130 74 132 82 Z" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<path d="M104 120 L160 120 L152 146 L112 146 Z" fill="var(--svg-ink)"/>' +
        '<path d="M98 114 H166 A4 4 0 0 1 166 122 H98 A4 4 0 0 1 98 114 Z" fill="var(--yes-ink)"/>' +
        '<path d="M84 114 Q84 102 90 96 Q96 102 96 114 A6 6 0 0 1 84 114 Z" fill="var(--yes-color)"/>' +
        '<circle cx="192" cy="46" r="16" fill="var(--svg-bg)" stroke="var(--yes-color)" stroke-width="3"/>' +
        '<text x="192" y="51" text-anchor="middle" font-size="13" font-weight="800" fill="var(--yes-ink)">O₂</text>' +
        '<circle cx="176" cy="24" r="6" fill="var(--yes-color)" opacity="0.6"/>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<rect x="36" y="18" width="168" height="126" rx="18" fill="var(--no-soft)"/>' +
        '<rect x="52" y="30" width="136" height="102" rx="12" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<circle cx="78" cy="54" r="11" fill="none" stroke="var(--no-color)" stroke-width="3"/>' +
        '<line x1="64" y1="40" x2="92" y2="68" stroke="var(--no-color)" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M126 114 L126 88 C126 74 142 74 148 86" fill="none" stroke="var(--svg-ink)" stroke-width="4.5" stroke-linecap="round"/>' +
        '<ellipse cx="152" cy="94" rx="12" ry="6" transform="rotate(24 152 94)" fill="var(--no-color)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '<ellipse cx="114" cy="98" rx="10" ry="5" transform="rotate(-28 114 98)" fill="var(--no-color)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '<path d="M104 112 H148 L143 132 H109 Z" fill="var(--svg-ink)"/>' +
        '<path d="M160 44 L176 60 M176 44 L160 60" stroke="var(--no-color)" stroke-width="4" stroke-linecap="round"/>' +
        '</svg>',
      es: {
        word: "Fotosíntesis",
        aliases: ["fotosintesis"],
        shortDef: "Proceso con el que las plantas usan sol y agua para crear su alimento.",
        memoryTip: "«Foto» = luz. La planta usa luz y agua para comer.",
        dailyExample: "Una planta junto a una ventana con sol y agua crece fuerte.",
        yesCaption: "Planta con sol y agua fabricando su alimento.",
        noCaption: "Planta encerrada a oscuras sin sol.",
        speechKeywords: ["planta", "sol", "luz", "agua", "alimento", "comida", "crece", "hojas"]
      },
      en: {
        word: "Photosynthesis",
        aliases: ["photosynthesis"],
        shortDef: "How plants use sunlight and water to make their own food.",
        memoryTip: "'Photo' = light. Plants use light and water to eat.",
        dailyExample: "A watered plant by a sunny window grows strong.",
        yesCaption: "Plant with sun and water making food.",
        noCaption: "Plant stuck in the dark without sun.",
        speechKeywords: ["plant", "sun", "light", "water", "food", "grow", "leaves"]
      },
      pt: {
        word: "Fotossíntese",
        aliases: ["fotossintese"],
        shortDef: "Processo em que a planta usa sol e água para fazer sua comida.",
        memoryTip: "«Foto» = luz. A planta usa luz e água para comer.",
        dailyExample: "Uma planta perto da janela com sol e água cresce bem.",
        yesCaption: "Planta com sol e água fazendo alimento.",
        noCaption: "Planta no escuro sem luz do sol.",
        speechKeywords: ["planta", "sol", "luz", "agua", "alimento", "comida", "cresce", "folhas"]
      },
      it: {
        word: "Fotosintesi",
        aliases: ["fotosintesi"],
        shortDef: "Processo con cui la pianta usa sole e acqua per creare il suo cibo.",
        memoryTip: "«Foto» = luce. La pianta usa luce e acqua per nutrirsi.",
        dailyExample: "Una pianta sul davanzale con sole e acqua cresce forte.",
        yesCaption: "Pianta con sole e acqua che crea cibo.",
        noCaption: "Pianta al buio senza luce del sole.",
        speechKeywords: ["pianta", "sole", "luce", "acqua", "cibo", "nutrimento", "cresce", "foglie"]
      }
    },

    clorofila: {
      id: "clorofila",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--yes-soft)"/>' +
        '<path d="M52 120 C52 54 120 26 184 40 C178 102 122 134 52 120 Z" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M52 120 Q116 80 178 44" fill="none" stroke="var(--svg-bg)" stroke-width="3.5" stroke-linecap="round"/>' +
        '<circle cx="136" cy="78" r="28" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3.5"/>' +
        '<line x1="157" y1="99" x2="180" y2="122" stroke="var(--svg-ink)" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="127" cy="74" r="7" fill="var(--yes-color)"/>' +
        '<circle cx="145" cy="70" r="6" fill="var(--yes-color)"/>' +
        '<circle cx="136" cy="88" r="7" fill="var(--yes-color)"/>' +
        '<circle cx="48" cy="36" r="11" fill="var(--yes-color)"/>' +
        '<line x1="62" y1="44" x2="84" y2="56" stroke="var(--yes-color)" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--no-soft)"/>' +
        '<polygon points="56,124 80,62 138,50 184,84 170,126 92,132" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M96 76 L136 96 M126 68 L148 84" stroke="var(--svg-ink)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M46 38 L78 58 L64 68" fill="none" stroke="var(--no-color)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="182" cy="40" r="16" fill="var(--no-color)"/>' +
        '<path d="M175 33 L189 47 M189 33 L175 47" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>' +
        '</svg>',
      es: {
        word: "Clorofila",
        aliases: ["clorofila"],
        shortDef: "Sustancia de las hojas que les da color verde y atrapa la luz del sol.",
        memoryTip: "Es como un mini panel solar dentro de cada hoja.",
        dailyExample: "Las hojas verdes del parque están llenas de clorofila.",
        yesCaption: "Hoja viva con pigmento que capta el sol.",
        noCaption: "Piedra sin vida ni clorofila.",
        speechKeywords: ["hoja", "verde", "color", "planta", "sol", "luz", "pigmento", "sustancia"]
      },
      en: {
        word: "Chlorophyll",
        aliases: ["chlorophyll"],
        shortDef: "The natural substance in leaves that makes them green and catches sun.",
        memoryTip: "Like tiny solar panels inside every leaf.",
        dailyExample: "Fresh green leaves at the park are full of chlorophyll.",
        yesCaption: "Living leaf with pigment catching light.",
        noCaption: "Lifeless rock with no chlorophyll.",
        speechKeywords: ["leaf", "leaves", "green", "color", "plant", "sun", "light", "pigment"]
      },
      pt: {
        word: "Clorofila",
        aliases: ["clorofila"],
        shortDef: "Substância das folhas que dá cor verde e capta a luz do sol.",
        memoryTip: "Funciona como um mini painel solar dentro da folha.",
        dailyExample: "As folhas verdes do parque são cheias de clorofila.",
        yesCaption: "Folha viva captando a luz do sol.",
        noCaption: "Pedra sem vida e sem clorofila.",
        speechKeywords: ["folha", "verde", "cor", "planta", "sol", "luz", "pigmento"]
      },
      it: {
        word: "Clorofilla",
        aliases: ["clorofilla"],
        shortDef: "Sostanza nelle foglie che le rende verdi e cattura la luce del sole.",
        memoryTip: "È come un piccolo pannello solare dentro ogni foglia.",
        dailyExample: "Le foglie verdi del parco sono piene di clorofilla.",
        yesCaption: "Foglia viva che cattura la luce.",
        noCaption: "Sasso senza vita né clorofilla.",
        speechKeywords: ["foglia", "verde", "colore", "pianta", "sole", "luce", "pigmento"]
      }
    },

    oxigeno: {
      id: "oxigeno",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--yes-soft)"/>' +
        '<circle cx="76" cy="68" r="22" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<circle cx="69" cy="64" r="2.5" fill="var(--svg-ink)"/><circle cx="83" cy="64" r="2.5" fill="var(--svg-ink)"/>' +
        '<path d="M68 75 Q76 82 84 75" fill="none" stroke="var(--svg-ink)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M48 134 C48 102 104 102 104 134 Z" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M114 68 Q134 56 154 68" fill="none" stroke="var(--yes-color)" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M118 86 Q142 74 166 86" fill="none" stroke="var(--yes-color)" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="184" cy="54" r="20" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<text x="184" y="60" text-anchor="middle" font-size="16" font-weight="800" fill="#ffffff">O₂</text>' +
        '<circle cx="176" cy="112" r="12" fill="var(--svg-bg)" stroke="var(--yes-color)" stroke-width="3"/>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--no-soft)"/>' +
        '<rect x="52" y="92" width="44" height="48" rx="6" fill="var(--svg-ink)"/>' +
        '<rect x="46" y="84" width="56" height="12" rx="4" fill="var(--no-color)"/>' +
        '<circle cx="96" cy="64" r="18" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<circle cx="128" cy="52" r="22" fill="var(--no-color)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<circle cx="162" cy="48" r="18" fill="var(--no-color)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<path d="M168 100 L190 122 M190 100 L168 122" stroke="var(--no-color)" stroke-width="5" stroke-linecap="round"/>' +
        '</svg>',
      es: {
        word: "Oxígeno",
        aliases: ["oxigeno"],
        shortDef: "Gas limpio e invisible del aire que respiramos para vivir.",
        memoryTip: "Respira hondo ahora: eso que entra a tus pulmones trae oxígeno.",
        dailyExample: "Abrir la ventana deja entrar aire fresco con oxígeno.",
        yesCaption: "Aire limpio y fresco para respirar.",
        noCaption: "Humo sucio que contamina el aire.",
        speechKeywords: ["aire", "respirar", "gas", "vivir", "pulmones", "limpio", "planta"]
      },
      en: {
        word: "Oxygen",
        aliases: ["oxygen"],
        shortDef: "The clean, invisible gas in the air we breathe to stay alive.",
        memoryTip: "Take a deep breath right now: oxygen fills your lungs.",
        dailyExample: "Opening a window lets in fresh air full of oxygen.",
        yesCaption: "Clean, fresh air to breathe.",
        noCaption: "Dirty smoke polluting the air.",
        speechKeywords: ["air", "breathe", "gas", "live", "lungs", "clean", "trees"]
      },
      pt: {
        word: "Oxigênio",
        aliases: ["oxigenio"],
        shortDef: "Gás limpo e invisível do ar que respiramos para viver.",
        memoryTip: "Respire fundo agora: o oxigênio entra nos seus pulmões.",
        dailyExample: "Abrir a janela traz ar fresco cheio de oxigênio.",
        yesCaption: "Ar limpo e fresco para respirar.",
        noCaption: "Fumaça escura que polui o ar.",
        speechKeywords: ["ar", "respirar", "gas", "viver", "pulmoes", "limpo"]
      },
      it: {
        word: "Ossigeno",
        aliases: ["ossigeno"],
        shortDef: "Gas pulito e invisibile dell'aria che respiriamo per vivere.",
        memoryTip: "Fai un bel respiro: l'ossigeno entra nei tuoi polmoni.",
        dailyExample: "Aprire la finestra fa entrare aria fresca con ossigeno.",
        yesCaption: "Aria pulita e fresca da respirare.",
        noCaption: "Fumo scuro che sporca l'aria.",
        speechKeywords: ["aria", "respirare", "gas", "vivere", "polmoni", "pulita"]
      }
    },

    democracia: {
      id: "democracia",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--yes-soft)"/>' +
        '<rect x="78" y="82" width="84" height="54" rx="10" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<rect x="98" y="92" width="44" height="8" rx="4" fill="var(--svg-ink)"/>' +
        '<rect x="106" y="46" width="28" height="44" rx="5" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<polyline points="113,66 119,72 128,59" fill="none" stroke="var(--yes-color)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="44" cy="70" r="13" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<path d="M26 116 C26 92 62 92 62 116 Z" fill="var(--svg-ink)"/>' +
        '<circle cx="196" cy="70" r="13" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<path d="M178 116 C178 92 214 92 214 116 Z" fill="var(--svg-ink)"/>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--no-soft)"/>' +
        '<polygon points="94,42 104,22 120,36 136,22 146,42" fill="var(--no-color)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<circle cx="120" cy="62" r="16" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M112 68 Q120 62 128 68" fill="none" stroke="var(--svg-ink)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M94 116 C94 86 146 86 146 116 Z" fill="var(--svg-ink)"/>' +
        '<circle cx="46" cy="108" r="11" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<circle cx="194" cy="108" r="11" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<path d="M36 98 L56 118 M56 98 L36 118" stroke="var(--no-color)" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M184 98 L204 118 M204 98 L184 118" stroke="var(--no-color)" stroke-width="4" stroke-linecap="round"/>' +
        '</svg>',
      es: {
        word: "Democracia",
        aliases: ["democracia"],
        shortDef: "Forma de decidir donde todas las personas participan y votan.",
        memoryTip: "Todos eligen juntos; nadie manda sin preguntar.",
        dailyExample: "Toda la clase vota qué deporte jugar hoy.",
        yesCaption: "Todas las personas votan por igual.",
        noCaption: "Solo una persona manda y calla al resto.",
        speechKeywords: ["votar", "elegir", "todos", "decidir", "pueblo", "juntos", "participar", "voz"]
      },
      en: {
        word: "Democracy",
        aliases: ["democracy"],
        shortDef: "A system where all people participate and vote to decide together.",
        memoryTip: "Everyone gets a voice, not just one boss.",
        dailyExample: "The whole class votes on which game to play.",
        yesCaption: "Everyone votes equally together.",
        noCaption: "One person decides everything alone.",
        speechKeywords: ["vote", "choose", "everyone", "people", "decide", "together", "voice", "fair"]
      },
      pt: {
        word: "Democracia",
        aliases: ["democracia"],
        shortDef: "Forma de decidir onde todas as pessoas participam e votam.",
        memoryTip: "Todos escolhem juntos; ninguém manda sozinho.",
        dailyExample: "A turma inteira vota no jogo do recreio.",
        yesCaption: "Todas as pessoas votam juntas.",
        noCaption: "Só uma pessoa decide tudo sozinha.",
        speechKeywords: ["votar", "escolher", "todos", "decidir", "povo", "juntos", "voz"]
      },
      it: {
        word: "Democrazia",
        aliases: ["democrazia"],
        shortDef: "Modo di decidere in cui tutte le persone partecipano e votano.",
        memoryTip: "Tutti scelgono insieme, non comanda una sola persona.",
        dailyExample: "Tutta la classe vota quale gioco fare insieme.",
        yesCaption: "Tutte le persone votano alla pari.",
        noCaption: "Una sola persona comanda su tutti.",
        speechKeywords: ["votare", "scegliere", "tutti", "decidere", "insieme", "voce", "partecipare"]
      }
    },

    ciudadano: {
      id: "ciudadano",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--yes-soft)"/>' +
        '<rect x="28" y="64" width="42" height="70" rx="6" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<rect x="38" y="76" width="8" height="10" rx="2" fill="var(--svg-bg)"/><rect x="52" y="76" width="8" height="10" rx="2" fill="var(--svg-bg)"/>' +
        '<rect x="170" y="52" width="42" height="82" rx="6" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<rect x="180" y="66" width="8" height="10" rx="2" fill="var(--svg-bg)"/><rect x="194" y="66" width="8" height="10" rx="2" fill="var(--svg-bg)"/>' +
        '<circle cx="120" cy="54" r="18" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<circle cx="114" cy="51" r="2.2" fill="var(--svg-ink)"/><circle cx="126" cy="51" r="2.2" fill="var(--svg-ink)"/>' +
        '<path d="M113 60 Q120 66 127 60" fill="none" stroke="var(--svg-ink)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M90 134 C90 94 150 94 150 134 Z" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M148 96 L166 74" stroke="var(--svg-ink)" stroke-width="5" stroke-linecap="round"/>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--no-soft)"/>' +
        '<rect x="54" y="34" width="132" height="92" rx="16" fill="none" stroke="var(--no-color)" stroke-width="3.5" stroke-dasharray="8 6"/>' +
        '<circle cx="120" cy="66" r="16" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<path d="M96 112 C96 88 144 88 144 112 Z" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<line x1="72" y1="48" x2="168" y2="112" stroke="var(--no-color)" stroke-width="5" stroke-linecap="round"/>' +
        '</svg>',
      es: {
        word: "Ciudadano",
        aliases: ["ciudadano", "ciudadana", "ciudadanos", "ciudadanas"],
        shortDef: "Persona que vive en una comunidad y tiene derechos y deberes.",
        memoryTip: "Viene de «ciudad»: quien convive y cuida su comunidad.",
        dailyExample: "Cuidar el parque y respetar el turno te hace buen ciudadano.",
        yesCaption: "Persona activa que convive en su barrio.",
        noCaption: "Persona aislada que no participa.",
        speechKeywords: ["persona", "comunidad", "ciudad", "pais", "derechos", "deberes", "participa", "ayuda"]
      },
      en: {
        word: "Citizen",
        aliases: ["citizen", "citizens"],
        shortDef: "A person who belongs to a community with rights and duties.",
        memoryTip: "Think of 'city': someone who helps care for their community.",
        dailyExample: "Keeping the park clean makes you a great citizen.",
        yesCaption: "Active person joining community life.",
        noCaption: "Person cut off from the community.",
        speechKeywords: ["person", "community", "city", "country", "rights", "duties", "respect", "help"]
      },
      pt: {
        word: "Cidadão",
        aliases: ["cidadao", "cidada", "cidadaos", "cidadas"],
        shortDef: "Pessoa que faz parte de uma comunidade, com direitos e deveres.",
        memoryTip: "Vem de «cidade»: quem convive e cuida do lugar onde mora.",
        dailyExample: "Respeitar os vizinhos e cuidar da praça é ser cidadão.",
        yesCaption: "Pessoa ativa que participa do bairro.",
        noCaption: "Pessoa isolada sem participar.",
        speechKeywords: ["pessoa", "comunidade", "cidade", "pais", "direitos", "deveres", "respeito"]
      },
      it: {
        word: "Cittadino",
        aliases: ["cittadino", "cittadina", "cittadini", "cittadine"],
        shortDef: "Persona che fa parte di una comunità, con diritti e doveri.",
        memoryTip: "Viene da «città»: chi vive nella comunità e se ne prende cura.",
        dailyExample: "Tenere pulito il parco ti rende un buon cittadino.",
        yesCaption: "Persona attiva nella sua comunità.",
        noCaption: "Persona isolata che non partecipa.",
        speechKeywords: ["persona", "comunita", "citta", "paese", "diritti", "doveri", "rispetto"]
      }
    },

    consenso: {
      id: "consenso",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--yes-soft)"/>' +
        '<circle cx="62" cy="64" r="16" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M56 68 Q62 74 68 68" fill="none" stroke="var(--svg-ink)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M38 128 C38 94 86 94 86 128 Z" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<circle cx="178" cy="64" r="16" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M172 68 Q178 74 184 68" fill="none" stroke="var(--svg-ink)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M154 128 C154 94 202 94 202 128 Z" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<circle cx="120" cy="72" r="24" fill="var(--svg-bg)" stroke="var(--yes-color)" stroke-width="4"/>' +
        '<polyline points="108,72 117,81 134,62" fill="none" stroke="var(--yes-color)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--no-soft)"/>' +
        '<circle cx="58" cy="64" r="16" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M52 72 Q58 66 64 72" fill="none" stroke="var(--svg-ink)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M34 128 C34 94 82 94 82 128 Z" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<circle cx="182" cy="64" r="16" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M176 72 Q182 66 188 72" fill="none" stroke="var(--svg-ink)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M158 128 C158 94 206 94 206 128 Z" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<polyline points="116,38 130,62 110,80 128,110" fill="none" stroke="var(--no-color)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>',
      es: {
        word: "Consenso",
        aliases: ["consenso"],
        shortDef: "Acuerdo al que llega un grupo tras escuchar a todos con respeto.",
        memoryTip: "«Con» = juntos. Ponerse de acuerdo sin pelear.",
        dailyExample: "Dos amigos eligen una película que les gusta a los dos.",
        yesCaption: "Dialogan hasta llegar a un acuerdo.",
        noCaption: "Discuten sin escucharse.",
        speechKeywords: ["acuerdo", "juntos", "escuchar", "dialogo", "paz", "grupo", "decidir"]
      },
      en: {
        word: "Consensus",
        aliases: ["consensus"],
        shortDef: "An agreement a group reaches by listening to everyone.",
        memoryTip: "Agreeing together without fighting.",
        dailyExample: "Two friends pick a movie they both want to watch.",
        yesCaption: "Talking kindly to agree together.",
        noCaption: "Arguing without listening.",
        speechKeywords: ["agree", "agreement", "together", "listen", "group", "peace", "fair"]
      },
      pt: {
        word: "Consenso",
        aliases: ["consenso"],
        shortDef: "Acordo que um grupo faz depois de ouvir todos com respeito.",
        memoryTip: "Combinar algo bom para todos sem brigar.",
        dailyExample: "Dois amigos escolhem um filme que os dois curtem.",
        yesCaption: "Conversam até chegar a um acordo.",
        noCaption: "Discutem sem se ouvir.",
        speechKeywords: ["acordo", "juntos", "ouvir", "respeito", "grupo", "paz", "combinar"]
      },
      it: {
        word: "Consenso",
        aliases: ["consenso"],
        shortDef: "Accordo che un gruppo trova ascoltando tutti con rispetto.",
        memoryTip: "Mettersi d'accordo insieme senza litigare.",
        dailyExample: "Due amici scelgono un film che piace a entrambi.",
        yesCaption: "Parlano fino a trovare un accordo.",
        noCaption: "Litigano senza ascoltarsi.",
        speechKeywords: ["accordo", "insieme", "ascoltare", "gruppo", "pace", "rispetto"]
      }
    },

    unanime: {
      id: "unanime",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<rect x="14" y="14" width="212" height="132" rx="22" fill="var(--yes-soft)"/>' +
        '<rect x="86" y="18" width="68" height="24" rx="12" fill="var(--yes-color)"/>' +
        '<text x="120" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">5 / 5</text>' +
        /* 5 personas alzando la mano felices */
        '<g stroke="var(--svg-ink)" stroke-width="2.4" stroke-linecap="round">' +
        '<line x1="36" y1="108" x2="36" y2="66" stroke="var(--yes-color)" stroke-width="5"/>' +
        '<circle cx="44" cy="94" r="10" fill="var(--svg-bg)"/><path d="M30 136 C30 114 58 114 58 136 Z" fill="var(--yes-color)"/>' +
        '<line x1="74" y1="108" x2="74" y2="62" stroke="var(--yes-color)" stroke-width="5"/>' +
        '<circle cx="82" cy="94" r="10" fill="var(--svg-bg)"/><path d="M68 136 C68 114 96 114 96 136 Z" fill="var(--yes-color)"/>' +
        '<line x1="112" y1="108" x2="112" y2="58" stroke="var(--yes-color)" stroke-width="5"/>' +
        '<circle cx="120" cy="94" r="10" fill="var(--svg-bg)"/><path d="M106 136 C106 114 134 114 134 136 Z" fill="var(--yes-color)"/>' +
        '<line x1="150" y1="108" x2="150" y2="62" stroke="var(--yes-color)" stroke-width="5"/>' +
        '<circle cx="158" cy="94" r="10" fill="var(--svg-bg)"/><path d="M144 136 C144 114 172 114 172 136 Z" fill="var(--yes-color)"/>' +
        '<line x1="188" y1="108" x2="188" y2="66" stroke="var(--yes-color)" stroke-width="5"/>' +
        '<circle cx="196" cy="94" r="10" fill="var(--svg-bg)"/><path d="M182 136 C182 114 210 114 210 136 Z" fill="var(--yes-color)"/>' +
        '</g>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<rect x="14" y="14" width="212" height="132" rx="22" fill="var(--no-soft)"/>' +
        '<rect x="86" y="18" width="68" height="24" rx="12" fill="var(--no-color)"/>' +
        '<text x="120" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">2 / 5</text>' +
        /* Solo 2 personas alzan la mano, 3 no */
        '<g stroke="var(--svg-ink)" stroke-width="2.4" stroke-linecap="round">' +
        '<line x1="36" y1="108" x2="36" y2="64" stroke="var(--no-color)" stroke-width="5"/>' +
        '<circle cx="44" cy="94" r="10" fill="var(--svg-bg)"/><path d="M30 136 C30 114 58 114 58 136 Z" fill="var(--no-color)"/>' +
        '<line x1="74" y1="108" x2="74" y2="64" stroke="var(--no-color)" stroke-width="5"/>' +
        '<circle cx="82" cy="94" r="10" fill="var(--svg-bg)"/><path d="M68 136 C68 114 96 114 96 136 Z" fill="var(--no-color)"/>' +
        /* 3 personas sin levantar la mano */
        '<circle cx="120" cy="96" r="10" fill="var(--svg-neutral)"/><path d="M106 136 C106 116 134 116 134 136 Z" fill="var(--svg-neutral)"/>' +
        '<circle cx="158" cy="96" r="10" fill="var(--svg-neutral)"/><path d="M144 136 C144 116 172 116 172 136 Z" fill="var(--svg-neutral)"/>' +
        '<circle cx="196" cy="96" r="10" fill="var(--svg-neutral)"/><path d="M182 136 C182 116 210 116 210 136 Z" fill="var(--svg-neutral)"/>' +
        '</g>' +
        '</svg>',
      es: {
        word: "Unánime",
        aliases: ["unanime", "unanimes"],
        shortDef: "Cuando todas las personas de un grupo están de acuerdo, sin excepciones.",
        memoryTip: "«Un» = una sola opinión: los 5 de 5 levantan la mano.",
        dailyExample: "Si los 5 amigos eligen pizza, la decisión es unánime.",
        yesCaption: "5 de 5 personas levantan la mano: todos de acuerdo.",
        noCaption: "Solo 2 de 5 personas levantan la mano.",
        speechKeywords: ["todos", "acuerdo", "igual", "nadie", "grupo", "cinco", "opinion", "juntos"]
      },
      en: {
        word: "Unanimous",
        aliases: ["unanimous"],
        shortDef: "When every single person in a group agrees, with no exceptions.",
        memoryTip: "All 5 out of 5 raise their hands together.",
        dailyExample: "When all 5 friends pick pizza, the choice is unanimous.",
        yesCaption: "All 5 out of 5 raise their hands: everyone agrees.",
        noCaption: "Only 2 out of 5 raise their hands.",
        speechKeywords: ["everyone", "all", "agree", "group", "five", "together", "same"]
      },
      pt: {
        word: "Unânime",
        aliases: ["unanime", "unanimes"],
        shortDef: "Quando todas as pessoas do grupo concordam, sem exceção.",
        memoryTip: "Todos os 5 de 5 levantam a mão juntos.",
        dailyExample: "Se os 5 amigos escolhem pizza, a escolha é unânime.",
        yesCaption: "5 de 5 pessoas levantam a mão: todos concordam.",
        noCaption: "Apenas 2 de 5 pessoas levantam a mão.",
        speechKeywords: ["todos", "concordam", "acordo", "grupo", "cinco", "juntos"]
      },
      it: {
        word: "Unanime",
        aliases: ["unanime", "unanimi"],
        shortDef: "Quando tutte le persone del gruppo sono d'accordo, nessuna esclusa.",
        memoryTip: "Tutti e 5 su 5 alzano la mano insieme.",
        dailyExample: "Se tutti e 5 gli amici scelgono la pizza, la scelta è unanime.",
        yesCaption: "5 persone su 5 alzano la mano: tutti d'accordo.",
        noCaption: "Solo 2 persone su 5 alzano la mano.",
        speechKeywords: ["tutti", "accordo", "gruppo", "cinque", "insieme", "uguale"]
      }
    },

    ecosistema: {
      id: "ecosistema",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--yes-soft)"/>' +
        '<circle cx="184" cy="38" r="14" fill="var(--yes-color)"/>' +
        '<rect x="54" y="82" width="16" height="44" rx="4" fill="var(--svg-ink)"/>' +
        '<circle cx="62" cy="64" r="26" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<path d="M24 122 Q76 106 124 122 T216 122 L216 144 L24 144 Z" fill="var(--yes-color)" opacity="0.5"/>' +
        '<ellipse cx="154" cy="108" rx="20" ry="11" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<polygon points="172,108 186,98 186,118" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '<circle cx="146" cy="105" r="2.5" fill="var(--svg-ink)"/>' +
        '<path d="M116 44 Q124 36 132 44 Q140 36 148 44" fill="none" stroke="var(--svg-ink)" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--no-soft)"/>' +
        '<rect x="34" y="34" width="172" height="98" rx="14" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<line x1="34" y1="102" x2="206" y2="102" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<rect x="100" y="64" width="40" height="38" rx="4" fill="var(--no-color)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<path d="M54 54 L72 72 M72 54 L54 72" stroke="var(--no-color)" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M168 54 L186 72 M186 54 L168 72" stroke="var(--no-color)" stroke-width="4" stroke-linecap="round"/>' +
        '</svg>',
      es: {
        word: "Ecosistema",
        aliases: ["ecosistema", "ecosistemas"],
        shortDef: "Lugar natural donde animales, plantas, agua y tierra se ayudan entre sí.",
        memoryTip: "«Eco» = casa: la gran casa compartida de la naturaleza.",
        dailyExample: "Un río con peces, árboles en la orilla y sol es un ecosistema.",
        yesCaption: "Árboles, agua, sol y animales en equilibrio.",
        noCaption: "Bloque gris vacío sin naturaleza.",
        speechKeywords: ["animales", "plantas", "agua", "naturaleza", "lugar", "viven", "tierra", "equilibrio"]
      },
      en: {
        word: "Ecosystem",
        aliases: ["ecosystem", "ecosystems"],
        shortDef: "A natural place where animals, plants, water, and soil live together.",
        memoryTip: "'Eco' = home: nature's shared home.",
        dailyExample: "A river with fish, trees, and sunlight is an ecosystem.",
        yesCaption: "Trees, water, sun, and animals in balance.",
        noCaption: "Empty gray block with no living nature.",
        speechKeywords: ["animals", "plants", "water", "nature", "place", "live", "soil", "balance"]
      },
      pt: {
        word: "Ecossistema",
        aliases: ["ecossistema", "ecossistemas"],
        shortDef: "Lugar natural onde animais, plantas, água e solo vivem se ajudando.",
        memoryTip: "«Eco» = casa: a casa compartilhada da natureza.",
        dailyExample: "Um rio com peixes, árvores e sol forma um ecossistema.",
        yesCaption: "Árvores, água, sol e animais em equilíbrio.",
        noCaption: "Bloco cinza vazio sem natureza.",
        speechKeywords: ["animais", "plantas", "agua", "natureza", "lugar", "vivem", "solo"]
      },
      it: {
        word: "Ecosistema",
        aliases: ["ecosistema", "ecosistemi"],
        shortDef: "Luogo naturale dove animali, piante, acqua e terra si aiutano.",
        memoryTip: "«Eco» = casa: la grande casa della natura.",
        dailyExample: "Un fiume con pesci, alberi e sole forma un ecosistema.",
        yesCaption: "Alberi, acqua, sole e animali in equilibrio.",
        noCaption: "Blocco vuoto senza vita né natura.",
        speechKeywords: ["animali", "piante", "acqua", "natura", "luogo", "vivono", "terra"]
      }
    },

    habitat: {
      id: "habitat",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--yes-soft)"/>' +
        '<path d="M28 112 L212 112" stroke="var(--svg-ink)" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M74 112 C74 74 166 74 166 112 Z" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<circle cx="108" cy="70" r="15" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<polygon points="122,67 136,71 122,76" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '<circle cx="111" cy="67" r="2.5" fill="var(--svg-ink)"/>' +
        '<circle cx="142" cy="78" r="11" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<path d="M182 112 C188 94 206 90 208 104 C200 112 190 114 182 112 Z" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--no-soft)"/>' +
        '<rect x="64" y="30" width="112" height="100" rx="12" fill="var(--svg-bg)" stroke="var(--no-color)" stroke-width="4.5"/>' +
        '<line x1="92" y1="30" x2="92" y2="130" stroke="var(--no-color)" stroke-width="3.5"/>' +
        '<line x1="120" y1="30" x2="120" y2="130" stroke="var(--no-color)" stroke-width="3.5"/>' +
        '<line x1="148" y1="30" x2="148" y2="130" stroke="var(--no-color)" stroke-width="3.5"/>' +
        '<circle cx="120" cy="86" r="16" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '</svg>',
      es: {
        word: "Hábitat",
        aliases: ["habitat", "habitats"],
        shortDef: "Hogar natural donde un animal o planta encuentra comida y refugio.",
        memoryTip: "Viene de «habitar»: el hogar seguro donde vive un ser vivo.",
        dailyExample: "Un nido en un árbol es parte del hábitat de un pájaro.",
        yesCaption: "Pájaro libre y seguro en su nido natural.",
        noCaption: "Animal encerrado en una jaula.",
        speechKeywords: ["hogar", "casa", "vive", "animal", "refugio", "comida", "seguro", "natural"]
      },
      en: {
        word: "Habitat",
        aliases: ["habitat", "habitats"],
        shortDef: "The natural home where an animal or plant finds food and safety.",
        memoryTip: "A safe natural home for animals and plants.",
        dailyExample: "A nest on a branch is part of a bird's habitat.",
        yesCaption: "Bird safe in its natural nest.",
        noCaption: "Animal locked inside a cage.",
        speechKeywords: ["home", "live", "animal", "shelter", "food", "safe", "natural", "place"]
      },
      pt: {
        word: "Habitat",
        aliases: ["habitat", "habitats"],
        shortDef: "Lar natural onde um animal ou planta tem comida e abrigo.",
        memoryTip: "Lembra «habitar»: o lugar natural onde o animal mora.",
        dailyExample: "Um ninho na árvore faz parte do habitat do pássaro.",
        yesCaption: "Pássaro livre em seu ninho natural.",
        noCaption: "Animal preso em uma gaiola.",
        speechKeywords: ["lar", "casa", "mora", "vive", "animal", "abrigo", "comida", "natural"]
      },
      it: {
        word: "Habitat",
        aliases: ["habitat"],
        shortDef: "Casa naturale dove un animale o una pianta trova cibo e riparo.",
        memoryTip: "Somiglia ad «abitare»: la casa naturale degli animali.",
        dailyExample: "Un nido su un ramo fa parte dell'habitat di un uccellino.",
        yesCaption: "Uccellino al sicuro nel suo nido.",
        noCaption: "Animale chiuso in gabbia.",
        speechKeywords: ["casa", "vive", "animale", "riparo", "cibo", "sicuro", "naturale"]
      }
    },

    reciclaje: {
      id: "reciclaje",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--yes-soft)"/>' +
        '<rect x="40" y="64" width="54" height="70" rx="10" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<rect x="146" y="64" width="54" height="70" rx="10" fill="var(--svg-bg)" stroke="var(--yes-color)" stroke-width="3.5"/>' +
        '<path d="M108 38 A20 20 0 1 1 100 72" fill="none" stroke="var(--yes-color)" stroke-width="4.5" stroke-linecap="round"/>' +
        '<polygon points="98,77 93,63 107,68" fill="var(--yes-color)"/>' +
        '<rect x="54" y="34" width="26" height="22" rx="4" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<rect x="163" y="30" width="20" height="26" rx="6" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--no-soft)"/>' +
        '<line x1="26" y1="128" x2="214" y2="128" stroke="var(--svg-ink)" stroke-width="3.5" stroke-linecap="round"/>' +
        '<polygon points="50,128 84,72 138,82 184,128" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<rect x="92" y="96" width="28" height="18" rx="3" transform="rotate(-18 106 105)" fill="var(--no-color)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '<circle cx="144" cy="110" r="12" fill="var(--no-color)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '<path d="M174 34 L196 56 M196 34 L174 56" stroke="var(--no-color)" stroke-width="5" stroke-linecap="round"/>' +
        '</svg>',
      es: {
        word: "Reciclaje",
        aliases: ["reciclaje", "reciclar"],
        shortDef: "Separar papel, vidrio o plástico para crear cosas nuevas.",
        memoryTip: "«Re-ciclo»: el objeto vuelve a vivir en vez de ser basura.",
        dailyExample: "Poner las botellas de plástico en su contenedor separado.",
        yesCaption: "Materiales separados en contenedores.",
        noCaption: "Basura mezclada y tirada en el suelo.",
        speechKeywords: ["separar", "basura", "plastico", "papel", "vidrio", "contenedor", "reusar", "nueva"]
      },
      en: {
        word: "Recycling",
        aliases: ["recycling", "recycle"],
        shortDef: "Sorting paper, glass, or plastic so they become new things.",
        memoryTip: "'Re-cycle': giving old items a brand-new life.",
        dailyExample: "Putting plastic bottles in the recycling bin.",
        yesCaption: "Items sorted neatly into bins.",
        noCaption: "Mixed trash dumped on the ground.",
        speechKeywords: ["sort", "paper", "plastic", "glass", "bin", "reuse", "new", "trash"]
      },
      pt: {
        word: "Reciclagem",
        aliases: ["reciclagem", "reciclar"],
        shortDef: "Separar papel, vidro ou plástico para criar coisas novas.",
        memoryTip: "«Re-ciclo»: o material ganha uma vida nova.",
        dailyExample: "Colocar garrafas plásticas na lixeira certa.",
        yesCaption: "Materiais separados em lixeiras.",
        noCaption: "Lixo misturado jogado no chão.",
        speechKeywords: ["separar", "lixo", "plastico", "papel", "vidro", "reaproveitar", "novo"]
      },
      it: {
        word: "Riciclo",
        aliases: ["riciclo", "riciclare", "riciclaggio"],
        shortDef: "Separare carta, vetro o plastica per creare oggetti nuovi.",
        memoryTip: "«Ri-ciclo»: un oggetto vecchio inizia una nuova vita.",
        dailyExample: "Mettere le bottiglie di plastica nel bidone giusto.",
        yesCaption: "Materiali separati nei contenitori.",
        noCaption: "Rifiuti mescolati buttati per terra.",
        speechKeywords: ["separare", "rifiuti", "plastica", "carta", "vetro", "nuovo", "riutilizzare"]
      }
    },

    metafora: {
      id: "metafora",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--yes-soft)"/>' +
        '<circle cx="68" cy="82" r="28" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<text x="120" y="90" text-anchor="middle" font-size="28" font-weight="800" fill="var(--svg-ink)">≈</text>' +
        '<circle cx="172" cy="82" r="28" fill="var(--svg-bg)" stroke="var(--yes-color)" stroke-width="4.5"/>' +
        '<circle cx="172" cy="82" r="17" fill="none" stroke="var(--yes-color)" stroke-width="2.5" stroke-dasharray="4 3"/>' +
        '<text x="172" y="88" text-anchor="middle" font-size="18" font-weight="800" fill="var(--svg-ink)">★</text>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--no-soft)"/>' +
        '<rect x="38" y="54" width="58" height="54" rx="10" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<text x="120" y="90" text-anchor="middle" font-size="28" font-weight="800" fill="var(--no-color)">=</text>' +
        '<rect x="144" y="54" width="58" height="54" rx="10" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<rect x="54" y="70" width="26" height="22" rx="4" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '<rect x="160" y="70" width="26" height="22" rx="4" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '</svg>',
      es: {
        word: "Metáfora",
        aliases: ["metafora", "metaforas"],
        shortDef: "Comparar dos cosas distintas con imaginación para expresar una idea.",
        memoryTip: "Usar la imaginación: decir que el sol es una moneda de oro.",
        dailyExample: "Decir «eres un sol» para expresar que alguien es muy amable.",
        yesCaption: "Comparación creativa: sol como moneda brillante.",
        noCaption: "Frase literal sin imaginación (caja = caja).",
        speechKeywords: ["comparar", "imaginacion", "parece", "dos cosas", "poesia", "bonito", "sol", "moneda"]
      },
      en: {
        word: "Metaphor",
        aliases: ["metaphor", "metaphors"],
        shortDef: "Comparing two different things creatively to paint an idea.",
        memoryTip: "Use imagination: calling the sun a gold coin.",
        dailyExample: "Saying 'you are a star' when someone does great.",
        yesCaption: "Creative comparison: sun as a shining coin.",
        noCaption: "Plain literal match with no imagination.",
        speechKeywords: ["compare", "imagination", "two things", "creative", "sun", "coin", "picture"]
      },
      pt: {
        word: "Metáfora",
        aliases: ["metafora", "metaforas"],
        shortDef: "Comparar duas coisas diferentes com imaginação.",
        memoryTip: "Dizer que o sol é uma moeda brilhante de ouro.",
        dailyExample: "Dizer «tempo é ouro» é usar uma metáfora.",
        yesCaption: "Comparação criativa: sol como moeda.",
        noCaption: "Frase literal sem imaginação.",
        speechKeywords: ["comparar", "imaginacao", "duas coisas", "poesia", "sol", "moeda"]
      },
      it: {
        word: "Metafora",
        aliases: ["metafora", "metafore"],
        shortDef: "Paragonare due cose diverse con fantasia.",
        memoryTip: "Dire che il sole è una moneta d'oro splendente.",
        dailyExample: "Dire «sei un leone» a chi è coraggioso.",
        yesCaption: "Paragone creativo: sole come moneta.",
        noCaption: "Frase letterale senza fantasia.",
        speechKeywords: ["paragonare", "fantasia", "due cose", "immagine", "sole", "moneta"]
      }
    },

    protagonista: {
      id: "protagonista",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<polygon points="120,10 54,148 186,148" fill="var(--yes-soft)"/>' +
        '<polygon points="120,18 126,32 142,32 130,41 134,56 120,47 106,56 110,41 98,32 114,32" fill="var(--yes-color)"/>' +
        '<circle cx="120" cy="78" r="18" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M113 82 Q120 88 127 82" fill="none" stroke="var(--svg-ink)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M88 140 C88 102 152 102 152 140 Z" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<circle cx="48" cy="100" r="11" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '<circle cx="192" cy="100" r="11" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--no-soft)"/>' +
        '<rect x="34" y="34" width="172" height="92" rx="14" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '<path d="M52 116 L90 66 L128 116 Z" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '<circle cx="182" cy="102" r="9" fill="var(--no-color)" stroke="var(--svg-ink)" stroke-width="2"/>' +
        '<path d="M168 44 L186 62 M186 44 L168 62" stroke="var(--no-color)" stroke-width="4" stroke-linecap="round"/>' +
        '</svg>',
      es: {
        word: "Protagonista",
        aliases: ["protagonista", "protagonistas"],
        shortDef: "Personaje principal sobre quien trata una historia o película.",
        memoryTip: "Es la estrella central que vive la aventura principal.",
        dailyExample: "En Spider-Man, Peter Parker es el protagonista.",
        yesCaption: "Personaje principal en el centro.",
        noCaption: "Alguien al fondo que casi no aparece.",
        speechKeywords: ["principal", "personaje", "historia", "cuento", "estrella", "centro", "pelicula"]
      },
      en: {
        word: "Protagonist",
        aliases: ["protagonist", "protagonists"],
        shortDef: "The main character a story, book, or movie is about.",
        memoryTip: "The star character at the center of the story.",
        dailyExample: "In Spider-Man, Peter Parker is the protagonist.",
        yesCaption: "Main character at the center.",
        noCaption: "Tiny background figure who barely appears.",
        speechKeywords: ["main", "character", "story", "movie", "star", "center", "hero"]
      },
      pt: {
        word: "Protagonista",
        aliases: ["protagonista", "protagonistas"],
        shortDef: "Personagem principal sobre quem a história acontece.",
        memoryTip: "É a estrela principal no centro da aventura.",
        dailyExample: "No Homem-Aranha, Peter Parker é o protagonista.",
        yesCaption: "Personagem principal no centro.",
        noCaption: "Alguém no fundo que quase não aparece.",
        speechKeywords: ["principal", "personagem", "historia", "conto", "filme", "estrela", "centro"]
      },
      it: {
        word: "Protagonista",
        aliases: ["protagonista", "protagonisti", "protagoniste"],
        shortDef: "Personaggio principale su cui ruota la storia o il film.",
        memoryTip: "È la stella al centro dell'avventura.",
        dailyExample: "In Spider-Man, Peter Parker è il protagonista.",
        yesCaption: "Personaggio principale al centro.",
        noCaption: "Figura sullo sfondo che appare appena.",
        speechKeywords: ["principale", "personaggio", "storia", "fiaba", "film", "centro"]
      }
    },

    empatia: {
      id: "empatia",
      svgYes:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--yes-soft)"/>' +
        '<circle cx="76" cy="64" r="16" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M70 68 Q76 74 82 68" fill="none" stroke="var(--svg-ink)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M50 132 C50 96 102 96 102 132 Z" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<circle cx="164" cy="64" r="16" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M158 68 Q164 74 170 68" fill="none" stroke="var(--svg-ink)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M138 132 C138 96 190 96 190 132 Z" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M120 52 C112 38 94 44 100 60 C104 70 120 82 120 82 C120 82 136 70 140 60 C146 44 128 38 120 52 Z" fill="var(--yes-color)" stroke="var(--svg-ink)" stroke-width="2.5"/>' +
        '</svg>',
      svgNo:
        '<svg viewBox="0 0 240 160" aria-hidden="true">' +
        '<circle cx="120" cy="82" r="64" fill="var(--no-soft)"/>' +
        '<circle cx="64" cy="66" r="16" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M58 74 Q64 68 70 74" fill="none" stroke="var(--svg-ink)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M40 132 C40 96 88 96 88 132 Z" fill="var(--svg-neutral)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<circle cx="176" cy="66" r="16" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<path d="M152 132 C152 96 200 96 200 132 Z" fill="var(--no-color)" stroke="var(--svg-ink)" stroke-width="3"/>' +
        '<line x1="120" y1="26" x2="120" y2="134" stroke="var(--no-color)" stroke-width="6" stroke-linecap="round"/>' +
        '</svg>',
      es: {
        word: "Empatía",
        aliases: ["empatia"],
        shortDef: "Entender cómo se siente otra persona y acompañarla con respeto.",
        memoryTip: "Ponerte en los zapatos del otro para comprenderlo.",
        dailyExample: "Escuchar a un amigo cuando está triste muestra empatía.",
        yesCaption: "Escuchar y acompañar con cariño.",
        noCaption: "Dar la espalda y levantar un muro.",
        speechKeywords: ["sentir", "siente", "emociones", "entender", "escuchar", "ayudar", "otro", "ponerse", "zapatos"]
      },
      en: {
        word: "Empathy",
        aliases: ["empathy"],
        shortDef: "Understanding how someone else feels and caring about them.",
        memoryTip: "Stepping into someone else's shoes.",
        dailyExample: "Listening kindly when a friend feels sad shows empathy.",
        yesCaption: "Listening with care and kindness.",
        noCaption: "Turning away behind a wall.",
        speechKeywords: ["feel", "feelings", "understand", "care", "kind", "listen", "help", "shoes", "other"]
      },
      pt: {
        word: "Empatia",
        aliases: ["empatia"],
        shortDef: "Entender como outra pessoa se sente e acolher com respeito.",
        memoryTip: "Se colocar no lugar do outro.",
        dailyExample: "Ouvir um amigo triste com carinho mostra empatia.",
        yesCaption: "Ouvir e acolher com carinho.",
        noCaption: "Virar as costas sem se importar.",
        speechKeywords: ["sentir", "sente", "emocoes", "entender", "ouvir", "lugar", "carinho", "outro"]
      },
      it: {
        word: "Empatia",
        aliases: ["empatia"],
        shortDef: "Capire come si sente un'altra persona e starle vicino.",
        memoryTip: "Mettersi nei panni dell'altro.",
        dailyExample: "Ascoltare un amico triste mostra vera empatia.",
        yesCaption: "Ascoltare e capire con gentilezza.",
        noCaption: "Voltare le spalle alzando un muro.",
        speechKeywords: ["sentire", "sente", "emozioni", "capire", "ascoltare", "panni", "altro", "gentilezza"]
      }
    }
  };

  const ALIAS_INDEX = {};
  Object.keys(DICTIONARY).forEach(function (id) {
    const entry = DICTIONARY[id];
    ["es", "en", "pt", "it"].forEach(function (lang) {
      const pack = entry[lang];
      if (!pack) return;
      ALIAS_INDEX[normalizeText(pack.word)] = id;
      (pack.aliases || []).forEach(function (alias) {
        ALIAS_INDEX[normalizeText(alias)] = id;
      });
    });
  });

  function findByWord(rawWord) {
    const key = normalizeText(rawWord);
    if (!key) return null;
    const id = ALIAS_INDEX[key];
    return id ? DICTIONARY[id] : null;
  }

  function getById(id) {
    return DICTIONARY[id] || null;
  }

  function getLocalizedEntry(id, lang) {
    const entry = DICTIONARY[id];
    if (!entry) return null;
    const pack = entry[lang] || entry.es;
    return {
      id: entry.id,
      svgYes: entry.svgYes,
      svgNo: entry.svgNo,
      word: pack.word,
      aliases: pack.aliases,
      shortDef: pack.shortDef,
      memoryTip: pack.memoryTip,
      dailyExample: pack.dailyExample,
      yesCaption: pack.yesCaption,
      noCaption: pack.noCaption,
      speechKeywords: pack.speechKeywords
    };
  }

  function getAllIds() {
    return Object.keys(DICTIONARY);
  }

  global.SALA_DICT = {
    normalizeText: normalizeText,
    findByWord: findByWord,
    getById: getById,
    getLocalizedEntry: getLocalizedEntry,
    getAllIds: getAllIds
  };
})(window);

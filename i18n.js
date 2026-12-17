/* ==========================================================================
   SALA — i18n.js
   Micro-textos cortos, cálidos y directos en 4 idiomas:
   Español (es), English (en), Português (pt), Italiano (it).
   Incluye textos escolares en versión original y versión fácil.
   ========================================================================== */

(function (global) {
  "use strict";

  const I18N = {
    es: {
      speechLang: "es-ES",
      nav: {
        back: "Volver",
        settings: "Ajustes"
      },
      home: {
        subtitle: "Lectura a tu ritmo",
        greeting: "¡Hola! ¿Qué quieres hacer hoy?",
        readNew: "Leer un texto nuevo",
        readNewDesc: "Toma una foto a tu libro para entenderlo mejor.",
        scanCta: "Escanear libro",
        myWords: "Mis palabras",
        savedZero: "0 palabras guardadas",
        savedOne: "1 palabra guardada",
        savedMany: "{count} palabras guardadas",
        quiz: "Ponerme a prueba",
        quizSub: "Practica cuando tú quieras",
        autonomyLabel: "Nivel de autonomía",
        autonomyHint: "Sube con cada lectura y palabra guardada.",
        autonomyMaster: "¡Genial! Lees con mucha autonomía."
      },
      settings: {
        title: "Ajustes",
        colorProfile: "Colores de pantalla",
        themeHighContrast: "Estándar",
        themeHighContrastDesc: "Alto contraste",
        themeDeuteranopia: "Daltonismo Rojo-Verde",
        themeDeuteranopiaDesc: "Azul y ámbar",
        themeTritanopia: "Daltonismo Azul-Amarillo",
        themeTritanopiaDesc: "Turquesa y rosa",
        themeSoftCream: "Fondo Crema Suave",
        themeSoftCreamDesc: "Menos brillo",
        readingSupport: "Letra y voz",
        dyslexicLabel: "Letra OpenDyslexic",
        dyslexicDesc: "Letras más claras y separadas",
        speedLabel: "Velocidad de voz",
        testVoice: "Probar voz",
        testVoiceSample: "Hola, así suena mi voz a esta velocidad.",
        languageLabel: "Idioma",
        savedNotice: "Listo, guardado."
      },
      scanner: {
        title: "Escanear libro",
        subtitle: "Captura una o varias páginas para leer más fácil.",
        scanPages: "Escanear página o páginas",
        scanPagesHint: "Usa tu cámara y suma las páginas que necesites",
        uploadImage: "Subir imagen",
        uploadImageHint: "Elige una o varias fotos de tu galería",
        takePhoto: "Capturar página",
        addAnotherPage: "Sumar otra página",
        closeCamera: "Listo",
        pagesCountOne: "1 página lista",
        pagesCountMany: "{count} páginas listas",
        pageTag: "Pág. {num}",
        removePage: "Quitar página",
        readySampleLabel: "Texto de ejemplo listo:",
        cameraUnavailableTitle: "No pudimos abrir tu cámara",
        cameraUnavailableDesc: "No pasa nada. Puedes subir una imagen desde tu dispositivo o probar con un texto de ejemplo abajo.",
        samplesToggle: "¿No tienes tu libro a mano? Probar con texto de ejemplo",
        samplesHide: "Ocultar textos de ejemplo",
        editToggle: "Corregir texto antes de leer",
        editHide: "Ocultar texto",
        editLabel: "Tu texto",
        startReading: "Empezar a leer",
        customSubject: "Tu libro",
        customTitle: "Páginas escaneadas",
        cameraCaptured: "Página agregada. Puedes sumar más o empezar a leer.",
        imageLoaded: "Imagen agregada. Puedes sumar más o empezar a leer.",
        emptyTextError: "Captura una página, sube una imagen o elige un texto de ejemplo."
      },
      lesson: {
        originalText: "Texto original",
        originalSub: "Del libro",
        easyText: "Texto fácil",
        easySub: "Más claro",
        listenParagraph: "Escuchar",
        pauseAudio: "Pausar",
        resumeAudio: "Seguir",
        stopAudio: "Parar",
        tapHint: "Toca cualquier palabra difícil para ver qué significa.",
        markRead: "Terminé de leer",
        readCompleted: "¡Muy bien! Subió tu Nivel de autonomía.",
        speechNotSupported: "Este navegador no tiene voz."
      },
      toast: {
        glossaryTag: "Palabra clave",
        generalTag: "Palabra del texto",
        genericDef: "Toca «Escuchar» para oír «{word}» o guárdala para repasarla.",
        listen: "Escuchar",
        visualGlossary: "Ver dibujo (SÍ / NO)",
        saveWord: "Guardar en Mis palabras",
        savedWord: "Guardada",
        wordAddedNotice: "Guardaste «{word}».",
        wordRemovedNotice: "Quitaste «{word}»."
      },
      glossary: {
        listen: "Escuchar",
        noLabel: "NO es",
        yesLabel: "SÍ es",
        memoryTipTitle: "Truco para recordar",
        exampleTitle: "En la vida diaria",
        returnToReading: "Volver a la lectura",
        noCaptionPrefix: "No es: ",
        yesCaptionPrefix: "Sí es: "
      },
      repo: {
        title: "Mis palabras",
        summaryZero: "Aún no guardas palabras.",
        summaryOne: "1 palabra guardada.",
        summaryMany: "{count} palabras guardadas.",
        emptyTitle: "Tu lista está vacía",
        emptyDesc: "Toca una palabra al leer y guárdala aquí.",
        goRead: "Leer un texto",
        viewVisual: "Ver dibujo (SÍ / NO)",
        remove: "Quitar",
        customWordNote: "Guardada de tu lectura."
      },
      quiz: {
        title: "Ponerme a prueba",
        modeVisual: "Con dibujos",
        modeVoice: "Con mi voz",
        needWordsTitle: "Guarda una palabra primero",
        needWordsDesc: "Aquí practicas solo con las palabras que tú guardes.",
        promptVisual: "¿Cuál dibujo muestra esta palabra?",
        promptVoice: "Explica con tus palabras:",
        tapToSpeak: "Tocar y hablar",
        listening: "Te escucho…",
        youSaid: "Dijiste: «{text}»",
        micUnavailable: "Sin micrófono aquí. Escribe tu respuesta abajo.",
        placeholderFallback: "Escribe qué significa…",
        checkAnswer: "Listo",
        readyHint: "Sin prisa. Elige un dibujo o explícalo.",
        correctVisual: "¡Sí! Ese dibujo muestra «{word}».",
        gentleVisual: "¡Casi! El correcto era: {yesCaption}",
        correctVoice: "¡Muy bien! Explicaste genial «{word}».",
        gentleVoice: "¡Buen intento! Pista: {tip}",
        customQuizHint: "Practica explicando esta palabra con tu voz.",
        nextWord: "Siguiente",
        backHome: "Inicio",
        completedRound: "¡Terminaste! Repasaste todas tus palabras."
      },
      samples: [
        {
          id: "ciencias-fotosintesis",
          subjectId: "ciencias",
          subject: "Ciencias Naturales",
          title: "La fotosíntesis",
          originalText: "Las plantas realizan la fotosíntesis mediante un pigmento verde denominado clorofila, el cual absorbe la energía luminosa del sol para transformar el agua y el dióxido de carbono en nutrientes esenciales, liberando oxígeno hacia la atmósfera terrestre.",
          easyText: "Las plantas hacen su comida con la fotosíntesis. Sus hojas tienen clorofila, que les da color verde y atrapa la luz del sol. Con luz y agua, la planta crece y suelta oxígeno limpio al aire para respirar."
        },
        {
          id: "sociales-democracia",
          subjectId: "sociales",
          subject: "Ciencias Sociales",
          title: "Decidir en grupo",
          originalText: "La democracia constituye un sistema de organización política en el que cada ciudadano participa activamente en las decisiones colectivas, promoviendo el diálogo respetuoso para alcanzar un consenso o una decisión unánime que beneficie a toda la comunidad.",
          easyText: "En una democracia, todas las personas tienen voz para decidir juntas. Cada ciudadano puede opinar y votar con respeto. Si nos escuchamos, logramos un consenso, y cuando todos están de acuerdo, la decisión es unánime."
        },
        {
          id: "ecologia-ecosistema",
          subjectId: "ecologia",
          subject: "Ecología",
          title: "Cuidar el planeta",
          originalText: "Un ecosistema integra a los organismos vivos con el entorno físico que conforman su hábitat natural. Practicar el reciclaje cotidiano reduce la acumulación de residuos y protege el equilibrio de ríos, bosques y ciudades.",
          easyText: "Un ecosistema es un lugar donde animales, plantas, agua y tierra se ayudan entre sí. Cada animal necesita un hábitat seguro para vivir. Con el reciclaje de papel y plástico cuidamos la naturaleza."
        },
        {
          id: "lengua-relato",
          subjectId: "lengua",
          subject: "Lengua y Literatura",
          title: "Leer historias",
          originalText: "En una narración literaria, el protagonista enfrenta diversos desafíos que el autor describe a menudo mediante una metáfora expresiva. Leer sobre las vivencias ajenas fortalece la empatía hacia otras personas.",
          easyText: "En un cuento, el protagonista es el personaje principal. A veces el autor usa una metáfora, como decir que el sol es una moneda de oro. Leer historias desarrolla la empatía para entender cómo se sienten los demás."
        }
      ]
    },

    en: {
      speechLang: "en-US",
      nav: {
        back: "Back",
        settings: "Settings"
      },
      home: {
        subtitle: "Read at your own pace",
        greeting: "Hi! What do you want to do today?",
        readNew: "Read a new text",
        readNewDesc: "Take a photo of your book to understand it better.",
        scanCta: "Scan book",
        myWords: "My words",
        savedZero: "0 saved words",
        savedOne: "1 saved word",
        savedMany: "{count} saved words",
        quiz: "Test myself",
        quizSub: "Practice whenever you want",
        autonomyLabel: "Autonomy level",
        autonomyHint: "Grows with each reading and saved word.",
        autonomyMaster: "Awesome! You read with great independence."
      },
      settings: {
        title: "Settings",
        colorProfile: "Screen colors",
        themeHighContrast: "Standard",
        themeHighContrastDesc: "High contrast",
        themeDeuteranopia: "Red-Green Color-Blind",
        themeDeuteranopiaDesc: "Blue & amber",
        themeTritanopia: "Blue-Yellow Color-Blind",
        themeTritanopiaDesc: "Teal & rose",
        themeSoftCream: "Soft Cream",
        themeSoftCreamDesc: "Low glare",
        readingSupport: "Font & voice",
        dyslexicLabel: "OpenDyslexic font",
        dyslexicDesc: "Clearer, wider letters",
        speedLabel: "Voice speed",
        testVoice: "Test voice",
        testVoiceSample: "Hello, this is how my voice sounds at this speed.",
        languageLabel: "Language",
        savedNotice: "Saved."
      },
      scanner: {
        title: "Scan your book",
        subtitle: "Capture one or more pages to read easily.",
        scanPages: "Scan page or pages",
        scanPagesHint: "Use your camera and add as many pages as you need",
        uploadImage: "Upload image",
        uploadImageHint: "Pick one or more photos from your device",
        takePhoto: "Capture page",
        addAnotherPage: "Add another page",
        closeCamera: "Done",
        pagesCountOne: "1 page ready",
        pagesCountMany: "{count} pages ready",
        pageTag: "Page {num}",
        removePage: "Remove page",
        readySampleLabel: "Sample text ready:",
        cameraUnavailableTitle: "We couldn't open your camera",
        cameraUnavailableDesc: "No worries! You can upload an image from your device or try a sample text below.",
        samplesToggle: "Don't have your book handy? Try a sample text",
        samplesHide: "Hide sample texts",
        editToggle: "Edit text before reading",
        editHide: "Hide text",
        editLabel: "Your text",
        startReading: "Start reading",
        customSubject: "Your book",
        customTitle: "Scanned pages",
        cameraCaptured: "Page added. You can add more or start reading.",
        imageLoaded: "Image added. You can add more or start reading.",
        emptyTextError: "Scan a page, upload an image, or pick a sample text."
      },
      lesson: {
        originalText: "Original text",
        originalSub: "From book",
        easyText: "Easy text",
        easySub: "Clearer",
        listenParagraph: "Listen",
        pauseAudio: "Pause",
        resumeAudio: "Resume",
        stopAudio: "Stop",
        tapHint: "Tap any tricky word to see what it means.",
        markRead: "I finished reading",
        readCompleted: "Great job! Your autonomy level went up.",
        speechNotSupported: "Voice is not supported here."
      },
      toast: {
        glossaryTag: "Key word",
        generalTag: "Word from text",
        genericDef: "Tap 'Listen' to hear '{word}' or save it for later.",
        listen: "Listen",
        visualGlossary: "See drawing (YES / NO)",
        saveWord: "Save to My words",
        savedWord: "Saved",
        wordAddedNotice: "Saved '{word}'.",
        wordRemovedNotice: "Removed '{word}'."
      },
      glossary: {
        listen: "Listen",
        noLabel: "NO, not this",
        yesLabel: "YES, this",
        memoryTipTitle: "Memory trick",
        exampleTitle: "In daily life",
        returnToReading: "Back to reading",
        noCaptionPrefix: "Not this: ",
        yesCaptionPrefix: "Yes, this: "
      },
      repo: {
        title: "My words",
        summaryZero: "No saved words yet.",
        summaryOne: "1 saved word.",
        summaryMany: "{count} saved words.",
        emptyTitle: "Your list is empty",
        emptyDesc: "Tap any word while reading to save it here.",
        goRead: "Read a text",
        viewVisual: "See drawing (YES / NO)",
        remove: "Remove",
        customWordNote: "Saved from your reading."
      },
      quiz: {
        title: "Test myself",
        modeVisual: "Pick drawing",
        modeVoice: "Use my voice",
        needWordsTitle: "Save a word first",
        needWordsDesc: "Practice only with the words you choose to save.",
        promptVisual: "Which drawing shows this word?",
        promptVoice: "Explain in your own words:",
        tapToSpeak: "Tap & speak",
        listening: "Listening…",
        youSaid: "You said: '{text}'",
        micUnavailable: "No mic here. Type your answer below.",
        placeholderFallback: "Type what it means…",
        checkAnswer: "Check",
        readyHint: "No rush. Pick a drawing or explain it.",
        correctVisual: "Yes! That drawing shows '{word}'.",
        gentleVisual: "Close! The match was: {yesCaption}",
        correctVoice: "Awesome! You explained '{word}' well.",
        gentleVoice: "Nice try! Tip: {tip}",
        customQuizHint: "Practice explaining this word out loud.",
        nextWord: "Next",
        backHome: "Home",
        completedRound: "Done! You reviewed all your saved words."
      },
      samples: [
        {
          id: "ciencias-fotosintesis",
          subjectId: "ciencias",
          subject: "Natural Sciences",
          title: "Photosynthesis",
          originalText: "Plants perform photosynthesis through a green pigment called chlorophyll, which absorbs solar light energy to convert water and carbon dioxide into vital nutrients while releasing oxygen into Earth's atmosphere.",
          easyText: "Plants make their own food with photosynthesis. Their leaves have chlorophyll, which makes them green and catches sunlight. With light and water, plants grow and release clean oxygen into the air."
        },
        {
          id: "sociales-democracia",
          subjectId: "sociales",
          subject: "Social Studies",
          title: "Deciding together",
          originalText: "Democracy constitutes a system of civic organization in which every citizen actively participates in collective decisions, encouraging respectful dialogue to reach a consensus or a unanimous agreement that benefits the entire community.",
          easyText: "In a democracy, everyone has a voice to decide together. Every citizen can share ideas and vote with respect. Listening helps us reach a consensus, and when everyone agrees, the choice is unanimous."
        },
        {
          id: "ecologia-ecosistema",
          subjectId: "ecologia",
          subject: "Ecology",
          title: "Caring for Earth",
          originalText: "An ecosystem integrates living organisms with the physical surroundings that form their natural habitat. Practicing everyday recycling reduces waste accumulation and protects the balance of rivers, forests, and cities.",
          easyText: "An ecosystem is a place where animals, plants, water, and soil help each other. Every animal needs a safe habitat to live. Daily recycling of paper and plastic protects nature."
        },
        {
          id: "lengua-relato",
          subjectId: "lengua",
          subject: "Literature",
          title: "Reading stories",
          originalText: "In a literary narrative, the protagonist faces diverse challenges that the author often portrays through an expressive metaphor. Reading about others' experiences strengthens empathy toward fellow people.",
          easyText: "In a story, the protagonist is the main character. Writers often use a metaphor, like calling the sun a gold coin. Reading stories builds empathy to understand how others feel."
        }
      ]
    },

    pt: {
      speechLang: "pt-BR",
      nav: {
        back: "Voltar",
        settings: "Ajustes"
      },
      home: {
        subtitle: "Leitura no seu ritmo",
        greeting: "Olá! O que você quer fazer hoje?",
        readNew: "Ler um texto novo",
        readNewDesc: "Tire uma foto do seu livro para entender melhor.",
        scanCta: "Escanear livro",
        myWords: "Minhas palavras",
        savedZero: "0 palavras salvas",
        savedOne: "1 palavra salva",
        savedMany: "{count} palavras salvas",
        quiz: "Me testar",
        quizSub: "Pratique quando você quiser",
        autonomyLabel: "Nível de autonomia",
        autonomyHint: "Sobe a cada leitura e palavra salva.",
        autonomyMaster: "Demais! Você lê com muita autonomia."
      },
      settings: {
        title: "Ajustes",
        colorProfile: "Cores da tela",
        themeHighContrast: "Padrão",
        themeHighContrastDesc: "Alto contraste",
        themeDeuteranopia: "Daltonismo Vermelho-Verde",
        themeDeuteranopiaDesc: "Azul e âmbar",
        themeTritanopia: "Daltonismo Azul-Amarelo",
        themeTritanopiaDesc: "Turquesa e rosa",
        themeSoftCream: "Fundo Creme Suave",
        themeSoftCreamDesc: "Menos brilho",
        readingSupport: "Letra e voz",
        dyslexicLabel: "Fonte OpenDyslexic",
        dyslexicDesc: "Letras mais claras e separadas",
        speedLabel: "Velocidade da voz",
        testVoice: "Testar voz",
        testVoiceSample: "Olá, assim soa minha voz nesta velocidade.",
        languageLabel: "Idioma",
        savedNotice: "Pronto, salvo."
      },
      scanner: {
        title: "Escanear livro",
        subtitle: "Capture uma ou várias páginas para ler mais fácil.",
        scanPages: "Escanear página ou páginas",
        scanPagesHint: "Use sua câmera e some quantas páginas quiser",
        uploadImage: "Enviar imagem",
        uploadImageHint: "Escolha uma ou várias fotos da galeria",
        takePhoto: "Capturar página",
        addAnotherPage: "Somar outra página",
        closeCamera: "Pronto",
        pagesCountOne: "1 página pronta",
        pagesCountMany: "{count} páginas prontas",
        pageTag: "Pág. {num}",
        removePage: "Remover página",
        readySampleLabel: "Texto de exemplo pronto:",
        cameraUnavailableTitle: "Não conseguimos abrir sua câmera",
        cameraUnavailableDesc: "Tudo bem! Você pode enviar uma imagem do seu aparelho ou testar com um texto de exemplo abaixo.",
        samplesToggle: "Sem o livro por perto? Testar com texto de exemplo",
        samplesHide: "Ocultar textos de exemplo",
        editToggle: "Corrigir texto antes de ler",
        editHide: "Ocultar texto",
        editLabel: "Seu texto",
        startReading: "Começar a ler",
        customSubject: "Seu livro",
        customTitle: "Páginas escaneadas",
        cameraCaptured: "Página adicionada. Você pode somar mais ou começar a ler.",
        imageLoaded: "Imagem adicionada. Você pode somar mais ou começar a ler.",
        emptyTextError: "Capture uma página, envie uma imagem ou escolha um exemplo."
      },
      lesson: {
        originalText: "Texto original",
        originalSub: "Do livro",
        easyText: "Texto fácil",
        easySub: "Mais claro",
        listenParagraph: "Ouvir",
        pauseAudio: "Pausar",
        resumeAudio: "Seguir",
        stopAudio: "Parar",
        tapHint: "Toque em qualquer palavra difícil para ver o significado.",
        markRead: "Terminei de ler",
        readCompleted: "Muito bem! Seu Nível de autonomia subiu.",
        speechNotSupported: "Este navegador não tem voz."
      },
      toast: {
        glossaryTag: "Palavra-chave",
        generalTag: "Palavra do texto",
        genericDef: "Toque em «Ouvir» para escutar «{word}» ou salve para revisar.",
        listen: "Ouvir",
        visualGlossary: "Ver desenho (SIM / NÃO)",
        saveWord: "Salvar em Minhas palavras",
        savedWord: "Salva",
        wordAddedNotice: "Você salvou «{word}».",
        wordRemovedNotice: "Você removeu «{word}»."
      },
      glossary: {
        listen: "Ouvir",
        noLabel: "NÃO é",
        yesLabel: "SIM é",
        memoryTipTitle: "Dica para lembrar",
        exampleTitle: "No dia a dia",
        returnToReading: "Voltar à leitura",
        noCaptionPrefix: "Não é: ",
        yesCaptionPrefix: "Sim é: "
      },
      repo: {
        title: "Minhas palavras",
        summaryZero: "Nenhuma palavra salva ainda.",
        summaryOne: "1 palavra salva.",
        summaryMany: "{count} palavras salvas.",
        emptyTitle: "Sua lista está vazia",
        emptyDesc: "Toque em uma palavra ao ler para salvar aqui.",
        goRead: "Ler um texto",
        viewVisual: "Ver desenho (SIM / NÃO)",
        remove: "Remover",
        customWordNote: "Salva da sua leitura."
      },
      quiz: {
        title: "Me testar",
        modeVisual: "Com desenhos",
        modeVoice: "Com minha voz",
        needWordsTitle: "Salve uma palavra primeiro",
        needWordsDesc: "Aqui você pratica só com as palavras que salvou.",
        promptVisual: "Qual desenho mostra esta palavra?",
        promptVoice: "Explique com suas palavras:",
        tapToSpeak: "Tocar e falar",
        listening: "Ouvindo…",
        youSaid: "Você disse: «{text}»",
        micUnavailable: "Sem microfone aqui. Escreva abaixo.",
        placeholderFallback: "Escreva o que significa…",
        checkAnswer: "Pronto",
        readyHint: "Sem pressa. Escolha um desenho ou explique.",
        correctVisual: "Isso! Esse desenho mostra «{word}».",
        gentleVisual: "Quase! O certo era: {yesCaption}",
        correctVoice: "Muito bem! Ótima explicação de «{word}».",
        gentleVoice: "Boa tentativa! Dica: {tip}",
        customQuizHint: "Pratique explicando esta palavra com sua voz.",
        nextWord: "Próxima",
        backHome: "Início",
        completedRound: "Terminou! Você revisou todas as palavras."
      },
      samples: [
        {
          id: "ciencias-fotosintesis",
          subjectId: "ciencias",
          subject: "Ciências Naturais",
          title: "A fotossíntese",
          originalText: "As plantas realizam a fotossíntese por meio de um pigmento verde chamado clorofila, que absorve a energia luminosa do sol para transformar água e gás carbônico em nutrientes essenciais, liberando oxigênio para a atmosfera.",
          easyText: "As plantas fazem sua comida com a fotossíntese. Nas folhas existe clorofila, que dá a cor verde e pega a luz do sol. Com sol e água, a planta cresce e solta oxigênio limpo no ar."
        },
        {
          id: "sociales-democracia",
          subjectId: "sociales",
          subject: "Ciências Sociais",
          title: "Decidir em grupo",
          originalText: "A democracia constitui um sistema de organização política no qual cada cidadão participa ativamente das decisões coletivas, promovendo o diálogo respeitoso para alcançar um consenso ou uma decisão unânime que beneficie toda a comunidade.",
          easyText: "Em uma democracia, todas as pessoas têm voz para decidir juntas. Cada cidadão pode opinar e votar com respeito. Conversando chegamos a um consenso, e quando todos concordam, a decisão é unânime."
        },
        {
          id: "ecologia-ecosistema",
          subjectId: "ecologia",
          subject: "Ecologia",
          title: "Cuidar do planeta",
          originalText: "Um ecossistema integra os seres vivos ao ambiente físico que forma seu habitat natural. Praticar a reciclagem no cotidiano reduz o acúmulo de lixo e protege o equilíbrio de rios, florestas e cidades.",
          easyText: "Um ecossistema é o lugar onde animais, plantas, água e terra se ajudam. Todo animal precisa de um habitat seguro para viver. Com a reciclagem de plástico e papel cuidamos da natureza."
        },
        {
          id: "lengua-relato",
          subjectId: "lengua",
          subject: "Língua e Literatura",
          title: "Ler histórias",
          originalText: "Em uma narrativa literária, o protagonista enfrenta desafios que o autor frequentemente descreve usando uma metáfora expressiva. Ler sobre vivências alheias fortalece a empatia por outras pessoas.",
          easyText: "Em um conto, o protagonista é o personagem principal. O autor às vezes usa uma metáfora, como dizer que o sol é uma moeda de ouro. Ler histórias cria empatia para entender os outros."
        }
      ]
    },

    it: {
      speechLang: "it-IT",
      nav: {
        back: "Indietro",
        settings: "Impostazioni"
      },
      home: {
        subtitle: "Leggi al tuo ritmo",
        greeting: "Ciao! Cosa vuoi fare oggi?",
        readNew: "Leggi un testo nuovo",
        readNewDesc: "Scatta una foto al tuo libro per capirlo meglio.",
        scanCta: "Scansiona libro",
        myWords: "Le mie parole",
        savedZero: "0 parole salvate",
        savedOne: "1 parola salvata",
        savedMany: "{count} parole salvate",
        quiz: "Mettiti alla prova",
        quizSub: "Allenati quando vuoi tu",
        autonomyLabel: "Livello di autonomia",
        autonomyHint: "Cresce con ogni lettura e parola salvata.",
        autonomyMaster: "Grande! Leggi con tanta autonomia."
      },
      settings: {
        title: "Impostazioni",
        colorProfile: "Colori schermo",
        themeHighContrast: "Standard",
        themeHighContrastDesc: "Alto contrasto",
        themeDeuteranopia: "Daltonismo Rosso-Verde",
        themeDeuteranopiaDesc: "Blu e ambra",
        themeTritanopia: "Daltonismo Blu-Giallo",
        themeTritanopiaDesc: "Turchese e rosa",
        themeSoftCream: "Sfondo Crema",
        themeSoftCreamDesc: "Meno luce",
        readingSupport: "Carattere e voce",
        dyslexicLabel: "Carattere OpenDyslexic",
        dyslexicDesc: "Lettere più chiare e distanziate",
        speedLabel: "Velocità voce",
        testVoice: "Prova voce",
        testVoiceSample: "Ciao, ecco come suona la mia voce a questa velocità.",
        languageLabel: "Lingua",
        savedNotice: "Salvato."
      },
      scanner: {
        title: "Scansiona libro",
        subtitle: "Cattura una o più pagine per leggere più facilmente.",
        scanPages: "Scansiona pagina o pagine",
        scanPagesHint: "Usa la fotocamera e aggiungi le pagine che vuoi",
        uploadImage: "Carica immagine",
        uploadImageHint: "Scegli una o più foto dalla galleria",
        takePhoto: "Cattura pagina",
        addAnotherPage: "Aggiungi altra pagina",
        closeCamera: "Fatto",
        pagesCountOne: "1 pagina pronta",
        pagesCountMany: "{count} pagine pronte",
        pageTag: "Pag. {num}",
        removePage: "Rimuovi pagina",
        readySampleLabel: "Testo di esempio pronto:",
        cameraUnavailableTitle: "Non possiamo aprire la fotocamera",
        cameraUnavailableDesc: "Nessun problema! Puoi caricare un'immagine dal dispositivo o provare con un testo di esempio qui sotto.",
        samplesToggle: "Non hai il libro con te? Prova con un testo di esempio",
        samplesHide: "Nascondi testi di esempio",
        editToggle: "Correggi testo prima di leggere",
        editHide: "Nascondi testo",
        editLabel: "Il tuo testo",
        startReading: "Inizia a leggere",
        customSubject: "Il tuo libro",
        customTitle: "Pagine scansionate",
        cameraCaptured: "Pagina aggiunta. Puoi aggiungerne altre o iniziare.",
        imageLoaded: "Immagine aggiunta. Puoi aggiungerne altre o iniziare.",
        emptyTextError: "Scansiona una pagina, carica un'immagine o scegli un esempio."
      },
      lesson: {
        originalText: "Testo originale",
        originalSub: "Dal libro",
        easyText: "Testo facile",
        easySub: "Più chiaro",
        listenParagraph: "Ascolta",
        pauseAudio: "Pausa",
        resumeAudio: "Continua",
        stopAudio: "Ferma",
        tapHint: "Tocca una parola difficile per vedere cosa significa.",
        markRead: "Ho finito di leggere",
        readCompleted: "Bravo! Il tuo Livello di autonomia è salito.",
        speechNotSupported: "Questo browser non ha la voce."
      },
      toast: {
        glossaryTag: "Parola chiave",
        generalTag: "Parola del testo",
        genericDef: "Tocca «Ascolta» per sentire «{word}» o salvala.",
        listen: "Ascolta",
        visualGlossary: "Vedi disegno (SÌ / NO)",
        saveWord: "Salva in Le mie parole",
        savedWord: "Salvata",
        wordAddedNotice: "Hai salvato «{word}».",
        wordRemovedNotice: "Hai rimosso «{word}»."
      },
      glossary: {
        listen: "Ascolta",
        noLabel: "NO, non è",
        yesLabel: "SÌ, è",
        memoryTipTitle: "Trucco per ricordare",
        exampleTitle: "Nella vita quotidiana",
        returnToReading: "Torna alla lettura",
        noCaptionPrefix: "Non è: ",
        yesCaptionPrefix: "Sì, è: "
      },
      repo: {
        title: "Le mie parole",
        summaryZero: "Nessuna parola salvata.",
        summaryOne: "1 parola salvata.",
        summaryMany: "{count} parole salvate.",
        emptyTitle: "La tua lista è vuota",
        emptyDesc: "Tocca una parola mentre leggi per salvarla qui.",
        goRead: "Leggi un testo",
        viewVisual: "Vedi disegno (SÌ / NO)",
        remove: "Rimuovi",
        customWordNote: "Salvata dalla lettura."
      },
      quiz: {
        title: "Mettiti alla prova",
        modeVisual: "Con disegni",
        modeVoice: "Con la voce",
        needWordsTitle: "Salva prima una parola",
        needWordsDesc: "Qui ti alleni solo con le parole che hai salvato.",
        promptVisual: "Quale disegno mostra questa parola?",
        promptVoice: "Spiega con parole tue:",
        tapToSpeak: "Tocca e parla",
        listening: "Ti ascolto…",
        youSaid: "Hai detto: «{text}»",
        micUnavailable: "Microfono non attivo. Scrivi qui sotto.",
        placeholderFallback: "Scrivi cosa significa…",
        checkAnswer: "Fatto",
        readyHint: "Senza fretta. Scegli un disegno o spiega.",
        correctVisual: "Sì! Quel disegno mostra «{word}».",
        gentleVisual: "Quasi! Quello giusto era: {yesCaption}",
        correctVoice: "Ottimo! Hai spiegato benissimo «{word}».",
        gentleVoice: "Buon tentativo! Trucco: {tip}",
        customQuizHint: "Allenati spiegando questa parola a voce.",
        nextWord: "Prossima",
        backHome: "Inizio",
        completedRound: "Finito! Hai ripassato tutte le tue parole."
      },
      samples: [
        {
          id: "ciencias-fotosintesis",
          subjectId: "ciencias",
          subject: "Scienze Naturali",
          title: "La fotosintesi",
          originalText: "Le piante compiono la fotosintesi grazie a un pigmento verde chiamato clorofilla, che assorbe l'energia luminosa del sole per trasformare acqua e anidride carbonica in nutrimento, liberando ossigeno nell'atmosfera.",
          easyText: "Le piante preparano il loro cibo con la fotosintesi. Nelle foglie c'è la clorofilla, che dà colore verde e prende la luce del sole. Con luce e acqua, la pianta cresce e libera ossigeno pulito nell'aria."
        },
        {
          id: "sociales-democracia",
          subjectId: "sociales",
          subject: "Educazione Civica",
          title: "Decidere insieme",
          originalText: "La democrazia rappresenta un sistema politico nel quale ogni cittadino partecipa attivamente alle scelte collettive, favorendo il dialogo rispettoso per raggiungere un consenso o una scelta unanime a beneficio di tutta la comunità.",
          easyText: "In una democrazia, tutte le persone hanno voce per decidere insieme. Ogni cittadino può parlare e votare con rispetto. Ascoltandoci troviamo un consenso, e quando tutti sono d'accordo la scelta è unanime."
        },
        {
          id: "ecologia-ecosistema",
          subjectId: "ecologia",
          subject: "Ecologia",
          title: "Curare il pianeta",
          originalText: "Un ecosistema unisce gli esseri viventi all'ambiente fisico che costituisce il loro habitat naturale. Praticare il riciclo quotidiano riduce i rifiuti e difende l'equilibrio di fiumi, boschi e città.",
          easyText: "Un ecosistema è un luogo dove animali, piante, acqua e terra si aiutano tra loro. Ogni animale ha bisogno di un habitat sicuro. Con il riciclo di carta e plastica proteggiamo la natura."
        },
        {
          id: "lengua-relato",
          subjectId: "lengua",
          subject: "Lingua e Letteratura",
          title: "Leggere storie",
          originalText: "In un racconto letterario, il protagonista affronta prove che l'autore descrive spesso attraverso una metafora espressiva. Leggere le storie degli altri rafforza l'empatia verso le persone.",
          easyText: "In una storia, il protagonista è il personaggio principale. Chi scrive usa a volte una metafora, come dire che il sole è una moneta d'oro. Leggere storie fa crescere l'empatia verso gli altri."
        }
      ]
    }
  };

  function getNested(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function t(lang, key, params) {
    const pack = I18N[lang] || I18N.es;
    let value = getNested(pack, key);
    if (value === undefined) {
      value = getNested(I18N.es, key);
    }
    if (typeof value !== "string") {
      return key;
    }
    if (params) {
      Object.keys(params).forEach(function (k) {
        value = value.replace(new RegExp("\\{" + k + "\\}", "g"), String(params[k]));
      });
    }
    return value;
  }

  function getSamples(lang) {
    const pack = I18N[lang] || I18N.es;
    return pack.samples || I18N.es.samples;
  }

  function getSpeechLang(lang) {
    const pack = I18N[lang] || I18N.es;
    return pack.speechLang || "es-ES";
  }

  global.SALA_I18N = {
    languages: ["es", "en", "pt", "it"],
    data: I18N,
    t: t,
    getSamples: getSamples,
    getSpeechLang: getSpeechLang
  };
})(window);

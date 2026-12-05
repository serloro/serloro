(() => {
  const languages = ["es", "en", "de", "pt", "it", "fr"];
  const translations = {
    skip: ["Saltar al contenido", "Skip to content", "Zum Inhalt springen", "Saltar para o conteúdo", "Vai al contenuto", "Aller au contenu"],
    home: ["Sergio López Romero, inicio", "Sergio López Romero, home", "Sergio López Romero, Startseite", "Sergio López Romero, início", "Sergio López Romero, pagina iniziale", "Sergio López Romero, accueil"],
    nav: ["Principal", "Main navigation", "Hauptnavigation", "Navegação principal", "Navigazione principale", "Navigation principale"],
    experience: ["Experiencia", "Experience", "Berufserfahrung", "Experiência", "Esperienza", "Expérience"],
    games: ["Videojuegos", "Video games", "Videospiele", "Videojogos", "Videogiochi", "Jeux vidéo"],
    contact: ["Contacto", "Contact", "Kontakt", "Contacto", "Contatti", "Contact"],
    portfolioTitle: ["Sergio López Romero · Desarrollador de software", "Sergio López Romero · Software developer", "Sergio López Romero · Softwareentwickler", "Sergio López Romero · Programador de software", "Sergio López Romero · Sviluppatore software", "Sergio López Romero · Développeur logiciel"],
    portfolioMeta: ["Portfolio de Sergio López Romero, desarrollador de software Java en Valencia y creador de videojuegos con Unity.", "Portfolio of Sergio López Romero, a Java software developer based in Valencia who also makes games with Unity.", "Portfolio von Sergio López Romero, Java-Softwareentwickler in Valencia und Spieleentwickler mit Unity.", "Portefólio de Sergio López Romero, programador Java em Valência e criador de videojogos com Unity.", "Portfolio di Sergio López Romero, sviluppatore Java a Valencia e creatore di videogiochi con Unity.", "Portfolio de Sergio López Romero, développeur Java à Valence et créateur de jeux vidéo avec Unity."],
    role: ["Desarrollador de software · Valencia", "Software developer · Valencia", "Softwareentwickler · Valencia", "Programador de software · Valência", "Sviluppatore software · Valencia", "Développeur logiciel · Valence"],
    intro: ["Desarrollo aplicaciones empresariales con Java y creo videojuegos con Unity.", "I develop business applications with Java and make video games with Unity.", "Ich entwickle Geschäftsanwendungen mit Java und Videospiele mit Unity.", "Desenvolvo aplicações empresariais com Java e crio videojogos com Unity.", "Sviluppo applicazioni aziendali con Java e creo videogiochi con Unity.", "Je développe des applications d’entreprise avec Java et je crée des jeux vidéo avec Unity."],
    seeExperience: ["Ver experiencia", "View experience", "Berufserfahrung ansehen", "Ver experiência", "Vedi l’esperienza", "Voir mon expérience"],
    seeGames: ["Ver videojuegos", "View games", "Videospiele ansehen", "Ver videojogos", "Vedi i videogiochi", "Voir mes jeux vidéo"],
    years: ["años de experiencia", "years of experience", "Jahre Berufserfahrung", "anos de experiência", "anni di esperienza", "ans d’expérience"],
    profile: ["Combino la programación con el análisis de necesidades, la documentación técnica y funcional, y el trato directo con clientes.", "I combine programming with requirements analysis, technical and functional documentation, and direct client collaboration.", "Ich verbinde Programmierung mit Anforderungsanalyse, technischer und fachlicher Dokumentation sowie direktem Kundenkontakt.", "Combino a programação com a análise de necessidades, a documentação técnica e funcional e o contacto direto com clientes.", "Abbino la programmazione all’analisi dei requisiti, alla documentazione tecnica e funzionale e al contatto diretto con i clienti.", "J’allie la programmation à l’analyse des besoins, à la documentation technique et fonctionnelle et aux échanges directs avec les clients."],
    mainTech: ["Tecnologías principales", "Main technologies", "Wichtigste Technologien", "Principais tecnologias", "Tecnologie principali", "Principales technologies"],
    gameLink: ["Ver ficha de One Life, 100 Years", "View the One Life, 100 Years page", "Zur Spielseite von One Life, 100 Years", "Ver a página de One Life, 100 Years", "Vedi la scheda di One Life, 100 Years", "Voir la fiche de One Life, 100 Years"],
    cover: ["Arte de portada de One Life, 100 Years", "Cover art for One Life, 100 Years", "Titelbild von One Life, 100 Years", "Imagem de capa de One Life, 100 Years", "Copertina di One Life, 100 Years", "Illustration de couverture de One Life, 100 Years"],
    personal: ["Proyecto personal · Unity · Android", "Personal project · Unity · Android", "Persönliches Projekt · Unity · Android", "Projeto pessoal · Unity · Android", "Progetto personale · Unity · Android", "Projet personnel · Unity · Android"],
    pitch: ["Un juego de acción con un objetivo claro. Llega a tu cumpleaños número 100 y supera tu mejor marca en cada intento.", "An action game with a clear goal. Reach your 100th birthday and beat your personal best with each attempt.", "Ein Actionspiel mit einem klaren Ziel. Erreiche deinen 100. Geburtstag und übertriff bei jedem Versuch deinen Rekord.", "Um jogo de ação com um objetivo claro. Chega aos 100 anos e bate o teu recorde a cada tentativa.", "Un gioco d’azione con un obiettivo chiaro. Arriva al tuo centesimo compleanno e supera il tuo record a ogni tentativo.", "Un jeu d’action avec un objectif clair. Atteignez votre centième anniversaire et battez votre record à chaque tentative."],
    explore: ["Explorar el juego", "Explore the game", "Spiel entdecken", "Explorar o jogo", "Scopri il gioco", "Découvrir le jeu"],
    work: ["Experiencia profesional", "Professional experience", "Berufserfahrung", "Experiência profissional", "Esperienza professionale", "Expérience professionnelle"],
    publicSector: ["Desarrollo de software y soluciones para administraciones públicas.", "Software development and solutions for public administrations.", "Softwareentwicklung und Lösungen für öffentliche Verwaltungen.", "Desenvolvimento de software e soluções para administrações públicas.", "Sviluppo software e soluzioni per le pubbliche amministrazioni.", "Développement logiciel et solutions pour les administrations publiques."],
    datesIndra: ["Oct. 2018 – actualidad", "Oct 2018 – present", "Okt. 2018 – heute", "Out. 2018 – presente", "Ott. 2018 – oggi", "Oct. 2018 – aujourd’hui"],
    indra: ["Desarrollo y evolución de aplicaciones Java, interlocución con clientes, análisis de necesidades y evaluación de presupuestos.", "Development and enhancement of Java applications, client liaison, requirements analysis and budget assessment.", "Entwicklung und Weiterentwicklung von Java-Anwendungen, Kundenkommunikation, Anforderungsanalyse und Budgetbewertung.", "Desenvolvimento e evolução de aplicações Java, contacto com clientes, análise de necessidades e avaliação de orçamentos.", "Sviluppo ed evoluzione di applicazioni Java, rapporti con i clienti, analisi dei requisiti e valutazione dei budget.", "Développement et évolution d’applications Java, échanges avec les clients, analyse des besoins et évaluation des budgets."],
    datesLabs: ["Abr. 2015 – sep. 2018", "Apr 2015 – Sep 2018", "Apr. 2015 – Sept. 2018", "Abr. 2015 – set. 2018", "Apr. 2015 – set. 2018", "Avr. 2015 – sept. 2018"],
    labs: ["Desarrollo y mantenimiento de aplicaciones de negocio.", "Development and maintenance of business applications.", "Entwicklung und Wartung von Geschäftsanwendungen.", "Desenvolvimento e manutenção de aplicações de negócio.", "Sviluppo e manutenzione di applicazioni aziendali.", "Développement et maintenance d’applications métier."],
    datesConsulting: ["Nov. 2007 – mar. 2015", "Nov 2007 – Mar 2015", "Nov. 2007 – März 2015", "Nov. 2007 – mar. 2015", "Nov. 2007 – mar. 2015", "Nov. 2007 – mars 2015"],
    consulting: ["Desarrollo de software y participación en proyectos de aplicaciones empresariales.", "Software development and contributions to business application projects.", "Softwareentwicklung und Mitarbeit an Projekten für Geschäftsanwendungen.", "Desenvolvimento de software e participação em projetos de aplicações empresariais.", "Sviluppo software e partecipazione a progetti di applicazioni aziendali.", "Développement logiciel et participation à des projets d’applications d’entreprise."],
    projects: ["Proyectos profesionales", "Professional projects", "Berufliche Projekte", "Projetos profissionais", "Progetti professionali", "Projets professionnels"],
    health: ["Salud Pública", "Public Health", "Öffentliche Gesundheit", "Saúde Pública", "Sanità pubblica", "Santé publique"],
    healthDescription: ["Desarrollo de aplicaciones para el ámbito de la salud pública.", "Development of applications for public health.", "Entwicklung von Anwendungen für das öffentliche Gesundheitswesen.", "Desenvolvimento de aplicações na área da saúde pública.", "Sviluppo di applicazioni per la sanità pubblica.", "Développement d’applications dans le domaine de la santé publique."],
    balearic: ["GUSITE, ROLSAC y ROLSAC2", "GUSITE, ROLSAC and ROLSAC2", "GUSITE, ROLSAC und ROLSAC2", "GUSITE, ROLSAC e ROLSAC2", "GUSITE, ROLSAC e ROLSAC2", "GUSITE, ROLSAC et ROLSAC2"],
    balearicDescription: ["Aplicaciones y servicios para la Administración pública balear.", "Applications and services for the public administration of the Balearic Islands.", "Anwendungen und Dienste für die öffentliche Verwaltung der Balearen.", "Aplicações e serviços para a administração pública das Ilhas Baleares.", "Applicazioni e servizi per la pubblica amministrazione delle Isole Baleari.", "Applications et services pour l’administration publique des îles Baléares."],
    family: ["Participación en un proyecto orientado al uso desde dispositivos móviles.", "Contributed to a project designed for use on mobile devices.", "Mitarbeit an einem Projekt für die Nutzung auf Mobilgeräten.", "Participação num projeto concebido para utilização em dispositivos móveis.", "Partecipazione a un progetto pensato per l’uso su dispositivi mobili.", "Participation à un projet conçu pour une utilisation sur appareils mobiles."],
    education: ["Formación", "Education", "Ausbildung", "Formação", "Formazione", "Formation"],
    degree: ["Ingeniería Técnica en Informática de Gestión", "Technical engineering degree in business informatics", "Abschluss als technischer Ingenieur für Wirtschaftsinformatik", "Formação superior em Engenharia Técnica de Informática de Gestão", "Titolo di ingegneria tecnica in informatica gestionale", "Diplôme d’ingénierie technique en informatique de gestion"],
    masters: ["Máster en Ingeniería de Software, Métodos Formales y Sistemas de Información", "Master’s in Software Engineering, Formal Methods and Information Systems", "Master in Softwaretechnik, formalen Methoden und Informationssystemen", "Mestrado em Engenharia de Software, Métodos Formais e Sistemas de Informação", "Master in ingegneria del software, metodi formali e sistemi informativi", "Master en génie logiciel, méthodes formelles et systèmes d’information"],
    english: ["Inglés B2 · First Certificate in English, Cambridge English", "English B2 · First Certificate in English, Cambridge English", "Englisch B2 · First Certificate in English, Cambridge English", "Inglês B2 · First Certificate in English, Cambridge English", "Inglese B2 · First Certificate in English, Cambridge English", "Anglais B2 · First Certificate in English, Cambridge English"],
    technologies: ["Tecnologías", "Technologies", "Technologien", "Tecnologias", "Tecnologie", "Technologies"],
    wordpress: ["También creo sitios web y portfolios en WordPress.", "I also build websites and portfolios with WordPress.", "Ich erstelle auch Websites und Portfolios mit WordPress.", "Também crio sites e portefólios em WordPress.", "Realizzo anche siti web e portfolio con WordPress.", "Je crée aussi des sites web et des portfolios avec WordPress."],
    top: ["Volver arriba", "Back to top", "Nach oben", "Voltar ao topo", "Torna in alto", "Retour en haut"],
    gameMeta: ["One Life, 100 Years es un juego de acción para Android de serloro. Juega para alcanzar tu cumpleaños número 100.", "One Life, 100 Years is an Android action game by serloro. Play to reach your 100th birthday.", "One Life, 100 Years ist ein Android-Actionspiel von serloro. Spiele bis zu deinem 100. Geburtstag.", "One Life, 100 Years é um jogo de ação para Android de serloro. Joga para chegares ao teu centésimo aniversário.", "One Life, 100 Years è un gioco d’azione per Android di serloro. Gioca per raggiungere il tuo centesimo compleanno.", "One Life, 100 Years est un jeu d’action pour Android créé par serloro. Jouez pour atteindre votre centième anniversaire."],
    gameType: ["Videojuego de acción · Unity · Android", "Action game · Unity · Android", "Actionspiel · Unity · Android", "Jogo de ação · Unity · Android", "Videogioco d’azione · Unity · Android", "Jeu d’action · Unity · Android"],
    gameLead: ["¿Hasta qué edad puedes llegar?", "How old can you get?", "Wie alt kannst du werden?", "Até que idade consegues chegar?", "Fino a che età riesci ad arrivare?", "Jusqu’à quel âge pouvez-vous aller ?"],
    play: ["Ver en Google Play", "View on Google Play", "Auf Google Play ansehen", "Ver no Google Play", "Vedi su Google Play", "Voir sur Google Play"],
    gameCover: ["Arte de portada con el protagonista rodeado de personajes de distintas etapas de la vida", "Cover art showing the protagonist surrounded by characters from different stages of life", "Titelbild mit der Hauptfigur, umgeben von Charakteren in verschiedenen Lebensphasen", "Imagem de capa com o protagonista rodeado de personagens em diferentes fases da vida", "Copertina con il protagonista circondato da personaggi in diverse fasi della vita", "Illustration de couverture montrant le protagoniste entouré de personnages à différentes étapes de la vie"],
    challenge: ["El reto de llegar a los 100", "The challenge of reaching 100", "Die Herausforderung, 100 zu werden", "O desafio de chegar aos 100", "La sfida di arrivare a 100 anni", "Le défi d’atteindre 100 ans"],
    challengeDescription: ["Pon a prueba tu habilidad e intenta alcanzar tu cumpleaños número 100. Cada partida te da otra oportunidad para llegar más lejos y superar tu récord de edad.", "Put your skills to the test and try to reach your 100th birthday. Each run gives you another chance to go further and beat your age record.", "Stell dein Können auf die Probe und versuche, deinen 100. Geburtstag zu erreichen. Jede Runde gibt dir eine neue Chance, weiterzukommen und deinen Altersrekord zu brechen.", "Põe a tua habilidade à prova e tenta chegar ao teu centésimo aniversário. Cada partida dá-te uma nova oportunidade de ir mais longe e bater o teu recorde de idade.", "Metti alla prova la tua abilità e cerca di arrivare al tuo centesimo compleanno. Ogni partita è una nuova occasione per andare più lontano e battere il tuo record di età.", "Mettez votre habileté à l’épreuve et tentez d’atteindre votre centième anniversaire. Chaque partie vous donne une nouvelle chance d’aller plus loin et de battre votre record d’âge."],
    coins: ["Gana monedas mientras juegas. El juego es gratuito, incluye anuncios y ofrece compras opcionales de monedas.", "Earn coins as you play. The game is free, includes ads, and offers optional coin purchases.", "Verdiene beim Spielen Münzen. Das Spiel ist kostenlos, enthält Werbung und bietet optionale Münzkäufe.", "Ganha moedas enquanto jogas. O jogo é gratuito, inclui anúncios e permite comprar moedas de forma opcional.", "Guadagna monete giocando. Il gioco è gratuito, contiene annunci e offre acquisti facoltativi di monete.", "Gagnez des pièces en jouant. Le jeu est gratuit, contient de la publicité et propose des achats facultatifs de pièces."],
    developer: ["Desarrollador", "Developer", "Entwickler", "Programador", "Sviluppatore", "Développeur"],
    genre: ["Género", "Genre", "Genre", "Género", "Genere", "Genre"],
    action: ["Acción", "Action", "Action", "Ação", "Azione", "Action"],
    platform: ["Plataforma", "Platform", "Plattform", "Plataforma", "Piattaforma", "Plateforme"],
    engine: ["Motor", "Engine", "Spiel-Engine", "Motor", "Motore", "Moteur"],
    gallery: ["Galería", "Gallery", "Galerie", "Galeria", "Galleria", "Galerie"],
    campusFull: ["Ver imagen del campus a tamaño completo", "View full-size campus image", "Campusbild in voller Größe ansehen", "Ver imagem do campus em tamanho real", "Vedi l’immagine del campus a grandezza intera", "Voir l’image du campus en taille réelle"],
    campusAlt: ["Escena del juego en el campus", "Game scene on campus", "Spielszene auf dem Campus", "Cena do jogo no campus", "Scena di gioco nel campus", "Scène du jeu sur le campus"],
    barFull: ["Ver imagen del bar a tamaño completo", "View full-size bar image", "Bild der Bar in voller Größe ansehen", "Ver imagem do bar em tamanho real", "Vedi l’immagine del bar a grandezza intera", "Voir l’image du bar en taille réelle"],
    barAlt: ["Escena del juego en el bar", "Game scene in the bar", "Spielszene in der Bar", "Cena do jogo no bar", "Scena di gioco nel bar", "Scène du jeu dans le bar"],
    gymFull: ["Ver imagen del gimnasio a tamaño completo", "View full-size gym image", "Bild des Fitnessstudios in voller Größe ansehen", "Ver imagem do ginásio em tamanho real", "Vedi l’immagine della palestra a grandezza intera", "Voir l’image de la salle de sport en taille réelle"],
    gymAlt: ["Escena del juego en el gimnasio", "Game scene in the gym", "Spielszene im Fitnessstudio", "Cena do jogo no ginásio", "Scena di gioco in palestra", "Scène du jeu dans la salle de sport"],
    gym: ["Gimnasio", "Gym", "Fitnessstudio", "Ginásio", "Palestra", "Salle de sport"],
    beachFull: ["Ver imagen de la playa a tamaño completo", "View full-size beach image", "Strandbild in voller Größe ansehen", "Ver imagem da praia em tamanho real", "Vedi l’immagine della spiaggia a grandezza intera", "Voir l’image de la plage en taille réelle"],
    beachAlt: ["Escena del juego en la playa", "Game scene at the beach", "Spielszene am Strand", "Cena do jogo na praia", "Scena di gioco in spiaggia", "Scène du jeu à la plage"],
    beach: ["Playa", "Beach", "Strand", "Praia", "Spiaggia", "Plage"],
    backGames: ["Volver a videojuegos", "Back to video games", "Zurück zu den Videospielen", "Voltar aos videojogos", "Torna ai videogiochi", "Retour aux jeux vidéo"],
    support: ["Soporte por correo electrónico", "Email support", "Support per E-Mail", "Apoio por e-mail", "Assistenza via e-mail", "Assistance par e-mail"],
    language: ["Idioma", "Language", "Sprache", "Idioma", "Lingua", "Langue"],
  };

  const selector = document.querySelector("#site-language");
  const pageLinks = [...document.querySelectorAll("[data-local-page]")].map(link => {
    const [path, fragment] = link.getAttribute("href").split("#");
    return { link, path, hash: fragment ? `#${fragment}` : "" };
  });
  const targets = [
    ["data-i18n", null],
    ["data-i18n-label", "aria-label"],
    ["data-i18n-alt", "alt"],
    ["data-i18n-content", "content"],
  ];

  function preferredLanguage() {
    try {
      return localStorage.getItem("serloro-language");
    } catch {
      return null;
    }
  }

  function applyLanguage(language) {
    const index = languages.indexOf(language);
    document.documentElement.lang = language;
    selector.value = language;

    for (const [marker, attribute] of targets) {
      for (const element of document.querySelectorAll(`[${marker}]`)) {
        const translation = translations[element.getAttribute(marker)][index];
        if (attribute) {
          element.setAttribute(attribute, translation);
        } else {
          element.textContent = translation;
        }
      }
    }

    for (const { link, path, hash } of pageLinks) {
      link.setAttribute("href", `${path}?lang=${language}${hash}`);
    }
  }

  const url = new URL(window.location.href);
  const initialLanguage = [url.searchParams.get("lang"), preferredLanguage(), "es"]
    .find(language => languages.includes(language));
  applyLanguage(initialLanguage);
  selector.parentElement.hidden = false;

  selector.addEventListener("change", () => {
    const language = selector.value;
    applyLanguage(language);
    url.searchParams.set("lang", language);
    url.hash = window.location.hash;
    window.history.replaceState(null, "", url);
    try {
      localStorage.setItem("serloro-language", language);
    } catch {
      // Navigation links also carry the selected language.
    }
  });
})();

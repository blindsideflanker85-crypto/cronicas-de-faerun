// Datos auditados exhaustivamente desde foundry-chat-log.txt (sin secretos ni spoilers del DM)
window.CAMPAIGN_DATA = window.CAMPAIGN_DATA || {};

const CAMPAIGN_META = {
  title: "Crónicas de Faerûn",
  subtitle: "Códice de Campaña · Registro del Jugador",
  currentDateHarptos: "24 de Ches, 1492 DR (mañana)",
  currentLocation: "Neverwinter · Puerta Sur (rumbo al Camino Alto)",
  lastSessionDate: "30 de diciembre de 2026",
  partyLevelSummary: "Krolin, Garrett, Valeria y Alden (Nivel 5)",
  companyName: "Compañía de Faerûn",
  immediateSituation: "Tras descansar la noche del 23 al 24 de Ches en La Taberna de la Madera a la Deriva (-6 po; drenaje de Fuerza de Krolin y Garrett recuperado), la Compañía de Faerûn visitó la enfermería de la Orden de la Luz Serena, donde la Hermana Elara reveló que un leñador vio a unos bandidos llevarse vivo a Tomas hacia las rutas que bordean los bosques de Phandalin tras asaltar el carro en el cruce del Camino Alto con el Sendero de Triboar. Después acudieron a la Casa del Conocimiento: Alden confirmó (Conoc. arcano 22) que los dones de Vecna son finitos y su sensación de vigilancia desaparece al agotar sus usos, mientras el Maestro Archivista Theron explicó que Alzar a los muertos solo alcanza 10 días y una Resurrección exigiría un sumo sacerdote fuera de Neverwinter. Antes de salir por la Puerta Sur, Alden compró 20 raciones (10 po; bolsa común: 3.428 po) y el grupo se dispone a marchar hacia el sur por el Camino Alto."
};

const CHARACTERS = [
  // === COMPAÑÍA ACTIVA ===
  {
    id: "krolin",
    portrait: "assets/official/char-krolin.jpeg",
    name: "Krolin",
    role: "Explorador (Ranger) Nivel 5 · Fey Wanderer",
    category: "active_party",
    status: "Activo · Líder de la Compañía",
    firstSeen: "21 nov 2026 · Fuerte de las Tierras Fronterizas",
    lastSeen: "24 de Ches (mañana) · Puerta Sur de Neverwinter",
    arc: "Toda la campaña",
    summary: "Protagonista y explorador curtido (humano, 41 años, trasfondo Guía). Subió a Nivel 5 el 19 de Ches tras abatir a Nezznar la Araña Negra y rescatar a Nundro Rockseeker en la Cueva del Oleaje. Titular de la escritura de la Mansión Tresendar como Bastión de la Compañía.",
    facts: [
      "Combate con dos armas (espada corta +1, cimitarra) y arco largo; en Nivel 3 obtuvo Dreadful Strikes (+1d4 psíquico), en Nivel 4 Inspiring Leader (+1 SAB = 16) y alcanzó Nivel 5 tras la Cueva del Oleaje.",
      "Recibió una espada corta mágica (+1) de Quintanna Zorn, el bastón nudoso de Sprika (llama continua) y se calzó las Botas de zancada y salto de Daran Edermath.",
      "Recuperó la espada larga Talon (+1) en la grieta bajo Tresendar y abatió con su arco a Nezznar la Araña Negra en el Templo de Dumathoin.",
      "Consiguió con respeto e ingenio que la banshee Agatha aceptara tres frascos de perfume fino y revelara el nombre del hechicero netherino Dresina.",
      "Firmó el 20 de Ches la escritura de posesión de la Mansión Tresendar (250 po a Elmar Barthen para su reforma en ~25 días) con residencia para toda la compañía.",
      "La noche del 22 de Ches patrulló Neverwinter junto a Garrett y Valeria, recogió el globo ocular reseco de Delvin Fearnehart (detectando magia de Adivinación) y dio su palabra a Kevori de investigar el asesinato.",
      "El 23 de Ches lideró el asalto a la célula de Vecna bajo Neverwinter, abrió la cajita de ébano de la biblioteca (2 Pociones de Curación Mayor), recibió el don sobrenatural Charm of the Creeping Hand (5 usos) de la aparición de Vecna y entregó vivo a Zalryr al Capitán Merrick Thorne.",
      "Esa misma noche en La Taberna de la Madera a la Deriva confesó al grupo la carga que siente por la muerte de Kira, acompañó a Valeria en silencio durante su vigilia y, el 24 de Ches tras visitar la Orden de la Luz Serena y la Casa del Conocimiento, decidió encabezar la marcha hacia el sur tras la pista de Tomas."
    ],
    quotes: [
      "«Primero de todo os agradezco la confianza como líder del grupo pero por favor todos aquí estamos al mismo nivel. Vuestras opiniones y decisiones pesan tanto como las mías.»",
      "«No traemos oro mundano ni baratijas sin alma, noble dama Agatha, pues nada de eso sería digno de vos.»"
    ],
    lineRanges: [[19, 25], [387, 391], [1105, 1124], [2488, 2529], [2845, 3220], [3581, 4810], [5105, 5330], [5721, 5785]],
    related: ["garrett", "valeria", "alden", "kira", "gundren", "iarno"],
    tags: ["PJ", "Explorador", "Ranger", "Fey Wanderer"]
  },
  {
    id: "garrett",
    portrait: "assets/official/char-garrett.jpg",
    name: "Garrett «Picafirme»",
    role: "Guerrero (Fighter) Nivel 5 · Campeón (Soldado)",
    category: "active_party",
    status: "Activo · Compañero",
    firstSeen: "29 nov 2026 · Posada del Viajero",
    lastSeen: "24 de Ches (mañana) · Puerta Sur de Neverwinter",
    arc: "Camino a Phandalin, Phandalin, Thundertree, Cragmaw, Tierras del Este y Cueva del Oleaje",
    summary: "Guerrero humano veterano de barba entrecana, cota de mallas, Talon, mandoble y Capa de Protección (+1 CA y salvaciones). Subió a Nivel 5 el 19 de Ches tras la Cueva del Oleaje.",
    facts: [
      "Subió a Nivel 3 el 9 de Ches, a Nivel 4 el 13 de Ches y alcanzó el Nivel 5 el 19 de Ches tras rescatar a Nundro y derrotar a Nezznar.",
      "En la Cueva del Oleaje se sintonizó con la Capa de Protección hallada junto a Tharden Rockseeker y remató a la serpiente constrictora gigante del estanque oscuro.",
      "Bloqueó las presas de agua en Cragmaw Hideout, detectó al nothic bajo Tresendar, sostuvo el umbral frente a los osgos de Nosk y aguantó en vanguardia frente a Nezznar y sus osgos.",
      "Krolin lo bautizó jocosamente como «nuestro padre de batallas» y «Abuelo».",
      "El 23 de Ches disipó con Talon una de las sombras de Zalryr (sufriendo drenaje de Fuerza), recibió el don Charm of the Creeping Hand (5 usos) y frenó junto a Valeria y Alden la tentación de ejecutar a Zalryr rendido.",
      "Esa noche respaldó con firmeza a Valeria en la taberna al defender la búsqueda de Tomas y, tras el descanso largo del 24 de Ches, recuperó por completo su Fuerza (19)."
    ],
    quotes: [
      "«Gundren confió en nosotros y lleva nuestros honorarios, no podemos dejarlo tirado.»",
      "«Ahí al fondo, detrás de la columna norte... algo se ha movido. Me ha parecido ver el brillo de un ojo enorme asomando entre las sombras.»",
      "«¡Más vale viejo con memoria que joven despistado!»"
    ],
    lineRanges: [[723, 730], [1115, 1121], [2204, 2238], [2924, 2962], [3203, 3208]],
    related: ["krolin", "valeria", "alden", "linene", "nothic"],
    tags: ["Compañero", "Guerrero", "Vanguardia"]
  },
  {
    id: "valeria",
    portrait: "assets/official/char-valeria.jpg",
    name: "Valeria",
    role: "Clériga Nivel 5 · Dominio de la Luz (Orden de la Luz Serena)",
    category: "active_party",
    status: "Activa · Compañera",
    firstSeen: "1 dic 2026 · Posada del Stonehill (Phandalin)",
    lastSeen: "24 de Ches (mañana) · Puerta Sur de Neverwinter",
    arc: "Phandalin, Cragmaw, Thundertree, Tierras del Este y Cueva del Oleaje",
    summary: "Clériga itinerante llegada desde Neverwinter en busca del convoy médico y el acólito Tomas. Sintonizada con el Anillo de Protección de Hamun Kost y equipada con el Escudo +1 de Chanelle Hallwinter (CA 18). Alcanzó el Nivel 5 el 19 de Ches tras la Cueva del Oleaje.",
    facts: [
      "Sirve a la Orden de la Luz Serena; busca al acólito Tomas, de quien Sildar confirmó el 18 de Ches que no estaba entre los caídos del asalto en Triboar.",
      "Subió a Nivel 3 el 9 de Ches, a Nivel 4 el 13 de Ches (War Caster) y alcanzó el Nivel 5 el 19 de Ches tras derrotar a Nezznar y sanar a Nundro Rockseeker.",
      "La mañana del 20 de Ches consagró y purificó los sótanos y la cripta de la Mansión Tresendar antes de partir hacia Neverwinter.",
      "El 23 de Ches identificó el símbolo de Vecna, forzó la rendición de dos cultistas, remató a Zalryr hasta hacerlo rendirse con Llama Sagrada y recibió el don Charm of the Eldritch Eye (3 usos de Clairvoyance).",
      "La noche del 23 de Ches defendió con firmeza la búsqueda de Tomas, compartió con Krolin el peso de su culpa por no haber protegido el convoy médico y, el 24 de Ches, recibió de la Hermana Elara la confirmación de que Tomas fue visto con vida rumbo a los bosques de Phandalin."
    ],
    quotes: [
      "«Hace casi dos décimos, un pequeño convoy con medicinas para las granjas del sur —y un joven acólito llamado Tomas que viajaba con ellos— desapareció sin dejar rastro entre el Camino Alto y el Sendero de Triboar.»",
      "«Tomas es un joven acólito de nuestra orden que escoltaba esa caravana... Vi vendajes de los nuestros en la cueva de arriba, pero ni rastro de él.»"
    ],
    lineRanges: [[1138, 1159], [1952, 1953], [2134, 2180], [3151, 3203]],
    related: ["tomas", "krolin", "toblen", "linene"],
    tags: ["Compañera", "Clériga", "Neverwinter", "Tomas", "Luz Serena"]
  },
  {
    id: "alden",
    portrait: "assets/official/char-alden.jpg",
    name: "Alden",
    role: "Mago (Wizard) Nivel 5 · Evocación (Sabio)",
    category: "active_party",
    status: "Activo · Compañero",
    firstSeen: "2 dic 2026 · Huerto de Daran Edermath (Phandalin)",
    lastSeen: "24 de Ches (mañana) · Puerta Sur de Neverwinter",
    arc: "Phandalin, Cragmaw, Thundertree, Tierras del Este y Cueva del Oleaje",
    summary: "Joven mago erudito avalado por la hermana Garaele y Daran Edermath, sintonizado con el Bastón de Defensa y portador de la Varita de Proyectiles Mágicos. Alcanzó el Nivel 5 el 19 de Ches.",
    facts: [
      "Subió a Nivel 3 el 9 de Ches, a Nivel 4 el 13 de Ches y alcanzó el Nivel 5 el 19 de Ches tras la Cueva del Oleaje.",
      "En la Cueva del Oleaje recuperó con Mano de Mago la Varita de Proyectiles Mágicos del fondo del estanque oscuro, castigó a Nezznar con sus proyectiles y remató al último osgo.",
      "Identificó el carácter psiónico-aberrante de los goblins grises con cristal incrustado en el cráneo.",
      "La noche del 22 de Ches en la Taberna de la Madera a la Deriva examinó el globo ocular reseco (Conocimiento Arcano 28) e identificó la reliquia como una brújula ritual de Adivinación vinculada a Vecna («El Inmortal»).",
      "El 23 de Ches descifró los pergaminos de Zalryr en la biblioteca (Investigación 26), recibió el don Charm of the Eldritch Eye (3 usos de Clairvoyance) e interrogó a Zalryr (Persuasión 19) sobre las otras células bajo Neverwinter.",
      "El 24 de Ches investigó en la Casa del Conocimiento (Conoc. arcano 22) confirmando que los dones de Vecna se extinguen al gastar sus cargas, y compró 20 raciones de viaje (10 po) en la Puerta Sur antes de partir (tiene pendiente volver a invocar a su familiar Céfiro al acampar)."
    ],
    quotes: [
      "«Soy mago, señor. No tengo la fuerza de vuestro guerrero ni la fe de la clériga, pero puedo protegerme con magia, abrir brecha a distancia con proyectiles y fuego arcano... Si me aceptáis para ir a rescatar a Gundren y a su escolta, no pido oro.»"
    ],
    lineRanges: [[1176, 1185], [2488, 2505], [2788, 2790], [2952, 2953], [3203, 3203]],
    related: ["garaele", "daran", "krolin", "valeria"],
    tags: ["Compañero", "Mago", "Arcano"]
  },

  // === CAÍDOS Y ANTIGUOS COMPAÑEROS ===
  {
    id: "kira",
    portrait: "assets/official/char-kira.webp",
    name: "Kira",
    role: "Mago Humano Nivel 1 (Jugador invitado: Javi)",
    category: "fallen",
    status: "Fallecido en combate · Sepultado en la Capilla",
    firstSeen: "22 nov 2026 · Cueva de los Kóbolds",
    lastSeen: "26 nov 2026 · Capilla de la Fortaleza",
    arc: "Dagger Danger!",
    summary: "Joven mago humano (trasfondo Criminal) que acudió al tablón de la Fortaleza por el encargo de Quintanna Zorn y llegó como refuerzo justo cuando Krolin combatía contra Groth el Malvado y sus espadas voladoras.",
    facts: [
      "Alcanzó a Groth con Fire Bolt antes de caer derribado por el cultista y sus espadas voladoras.",
      "Murió tras tres fallos de salvación contra la muerte en el pasaje oriental de la Cueva de los Kóbolds (24 nov 2026).",
      "Krolin, Bram y la Hermana Lirael recuperaron su cuerpo y le dieron sepultura digna en la Capilla de la Fortaleza."
    ],
    quotes: [],
    lineRanges: [[160, 175], [270, 310], [390, 392]],
    related: ["krolin", "quintanna", "groth", "lirael"],
    tags: ["Caído", "Mago", "Cueva de los Kóbolds"]
  },
  {
    id: "bram",
    portrait: "assets/official/arc-borderlands.webp",
    name: "Bram «Escudo de Hierro»",
    role: "Guerrero mercenario de vanguardia",
    category: "former_party",
    status: "Separado amistosamente · Fortaleza de las Tierras Fronterizas",
    firstSeen: "26 nov 2026 · Posada del Viajero",
    lastSeen: "29 nov 2026 · Fortaleza de las Tierras Fronterizas",
    arc: "Borderlands Quests",
    summary: "Guerrero veterano contratado por Krolin por 15 po más parte igual del botín en dos expediciones: la Cueva de los Kóbolds (rescate de Gooster) y Las Madrigueras (Cuenco de la Abundancia).",
    facts: [
      "Ayudó a destruir las espadas voladoras, a enfrentar a los bandidos de las Warrens y a enderezar el Cuenco de la Abundancia con el pomo de su espada.",
      "Se despidió con respeto mutuo tras repartir las ganancias en la Fortaleza."
    ],
    quotes: [
      "«Eres un hombre de palabra, Krolin. Ha sido un honor cubrirte la espalda.»"
    ],
    lineRanges: [[355, 391], [680, 695]],
    related: ["krolin", "lirael", "gooster", "espiritu_plateado"],
    tags: ["Antiguo compañero", "Guerrero", "Fortaleza"]
  },
  {
    id: "lirael",
    portrait: "assets/official/arc-borderlands.webp",
    name: "Hermana Lirael",
    role: "Clériga acólita de Lathander",
    category: "former_party",
    status: "Separada amistosamente · Capilla de la Fortaleza",
    firstSeen: "26 nov 2026 · Posada del Viajero",
    lastSeen: "29 nov 2026 · Fortaleza de las Tierras Fronterizas",
    arc: "Borderlands Quests",
    summary: "Clériga de Lathander contratada por 10 po más parte del botín en las dos primeras aventuras de la Fortaleza. Ofició el funeral de Kira y fue decisiva reparando las filigranas del Cuenco de la Abundancia.",
    facts: [
      "Remató a la líder goblin Sprika con Llama sagrada.",
      "Encajó la última abolladura del Cuenco de la Abundancia salvando al Espíritu Plateado."
    ],
    quotes: [
      "«Lathander ilumine vuestras intenciones, pues la desconfianza no nos llevará a buen puerto.»"
    ],
    lineRanges: [[355, 391], [650, 695]],
    related: ["krolin", "bram", "kira", "sprika", "espiritu_plateado"],
    tags: ["Antigua compañera", "Clériga", "Lathander", "Fortaleza"]
  },
  {
    id: "lyra",
    portrait: "assets/official/char-lyra.jpg",
    name: "Lyra Bruma",
    role: "Barda viajera",
    category: "former_party",
    status: "Despedida en Provisiones Barthen (7 de Ches)",
    firstSeen: "29 nov 2026 · Posada del Viajero",
    lastSeen: "7 de Ches · Provisiones Barthen, Phandalin",
    arc: "Camino a Phandalin",
    summary: "Barda contratada para escoltar el carromato de Gundren hacia Phandalin. Cayó inconsciente durante la emboscada goblin y quedó gravemente herida en Cragmaw Hideout; tras cobrar sus 12 po finales en Phandalin, Krolin prescindió de ella y de Corvin tras una discusión.",
    facts: [
      "Quiso viajar a la Costa de la Espada para estudiar tradiciones bárdicas de Neverwinter y Aguas Profundas.",
      "Abandonó el grupo junto a Corvin el 7 de Ches en Provisiones Barthen."
    ],
    quotes: [
      "«No te preocupes, Krolin, no necesito que me eches de un sitio al que ya no tenía intención de seguir atada.»"
    ],
    lineRanges: [[723, 730], [1104, 1112]],
    related: ["krolin", "corvin", "elmar_barthen"],
    tags: ["Antigua compañera", "Barda", "Phandalin"]
  },
  {
    id: "corvin",
    portrait: "assets/official/char-corvin.jpg",
    name: "Corvin",
    role: "Pícaro mediano explorador",
    category: "former_party",
    status: "Despedido en Provisiones Barthen (7 de Ches)",
    firstSeen: "29 nov 2026 · Posada del Viajero",
    lastSeen: "7 de Ches · Provisiones Barthen, Phandalin",
    arc: "Camino a Phandalin",
    summary: "Pícaro mediano reclutado en la Posada del Viajero para escoltar el carromato de Gundren. Detectó trampas en la ruta hacia Cragmaw Hideout, pero tras quedar al borde de la muerte se retiró del combate; cobró sus 12 po en Provisiones Barthen y dejó la compañía junto a Lyra.",
    facts: [
      "Se marchó en silencio de Provisiones Barthen tras recibir su parte del pago."
    ],
    quotes: [
      "«Por fin llegamos. Yo que vosotros entraría de una vez a cobrar lo nuestro antes de que a alguien se le ocurra otra idea brillante.»"
    ],
    lineRanges: [[723, 730], [1099, 1112]],
    related: ["krolin", "lyra", "elmar_barthen"],
    tags: ["Antiguo compañero", "Pícaro", "Phandalin"]
  },

  // === ALIADOS Y CONTACTOS ===
  {
    id: "elmar_barthen",
    portrait: "assets/official/arc-phandalin.webp",
    name: "Elmar Barthen",
    role: "Propietario de Provisiones Barthen (Phandalin)",
    category: "allies",
    status: "Conocido · Agradecido y preocupado por Gundren",
    firstSeen: "Mencionado por Gundren (29 nov) · Visto en Phandalin (29 nov / 1 dic)",
    lastSeen: "20 de Ches (mañana) · Alcaldía / Provisiones Barthen (Phandalin)",
    arc: "Camino a Phandalin, Phandalin y Bastión Tresendar",
    summary: "Mercader dueño de la tienda de suministros generales de Phandalin. Recibió íntegro el carromato de Gundren Buscapié y, el 20 de Ches, aceptó custodiar las 250 po del fondo de acondicionamiento y supervisar la reforma de la Mansión Tresendar (~25 días) mientras la compañía viaja a Neverwinter.",
    facts: [
      "Reveló que los hermanos de Gundren, Tharden y Nundro, están acampados cerca de Phandalin esperando noticias suyas.",
      "Rogó a Krolin que volviera a la cueva a rescatar a Gundren y Sildar.",
      "Recomendó acudir a Toblen Stonehill (Posada del Stonehill), a la hermana Garaele (Santuario de Tymora) y a Daran Edermath (huerto al suroeste).",
      "Advirtió sobre los matones llamados Capas Rojas que alborotan por El Gigante Dormido."
    ],
    quotes: [
      "«La mercancía está intacta, tal como prometió Gundren. Aquí tenéis el resto de vuestra paga: doce piezas de oro para cada uno.»",
      "«Sus hermanos, Tharden y Nundro, están acampados cerca de Phandalin esperando a Gundren con estos suministros; si les llega esta noticia así, perderán el juicio.»",
      "«Si necesitáis gente de fiar o información sobre el pueblo, pasaos por la Posada del Stonehill... aunque tened cuidado por las calles, últimamente unos matones llamados los Capas Rojas andan alborotando por la zona del Gigante Dormido.»"
    ],
    lineRanges: [[1100, 1125]],
    related: ["gundren", "tharden_nundro", "sildar", "toblen", "garaele", "daran", "tolan"],
    tags: ["Mercader", "Phandalin", "Gundren", "Tharden", "Nundro"]
  },
  {
    id: "gundren",
    portrait: "assets/official/npc-gundren.webp",
    name: "Gundren Buscapié",
    role: "Mercader enano · Patrón de la caravana",
    category: "allies",
    status: "Rescatado · Organizando la reapertura de la Cueva del Oleaje",
    firstSeen: "29 nov 2026 · Patio de la Fortaleza de las Tierras Fronterizas",
    lastSeen: "20 de Ches (mañana) · Posada del Stonehill (Phandalin)",
    arc: "Camino a Phandalin / Phandalin / Castillo Cragmaw / Cueva del Oleaje",
    summary: "Enano jovial y pragmático. Tras reunirse con su hermano Nundro la noche del 19 de Ches y llorar la muerte de Tharden, selló con Krolin el acuerdo formal del 10% de los beneficios netos de la Cueva del Oleaje para la Compañía de Faerûn (entre 50 y 150 po/mes estimadas cuando la veta rinda).",
    facts: [
      "Recuperasteis su estuche de cuero con el mapa de la Cueva del Eco de las Olas bajo el colchón de Grol; os lo confió temporalmente hasta llegar a Phandalin.",
      "Confirmó que sus hermanos Tharden y Nundro se adelantaron solos hacia la Cueva del Oleaje.",
      "La Araña Negra había enviado a una emisaria (en realidad un doppelganger) para comprarle a Grol el mapa y al enano por 500 po."
    ],
    quotes: [
      "«Si escoltas el carro hasta Phandalin —y te aseguras de que nadie le eche el guante a la carga—, Elmar Barthen te pagará...»",
      "«¡Krolin... por la barba de Moradin, habéis venido! ¡El mapa...! Grol me quitó el estuche con el mapa de la Cueva del Oleaje y lo escondió bajo su colchón! ¡Y mis hermanos... Tharden y Nundro se adelantaron solos!»"
    ],
    lineRanges: [[717, 720], [2179, 2195], [3819, 3996]],
    related: ["sildar", "elmar_barthen", "tharden_nundro", "arana_negra", "rey_grol"],
    tags: ["Enano", "Rescatado", "Castillo de Cragmaw", "Cueva del Eco de las Olas"]
  },
  {
    id: "sildar",
    portrait: "assets/official/npc-sildar-book.webp",
    name: "Sildar Hallwinter",
    role: "Guerrero veterano · Alianza de los Lores",
    category: "allies",
    status: "En la Alcaldía de Phandalin",
    firstSeen: "Mencionado por Gundren · Rescatado en Cragmaw Hideout (4 dic)",
    lastSeen: "18 de Ches (tarde) · Alcaldía de Phandalin",
    arc: "Camino a Phandalin y Phandalin",
    summary: "Escolta de Gundren y agente de la Alianza de los Lores. El 13 de Ches pagó 500 po por rescatar a Gundren y recuperó su equipo y su espada larga de Neverwinter. El 14 y 18 de Ches investigó el asalto al convoy de la Orden de la Luz Serena y confirmó a Valeria que ningún joven acólito apareció entre los caídos, por lo que Tomas sigue vivo.",
    facts: [
      "Cumplió su palabra pagando 50 po al llegar a la Posada del Stonehill.",
      "Viajaba a Phandalin también para averiguar qué había sido de su colega Iarno Albrek, enviado dos meses atrás por la Alianza de los Lores.",
      "Explicó a Krolin que Gundren y sus hermanos encontraron el mapa de la Cueva del Eco de las Olas y la Forja de Conjuros.",
      "Pagó las 200 po prometidas de la Alianza de los Lores tras confirmarse la limpieza total de la guarida bajo Tresendar, y mantiene la oferta de 500 po por rescatar a Gundren en el Castillo de Cragmaw."
    ],
    quotes: [
      "«Si averiguáis dónde se alza el Castillo de Cragmaw para rescatar a Gundren —o si descubrís qué fue de mi colega Iarno Albrek—, la Alianza de los Lores os recompensará con creces.»",
      "«Gundren y sus hermanos, Tharden y Nundro, habían encontrado algo enorme: el mapa hacia la legendaria Cueva del Eco de las Olas.»",
      "«¡Magnífico trabajo, Krolin, y a toda vuestra compañía! Con Bastón de Cristal bajo custodia armada en el calabozo esperando escolta a Neverwinter y su guarida despejada por completo, Phandalin vuelve a respirar tranquila. Aquí tenéis lo prometido.»"
    ],
    lineRanges: [[2179, 2195], [2678, 2682], [3183, 3187]],
    related: ["gundren", "iarno", "yeemik", "toblen"],
    tags: ["Alianza de los Lores", "Rescatado", "Phandalin", "Iarno Albrek"]
  },
  {
    id: "toblen",
    portrait: "assets/official/loc-inn.webp",
    name: "Toblen Stonehill",
    role: "Posadero de la Posada del Stonehill",
    category: "allies",
    status: "Conocido · Aliado cordial",
    firstSeen: "1 dic 2026 · Posada del Stonehill",
    lastSeen: "9 de Ches (mañana) · Posada del Stonehill",
    arc: "Phandalin",
    summary: "Posadero franco y acogedor de Phandalin. Cobró 5 pp por desayuno al principio, pero tras librar al pueblo de los Capas Rojas se negó en redondo a cobrar ni una moneda por la cena ni las habitaciones la noche del 8 de Ches.",
    facts: [
      "Informó al grupo de que los Capas Rojas atemorizan Phandalin desde El Gigante Dormido y mataron al carpintero Thel Dendrar días atrás (desapareciendo su mujer e hijos).",
      "Señaló a Valeria como alguien de fiar recién llegada del norte buscando caravanas desaparecidas.",
      "Alojó gratis a toda la Compañía de Faerûn la noche del 8 al 9 de Ches en agradecimiento por acabar con los Capas Rojas."
    ],
    quotes: [
      "«Esos matones de los Capas Rojas tienen al pueblo atemorizado desde El Gigante Dormido; hace unos días incluso mataron a Thel Dendrar, el carpintero, por plantarles cara, y nadie ha vuelto a ver a su mujer ni a sus hijos.»"
    ],
    lineRanges: [[1131, 1138], [2187, 2193], [3203, 3203]],
    related: ["valeria", "thel_familia", "elmar_barthen", "sildar"],
    tags: ["Posadero", "Phandalin", "Capas Rojas", "Thel Dendrar"]
  },
  {
    id: "garaele",
    portrait: "assets/official/npc-garaele.webp",
    name: "Hermana Garaele",
    role: "Sacerdotisa de Tymora · Santuario de la Suerte",
    category: "allies",
    status: "Conocida · Colaboradora",
    firstSeen: "2 dic 2026 · Santuario de la Suerte (Phandalin)",
    lastSeen: "7 de Ches · Santuario de la Suerte",
    arc: "Phandalin",
    summary: "Sacerdotisa del pequeño santuario de Tymora en la plaza de Phandalin. Ayudó al grupo recomendando acudir a Daran Edermath y señalando que Alden acababa de ir hacia allí.",
    facts: [
      "Confirmó que el miedo a los goblins y a los Capas Rojas frena a los vecinos de Phandalin."
    ],
    quotes: [
      "«De hecho, hace menos de una hora pasó por aquí un joven erudito arcano llamado Alden; vino desde el sur buscando estudiar antiguos textos y ayudar en lo que pudiera...»"
    ],
    lineRanges: [[1175, 1177]],
    related: ["alden", "daran", "elmar_barthen"],
    tags: ["Sacerdotisa", "Tymora", "Phandalin", "Alden"]
  },
  {
    id: "daran",
    portrait: "assets/official/npc-daran.webp",
    name: "Daran Edermath",
    role: "Antiguo aventurero retirado",
    category: "allies",
    status: "Aliado · Encargo completado",
    firstSeen: "2 dic 2026 · Huerto al suroeste de Phandalin",
    lastSeen: "18 de Ches (tarde) · Huerto de Daran Edermath",
    arc: "Phandalin y Pozo del Búho Viejo",
    summary: "Semielfo de cabello plateado y porte militar que cuida un huerto de manzanos al suroeste de Phandalin. Avaló a Alden y, el 18 de Ches, al conocer que un Mago Rojo de Thay llamado Hamun Kost ocupaba el Pozo del Búho Viejo y prometió marcharse en dos días, agradeció la gestión pacífica, avisó a la Orden del Guantelete para vigilarlo y entregó sus Botas de zancada y salto.",
    facts: [
      "Dijo no saber dónde está exactamente el Castillo de Cragmaw en el Bosque de Neverwinter, pero sugirió que un druida como Reidoth (en las ruinas de Thundertree) podría saberlo.",
      "Señaló que la guarida de los Capas Rojas y de Bastón de Cristal está bajo las ruinas de la Mansión Tresendar.",
      "Ofreció sus viejas botas mágicas si el grupo investiga los muertos vivientes en las ruinas del Pozo del Viejo Búho (a dos días al noreste)."
    ],
    quotes: [
      "«Si alguien puede saberlo por aquellas lindes, quizá sea algún druida que vigile el bosque, como Reidoth en las ruinas de Thundertree...»",
      "«Varios prospectores han sido ahuyentados por muertos vivientes en las ruinas del Pozo del Viejo Búho, a un par de días al noreste. Si averiguáis quién está excavando allí... os entregaré mis viejas botas mágicas.»"
    ],
    lineRanges: [[1178, 1185], [2190, 2190]],
    related: ["alden", "reidoth", "iarno"],
    tags: ["Semielfo", "Phandalin", "Mansión Tresendar", "Pozo del Viejo Búho", "Reidoth"]
  },
  {
    id: "qelline",
    portrait: "assets/official/npc-qelline.webp",
    name: "Qelline Alderleaf",
    role: "Granjera mediana de Phandalin",
    category: "allies",
    status: "Aliada · Advirtió sobre Tresendar",
    firstSeen: "4 dic 2026 (8 de Ches por la mañana) · Granja al sur de Phandalin",
    lastSeen: "8 de Ches (tarde) · Granja Alderleaf, Phandalin",
    arc: "Phandalin / Mansión Tresendar",
    summary: "Granjera mediana vecina de Phandalin. Apartó discretamente al grupo para evitar que subieran de frente a Tresendar, dejó que Carp les enseñara el túnel secreto y, tras limpiar la guarida, les indicó la ruta de 50 millas al noroeste hacia Thundertree para visitar a su viejo amigo Reidoth.",
    quotes: [
      "«Si vais a meter las narices en esa colina, no subáis por el camino viejo. Mi hijo Carp estaba jugando hace unos días en el bosquecillo al sur de la mansión y encontró un túnel secreto escondido entre unos matorrales.»",
      "«Yo no sé dónde se esconde esa fortaleza en el bosque, pero tengo una vieja amistad con Reidoth, un druida que no deja ni un palmo de estas tierras sin conocer. Partió hace poco hacia las ruinas de Thundertree, unas cincuenta millas al noroeste de Phandalin...»"
    ],
    lineRanges: [[2199, 2201], [3189, 3195]],
    related: ["carp", "krolin", "reidoth"],
    tags: ["Mediana", "Phandalin", "Mansión Tresendar"]
  },
  {
    id: "carp",
    portrait: "assets/official/npc-carp.webp",
    name: "Carp Alderleaf",
    role: "Chico mediano · Hijo de Qelline",
    category: "allies",
    status: "Aliado · Guió al túnel secreto",
    firstSeen: "4 dic 2026 (8 de Ches por la mañana) · Phandalin",
    lastSeen: "8 de Ches · Bosquecillo al sur de la colina de Tresendar",
    arc: "Phandalin / Mansión Tresendar",
    summary: "Hijo de Qelline Alderleaf. Descubrió un túnel secreto oculto entre matorrales al sur de la Mansión Tresendar y guió al grupo hasta su entrada.",
    facts: [
      "Vio salir del túnel secreto a dos matones enormes con un par de Capas Rojas y juró haber visto colarse dentro a «goblins con las manos brillantes»."
    ],
    quotes: [
      "«¡Yo puedo llevaros hasta los matorrales para enseñaros dónde está la boca del túnel! Aunque mi madre no me deja pasar de la entrada.»"
    ],
    lineRanges: [[2199, 2202]],
    related: ["qelline", "nothic"],
    tags: ["Mediano", "Phandalin", "Túnel secreto", "Mansión Tresendar"]
  },
  {
    id: "linene",
    portrait: "assets/official/npc-linene.webp",
    name: "Linene Graywind",
    role: "Encargada del Escudo del León Azul (Phandalin)",
    category: "allies",
    status: "Aliada · Recompensa de 50 po pagada (9 de Ches)",
    firstSeen: "4 dic 2026 (7 de Ches, tarde) · Escudo del León Azul",
    lastSeen: "9 de Ches (08:11) · Escudo del León Azul, Phandalin",
    arc: "Phandalin",
    summary: "Comerciante cuya caravana había sido saqueada por los goblins de Cragmaw Hideout. Vendió 40 flechas a Krolin el 8 de Ches y pagó las 50 po prometidas la mañana del 9 de Ches tras regresar su partida con las cajas intactas.",
    facts: [
      "Pagó 50 po de recompensa el 9 de Ches tras recuperar sus cajas de Cragmaw Hideout.",
      "Vendió 40 flechas por 2 po a Krolin el 8 de Ches.",
      "Advirtió con dureza sobre los Capas Rojas y aconsejó mantenerse lejos de El Gigante Dormido.",
      "Confirmó que tampoco ha oído nada sobre Tomas ni sobre el convoy médico."
    ],
    quotes: [
      "«Mi partida regresó anoche con todas las cajas intactas de la cueva. Sois gente de palabra, y el Escudo del León Azul también lo es: aquí tenéis las cincuenta piezas de oro prometidas, y mi gratitud siempre que necesitéis acero o pertrechos.»"
    ],
    lineRanges: [[2187, 2190], [2717, 2724], [3209, 3211]],
    related: ["garrett", "valeria", "tomas"],
    tags: ["Comerciante", "Phandalin", "Escudo del León Azul"]
  },
  {
    id: "halia",
    name: "Halia Thornton",
    role: "Encargada del Intercambio de Mineros de Phandalin",
    category: "allies",
    status: "Contacto comercial · Intercambio de Mineros",
    firstSeen: "8 de Ches (mediodía, 8 dic 2026) · Intercambio de Mineros",
    lastSeen: "8 de Ches · Intercambio de Mineros de Phandalin",
    arc: "Phandalin",
    summary: "Mujer de porte elegante, mirada penetrante y sonrisa calculada al frente del Intercambio de Mineros. Compró las gemas, objetos de arte y armas ornamentadas de Tresendar por 460 po y ofreció sus servicios para encargos futuros.",
    facts: [
      "Pagó el 100 % del valor de las gemas, objetos de arte y armas ornamentadas (460 po en total).",
      "Preguntó con interés si habían hallado papeles o correspondencia de Iarno Albrek y ofreció 25 po por el diario de Urmon (que el grupo prefirió conservar).",
      "Sugirió interrogar a los Cragmaw de Tresendar o consultar a Qelline Alderleaf para localizar el Castillo de Cragmaw.",
      "Confirmó que las Cuevas del Caos quedan muy lejos, en las Tierras Fronterizas."
    ],
    quotes: [
      "«Cuatrocientas sesenta piezas de oro, justas y cabales. Y recordad una cosa: ahora que Bastón de Cristal ya no estorba, Phandalin necesitará manos firmes que sepan moverse en este valle.»"
    ],
    lineRanges: [[2730, 2761]],
    related: ["krolin", "iarno", "qelline"],
    tags: ["Comerciante", "Intercambio de Mineros", "Phandalin"]
  },
  {
    id: "droop",
    portrait: "assets/official/npc-goblin.webp",
    name: "Droop",
    role: "Trasgo del clan de los Chatarreros",
    category: "allies",
    status: "Liberado y puesto en libertad en el bosque (8 de Ches)",
    firstSeen: "8 de Ches (tarde, 8 dic 2026) · Barracón sur de Tresendar",
    lastSeen: "8 de Ches · Bosquecillo al sur de la Mansión Tresendar",
    arc: "Mansión Tresendar",
    summary: "Trasgo escuálido esclavizado a palos por Nosk y los cuatro osgos tras entrar a buscar piezas para una carreta vieja. Se acobardó durante todo el combate, colaboró tras la derrota de sus amos y fue escoltado por el túnel secreto hasta el bosque.",
    facts: [
      "Pertenece al clan de los Chatarreros, manitas asentados entre barrancos a unas dos jornadas al este cerca del Camino del Triboar.",
      "Identificó al jefe osgo como Nosk y confirmó que la Araña Negra los envió desde el Castillo de Cragmaw.",
      "Indicó que el Castillo de Cragmaw está al norte, muy adentro del Bosque de Neverwinter, lleno de goblins y hobgoblins bajo mando del rey Grol."
    ],
    quotes: [
      "«¡Droop no es de los Cragmaw, señores! Droop es del clan de los Chatarreros...»",
      "«¡Si algún día os cruzáis con los Chatarreros, decid que salvasteis a Droop!»"
    ],
    lineRanges: [[2898, 2904], [2945, 2948], [3154, 3182]],
    related: ["nosk", "rey_grol", "arana_negra"],
    tags: ["Trasgo", "Liberado", "Chatarreros", "Tresendar"]
  },
  {
    id: "tolan",
    name: "Tolan",
    role: "Joven carretero de Gundren",
    category: "allies",
    status: "A salvo en Phandalin",
    firstSeen: "29 nov 2026 · Patio de la Fortaleza",
    lastSeen: "7 de Ches · Provisiones Barthen, Phandalin",
    arc: "Camino a Phandalin",
    summary: "Joven carretero que condujo los bueyes del carromato de Gundren. Esperó oculto con el carro entre pinos durante la primera incursión al rastro goblin y llegó sano y salvo a Provisiones Barthen.",
    facts: ["Entregó la carga completa junto al grupo."],
    quotes: [],
    lineRanges: [[717, 725], [1093, 1114]],
    related: ["gundren", "elmar_barthen"],
    tags: ["Carretero", "Phandalin"]
  },
  {
    id: "thorek",
    name: "Thorek",
    role: "Mercader / armero de la Fortaleza",
    category: "allies",
    status: "Conocido · Fortaleza de las Tierras Fronterizas",
    firstSeen: "26 nov 2026 · Plaza del Mercado de la Fortaleza",
    lastSeen: "29 nov 2026 · Fortaleza de las Tierras Fronterizas",
    arc: "Borderlands Quests",
    summary: "Tendero de la Fortaleza de las Tierras Fronterizas donde Krolin compró unas Herramientas de ladrón antes de partir hacia Las Madrigueras.",
    quotes: [],
    lineRanges: [[396, 400]],
    related: ["krolin"],
    tags: ["Mercader", "Fortaleza"]
  },
  {
    id: "quintanna",
    name: "Quintanna Zorn",
    role: "Aventurera veterana",
    category: "allies",
    status: "Misión cumplida · Posada del Viajero",
    firstSeen: "21 nov 2026 · Tablón del Fuerte de las Tierras Fronterizas",
    lastSeen: "26 nov 2026 · Posada del Viajero",
    arc: "Dagger Danger!",
    summary: "Contrató a Krolin para recuperar la daga familiar de acero con un ópalo en el pomo, robada por kóbolds. Pagó las 100 po prometidas y regaló su espada corta mágica al enterarse de la muerte de Kira.",
    facts: ["Honró en silencio la memoria de Kira imitando el gesto de despedida ante Kelemvor."],
    quotes: ["«Por los dioses... Un muchacho tan joven.»"],
    lineRanges: [[19, 25], [338, 350]],
    related: ["krolin", "kira", "groth"],
    tags: ["Fortaleza", "Dagger Danger!", "Espada mágica"]
  },
  {
    id: "gooster",
    name: "Gooster",
    role: "Gnomo prisionero rescatado",
    category: "allies",
    status: "Rescatado · A salvo en la Fortaleza",
    firstSeen: "26 nov 2026 · Laboratorio de Groth el Malvado",
    lastSeen: "26 nov 2026 · Puertas de la Fortaleza",
    arc: "Dagger Danger!",
    summary: "Gnomo encadenado en el laboratorio alquímico oculto de Groth el Malvado para experimentar con él. Krolin arrancó su cadena de cuajo segundos antes de que estallara un vial de ácido.",
    facts: [
      "Entregó a Krolin 20 po como agradecimiento (todo lo que llevaba encima).",
      "Explicó que Groth era nigromante y alquimista y buscaba crear una poción de resistencia al daño necrótico."
    ],
    quotes: ["«Soy Gooster. Ese cultista loco me tenía encadenado para sus experimentos... Me habéis salvado la vida.»"],
    lineRanges: [[387, 391]],
    related: ["krolin", "groth", "bram", "lirael"],
    tags: ["Gnomo", "Rescatado", "Cueva de los Kóbolds"]
  },
  {
    id: "castellano",
    name: "El Castellano de la Fortaleza",
    role: "Regente de la Fortaleza de las Tierras Fronterizas",
    category: "allies",
    status: "Misión cumplida · Fortaleza de las Tierras Fronterizas",
    firstSeen: "26 nov 2026",
    lastSeen: "2 de Ches · Fortaleza de las Tierras Fronterizas",
    arc: "Goblin Trouble",
    summary: "Ofreció 20 po por cabeza (120 po totales al grupo tras devolver el cuenco intacto) por recuperar el Cuenco de la Abundancia robado por goblins.",
    quotes: [],
    lineRanges: [[400, 410], [696, 701]],
    related: ["espiritu_plateado", "krolin"],
    tags: ["Fortaleza", "Goblin Trouble"]
  },
  {
    id: "espiritu_plateado",
    name: "Espíritu Plateado del Cuenco",
    role: "Espíritu ligado al Cuenco de la Abundancia",
    category: "allies",
    status: "Salvado · Devuelto a la Fortaleza",
    firstSeen: "28 nov 2026 · Las Madrigueras (Warrens)",
    lastSeen: "2 de Ches · Fortaleza de las Tierras Fronterizas",
    arc: "Goblin Trouble",
    summary: "Figura etérea translúcida con aspecto de duendecillo espectral que habitaba en el Cuenco de la Abundancia. Enfermó por las abolladuras hasta que Krolin, Bram y Lirael enfriaron y repararon la plata junto al arroyo.",
    quotes: [
      "«Soy el Espíritu Plateado del Cuenco. El daño que ha sufrido el cuenco me ha enfermado... La Fortaleza volverá a conocer la buena fortuna cuando me devolváis a salvo.»"
    ],
    lineRanges: [[680, 693]],
    related: ["castellano", "krolin", "bram", "lirael"],
    tags: ["Espíritu", "Cuenco de la Abundancia"]
  },

  // === DESAPARECIDOS / MENCIONADOS ===
  {
    id: "tomas",
    name: "Tomas",
    role: "Joven acólito de la Orden de la Luz Serena",
    category: "missing",
    status: "Retenido · Sigue con vida (confirmado por Sildar)",
    firstSeen: "Mencionado por Valeria el 2 dic 2026",
    lastSeen: "Escoltando un convoy médico desde Neverwinter",
    arc: "Phandalin / Sendero de Triboar",
    summary: "Joven acólito de la orden de Valeria que escoltaba un pequeño convoy con medicinas para las granjas del sur. El 14 y 18 de Ches, Sildar Hallwinter confirmó por los legajos de Iarno y un carretero que el convoy fue asaltado cerca del cruce entre el Camino Alto y el Sendero de Triboar, pero que ningún acólito apareció entre los caídos: Tomas sobrevivió y fue retenido.",
    facts: [
      "Valeria encontró vendajes de su orden en la parte superior de Cragmaw Hideout, pero ni rastro de Tomas.",
      "Sildar confirmó el 18 de Ches que ningún acólito con túnica de la Orden estaba entre los cadáveres del asalto."
    ],
    quotes: [],
    lineRanges: [[1157, 1157], [1952, 1952], [2134, 2179]],
    related: ["valeria", "linene", "yeemik"],
    tags: ["Acólito", "Desaparecido", "Valeria", "Neverwinter"]
  },
  {
    id: "tharden_nundro",
    name: "Tharden (†) y Nundro Buscapié",
    role: "Hermanos enanos de Gundren Buscapié",
    category: "allies",
    status: "Nundro rescatado con vida · Tharden fallecido (†)",
    firstSeen: "Mencionados por Elmar Barthen (29 nov) · Hallados en la Cueva del Oleaje (19 de Ches)",
    lastSeen: "20 de Ches (mañana) · Posada del Stonehill (Nundro)",
    arc: "Phandalin / Castillo Cragmaw / Cueva del Oleaje",
    summary: "El 19 de Ches hallasteis el cadáver de Tharden en el campamento de entrada de la Cueva del Oleaje (cubierto con respeto y recuperada su Capa de Protección). Más tarde rescatasteis con vida a Nundro, prisionero de Nezznar tras la puerta de la llave de yunque en el Templo de Dumathoin, reuniéndolo con Gundren en Phandalin.",
    facts: [
      "Tharden murió defendiendo la entrada días atrás; Gundren y Nundro traerán su cuerpo para darle sepultura.",
      "Nundro reveló que los osgos de Nezznar no lograban cruzar hacia la Forja de Conjuros por los muertos vivientes y hongos del este, y que unos extraños trasgos grisáceos rondaron la entrada días atrás."
    ],
    quotes: ["«¡Gracias a Moradin y a vosotros! Creí que no saldría de esta cámara con vida...»"],
    lineRanges: [[1100, 1114], [2195, 2195], [3973, 3993], [4823, 4829], [5146, 5185]],
    related: ["gundren", "elmar_barthen", "sildar"],
    tags: ["Enanos", "Gundren", "Cueva del Eco de las Olas"]
  },
  {
    id: "harbin_wester",
    name: "Harbin Wester",
    role: "Alcalde de Phandalin",
    category: "allies",
    status: "Activo · Alcaldía de Phandalin",
    firstSeen: "8 de Ches (7 dic 2026) · Alcaldía de Phandalin",
    lastSeen: "18 de Ches (tarde) · Alcaldía de Phandalin",
    arc: "Phandalin y Wyvern Tor",
    summary: "Alcalde de Phandalin, un hombre menudo y nervioso. Recibió atónito a Iarno Albrek atado y, el 18 de Ches, al saber que la banda de osgos y el ogro de Tormentón del Guiverno habían sido desbaratados, pagó con alivio las 100 po prometidas.",
    facts: [
      "Encerró a Iarno Albrek bajo vigilancia en las celdas de la Alcaldía.",
      "Colgó un contrato oficial de 100 po para ahuyentar a un ogro, osgos y un goblin extraño al este del Sendero de Triboar, cerca de Wyvern Tor."
    ],
    quotes: [
      "«...he colgado un contrato de cien piezas de oro para ahuyentar a unos merodeadores —un ogro, osgos y un goblin extraño— que están asaltando caravanas al este del Sendero de Triboar, cerca de Wyvern Tor.»"
    ],
    lineRanges: [[2678, 2683]],
    related: ["sildar", "iarno"],
    tags: ["Alcalde", "Phandalin", "Wyvern Tor"]
  },
  {
    id: "thel_familia",
    name: "Familia Dendrar (Mirna, Nilsa, Nars y Thel)",
    role: "Carpintero fallecido y familia rescatada de Phandalin",
    category: "allies",
    status: "Mirna, Nilsa y Nars rescatados · Collar entregado",
    firstSeen: "Mencionados por Toblen (1 dic) · Rescatados el 7 dic 2026",
    lastSeen: "13 de Ches (tarde) · Cabaña en Phandalin",
    arc: "Mansión Tresendar / Thundertree / Phandalin",
    summary: "Thel Dendrar, carpintero de Phandalin, fue asesinado por los Capas Rojas. La Compañía de Faerûn rescató a su esposa Mirna y a sus hijos Nilsa y Nars, recuperó el collar de oro con esmeralda en su antigua botica de Thundertree y se lo entregó en mano el 13 de Ches, emocionando profundamente a la familia.",
    facts: [
      "Mirna agradeció el rescate revelando que su familia huyó de Thundertree cuando los muertos vivientes lo invadieron.",
      "Contó que en su antigua tienda de herboristería y alquimia (extremo sureste de Thundertree), bajo unas estanterías del almacén, quedó escondido un estuche con un collar de esmeraldas."
    ],
    quotes: [
      "«Es... es de Thel. Al menos ya sé la verdad y podemos llorarlo como merece. Gracias, de corazón, por sacarnos de este infierno.»",
      "«...bajo unas estanterías del almacén quedó escondido un estuche con un collar de esmeraldas. Si alguna vez pasáis por aquellas ruinas, es vuestro.»"
    ],
    lineRanges: [[1134, 1134], [2212, 2215], [2659, 2674]],
    related: ["toblen", "nothic", "iarno", "reidoth"],
    tags: ["Rescatados", "Phandalin", "Thundertree", "Collar de esmeraldas"]
  },
  {
    id: "reidoth",
    portrait: "assets/official/npc-reidoth.webp",
    name: "Reidoth",
    role: "Druida del Enclave Esmeralda en Thundertree",
    category: "allies",
    status: "Aliado · En su cabaña reforzada de Thundertree",
    firstSeen: "Mencionado el 4 dic · Encontrado el 11 de Ches (9 dic 2026)",
    lastSeen: "11 de Ches · Thundertree",
    arc: "Phandalin / Thundertree",
    summary: "Druida veterano del Enclave Esmeralda que vigila las ruinas de Thundertree desde la erupción del Monte Hotenow. Os recibió en su cabaña de piedra con puertas reforzadas y os trazó la ruta exacta hacia el Castillo Cragmaw.",
    facts: [
      "Es viejo amigo de Qelline Alderleaf, quien indicó el camino de 50 millas al noroeste hacia Thundertree.",
      "Trazó con carboncillo la ruta oculta al Castillo Cragmaw (~20 millas al noreste de Phandalin).",
      "Señaló la antigua botica de los Dendrar en el sector sureste de Thundertree.",
      "Advirtió de zombis de ceniza, brotes vegetales mutados, arañas gigantes, figuras con máscaras y capas negras al este y un dragón verde instalado en la torre norte."
    ],
    quotes: [
      "«Soy Reidoth. Si venís de Phandalin, os daré la ruta al castillo Cragmaw. Los trasgos rompen el equilibrio del bosque.»",
      "«El dragón verde del que os hablo está aquí mismo, en Thundertree. Se ha adueñado de la vieja torre del mago, justo ahí arriba...»"
    ],
    lineRanges: [[2190, 2190], [3191, 3194], [3238, 3270]],
    related: ["daran", "qelline", "gundren", "thel_familia"],
    tags: ["Druida", "Enclave Esmeralda", "Thundertree", "Castillo Cragmaw"]
  },
  {
    id: "zeond_urmon",
    portrait: "assets/official/npc-quasit.webp",
    name: "Zeond (cuasit) y Urmon",
    role: "Familiar de Iarno y aventurero autor del diario",
    category: "missing",
    status: "Zeond quedó en el taller oeste · Diario de Urmon en poder del grupo",
    firstSeen: "Mencionados el 5 dic · Taller explorado el 7 dic 2026",
    lastSeen: "8 de Ches · Taller oeste de la guarida",
    arc: "Mansión Tresendar",
    summary: "Al entrar con Iarno en el taller oeste, su familiar cuasit invisible Zeond obedeció la orden de no atacar (y se ofendió cuando Krolin lo llamó «mono»). Alden examinó el laboratorio fallido de pociones de invisibilidad y el grupo recogió el diario en runas enanas de Urmon.",
    quotes: [
      "«¡¿Mono?! ¡Soy un engendro del Abismo, insolente! Como me llames mono otra vez te muerdo un dedo cuando duermas.»"
    ],
    lineRanges: [[2522, 2546]],
    related: ["iarno", "alden"],
    tags: ["Cuasit", "Taller oeste", "Urmon", "Portadora de Luz"]
  },

  // === ENEMIGOS ===
  {
    id: "iarno",
    portrait: "assets/official/npc-iarno.webp",
    name: "Iarno «Bastón de Cristal» Albrek",
    role: "Mago traidor de la Alianza de los Lores · Líder de los Capas Rojas",
    category: "enemies",
    status: "Entregado y encerrado en las celdas de la Alcaldía (8 de Ches)",
    firstSeen: "Mencionado como desaparecido por Sildar (4 dic) · Capturado el 5 dic · Entregado el 7 dic",
    lastSeen: "8 de Ches · Celdas de la Alcaldía de Phandalin",
    arc: "Mansión Tresendar",
    summary: "Antiguo agente de la Alianza de los Lores que Sildar buscaba en Phandalin. Traicionó a la Alianza hace dos meses al contactar con la Araña Negra, asumiendo el alias «Bastón de Cristal» para intimidar Phandalin con los Capas Rojas.",
    facts: [
      "Poseía un Bastón de Defensa (Staff of Defense), una llave maestra de hierro y una carta sellada de la Araña Negra.",
      "Confesó en el interrogatorio: la Araña Negra es un drow que busca la Cueva del Eco de las Olas por la Forja de Conjuros.",
      "Reveló que al sur quedan 4 osgos enviados por la Araña Negra (que sí conocen el camino a la Cueva del Eco de las Olas).",
      "Reveló la contraseña «Illefarn» para que los esqueletos de las criptas no ataquen, un foso oculto en el pasillo largo al sur de las criptas, y el taller oeste con Zeond y el diario de Urmon.",
      "Fue entregado vivo ante Sildar Hallwinter y el alcalde Harbin Wester en la Alcaldía de Phandalin para ser escoltado a Neverwinter."
    ],
    quotes: [
      "«La Araña Negra es un drow. No sé dónde se oculta exactamente ni conozco la ruta a la Cueva del Eco de las Olas, pero sé que la busca desesperadamente por la Forja de Conjuros...»",
      "«Los esqueletos de la cripta atacan a quien no lleve una capa escarlata o pronuncie la contraseña Illefarn. Y el pasillo largo al sur de las criptas tiene un foso oculto en el centro.»",
      "«Al otro lado de esa puerta oeste está mi taller. Allí dejé a mi familiar, un cuasit llamado Zeond... También hay allí un diario en enano de un aventurero llamado Urmon que habla de la Forja de Conjuros y de una maza mágica perdida, Portadora de Luz.»"
    ],
    lineRanges: [[2488, 2529], [2673, 2681]],
    related: ["sildar", "arana_negra", "zeond_urmon", "thel_familia"],
    tags: ["Enemigo", "Capturado", "Bastón de Cristal", "Alianza de los Lores", "Illefarn"]
  },
  {
    id: "arana_negra",
    name: "Nezznar, la Araña Negra (†)",
    role: "Conjurador drow · Mente maestra tras los Cragmaw e Iarno",
    category: "enemies",
    status: "Abatido (†) en el Templo de Dumathoin (19 de Ches)",
    firstSeen: "Mencionado por Yeemik (4 dic), Sildar (4 dic) e Iarno (5 dic)",
    lastSeen: "19 de Ches · Templo de Dumathoin (Cueva del Oleaje)",
    arc: "Phandalin / Cueva del Oleaje",
    summary: "Conjurador drow obsesionado con alcanzar la Forja de Conjuros. El 19 de Ches fue derrotado en el Templo de Dumathoin por la Compañía de Faerûn (rematado por una flecha de Krolin desde las columnas), recuperándose su Báculo de Araña, su tesoro y la llave de yunque que liberó a Nundro.",
    quotes: [],
    lineRanges: [[2179, 2195], [2518, 2522], [5077, 5133]],
    related: ["iarno", "gundren", "rey_grol", "sildar"],
    tags: ["Drow", "Araña Negra", "Forja de Conjuros"]
  },
  {
    id: "rey_grol",
    name: "Rey Grol",
    role: "Rey osgo · Líder de la tribu Cragmaw",
    category: "fallen",
    status: "Abatido en combate (12 de Ches)",
    firstSeen: "Mencionado por Yeemik el 4 dic 2026",
    lastSeen: "12 de Ches · Cámara principal del Castillo Cragmaw",
    arc: "Camino a Phandalin / Castillo Cragmaw",
    summary: "Enorme osgo que gobernaba el Castillo Cragmaw junto a su lobo terrible. Exigía 500 po en oro a la emisaria de la Araña Negra a cambio de Gundren y el mapa de la Cueva del Oleaje. Cayó abatido por un tajo demoledor del espadón de Garrett Picafirme tras el asalto por sorpresa de la compañía.",
    quotes: [
      "«¡No me vengas con promesas, drow! La Araña Negra quiere al enano y su mapa, y yo quiero el oro en mi mano. Quinientas piezas, ni una menos, o me quedo con el mapa y echo el resto a mi lobo.»",
      "«¡Intrusos! ¡Os aplastaré los huesos!»"
    ],
    lineRanges: [[2179, 2179], [3802, 3886]],
    related: ["gundren", "arana_negra", "yeemik", "doppelganger_cragmaw"],
    tags: ["Osgo", "Cragmaw", "Castillo de Cragmaw", "Abatido"]
  },
  {
    id: "doppelganger_cragmaw",
    name: "Emisaria drow (Doppelganger)",
    role: "Agente cambiaformas de la Araña Negra",
    category: "fallen",
    status: "Abatida en combate (12 de Ches)",
    firstSeen: "12 de Ches · Cámara del Rey Grol (Castillo Cragmaw)",
    lastSeen: "12 de Ches · Cámara principal del Castillo Cragmaw",
    arc: "Castillo Cragmaw",
    summary: "Negociaba con el Rey Grol en nombre de la Araña Negra bajo la apariencia de una mujer drow de armadura oscura. Dejó inconsciente a Krolin con dos golpes brutales antes de que Valeria lo reanimara y el propio Krolin la rematara con su cimitarra, revelando su verdadera forma de doppelganger.",
    quotes: [
      "«Mide tu codicia, Grol. Tendrás tu pago en cuanto comprobemos que el mapa es auténtico y que el enano no ha abierto la boca.»",
      "«¡No os entrometáis en asuntos que no comprendéis!»"
    ],
    lineRanges: [[3803, 3927]],
    related: ["arana_negra", "rey_grol", "krolin", "gundren"],
    tags: ["Doppelganger", "Araña Negra", "Castillo de Cragmaw", "Abatido"]
  },
  {
    id: "grell_cragmaw",
    name: "Grell de la torre sureste",
    role: "Aberración voladora",
    category: "fallen",
    status: "Abatido en combate (12 de Ches)",
    firstSeen: "12 de Ches · Torre sureste del Castillo Cragmaw",
    lastSeen: "12 de Ches · Torre sureste del Castillo Cragmaw",
    arc: "Castillo Cragmaw",
    summary: "Aberración con forma de cerebro gigante, pico afilado y tentáculos paralizantes que anidaba en lo alto de la torre sureste derrumbada. Krolin lo detectó entre las sombras desde el parapeto superior y el grupo lo abatió desde arriba con jabalinas y flechas sin recibir un solo rasguño.",
    quotes: [],
    lineRanges: [[3664, 3756]],
    related: ["krolin", "garrett", "alden"],
    tags: ["Aberración", "Castillo de Cragmaw", "Abatido"]
  },
  {
    id: "nosk",
    name: "Nosk y los cuatro osgos de Tresendar",
    role: "Jefe osgo y escolta enviada por la Araña Negra",
    category: "enemies",
    status: "Abatidos en combate (8 de Ches)",
    firstSeen: "Mencionados por Iarno (5 dic) · Abatidos el 8 dic 2026",
    lastSeen: "Barracón sur bajo la Mansión Tresendar",
    arc: "Mansión Tresendar",
    summary: "Cuatro osgos feroces enviados desde el Castillo de Cragmaw por orden de la Araña Negra para intimidar Phandalin. Mantenían esclavizado a Droop y cayeron tras un duro combate en el umbral y el interior del barracón sur.",
    facts: [
      "Nosk llevaba encima 13 pp, piedras semipreciosas (50 po) y un duplicado de la llave maestra de hierro.",
      "Tenían prohibido hablar sobre la ubicación de la cueva perdida."
    ],
    quotes: [],
    lineRanges: [[2924, 3171]],
    related: ["droop", "iarno", "arana_negra"],
    tags: ["Osgos", "Nosk", "Tresendar", "Abatidos"]
  },
  {
    id: "nothic",
    portrait: "assets/official/npc-nothic.webp",
    name: "Criatura del ojo (Nothic)",
    role: "Aberración telepática de la grieta bajo Tresendar",
    category: "enemies",
    status: "Abatido en combate (5 dic / 8 de Ches)",
    firstSeen: "4 dic 2026 · Grieta bajo la Mansión Tresendar",
    lastSeen: "8 de Ches · Abatido junto al abismo",
    arc: "Mansión Tresendar",
    summary: "Antiguo hombre de saber deformado por secretos prohibidos en un nothic de un solo ojo. Hablaba directamente en la mente del grupo; pidió carne de los Capas Rojas a cambio de paso, pero Krolin y Valeria decidieron eliminarlo al saber que devoró a Thel Dendrar.",
    facts: ["Confirmó que la mujer y los hijos de Thel Dendrar siguen vivos en las celdas del este."],
    quotes: [
      "«Fui un hombre de saber, hace mucho... antes de que el precio de los secretos prohibidos me doblara los huesos y me dejara un solo ojo para ver lo que otros ocultan.»"
    ],
    lineRanges: [[2207, 2240]],
    related: ["thel_familia", "garrett", "krolin", "valeria"],
    tags: ["Nothic", "Abatido", "Mansión Tresendar"]
  },
  {
    id: "klarg",
    portrait: "assets/official/npc-klarg.webp",
    name: "Klarg",
    role: "Líder osgo de la Guarida de Cragmaw",
    category: "enemies",
    status: "Abatido en combate (3 dic 2026)",
    firstSeen: "3 dic 2026 · Guarida de Cragmaw",
    lastSeen: "7 de Ches · Caverna superior de Cragmaw",
    arc: "Camino a Phandalin",
    summary: "Enorme osgo leal a la Araña Negra que comandaba la Guarida de Cragmaw junto a su lobo. Fue abatido por la Compañía de Faerûn.",
    facts: [
      "En su cofre se hallaron 600 pc, 110 pp, 2 pociones de curación y una figurita de rana de jade con ojos de oro.",
      "Enseñar pruebas de su muerte obligó a Yeemik a aceptar el trato por Sildar."
    ],
    quotes: [],
    lineRanges: [[1900, 1953], [2160, 2180]],
    related: ["yeemik", "sildar", "arana_negra"],
    tags: ["Osgo", "Cragmaw Hideout", "Abatido"]
  },
  {
    id: "yeemik",
    portrait: "assets/official/npc-goblin.webp",
    name: "Yeemik",
    role: "Goblin ambicioso de la Guarida de Cragmaw",
    category: "enemies",
    status: "Vivo · Se quedó en la cueva tras cobrar 15 po",
    firstSeen: "4 dic 2026 · Caverna inferior de Cragmaw Hideout",
    lastSeen: "7 de Ches · Guarida de Cragmaw",
    arc: "Camino a Phandalin",
    summary: "Goblin astuto que mantenía prisionero a Sildar Hallwinter y pidió que mataran a Klarg o pagaran rescate. Tras comprobar la muerte de Klarg y recibir 15 po, soltó a Sildar y reveló dónde llevaron a Gundren.",
    quotes: [
      "«¿El enano? Se lo llevaron hace días al Castillo de Cragmaw, donde manda el rey Grol, junto con el pergamino y el mapa que escondía.»"
    ],
    lineRanges: [[2155, 2182]],
    related: ["sildar", "klarg", "gundren", "rey_grol"],
    tags: ["Goblin", "Cragmaw Hideout"]
  },
  {
    id: "groth",
    name: "Groth el Malvado",
    role: "Cultista nigromante y alquimista",
    category: "enemies",
    status: "Abatido en combate (24 nov 2026)",
    firstSeen: "22–24 nov 2026 · Cueva de los Kóbolds",
    lastSeen: "Cueva de los Kóbolds",
    arc: "Dagger Danger!",
    summary: "Nigromante y alquimista que robó la daga de Quintanna Zorn, alzó kóbolds muertos y secuestró al gnomo Gooster para experimentar con una poción de resistencia necrótica. Abatido por Krolin y Kira.",
    quotes: [],
    lineRanges: [[260, 325], [389, 389]],
    related: ["quintanna", "gooster", "kira", "krolin"],
    tags: ["Nigromante", "Cueva de los Kóbolds", "Abatido"]
  },
  {
    id: "lugga",
    name: "Lugga",
    role: "Osga de las Cavernas del Caos",
    category: "enemies",
    status: "Interrogada y abatida (21–22 nov 2026)",
    firstSeen: "21 nov 2026 · Cueva de los Kóbolds",
    lastSeen: "Cueva de los Kóbolds",
    arc: "Dagger Danger!",
    summary: "Enorme osga armada con martillo ligero. Krolin la derrotó, la intimidó para sacarle información sobre los peligros de la cueva y finalmente acabó con ella.",
    quotes: ["«Me llamo Lugga.»"],
    lineRanges: [[45, 95]],
    related: ["krolin"],
    tags: ["Osga", "Cueva de los Kóbolds", "Abatida"]
  },
  {
    id: "sprika_bandidos",
    portrait: "assets/official/npc-goblin.webp",
    name: "Sprika, Vonnet y Dilly",
    role: "Líder goblin y bandidos de Las Madrigueras (Warrens)",
    category: "enemies",
    status: "Sprika abatida · Vonnet y Dilly expulsados",
    firstSeen: "28 nov 2026 · Las Madrigueras (Cuevas del Caos)",
    lastSeen: "2 de Ches · Las Madrigueras",
    arc: "Goblin Trouble",
    summary: "Los bandidos Vonnet (orca) y Dilly confesaron bajo intimidación que habían vendido el Cuenco de la Abundancia a Sprika por 50 po antes de ser expulsados. Sprika cayó en combate tras decir que el cuenco era para un poderoso «amo» en las Cuevas del Caos.",
    quotes: ["«¡Nunca me rendiré!» (Sprika)"],
    lineRanges: [[550, 675]],
    related: ["krolin", "bram", "lirael", "espiritu_plateado"],
    tags: ["Cuevas del Caos", "Goblin Trouble", "Abatidos"]
  },
  {
    id: "hamun_kost",
    name: "Hamun Kost",
    role: "Mago Rojo de Thay · Nigromante",
    category: "allies",
    status: "Trato cumplido · Recogiendo su campamento en el Pozo del Búho Viejo",
    firstSeen: "11 dic 2026 (15 de Ches) · Pozo del Búho Viejo",
    lastSeen: "17 de Ches · Pozo del Búho Viejo",
    arc: "Pozo del Búho Viejo / Agatha / Tormentón del Guiverno",
    summary: "Mago de túnica carmesí, cráneo rapado y tatuaje de nigromancia en la frente, acompañado de doce zombis que excavan en la antigua atalaya del Pozo del Búho Viejo buscando fragmentos de magia netherina. Pactó con Krolin: pagó 20 po de adelanto, 50 po en platino y un pergamino de Oscuridad por la cabeza del ogro de Tormentón del Guiverno, y entregó un Anillo de Protección antiguo en cajita enjoyada al recibir el nombre de Dresina.",
    facts: [
      "Alden lo identificó como Mago Rojo de Thay de la escuela de nigromancia.",
      "Confirmó que sus centinelas vieron hace noches una silueta menuda de cabeza alargada entre las rocas del noreste (relacionada con el dibujo del goblin con cristal en el cráneo).",
      "Prometió mantener sus zombis dentro de la torre y levantar el campamento en dos días."
    ],
    quotes: [
      "«Un trato es un trato, viajero. Dame el nombre y llévate el anillo en paz.»"
    ],
    lineRanges: [[4264, 4324], [4729, 4779]],
    related: ["krolin", "alden", "agatha", "daran"],
    tags: ["Mago Rojo", "Thay", "Nigromante", "Netheril", "Dresina"]
  },
  {
    id: "agatha",
    name: "Agatha",
    role: "Banshee · Espíritu élfico antiguo",
    category: "allies",
    status: "Audiencia concedida en paz",
    firstSeen: "12 dic 2026 (16 de Ches) · Guarida de Agatha (Bosque de Neverwinter)",
    lastSeen: "16 de Ches · Bosque de Neverwinter",
    arc: "Conyberry y Bosque de Neverwinter",
    summary: "Temible banshee que habita bajo una cúpula de ramas retorcidas al noroeste de Conyberry. Conmovida por el respeto de Krolin y el obsequio de tres frascos de perfume fino tallado, respondió sin violencia que el hechicero netherino que erigió la torre del Pozo del Búho Viejo se llamaba Dresina.",
    quotes: [
      "«El hechicero que erigió aquella atalaya hace milenios, cuando el imperio de Netheril aún se alzaba sobre estas tierras, se llamaba Dresina.»"
    ],
    lineRanges: [[4694, 4711]],
    related: ["krolin", "hamun_kost"],
    tags: ["Banshee", "Bosque de Neverwinter", "Conyberry", "Dresina"]
  },
  {
    id: "brughor_wyvern",
    name: "Brughor Axe-Biter, Ogro y Osgos",
    role: "Banda de merodeadores de Tormentón del Guiverno",
    category: "enemies",
    status: "Banda desbaratada · Brughor, Ogro y 3 osgos abatidos (2 huyeron)",
    firstSeen: "12 dic 2026 (15 de Ches) · Tormentón del Guiverno",
    lastSeen: "15 de Ches · Tormentón del Guiverno",
    arc: "Tormentón del Guiverno",
    summary: "Banda apostada en una caverna de Tormentón del Guiverno que asaltaba caravanas del Sendero de Triboar. Tras caer su centinela osgo por una flecha de Krolin, salieron en tropel liderados por el jefe orco Brughor Axe-Biter y un ogro enorme. Valeria abatió a Brughor, Garrett remató al ogro (cuya cabeza llevó Krolin a Hamun Kost) y dos osgos huyeron despavoridos.",
    facts: [
      "En su cueva guardaban 180 pp, 15 pe, tres frascos de perfume fino y un dibujo en carbón de un goblin larguirucho con un cristal incrustado en el cráneo."
    ],
    quotes: [],
    lineRanges: [[4341, 4636]],
    related: ["krolin", "garrett", "valeria", "hamun_kost", "harbin_wester"],
    tags: ["Tormentón del Guiverno", "Ogro", "Osgos", "Brughor"]
  },
  {
    id: "owlbear_arroyo",
    name: "Oso lechuza del claro",
    role: "Monstruosidad nocturna",
    category: "enemies",
    status: "Abatido",
    firstSeen: "11 dic 2026 (12 de Ches, noche) · Campamento junto al arroyo",
    lastSeen: "12 de Ches (noche) · Bosque de Neverwinter",
    arc: "Regreso del Castillo Cragmaw",
    summary: "Enorme oso lechuza atraído por la hoguera del campamento durante la guardia de Krolin. Derribó a Garrett con dos zarpazos críticos, recibió un flechazo crítico feérico de Krolin y cayó finalmente bajo un Fire Bolt de Alden tras ser levantado Garrett por Valeria. Krolin extrajo 4 garras y plumas vendidas luego por 25 po.",
    quotes: [],
    lineRanges: [[4009, 4077]],
    related: ["krolin", "garrett", "valeria", "alden"],
    tags: ["Oso lechuza", "Monstruosidad", "Abatido"]
  },
  // === NEVERWINTER (22 DE CHES, 1492 DR) ===
  {
    id: "merrick_thorne",
    name: "Capitán Merrick Thorne",
    role: "Oficial de la Alianza de los Lores · Enclave del Protector (Neverwinter)",
    category: "allies",
    status: "Activo · Contacto de confianza",
    firstSeen: "15 dic 2026 (22 de Ches) · Enclave del Protector",
    lastSeen: "23 de Ches (mediodía) · Enclave del Protector (Neverwinter)",
    arc: "Neverwinter · Distrito del Muelle y Culto del Inmortal",
    summary: "Oficial marcial de capa azul y plata que recibió la carta de recomendación de Sildar Hallwinter. Encomendó desmantelar los robos del Distrito del Muelle (400 po), compartió la declaración de Iarno Albrek y el 23 de Ches recibió con vida a Zalryr y las notas del culto de Vecna (+1 Fama con la Alianza de los Lores, total 5).",
    facts: [
      "Emitió el Salvoconducto del Distrito del Muelle y abonó 400 po tras la entrega incruenta de Vesper, Bren y los libros de ruta.",
      "Confirmó que Iarno Albrek declaró que Nezznar actuaba por ambición propia, aunque varios trasgos cerca de Phandalin andaban obsesionados buscando fragmentos de piedra extraños.",
      "El 23 de Ches recibió en persona a Zalryr y las notas incautadas, enviando una escuadra de la guardia a las catacumbas para asegurar a los 2 prisioneros atados y detener a los 4 durmientes."
    ],
    quotes: [
      "«Un trabajo limpio, sin baños de sangre y con pruebas sólidas, maese Krolin. La Alianza de los Lores sabrá corresponderos como merecéis.»",
      "«Una célula de Vecna bajo la ciudad... Esto es muy grave, Compañía de Faerûn. La Alianza de los Lores no olvidará este servicio.»"
    ],
    lineRanges: [[5417, 5427], [5685, 5701], [6850, 6865]],
    related: ["krolin", "sildar", "bren", "vesper", "iarno"],
    tags: ["Alianza de los Lores", "Neverwinter", "Oficial"]
  },
  {
    id: "harek",
    name: "Capataz Harek",
    role: "Encargado del Almacén de la Casa Vandar (Muelle de los Calafates)",
    category: "allies",
    status: "Activo · Agradecido",
    firstSeen: "15 dic 2026 (22 de Ches) · Distrito del Muelle",
    lastSeen: "22 de Ches (tarde) · Almacén de la Casa Vandar",
    arc: "Neverwinter · Distrito del Muelle",
    summary: "Capataz del almacén saqueado por los colectores. Facilitó el acceso a la bodega inferior, identificó la carga robada (hojas de acero, aceite inflamable y reactivos para fuego alquímico destinados a Aguas Profundas) y recuperó íntegra la mercancía.",
    lineRanges: [[5433, 5444], [5458, 5461], [5685, 5685]],
    related: ["krolin", "merrick_thorne"],
    tags: ["Neverwinter", "Distrito del Muelle", "Casa Vandar"]
  },
  {
    id: "bren",
    name: "Bren",
    role: "Vigilante desertor de la Guardia de Neverwinter",
    category: "enemies",
    status: "Capturado vivo · En los calabozos del Salón de la Justicia",
    firstSeen: "15 dic 2026 (22 de Ches) · Colectores del Muelle",
    lastSeen: "22 de Ches (tarde) · Salón de la Justicia",
    arc: "Neverwinter · Distrito del Muelle",
    summary: "Vigilante endeudado en las apuestas de El Ancla Oxidada que fingió su desaparición para vender los horarios de la Guardia a Vesper. Capturado vivo por la Compañía de Faerûn tras un golpe no letal de Garrett; confesó el plan, entregó las llaves de la Esclusa Vieja y reveló la contraseña «Marea baja».",
    lineRanges: [[5455, 5455], [5478, 5480], [5621, 5655], [5685, 5685]],
    related: ["krolin", "garrett", "vesper", "merrick_thorne"],
    tags: ["Neverwinter", "Capturado", "Guardia corrupto"]
  },
  {
    id: "vesper",
    name: "Vesper",
    role: "Contrabandista y alquimista (Esclusa Vieja)",
    category: "enemies",
    status: "Rendida sin lucha · En los calabozos del Salón de la Justicia",
    firstSeen: "15 dic 2026 (22 de Ches) · Esclusa Vieja (Neverwinter)",
    lastSeen: "22 de Ches (tarde) · Salón de la Justicia",
    arc: "Neverwinter · Distrito del Muelle",
    summary: "Cabecilla operativa de los robos del Distrito del Muelle. Amenazó con arrojar fuego alquímico sobre los barriles de aceite, pero cedió ante la intimidación y determinación de Krolin, rindiéndose sin bajas a cambio de entregar intactas las barcazas, los libros de ruta y el nombre de su financiador en Luskan.",
    quotes: [
      "«El hombre que financiaba estos envíos desde Luskan es el capitán Malrik Vane, un corsario que fondea cerca del puerto viejo buscando armas y fuego alquímico para la temporada de verano.»"
    ],
    lineRanges: [[5657, 5685]],
    related: ["krolin", "bren", "malrik_vane", "merrick_thorne"],
    tags: ["Neverwinter", "Alquimista", "Rendida"]
  },
  {
    id: "malrik_vane",
    name: "Capitán Malrik Vane",
    role: "Capitán corsario de Luskan (financiador del contrabando)",
    category: "missing",
    status: "Identificado · En Luskan (Puerto Viejo)",
    firstSeen: "15 dic 2026 (22 de Ches) · Mencionado por Vesper",
    lastSeen: "Luskan (según libros de ruta de Vesper)",
    arc: "Neverwinter · Distrito del Muelle",
    summary: "Corsario de Luskan que financiaba los robos de acero militar, aceite y reactivos de fuego alquímico en Neverwinter de cara al verano.",
    lineRanges: [[5681, 5685]],
    related: ["vesper", "merrick_thorne"],
    tags: ["Luskan", "Corsario", "Pista"]
  },
  // === NEVERWINTER (22–23 DE CHES, 1492 DR) — EL INMORTAL ===
  {
    id: "kevori_fearnehart",
    name: "Kevori Fearnehart",
    role: "Exploradora y agente de Lord Neverember",
    category: "allies",
    status: "Activa · Agradecida, preparando las exequias de Delvin",
    firstSeen: "16 dic 2026 (22 de Ches, noche) · Callejón de Neverwinter",
    lastSeen: "23 de Ches (tarde) · Salón de la Justicia (Neverwinter)",
    arc: "Neverwinter · Culto del Inmortal",
    summary: "Exploradora esbelta que trabajaba junto a su hermano Delvin por encargo de Lord Neverember investigando rumores de un culto oculto en Neverwinter. El 23 de Ches recibió con entereza la confirmación de que Delvin descubrió el escondite del culto antes de ser asesinado y agradeció a la compañía haber capturado vivo a Zalryr.",
    quotes: [
      "«Os lo ruego: descubrid quién —o qué— mató a mi hermano. Yo debo volver al Salón de la Justicia para informar a Lord Neverember de lo sucedido.»",
      "«Al menos no murió en vano... y el culpable responderá vivo ante la justicia de Neverwinter. Gracias de corazón por cumplir vuestra palabra.»"
    ],
    lineRanges: [[5722, 5745], [6870, 6885]],
    related: ["krolin", "delvin_fearnehart", "valeria", "garrett"],
    tags: ["Neverwinter", "Lord Neverember", "Exploradora"]
  },
  {
    id: "delvin_fearnehart",
    name: "Delvin Fearnehart",
    role: "Investigador de Lord Neverember",
    category: "fallen",
    status: "Fallecido (22 de Ches, noche) · Asesinado con residuo necrótico",
    firstSeen: "16 dic 2026 (22 de Ches, noche) · Callejón de Neverwinter",
    lastSeen: "22 de Ches (noche) · Levantado por el servicio mortuorio",
    arc: "Neverwinter · Culto del Inmortal",
    summary: "Hermano de Kevori Fearnehart. Tras infiltrarse en una posible guarida del culto en Neverwinter, cayó muerto en un callejón por una puñalada por la espalda con bordes quemados por magia necrótica y arañazos de garras en el antebrazo. De su mano rodó un globo ocular reseco y en su bolsillo llevaba la nota «Salve al Inmortal».",
    lineRanges: [[5722, 5747], [5763, 5763]],
    related: ["kevori_fearnehart", "krolin", "valeria", "alden"],
    tags: ["Fallecido", "Neverwinter", "Vecna"]
  },
  {
    id: "chanelle_hallwinter",
    name: "Chanelle Hallwinter",
    role: "Caballero de la casa Hallwinter (Espíritu en paz)",
    category: "npc",
    status: "En paz en la rotonda de las catacumbas (23 de Ches)",
    firstSeen: "20 dic 2026 (23 de Ches) · Catacumbas occidentales de Neverwinter",
    lastSeen: "23 de Ches · Rotonda cineraria",
    arc: "Neverwinter · Culto del Inmortal",
    summary: "Antigua dama caballero del linaje Hallwinter (pariente lejana de Sildar) cuyo espectro sin rostro vagaba sin recordar su nombre en la rotonda cineraria. Al mostrarle su escudo y el guardapelo dorado de su amada Makalia («Mi querida Chanelle»), recuperó sus recuerdos, purificó el Escudo +1 de Chanelle Hallwinter para el grupo y pidió hacer llegar noticias suyas a Sildar Hallwinter.",
    quotes: [
      "«Chanelle... Sí. Yo soy Chanelle Hallwinter... y Makalia era mi amor. Gracias, viajeros, por devolverme mi nombre.»",
      "«Si algún día veis a mi pariente Sildar Hallwinter, decidle que el nombre de nuestra casa sigue honrado y que Chanelle ha encontrado la paz.»"
    ],
    lineRanges: [[5927, 5975]],
    related: ["sildar", "krolin", "valeria", "alden"],
    tags: ["Neverwinter", "Hallwinter", "Aliado"]
  },
  {
    id: "zalryr",
    name: "Zalryr",
    role: "Líder de célula del Culto de Vecna (Catacumbas de Neverwinter)",
    category: "enemies",
    status: "Capturado vivo · En los calabozos del Salón de la Justicia (23 de Ches)",
    firstSeen: "28 dic 2026 (23 de Ches) · Cámara del ritual (Catacumbas occidentales)",
    lastSeen: "23 de Ches (mediodía) · Entregado al Capitán Merrick Thorne",
    arc: "Neverwinter · Culto del Inmortal",
    summary: "Hombre demacrado de piel cenicienta y túnica amplia que dirigía el santuario subterráneo de Vecna. Experimentaba con rituales para arrancar secretos del alma mortal (creando cienos necróticos en sus fallos y sombras en el ritual). Tras rendirse ante la Compañía de Faerûn y presenciar la aparición espectral de Vecna, fue interrogado por Alden y entregado vivo al Capitán Merrick Thorne.",
    facts: [
      "Confirmó que sus acólitos cazaron a Delvin Fearnehart en los callejones tras infiltrarse en las catacumbas.",
      "Reveló que existen otras células aisladas bajo distintos sectores de Neverwinter que reciben instrucciones selladas desde fuera de la ciudad, aunque desconoce la identidad de los demás líderes."
    ],
    quotes: [
      "«Cada secta opera aislada en su propio sector de las catacumbas; no conocemos los rostros de los otros líderes, solo recibimos instrucciones selladas desde fuera de la ciudad.»"
    ],
    lineRanges: [[6655, 6865]],
    related: ["krolin", "alden", "garrett", "valeria", "merrick_thorne", "delvin_fearnehart"],
    tags: ["Enemigo", "Capturado", "Vecna", "Neverwinter"]
  },
  {
    id: "hermana_elara",
    name: "Hermana Elara",
    role: "Sanadora de la Orden de la Luz Serena · Neverwinter",
    category: "allies",
    status: "Activa · En la capilla-enfermería de Neverwinter",
    firstSeen: "28 dic 2026 (24 de Ches) · Enfermería de la Orden de la Luz Serena",
    lastSeen: "24 de Ches (mañana) · Neverwinter",
    arc: "Neverwinter · Búsqueda de Tomas",
    summary: "Hermana de la Orden de la Luz Serena que recibió a Valeria y al grupo la mañana del 24 de Ches en la capilla-enfermería junto al linde del Enclave del Protector.",
    facts: [
      "Informó de que un carretero halló los restos saqueados del convoy médico junto a un barranco en el cruce del Camino Alto con el Sendero de Triboar, sin cuerpos con el hábito de la Orden.",
      "Transmitió el testimonio de un leñador que vio a unos bandidos llevarse vivo al joven sanador hacia el sur, rumbo a las rutas que bordean los bosques de Phandalin."
    ],
    quotes: [
      "«Un leñador que merodeaba por allí aseguró haber visto a unos bandidos llevándose vivo a un muchacho vestido de sanador hacia el sur, rumbo a las rutas que bordean los bosques de Phandalin.»"
    ],
    lineRanges: [[6969, 6975]],
    related: ["valeria", "tomas", "krolin"],
    tags: ["Neverwinter", "Orden de la Luz Serena", "Tomas"]
  },
  {
    id: "archivista_theron",
    name: "Maestro Archivista Theron",
    role: "Erudito de Oghma · Casa del Conocimiento (Neverwinter)",
    category: "allies",
    status: "Activo · En la Casa del Conocimiento",
    firstSeen: "28 dic 2026 (24 de Ches) · Casa del Conocimiento",
    lastSeen: "24 de Ches (mañana) · Casa del Conocimiento (Neverwinter)",
    arc: "Neverwinter · Casa del Conocimiento",
    summary: "Archivista mayor del templo de Oghma en el Enclave del Protector. Facilitó tratados arcanos a Alden y aconsejó con compasión a Krolin sobre la magia de resurrección.",
    facts: [
      "Explicó que Alzar a los muertos solo alcanza los diez días tras la muerte (500 po en diamante, disponible en Neverwinter).",
      "Advirtió que tras semanas, meses o años hace falta una Resurrección (1.000 po en diamante y un sumo sacerdote de rango superior ausente en Neverwinter desde la catástrofe del Monte Hotenow, solo hallable en Aguas Profundas o en un archisacerdote itinerante)."
    ],
    quotes: [
      "«Y aun así, recordad siempre que ninguna magia obliga a volver a un alma que ya halló descanso.»"
    ],
    lineRanges: [[6980, 6996]],
    related: ["krolin", "alden", "valeria"],
    tags: ["Neverwinter", "Oghma", "Casa del Conocimiento"]
  }
];

const QUESTS = [
  {
    id: "q_gundren",
    adventureId: "adv_phandelver",
    title: "Rescatar a los hermanos Rockseeker y derrotar a la Araña Negra",
    status: "completed",
    giver: "Elmar Barthen / Sildar Hallwinter / Gundren Rockseeker",
    reward: "500 po (Sildar) + 10% beneficios netos de la Cueva del Oleaje (Gundren) + tesoro de Nezznar",
    summary: "Tras rescatar a Gundren en el Castillo Cragmaw (13 de Ches), el 19 de Ches entrasteis en la Cueva del Oleaje: confirmasteis la muerte de Tharden, derrotasteis a Nezznar la Araña Negra y sus osgos en el Templo de Dumathoin y rescatasteis con vida a Nundro Rockseeker, sellando el pacto del 10% sobre los beneficios netos de la mina.",
    nextStep: "Completada (la Compañía de Faerûn alcanza el Nivel 5; quedan galerías orientales y la Forja de Conjuros por despejar más adelante).",
    lineRanges: [[1114, 1123], [2179, 2195], [3973, 3993], [4823, 5207]],
    related: ["gundren", "sildar", "elmar_barthen", "tharden_nundro", "arana_negra"]
  },
  {
    id: "q_bastion_tresendar",
    adventureId: "adv_phandelver",
    title: "Bastión de la Compañía: Restauración de la Mansión Tresendar",
    status: "active",
    giver: "Harbin Wester / Elmar Barthen / Sildar Hallwinter",
    reward: "Sede permanente de la Compañía de Faerûn (Salón, Aposentos, Taller y Almacén)",
    summary: "El 20 de Ches firmasteis la escritura de posesión de la Mansión Tresendar a nombre de Krolin (con residencia para Garrett, Valeria y Alden) y entregasteis 250 po a Elmar Barthen para acondicionar salón común, aposentos, Taller, Almacén y puerta secreta unidireccional en el túnel. Valeria consagró los sótanos y la cripta.",
    nextStep: "Obras en curso (~25 días, finalización prevista hacia el 15 de Tarsakh, Día 44) mientras la compañía viaja hacia Neverwinter.",
    lineRanges: [[5210, 5330]],
    related: ["krolin", "elmar_barthen", "harbin_wester", "sildar"]
  },
  {
    id: "q_capas_rojas",
    adventureId: "adv_phandelver",
    title: "Limpiar la Guarida de los Capas Rojas bajo Tresendar",
    status: "completed",
    giver: "Toblen Stonehill / Sildar Hallwinter / Daran Edermath",
    reward: "200 po de la Alianza de los Lores (Sildar) + botín de la guarida + alojamiento gratis en el Stonehill",
    summary: "Tras entregar vivo a Iarno Albrek y rescatar a los Dendrar, regresasteis a la guarida bajo Tresendar: abatisteis o rendisteis a los últimos Capas Rojas y bandidos de la sala común (dejando huir al superviviente), derrotasteis a Nosk y a los cuatro osgos del barracón sur y liberasteis al trasgo Droop.",
    nextStep: "Completada (200 po cobradas en la Alcaldía de Phandalin; Garrett, Valeria y Alden suben a Nivel 3).",
    lineRanges: [[1134, 1134], [2212, 2215], [2488, 2529], [2596, 2682], [2784, 3187]],
    related: ["iarno", "thel_familia", "zeond_urmon", "sildar", "nosk", "droop"]
  },
  {
    id: "q_tomas",
    adventureId: "adv_phandelver",
    title: "El convoy médico desaparecido y el acólito Tomas",
    status: "active",
    giver: "Valeria (Orden de la Luz Serena)",
    reward: "Honor y deber de compañerismo",
    summary: "Un convoy con medicinas y el joven acólito Tomas desaparecieron entre el Camino Alto y el Sendero de Triboar. El 14 y 18 de Ches, Sildar confirmó por los legajos de Iarno y un carretero que el convoy fue asaltado cerca del cruce, sin ningún acólito entre los caídos. El 24 de Ches, la Hermana Elara confirmó en Neverwinter que un leñador vio a unos bandidos llevarse vivo a Tomas hacia el sur, rumbo a las rutas que bordean los bosques de Phandalin.",
    nextStep: "Marchar hacia el sur desde Neverwinter por el Camino Alto rumbo al cruce del Sendero de Triboar para seguir el rastro del convoy y los bandidos.",
    lineRanges: [[1157, 1157], [1952, 1952], [2134, 2179], [4203, 4206], [4793, 4794], [6969, 7030]],
    related: ["tomas", "valeria", "linene", "sildar", "hermana_elara"]
  },
  {
    id: "q_leones_azules",
    adventureId: "adv_phandelver",
    title: "Verificar el cargamento del Escudo del León Azul",
    status: "completed",
    giver: "Linene Graywind",
    reward: "50 po cobradas",
    summary: "La partida contratada por Linene regresó la noche del 8 de Ches con todas las cajas intactas de Cragmaw Hideout. La mañana del 9 de Ches os entregó las 50 po prometidas.",
    nextStep: "Completada (50 po cobradas antes de partir hacia Thundertree).",
    lineRanges: [[1952, 1952], [2187, 2190], [2718, 2718], [3209, 3211]],
    related: ["linene", "garrett", "valeria"]
  },
  {
    id: "q_wyvern_tor",
    adventureId: "adv_phandelver",
    title: "Merodeadores en Tormentón del Guiverno (Wyvern Tor)",
    status: "completed",
    giver: "Harbin Wester (Alcalde de Phandalin) / Hamun Kost",
    reward: "100 po (Harbin Wester) + 50 po en platino y Pergamino de Oscuridad (Hamun Kost) + 180 pp, 15 pe y 3 perfumes",
    summary: "El 15 de Ches localizasteis la caverna de Tormentón del Guiverno, abatisteis al centinela osgo, al jefe orco Brughor Axe-Biter, a dos osgos más y a un ogro (huyendo los dos últimos osgos). En la cueva hallasteis el cofre saqueado y un dibujo en carbón de un goblin con un cristal en el cráneo.",
    nextStep: "Completada (cabeza del ogro entregada a Hamun Kost el 17 de Ches y 100 po cobradas a Harbin Wester el 18 de Ches).",
    lineRanges: [[2682, 2682], [4336, 4636], [4733, 4738], [4796, 4803]],
    related: ["harbin_wester", "sildar", "hamun_kost", "brughor_wyvern"]
  },
  {
    id: "q_thundertree_collar",
    adventureId: "adv_phandelver",
    title: "El collar de esmeraldas de Mirna en Thundertree",
    status: "completed",
    giver: "Mirna Dendrar",
    reward: "Estuche con collar de oro y esmeralda",
    summary: "Mirna os regaló el paradero de un tesoro familiar escondido bajo unas estanterías del almacén de su antigua tienda de herboristería y alquimia, en el extremo sureste de las ruinas de Thundertree. Tras rodear la maleza infestada en sigilo, recuperasteis el estuche intacto bajo el zócalo.",
    nextStep: "Completada (11 de Ches: collar de oro con esmeralda recuperado en la antigua botica Dendrar).",
    lineRanges: [[2669, 2670], [3194, 3222], [3248, 3253], [3308, 3310]],
    related: ["thel_familia", "reidoth"]
  },
  {
    id: "q_pozo_buho",
    adventureId: "adv_phandelver",
    title: "Muertos vivientes en el Pozo del Viejo Búho",
    status: "completed",
    giver: "Daran Edermath",
    reward: "Botas de zancada y salto (Daran Edermath) + 20 po de adelanto y Anillo de Protección en cajita enjoyada (Hamun Kost)",
    summary: "El 15 de Ches llegasteis al Pozo del Búho Viejo y negociasteis pacíficamente con el Mago Rojo Hamun Kost, quien controlaba a los doce zombis para estudiar inscripciones netherinas. Tras cumplir sus encargos (Tormentón del Guiverno y consultar a Agatha sobre el constructor Dresina), prometió mantener encerrados a los zombis y abandonar las colinas en dos días.",
    nextStep: "Completada (Daran Edermath avisó a la Orden del Guantelete para vigilar su partida y os entregó sus Botas de zancada y salto el 18 de Ches).",
    lineRanges: [[2190, 2190], [4264, 4324], [4694, 4779], [4786, 4791]],
    related: ["daran", "hamun_kost", "agatha"]
  },
  {
    id: "q_cuevas_caos",
    adventureId: "adv_goblin",
    title: "El «amo» de las Cuevas del Caos",
    status: "pending",
    giver: "Últimas palabras de Sprika",
    reward: "Sin recompensa definida (amenaza latente)",
    summary: "Antes de morir, Sprika afirmó que el Cuenco de la Abundancia era un regalo destinado a un poderoso «amo» en las Cuevas del Caos.",
    nextStep: "Hilo pendiente en las Tierras Fronterizas.",
    lineRanges: [[670, 680]],
    related: ["sprika_bandidos"]
  },
  {
    id: "q_dagger_danger",
    adventureId: "adv_dagger",
    title: "Borderlands Quest: Dagger Danger!",
    status: "completed",
    giver: "Quintanna Zorn",
    reward: "100 po + Espada corta mágica + 20 po de Gooster + 100 po del taller",
    summary: "Recuperasteis la daga familiar con ópalo de Quintanna Zorn derrotando a Lugga, Groth el Malvado y sus espadas voladoras, y rescatasteis al gnomo Gooster. Kira cayó en combate y fue sepultado en la Capilla.",
    nextStep: "Completada (Hito: Krolin Nivel 2).",
    lineRanges: [[19, 25], [338, 391]],
    related: ["quintanna", "gooster", "kira", "groth", "lugga"]
  },
  {
    id: "q_goblin_trouble",
    adventureId: "adv_goblin",
    title: "Borderlands Quest: Goblin Trouble",
    status: "completed",
    giver: "El Castellano de la Fortaleza",
    reward: "120 po totales + joyas de topacio de Sprika",
    summary: "Seguisteis el rastro desde la Fortaleza hasta Las Madrigueras (Warrens), expulsasteis a Vonnet y Dilly, abatisteis a Sprika y reparasteis el Cuenco de la Abundancia salvando al Espíritu Plateado.",
    nextStep: "Completada.",
    lineRanges: [[400, 410], [680, 701]],
    related: ["castellano", "espiritu_plateado", "sprika_bandidos"]
  },
  {
    id: "q_escolta_cragmaw",
    adventureId: "adv_phandelver",
    title: "Escolta del carromato y rescate de Sildar Hallwinter",
    status: "completed",
    giver: "Gundren Buscapié / Sildar Hallwinter",
    reward: "60 po (contrato Barthen) + 50 po (Sildar) + tesoro de Klarg",
    summary: "Entregasteis el carromato íntegro en Provisiones Barthen, reorganizasteis la compañía con Valeria y Alden, abatisteis a Klarg y negociasteis con Yeemik la liberación de Sildar Hallwinter.",
    nextStep: "Completada (Hito: Krolin Nivel 3; Garrett, Valeria y Alden Nivel 2).",
    lineRanges: [[717, 725], [1100, 1114], [2179, 2187]],
    related: ["gundren", "sildar", "elmar_barthen", "klarg", "yeemik"]
  },
  {
    id: "q_neverwinter_muelle",
    adventureId: "adv_phandelver",
    title: "Desmantelar el contrabando del Distrito del Muelle (Neverwinter)",
    status: "completed",
    giver: "Capitán Merrick Thorne (Alianza de los Lores)",
    reward: "400 po + Salvoconducto + Fama +2 con la Alianza de los Lores (total 4)",
    summary: "Seguisteis el rastro desde el Almacén de la Casa Vandar por los colectores, capturasteis vivo al vigilante desertor Bren y lograsteis la rendición incruenta de Vesper en la Esclusa Vieja, recuperando la carga íntegra y los libros de ruta que señalan a Malrik Vane en Luskan.",
    nextStep: "Completada el 22 de Ches de 1492 DR.",
    lineRanges: [[5416, 5687]],
    related: ["krolin", "merrick_thorne", "harek", "bren", "vesper", "malrik_vane"]
  },
  {
    id: "q_vecna_nest",
    adventureId: "adv_vecna_nest",
    title: "El asesinato de Delvin Fearnehart y el culto del «Inmortal»",
    status: "completed",
    giver: "Kevori Fearnehart (en nombre de Lord Neverember)",
    reward: "580 po de Lord Neverember (145 po c/u: 400 base + 100 por Zalryr vivo + 80 por 2 cultistas vivos) + Fama +1 Alianza de los Lores (total 5) + 2 Pociones de Curación Mayor",
    summary: "Tras abrir la puerta verdosa con el globo ocular de Delvin, la compañía exploró el santuario de Vecna bajo Neverwinter, descifró las notas de Zalryr en la biblioteca, capturó vivos a dos cultistas y se infiltró disfrazada hasta la cámara del ritual. Derrotaron a dos cultistas y dos sombras y forzaron la rendición de Zalryr, momento en que una aparición de Vecna marcó al grupo con dones sobrenaturales. Entregaron vivo a Zalryr y sus notas al Capitán Merrick Thorne (enviando guardias por el resto de acólitos) y dieron cierre a Kevori Fearnehart en el Salón de la Justicia.",
    nextStep: "Misión completada. Queda abierta la pista de las otras células aisladas bajo Neverwinter que reciben instrucciones selladas desde fuera de la ciudad.",
    lineRanges: [[5722, 6885]],
    related: ["kevori_fearnehart", "delvin_fearnehart", "chanelle_hallwinter", "zalryr", "merrick_thorne", "krolin", "alden", "valeria"]
  },
  {
    id: "q_chanelle_sildar",
    adventureId: "adv_vecna_nest",
    title: "Llevar noticias de Chanelle Hallwinter a Sildar",
    status: "active",
    giver: "Chanelle Hallwinter",
    reward: "Gratitud de la casa Hallwinter (ya otorgó su Escudo +1)",
    summary: "Tras devolverle su nombre y el recuerdo de Makalia en las catacumbas occidentales de Neverwinter, el espíritu de Chanelle Hallwinter os pidió que, cuando volváis a ver a Sildar Hallwinter, le hagáis saber que el nombre de su casa sigue honrado y que Chanelle ha encontrado la paz.",
    nextStep: "Comunicarlo a Sildar Hallwinter la próxima vez que os reunáis con él en Phandalin.",
    lineRanges: [[5965, 5975]],
    related: ["chanelle_hallwinter", "sildar", "valeria", "krolin"]
  }
];

const RUMORS = [
  {
    id: "rum_forja",
    title: "La Forja de Conjuros en la Cueva del Eco de las Olas",
    status: "Comprobada",
    source: "Sildar Hallwinter e Iarno Albrek",
    summary: "Hace siglos, enanos y magos humanos compartían una mina legendaria con una Forja de Conjuros capaz de imbuir objetos mágicos. Gundren y sus hermanos hallaron su mapa; la Araña Negra la busca desesperadamente.",
    lineRanges: [[2195, 2195], [2518, 2520]],
    related: ["gundren", "sildar", "iarno", "arana_negra"]
  },
  {
    id: "rum_osgos_ruta",
    title: "Los 4 osgos de Tresendar y la ruta a la Cueva del Eco de las Olas",
    status: "Cerrada en combate",
    source: "Interrogatorio a Iarno Albrek y Droop",
    summary: "Nosk y los cuatro osgos cayeron en el barracón sur sin revelar la ruta. Droop confirmó que la Araña Negra los envió desde el Castillo de Cragmaw (al norte, en el Bosque de Neverwinter), pero los osgos tenían prohibido hablar de la cueva perdida.",
    lineRanges: [[2520, 2521], [3163, 3174]],
    related: ["iarno", "arana_negra", "nosk", "droop"]
  },
  {
    id: "rum_illefarn",
    title: "Contraseña «Illefarn» y foso oculto en las criptas",
    status: "Testimonio",
    source: "Interrogatorio a Iarno Albrek",
    summary: "Los esqueletos de las criptas atacan a quien no lleve una capa escarlata o pronuncie la contraseña «Illefarn». Además, el pasillo largo al sur de las criptas tiene un foso oculto en el centro.",
    lineRanges: [[2520, 2521]],
    related: ["iarno", "thel_familia"]
  },
  {
    id: "rum_portadora_luz",
    title: "Pacto de Phandelver, diario de Urmon y la maza «Portadora de Luz»",
    status: "Comprobada",
    source: "Diario de Urmon (taller oeste de Iarno)",
    summary: "El diario en runas enanas de Urmon confirma que hace más de 500 años enanos, gnomos y magos humanos sellaron el Pacto de Phandelver para explotar la Cueva del Eco de las Olas y la Forja de Conjuros. Menciona la maza mágica Portadora de Luz (encargada por sacerdotes de Lathander), perdida cuando orcos y magos mercenarios sepultaron la mina.",
    lineRanges: [[2522, 2546]],
    related: ["zeond_urmon", "iarno", "valeria", "alden"]
  },
  {
    id: "rum_hermanos",
    title: "Tharden y Nundro acampados cerca de Phandalin",
    status: "Testimonio",
    source: "Elmar Barthen",
    summary: "Barthen aseguró el 7 de Ches que los hermanos de Gundren estaban acampados cerca del pueblo esperando noticias suyas con los suministros.",
    lineRanges: [[1100, 1114]],
    related: ["tharden_nundro", "elmar_barthen", "gundren"]
  },
  {
    id: "rum_thundertree",
    title: "Reidoth, el Castillo Cragmaw y los peligros de Thundertree",
    status: "Comprobada",
    source: "Daran Edermath, Qelline Alderleaf y Reidoth",
    summary: "En Thundertree localizasteis a Reidoth, quien os dio la ruta al Castillo Cragmaw (~20 millas al noreste de Phandalin) y advirtió de un dragón verde instalado en la torre norte y gente con máscaras y capas negras merodeando por el este.",
    lineRanges: [[2190, 2190], [3191, 3194], [3242, 3269]],
    related: ["reidoth", "daran", "qelline", "rey_grol"]
  },
  {
    id: "rum_goblins_brillantes",
    title: "«Goblins con las manos brillantes» en Tresendar",
    status: "Sin verificar",
    source: "Carp Alderleaf",
    summary: "Carp juró haber visto colarse por el túnel secreto de Tresendar a «goblins con las manos brillantes» junto a dos matones enormes y Capas Rojas.",
    lineRanges: [[2199, 2199]],
    related: ["carp", "qelline"]
  },
  {
    id: "rum_goblin_cristal",
    title: "Criaturas menudas con un cristal incrustado en el cráneo",
    status: "Misterio abierto",
    source: "Pintura en Tormentón del Guiverno y centinelas de Hamun Kost",
    summary: "En la pared noroeste de la cueva de Tormentón del Guiverno había un dibujo en carbón de un goblin larguirucho con un cristal clavado en la cabeza. Alden percibió un posible vínculo con algún poder mental ajeno a los Cragmaw, y Hamun Kost confirmó que sus centinelas vieron hace noches una silueta menuda de cabeza alargada merodeando por las rocas del noreste.",
    lineRanges: [[4607, 4632], [4740, 4747]],
    related: ["alden", "hamun_kost", "brughor_wyvern"]
  },
  {
    id: "rum_fragmentos_piedra",
    title: "Trasgos obsesionados con fragmentos de piedra extraños cerca de Phandalin",
    status: "Pista oficial (Salón de la Justicia)",
    source: "Declaración de Iarno Albrek (vía Capitán Merrick Thorne)",
    summary: "Según la declaración formal de Iarno Albrek en Neverwinter, varios exploradores trasgos de las colinas cercanas a Phandalin descuidaban las órdenes de Nezznar porque andaban obsesionados buscando fragmentos de piedra extraños por los senderos.",
    lineRanges: [[5691, 5695]],
    related: ["iarno", "merrick_thorne", "alden"]
  },
  {
    id: "rum_malrik_vane",
    title: "Capitán corsario Malrik Vane en Luskan",
    status: "Pista activa",
    source: "Libros de ruta y confesión de Vesper",
    summary: "El corsario Malrik Vane fondea cerca del puerto viejo de Luskan y financiaba el envío clandestino de hojas de acero y reactivos de fuego alquímico desde Neverwinter.",
    lineRanges: [[5681, 5685]],
    related: ["vesper", "malrik_vane", "merrick_thorne"]
  },
  {
    id: "rum_selune_agua_profundas",
    title: "Sacerdotisa de Selûne busca escolta al este de Aguas Profundas",
    status: "Rumor en taberna",
    source: "Taberna de la Madera a la Deriva (22 de Ches, noche)",
    summary: "Junto a la barra, una sacerdotisa vestida de azul y plata con el emblema lunar de Selûne desplegaba un mapa estelar y preguntaba por aventureros fiables dispuestos a viajar al este de Aguas Profundas por una buena recompensa.",
    lineRanges: [[5718, 5718]],
    related: ["garrett", "krolin"]
  },
  {
    id: "rum_amphail_lobos",
    title: "Manadas de lobos y tensiones políticas en Amphail",
    status: "Rumor en taberna",
    source: "Jinete cubierto de barro (Taberna de la Madera a la Deriva)",
    summary: "Un jinete llegado del sur despotricaba sobre manadas de lobos demasiado atrevidas y tensiones políticas en torno a Amphail.",
    lineRanges: [[5718, 5718]],
    related: ["garrett", "krolin"]
  },
  {
    id: "rum_bosque_alto_dessarin",
    title: "Luces extrañas y viejas torres entre el Bosque Alto y el Valle del Dessarin",
    status: "Rumor en taberna",
    source: "Explorador curtido (Taberna de la Madera a la Deriva)",
    summary: "Cerca del hogar de la taberna, un explorador contaba que en las lindes del Bosque Alto y hacia el Valle del Dessarin se han visto luces extrañas y viejas torres que no deberían estar allí.",
    lineRanges: [[5718, 5718]],
    related: ["krolin"]
  }
];

const ADVENTURES = [
  {
    id: "adv_dagger",
    title: "Borderlands Quest: Dagger Danger!",
    status: "Completada",
    dates: "21–26 nov 2026",
    region: "Fortaleza de las Tierras Fronterizas · Cueva de los Kóbolds",
    highlight: "Daga de Quintanna Zorn recuperada, Gooster rescatado, muerte y sepultura de Kira. Krolin sube a Nivel 2.",
    image: "assets/official/arc-borderlands.webp",
    lineRanges: [[19, 25], [338, 391]]
  },
  {
    id: "adv_goblin",
    title: "Borderlands Quest: Goblin Trouble",
    status: "Completada",
    dates: "26–29 nov 2026",
    region: "Fortaleza de las Tierras Fronterizas · Las Madrigueras (Warrens)",
    highlight: "Derrota de Sprika, enfriamiento y reparación del Cuenco de la Abundancia, salvación del Espíritu Plateado.",
    image: "assets/official/npc-goblin.webp",
    lineRanges: [[400, 410], [680, 701]]
  },
  {
    id: "adv_phandelver",
    title: "Lost Mine of Phandelver / Phandelver and Below",
    status: "Arco inicial completado (Nivel 5)",
    dates: "29 nov – 14 dic 2026 (2–20 de Ches, 1492 DR)",
    region: "Triboar · Phandalin · Tresendar · Thundertree · Cragmaw · Pozo del Búho · Wyvern Tor · Cueva del Oleaje",
    highlight: "Rescate de Sildar, captura de Iarno Albrek, limpieza de Tresendar, rescate de Gundren en Cragmaw, trato con Hamun Kost, derrota de Nezznar en la Cueva del Oleaje, rescate de Nundro, subida a Nivel 5 y escritura del Bastión en la Mansión Tresendar.",
    image: "assets/official/cover-phandelver.webp",
    lineRanges: [[717, 725], [1100, 1185], [2179, 5330]]
  },
  {
    id: "adv_vecna_nest",
    title: "Vecna: Nest of the Eldritch Eye",
    status: "Completada (Nivel 5 adaptado)",
    dates: "16–28 dic 2026 (22–23 de Ches, 1492 DR)",
    region: "Neverwinter (Taberna de la Madera a la Deriva y catacumbas occidentales)",
    highlight: "Rastro del globo ocular, paz de Chanelle Hallwinter (Escudo +1), Cripta de Oghma, infiltración con túnicas grises, derrota de sombras y rendición de Zalryr, aparición y dones de Vecna, entrega al Capitán Thorne (+1 Fama Alianza de los Lores) y 580 po de recompensa.",
    image: "assets/official/catalog/ddb-vecna-nest.jpg",
    lineRanges: [[5721, 6885]]
  }
];

const TIMELINE = [
  {
    day: "21–24 nov 2026",
    harptos: "Tierras Fronterizas",
    title: "La Cueva de los Kóbolds y la caída de Kira",
    text: "Krolin acepta el encargo de Quintanna Zorn, derrota a la osga Lugga y, con la llegada del joven mago Kira, abate a Groth el Malvado tras un combate brutal en el que Kira pierde la vida.",
    lineRanges: [[19, 25], [260, 325]]
  },
  {
    day: "26 nov 2026",
    harptos: "1 de Ches, 1492 DR",
    title: "Rescate de Gooster y Nivel 2",
    text: "Tras entregar la daga a Quintanna y subir a Ranger Nivel 2, Krolin contrata a Bram «Escudo de Hierro» y la Hermana Lirael. Vuelven a la cueva, destruyen las espadas voladoras, salvan al gnomo Gooster antes de la explosión ácida y entierran a Kira en la Capilla.",
    lineRanges: [[338, 396]]
  },
  {
    day: "28–29 nov 2026",
    harptos: "2 de Ches, 1492 DR",
    title: "El Cuenco de la Abundancia",
    text: "Aceptan el bando del Castellano. En Las Madrigueras intuyen el engaño de Vonnet y Dilly, abaten a Sprika y templan el Cuenco de la Abundancia en el arroyo para salvar al Espíritu Plateado.",
    lineRanges: [[400, 410], [550, 701]]
  },
  {
    day: "29 nov 2026",
    harptos: "3–6 de Ches, 1492 DR",
    title: "Contrato con Gundren y emboscada en Triboar",
    text: "Krolin recluta a Garrett Picafirme, Lyra Bruma y Corvin para escoltar el carromato de Gundren hacia Phandalin. En el Sendero de Triboar hallan los caballos muertos de Gundren y Sildar, repelen a goblins y descubren Cragmaw Hideout antes de replegarse para asegurar el carro.",
    lineRanges: [[717, 735], [1093, 1100]]
  },
  {
    day: "1–2 dic 2026",
    harptos: "7 de Ches (mañana)",
    title: "Llegada a Phandalin y nueva Compañía",
    text: "Entregan la carga a Elmar Barthen (48 po), quien les habla de Tharden y Nundro y les recomienda ir a la Posada del Stonehill. Krolin despide a Lyra y Corvin. En la posada reclutan a Valeria (que busca a Tomas) y, gracias a la hermana Garaele y Daran Edermath, incorporan al mago Alden.",
    lineRanges: [[1100, 1185]]
  },
  {
    day: "3–4 dic 2026",
    harptos: "7 de Ches (tarde/noche)",
    title: "Rescate de Sildar Hallwinter y Nivel 3",
    text: "Regresan a Cragmaw Hideout, abaten a Klarg y negocian con Yeemik (15 po) la liberación de Sildar Hallwinter. Suben de nivel (Krolin Nivel 3; compañeros Nivel 2). En Phandalin, Sildar les revela el secreto de la Cueva del Eco de las Olas, Daran menciona Thundertree y el Pozo del Viejo Búho, y Valeria y Garrett avisan a Linene Graywind.",
    lineRanges: [[1952, 1953], [2133, 2197]]
  },
  {
    day: "4–5 dic 2026",
    harptos: "8 de Ches, 1492 DR",
    title: "Infiltración en Tresendar y captura de Bastón de Cristal",
    text: "Siguiendo el túnel secreto que les mostró Carp (hijo de Qelline Alderleaf), se infiltran bajo la Mansión Tresendar. Abaten al nothic, recuperan el tesoro de la grieta (incluida Talon +1) y capturan vivo a Iarno «Bastón de Cristal» Albrek, quien confiesa trabajar para el drow la Araña Negra y revela las defensas de la guarida.",
    lineRanges: [[2198, 2240], [2488, 2529]]
  },
  {
    day: "7 dic 2026",
    harptos: "8 de Ches (mediodía)",
    title: "Rescate de los Dendrar y entrega de Iarno Albrek",
    text: "Exploran el taller oeste (diario de Urmon y reactivos), saquean la armería secreta y un brazalete de oro de las criptas, engañan y abaten a los 3 Capas Rojas de las celdas y liberan a Mirna Dendrar, Nilsa y Nars. Entregan a Iarno Albrek ante Sildar y Harbin Wester en la Alcaldía, almuerzan en el Stonehill y Alden se sintoniza con el Bastón de Defensa.",
    lineRanges: [[2534, 2711]]
  },
  {
    day: "8 dic 2026",
    harptos: "8 de Ches (tarde)",
    title: "Limpieza final de Tresendar y liberación de Droop",
    text: "Compran 40 flechas a Linene y venden gemas y armas ornamentadas a Halia Thornton (460 po). Regresan a Tresendar, despejan la sala común (dejando huir al bandido rendido) y, tras un descanso corto y fallar el pergamino de Bola de Fuego, abaten a Nosk y sus cuatro osgos. Liberan al trasgo Droop, cobran 200 po de Sildar, consultan a Qelline Alderleaf sobre Reidoth y pasan la noche gratis en el Stonehill.",
    lineRanges: [[2717, 3202]]
  },
  {
    day: "8 dic 2026",
    harptos: "9–11 de Ches, 1492 DR",
    title: "Nivel 3 de la compañía y marcha a Thundertree",
    text: "Al amanecer del 9 de Ches, Garrett (Campeón), Valeria (Dominio de la Luz) y Alden (Evocación) alcanzan el Nivel 3. Cobran 50 po a Linene Graywind por su cargamento recuperado y parten a pie hacia el noroeste. El 11 de Ches (14:11) alcanzan la entrada oeste de las ruinas de Thundertree frente a un cartel que advierte de monstruos vegetales y zombis.",
    lineRanges: [[3203, 3225]]
  },
  {
    day: "9 dic 2026",
    harptos: "11–12 de Ches, 1492 DR",
    title: "Thundertree e infiltración en el Castillo Cragmaw",
    text: "En Thundertree visitan al druida Reidoth (quien les traza la ruta al Castillo Cragmaw y les advierte del dragón verde de la torre norte y enmascarados al este), rodean las casas infestadas en sigilo y recuperan el collar de esmeraldas de Mirna Dendrar en su antigua botica. El 12 de Ches alcanzan el Castillo Cragmaw, entran por una brecha disimulada tras una lona al norte, abaten a un jefe trasgo, 2 trasgos y 4 hobgoblins en los barracones y avanzan al pasillo central.",
    lineRanges: [[3227, 3577]]
  },
  {
    day: "10 dic 2026",
    harptos: "12 de Ches (tarde/noche)",
    title: "Torre sureste, caída del Rey Grol y rescate de Gundren",
    text: "Tras activar una trampa de derrumbe en el corredor este, se repliegan al bosque, trepan por cuerda a la torre sureste y abaten sin sufrir daño a un grell (recuperando oro y pergaminos de Silencio y Revivir). Luego se infiltran hasta la cámara principal, irrumpen bajo Silencio, abaten al Rey Grol, a su lobo terrible y a una emisaria doppelganger de la Araña Negra, rescatan a Gundren con el mapa de la Cueva del Oleaje y acampan de noche en el Bosque de Neverwinter rumbo a Phandalin.",
    lineRanges: [[3581, 4005]]
  },
  {
    day: "11 dic 2026",
    harptos: "12 (noche) – 14 de Ches, 1492 DR",
    title: "Oso lechuza nocturno, Nivel 4 en Phandalin y marcha al este",
    text: "Durante la guardia de Krolin, un oso lechuza irrumpe en el campamento y tumba a Garrett antes de caer ante el grupo (Krolin extrae sus garras y plumas). El 13 de Ches regresan a Phandalin con Gundren: suben a Nivel 4, cobran 500 po de Sildar (y le devuelven su equipo), venden botín a Linene por 515 po y entregan el collar de esmeraldas a Mirna Dendrar. Tras celebrar con música y baile en la Posada del Stonehill, el 14 de Ches parten hacia el este pasando por Conyberry.",
    lineRanges: [[4007, 4242]]
  },
  {
    day: "11–12 dic 2026",
    harptos: "15 de Ches, 1492 DR",
    title: "Pacto con Hamun Kost y batalla de Tormentón del Guiverno",
    text: "En el Pozo del Búho Viejo negocian con el Mago Rojo Hamun Kost (20 po de adelanto) limpiar los merodeadores de Tormentón del Guiverno y consultar a Agatha. En Tormentón del Guiverno abaten al centinela osgo, al jefe orco Brughor Axe-Biter, a dos osgos y a un ogro (huyendo dos osgos); recuperan 180 pp, 15 pe, 3 frascos de perfume fino, la cabeza del ogro y descubren un dibujo en carbón de un goblin con un cristal en el cráneo.",
    lineRanges: [[4246, 4672]]
  },
  {
    day: "12 dic 2026",
    harptos: "16 de Ches, 1492 DR",
    title: "Audiencia con la banshee Agatha en el Bosque de Neverwinter",
    text: "En la guarida abovedada de Agatha al noroeste de Conyberry, Krolin ilumina el claro con el bastón nudoso de Sprika, se dirige a la banshee con sumo respeto y le ofrece los tres frascos de perfume fino. Agatha acepta el tributo y revela que el hechicero netherino que erigió la torre del Pozo del Búho Viejo se llamaba Dresina.",
    lineRanges: [[4676, 4723]]
  },
  {
    day: "12 dic 2026",
    harptos: "17–18 de Ches, 1492 DR",
    title: "Cuentas saldadas con Hamun Kost y regreso a Phandalin",
    text: "El 17 de Ches entregan a Hamun Kost la cabeza del ogro (50 po en platino y Pergamino de Oscuridad) y el nombre de Dresina (cajita enjoyada con un Anillo de Protección netherino), logrando que prometa encerrar a sus zombis y marcharse en dos días. El 18 de Ches vuelven a Phandalin: Daran Edermath les entrega sus Botas de zancada y salto, Sildar confirma que Tomas no estaba entre los caídos del asalto, Harbin Wester paga 100 po y el grupo aguarda en el Stonehill la víspera del Equinoccio de Primavera para partir hacia la Cueva del Oleaje.",
    lineRanges: [[4725, 4810]]
  },
  {
    day: "12–14 dic 2026",
    harptos: "19 de Ches, 1492 DR (Equinoccio de Primavera)",
    title: "Cueva del Oleaje, caída de Nezznar, rescate de Nundro y Nivel 5",
    text: "Al alba del 19 de Ches parten hacia la Cueva del Oleaje. En la entrada hallan sin vida a Tharden Rockseeker (recuperando una Capa de Protección para Garrett) y el cadáver de un goblin grisáceo con rasgos psiónicos. En el estanque oscuro abaten a una serpiente constrictora gigante y rescatan con Mano de Mago una Varita de Proyectiles Mágicos y tres anillos de oro. Tras trabar la puerta de piedra, irrumpen en el Templo de Dumathoin, abaten a Nezznar la Araña Negra y sus osgos, respetan las esmeraldas de la estatua y liberan a Nundro Rockseeker con la llave de yunque. Regresan a Phandalin al anochecer, alcanzan el Nivel 5 y sellan con Gundren el 10% de beneficios netos de la mina.",
    lineRanges: [[4817, 5207]]
  },
  {
    day: "14 dic 2026",
    harptos: "20 de Ches, 1492 DR (mañana)",
    title: "Escritura del Bastión en la Mansión Tresendar y rumbo a Neverwinter",
    text: "Harbin Wester sella la escritura de posesión de la Mansión Tresendar a nombre de Krolin (con derecho de residencia para Garrett, Valeria y Alden) y Elmar Barthen recibe 250 po para acondicionar en ~25 días salón común, aposentos, Taller, Almacén y puerta secreta unidireccional en el túnel. Valeria consagra los sótanos y la cripta antes de comprar raciones para 5 días y tinta (21 po), despedirse de Gundren y Nundro y partir por el Camino de Triboar.",
    lineRanges: [[5242, 5370]]
  },
  {
    id: "tl_21_ches",
    harptos: "21 de Ches, 1492 DR",
    title: "Camino Alto y noche en El Descanso del Norte",
    text: "Tras dormir al raso bajo el ritual de Alarma, la compañía avanza otras 25 millas por el Camino Alto, conversa con una patrulla de Neverwinter y escucha en la posta El Descanso del Norte (4 po) rumores sobre los robos subterráneos en el Distrito del Muelle.",
    lineRanges: [[5381, 5412]]
  },
  {
    id: "tl_22_ches",
    harptos: "22 de Ches, 1492 DR (tarde y anochecer)",
    title: "Llegada a Neverwinter, Esclusa Vieja y El León Dorado",
    text: "Entrada por la Puerta Sur hasta el Enclave del Protector. El Capitán Merrick Thorne encomienda investigar los robos del Distrito del Muelle. Desde el Almacén de la Casa Vandar, la compañía sigue los colectores, captura vivo al guardia desertor Bren y logra la rendición sin sangre de Vesper en la Esclusa Vieja, recuperando la carga y los libros de ruta (pista de Malrik Vane en Luskan). Cobran 400 po (Fama 4 con Alianza de los Lores), conocen el testimonio de Iarno Albrek y se alojan en El León Dorado.",
    lineRanges: [[5413, 5705]]
  },
  {
    id: "tl_22_ches_noche",
    day: "16 dic 2026",
    harptos: "22 de Ches, 1492 DR (noche)",
    title: "Taberna de la Madera a la Deriva y asesinato de Delvin Fearnehart",
    text: "Cenan en la Taberna de la Madera a la Deriva (2 po) y recogen rumores sobre Selûne al este de Aguas Profundas, lobos en Amphail y luces en el Bosque Alto y el Valle del Dessarin. De patrulla sin Alden, Krolin, Garrett y Valeria auxilian a Kevori Fearnehart junto al cadáver de su hermano Delvin (herida necrótica), recuperan un globo ocular reseco de Adivinación y la nota «Salve al Inmortal», y regresan con Alden, quien identifica la brújula ritual de Vecna (Arcana 28) antes de tomar Descanso Largo (4 po).",
    lineRanges: [[5707, 5769]]
  },
  {
    id: "tl_23_ches",
    day: "16 dic 2026",
    harptos: "23 de Ches, 1492 DR (mañana, ~08:00)",
    title: "Amanecer en Neverwinter y decisión ante el globo ocular",
    text: "La compañía despierta al completo en Nivel 5 real (con adaptación táctica de encuentros) en la habitación de Alden en la Taberna de la Madera a la Deriva, lista para activar el globo ocular con «Salve al Inmortal» o buscar antes un diamante de 300 po en la ciudad.",
    lineRanges: [[5769, 5785]]
  },
  {
    id: "tl_23_ches_catacumbas",
    day: "18–20 dic 2026",
    harptos: "23 de Ches, 1492 DR (mañana y mediodía)",
    title: "Catacumbas de Neverwinter, Chanelle Hallwinter y Cripta de Oghma",
    text: "Tras adquirir el diamante de 300 po y suministros, Alden invocó a su familiar búho Céfiro (~10:11) y activó la brújula ritual («Salve al Inmortal»). El rastro condujo a unas catacumbas occidentales: en las tumbas Hallwinter-Makalia recuperaron el guardapelo dorado, 5 varitas de incienso y un pergamino de Protección contra el bien y el mal, devolviendo la paz a Chanelle Hallwinter (que purificó su Escudo +1 para Valeria y reveló que Delvin huyó de un encapuchado de túnica gris). Luego limpiaron la Cripta de los Cantores Silenciados derrotando a 2 tumularios, 3 necrófagos y 4 zombis al consagrar el altar de Oghma, quedando ante la puerta doble verdosa sellada por una calavera con una cuenca vacía.",
    lineRanges: [[5786, 6406]]
  },
  {
    id: "tl_23_ches_vecna_fin",
    day: "28 dic 2026",
    harptos: "23 de Ches, 1492 DR (mediodía y tarde)",
    title: "Célula de Vecna desmantelada y recompensa en Neverwinter",
    text: "Tras descansar junto al altar de Oghma y abatir a tres cienos no-muertos en la cámara inundada, encajaron el ojo de Delvin en la calavera para descender al santuario de Vecna. En la biblioteca Alden descifró las notas de Zalryr y Krolin recuperó 2 Pociones de Curación Mayor de una caja con trampa necrótica. Capturaron vivos a dos cultistas en los dormitorios, se infiltraron disfrazados con túnicas grises hasta la cámara del ritual y derrotaron a dos cultistas y dos sombras (que drenaron Fuerza a Krolin y Garrett) hasta forzar la rendición de Zalryr. Una aparición espectral de Vecna marcó al grupo con dones sobrenaturales (Charm of the Creeping Hand y Charm of the Eldritch Eye). Tras interrogar a Zalryr (confirmando el asesinato de Delvin y la existencia de otras células aisladas), lo entregaron vivo con sus notas al Capitán Merrick Thorne en el Enclave del Protector (+1 Fama con Alianza de los Lores, total 5), informaron a Kevori Fearnehart en el Salón de la Justicia y cobraron 580 po de Lord Neverember (bolsa común: 3.444 po).",
    lineRanges: [[6407, 6885]]
  },
  {
    id: "tl_23_ches_noche_taberna",
    day: "28 dic 2026",
    harptos: "23 de Ches, 1492 DR (tarde y noche)",
    title: "Descanso en La Taberna de la Madera a la Deriva y confesiones",
    text: "De regreso a La Taberna de la Madera a la Deriva para reponer fuerzas, el grupo debate el siguiente paso mientras avanzan las obras de Tresendar. Tras una breve tensión en la mesa, Krolin acepta buscar a Tomas junto a Valeria, pregunta sobre la magia capaz de devolver a los muertos y confiesa la carga que arrastra por la caída de Kira. Alden advierte que Céfiro murió en las catacumbas y pospone el ritual de invocación. Más tarde, Krolin acude al cuarto de Valeria para hablar de sus heridas y velar juntos en silencio hasta el alba.",
    lineRanges: [[6886, 6965]]
  },
  {
    id: "tl_24_ches_manana",
    day: "28–30 dic 2026",
    harptos: "24 de Ches, 1492 DR (mañana)",
    title: "Orden de la Luz Serena, Casa del Conocimiento y marcha al sur",
    text: "Completado el descanso largo (Fuerza restaurada y -6 po en la posada), visitan a la Hermana Elara en la Orden de la Luz Serena, quien revela que unos bandidos se llevaron vivo a Tomas hacia las rutas que bordean los bosques de Phandalin tras asaltar el carro en el cruce de Triboar. En la Casa del Conocimiento, Alden (Conoc. arcano 22) confirma que los dones de Vecna desaparecen al gastar sus usos y el Maestro Archivista Theron detalla los límites de Alzar a los muertos y Resurrección. Con 20 raciones compradas por Alden en la Puerta Sur (10 po; bolsa común: 3.428 po), la Compañía de Faerûn parte hacia el sur por el Camino Alto.",
    lineRanges: [[6966, 7030]]
  }
];

const LOCATIONS = [
  { name: "Fortaleza de las Tierras Fronterizas", region: "Tierras Fronterizas", note: "Base inicial de Krolin; alberga la Posada del Viajero, la Capilla, la tienda de Thorek y al Castellano." },
  { name: "Cuevas del Caos (Kóbolds y Madrigueras)", region: "Tierras Fronterizas", note: "Lugar de las dos primeras misiones. Sprika mencionó un misterioso «amo» que aún habita en ellas." },
  { name: "Sendero de Triboar y Guarida de Cragmaw", region: "Costa de la Espada", note: "Ruta hacia Phandalin donde emboscaron a Gundren y Sildar. Despejada tras abatir a Klarg y tratar con Yeemik." },
  { name: "Provisiones Barthen (Phandalin)", region: "Phandalin", note: "Tienda general de Elmar Barthen. Punto de entrega del carromato." },
  { name: "Posada del Stonehill", region: "Phandalin", note: "Regentada por Toblen Stonehill, quien alojó gratis al grupo la noche del 8 de Ches tras limpiar Tresendar." },
  { name: "Intercambio de Mineros de Phandalin", region: "Phandalin", note: "Puesto comercial de Halia Thornton; compró el botín de gemas y armas ornamentadas de Tresendar por 460 po." },
  { name: "Alcaldía de Phandalin", region: "Phandalin", note: "Sede del alcalde Harbin Wester; en sus celdas quedó encerrado Iarno Albrek bajo vigilancia." },
  { name: "El Gigante Dormido", region: "Phandalin", note: "Taberna frecuentada por los Capas Rojas; Barthen y Linene aconsejaron evitarla." },
  { name: "Santuario de la Suerte y Huerto de Daran", region: "Phandalin", note: "Templo de Tymora (Hermana Garaele) y cabaña suroeste de Daran Edermath." },
  { name: "Granja Alderleaf", region: "Phandalin (sur)", note: "Hogar de Qelline y Carp Alderleaf, junto al bosquecillo del túnel secreto." },
  { name: "Escudo del León Azul", region: "Phandalin", note: "Puesto comercial de Linene Graywind." },
  { name: "Mansión Tresendar (Bastión en obras)", region: "Phandalin (este)", note: "Cedida a Krolin por escritura el 20 de Ches. En reforma (~25 días, 250 po a Elmar Barthen) para albergar salón común, aposentos, Taller, Almacén y salida secreta unidireccional por el túnel. Cripta y sótanos consagrados por Valeria." },
  { name: "Castillo de Cragmaw", region: "Bosque de Neverwinter (~20 millas al noreste de Phandalin)", note: "Asaltado el 12 de Ches: abatidos el grell de la torre sureste, el Rey Grol, su lobo terrible y la emisaria doppelganger; rescatado Gundren con el mapa de la Cueva del Oleaje antes de emprender la retirada hacia Phandalin." },
  { name: "Cueva del Eco de las Olas", region: "Montañas de la Espada (~15 millas al este de Phandalin)", note: "Templo de Dumathoin despejado el 19 de Ches tras abatir a Nezznar y sus osgos y rescatar a Nundro. Aún quedan sectores orientales y la Forja de Conjuros por asegurar antes de reabrir la mina." },
  { name: "Ruinas de Thundertree", region: "Noroeste de Phandalin (~50 millas)", note: "Visitadas el 11 de Ches: hogar del druida Reidoth y antigua botica de los Dendrar (collar recuperado). Infestadas de zombis de ceniza, brotes mutados, arañas gigantes, enmascarados al este y un dragón verde en la torre norte." },
  { name: "Pozo del Viejo Búho", region: "Noreste de Phandalin", note: "Antigua torre netherina erigida por Dresina; ocupada temporalmente por Hamun Kost y 12 zombis hasta su partida prometida." },
  { name: "Wyvern Tor (Tormentón del Guiverno)", region: "Este del Sendero de Triboar", note: "Peñasco y cueva despejados el 15 de Ches tras abatir a Brughor Axe-Biter, osgos y un ogro; en la pared había un dibujo de un goblin con cristal." },
  { name: "Conyberry y Guarida de Agatha", region: "Noreste del Sendero de Triboar / Bosque de Neverwinter", note: "Aldea en ruinas junto al camino y cúpula de ramas donde habita la banshee Agatha." },
  { name: "Posada El Descanso del Norte", region: "Camino Alto (a 1 jornada al sur de Neverwinter)", note: "Posta de viajeros donde la compañía cenó y descansó la noche del 21 de Ches, recogiendo rumores del puerto." },
  { name: "Neverwinter (Enclave del Protector, Salón de la Justicia y Distrito del Muelle)", region: "Costa de la Espada", note: "La Joya del Norte. Sede del Capitán Merrick Thorne (Alianza de los Lores), del Almacén de la Casa Vandar, la Esclusa Vieja y la posada El León Dorado." },
  { name: "Taberna de la Madera a la Deriva (Driftwood Tavern)", region: "Neverwinter", note: "Concurrida taberna construida con maderas de navíos varados, punto de encuentro de aventureros y rumores. La compañía cenó y descansó allí la noche del 22 al 23 de Ches (2 po cena + 4 po alojamiento)." },
  { name: "Catacumbas occidentales de Neverwinter", region: "Ruinas occidentales de Neverwinter", note: "Subterráneos ocultos tras tablas mohosas en un callejón al oeste. Albergan las tumbas de Chanelle Hallwinter y Makalia, la Cripta de los Cantores Silenciados (Oghma) y, tras la puerta verdosa, el santuario inferior de Vecna (biblioteca, dormitorios y cámara del ritual), ya despejado y asegurado por la guardia." },
  { name: "Capilla-Enfermería de la Orden de la Luz Serena", region: "Neverwinter (linde del Enclave del Protector)", note: "Pequeña capilla y enfermería de la orden de Valeria donde la Hermana Elara compartió el 24 de Ches las noticias del leñador sobre el paradero de Tomas." },
  { name: "Casa del Conocimiento (Templo de Oghma)", region: "Neverwinter · Enclave del Protector", note: "Gran biblioteca y templo de mármol de Oghma. El 24 de Ches Alden confirmó allí la naturaleza finita de las marcas de Vecna y el Maestro Archivista Theron asesoró a Krolin sobre magia de resurrección." }
];

const LOOT_AND_CLUES = [
  { name: "Bolsa común y 20 raciones de viaje (3.428 po)", type: "Provisiones y tesoro", note: "Tras abonar 6 po por la estancia en La Taberna de la Madera a la Deriva y 10 po por 20 raciones secas en la Puerta Sur de Neverwinter (5 para cada integrante), la bolsa común de la Compañía de Faerûn queda en 3.428 po (24 de Ches).", lineRanges: [[6969, 7030]] },
  { name: "Dones sobrenaturales de Vecna (Marcas de vigilancia)", type: "Dones sobrenaturales", note: "Otorgados por la aparición espectral de Vecna el 23 de Ches: Krolin y Garrett recibieron Charm of the Creeping Hand (5 usos: +1d10 necrótico y 5 PG temporales); Valeria y Alden recibieron Charm of the Eldritch Eye (3 usos de Clairvoyance sin espacio ni componentes). El 24 de Ches Alden confirmó en la Casa del Conocimiento (Conoc. arcano 22) que son reservas finitas y no implican posesión ni control: al agotar su última carga, el vínculo y la sensación de vigilancia se disipan.", lineRanges: [[6765, 6785], [6886, 6891], [6980, 6996]] },
  { name: "Recompensa oficial de Lord Dagult Neverember (580 po)", type: "Recompensa · Tesoro", note: "Abonada el 23 de Ches en el Salón de la Justicia (400 po base + 100 po por Zalryr vivo + 80 po por 2 cultistas vivos; 145 po por integrante). Bolsa común actualizada a 3.444 po.", lineRanges: [[6880, 6885]] },
  { name: "2 Pociones de Curación Mayor", type: "Consumible mágico", note: "Extraídas por Krolin el 23 de Ches de la cajita de ébano con trampa necrótica en la biblioteca de Zalryr.", lineRanges: [[6505, 6535]] },
  { name: "Botín de los cultistas y pista de otras células bajo Neverwinter", type: "Equipo, tesoro y pista", note: "4 túnicas grises con capucha (equipadas durante la infiltración), 3 anillos con gema (10 po c/u), 4 globos oculares resecos, la llave oscura de Zalryr y sus notas. Zalryr confesó que existen otras células aisladas bajo Neverwinter que reciben instrucciones selladas desde fuera de la ciudad.", lineRanges: [[6600, 6630], [6820, 6845]] },
  { name: "Escudo +1 de Chanelle Hallwinter", type: "Objeto mágico (+1 CA adicional, sin sintonía)", note: "Purificado por el espíritu de Chanelle Hallwinter el 23 de Ches tras restaurarle su nombre y entregarle el guardapelo de Makalia. Equipado por Valeria (CA 18).", lineRanges: [[5959, 5980]] },
  { name: "Pergamino de Protección contra el bien y el mal, 5 varitas de incienso y bolsa de componentes", type: "Pergamino mágico y suministros", note: "Hallados en los estantes de la tumba de Makalia el 23 de Ches (el pergamino en un compartimento oculto de un tomo; las 5 varitas de 10 po c/u y la bolsa para Alden).", lineRanges: [[5945, 5957]] },
  { name: "Diamante de 300 po (componente de Revivir)", type: "Gema / Componente material", note: "Adquirido la mañana del 23 de Ches al Maestro lapidario en el Enclave del Protector; custodiado por Valeria para casos de emergencia.", lineRanges: [[5786, 5795]] },
  { name: "Puerta doble verdosa y calavera con cuenca vacía", type: "Pista / Umbral sellado", note: "Al sur de la Cripta de los Cantores Silenciados (23 de Ches): doble puerta sin cerradura junto a una calavera sonriente con un ojo enjoyado y la otra cuenca vacía del tamaño exacto del globo ocular de Delvin.", lineRanges: [[6390, 6406]] },
  { name: "Globo ocular reseco y nota «Salve al Inmortal»", type: "Reliquia de Adivinación · Pista clave", note: "Recogidos la noche del 22 de Ches junto al cuerpo de Delvin Fearnehart. Alden (Arcana 28) confirmó que es una brújula ritual y llave de paso encantada con Adivinación que apunta hacia la guarida de cultistas de Vecna al pronunciar «Salve al Inmortal».", lineRanges: [[5724, 5755]] },
  { name: "Salvoconducto, Llaves, Nota de V. y Libros de ruta de la Esclusa Vieja", type: "Documentos clave y recompensa (400 po)", note: "Salvoconducto del Distrito del Muelle (Alianza de los Lores), llaves de hierro de la Esclusa Vieja, nota incriminatoria de V. y libros de ruta de Vesper entregados al Capitán Thorne el 22 de Ches (+400 po; bolsa común: 15 ppt, 2.615 po, 488 pe, 881 pp, 101 pc).", lineRanges: [[5424, 5428], [5628, 5631], [5681, 5685]] },
  { name: "Escritura de posesión de la Mansión Tresendar", type: "Documento clave · Bastión", note: "Sellada el 20 de Ches por Harbin Wester a nombre de Krolin con derecho de residencia para toda la compañía (250 po pagadas a Elmar Barthen para ~25 días de obra).", lineRanges: [[5280, 5330]] },
  { name: "Capa de Protección (Cloak of Protection)", type: "Objeto mágico (Poco común, sintonizable)", note: "Recuperada el 19 de Ches junto al cuerpo de Tharden Rockseeker en la Cueva del Oleaje; Garrett Picafirme se sintonizó con ella (+1 CA y salvaciones).", lineRanges: [[4826, 4833]] },
  { name: "Varita de Proyectiles Mágicos y 3 anillos de oro con gemas", type: "Objeto mágico y tesoro", note: "Rescatados el 19 de Ches del esqueleto de un antiguo mago en el fondo del estanque oscuro de la Cueva del Oleaje (varita confiada a Alden).", lineRanges: [[4972, 4979]] },
  { name: "Báculo de Araña (Spider Staff) y tesoro de Nezznar", type: "Objeto mágico y tesoro", note: "Incautados a Nezznar la Araña Negra en el Templo de Dumathoin (19 de Ches): Báculo de Araña, poción de curación, llave de yunque, 15 ppt, 130 po, 190 pe, 9 gemas pequeñas y jarra enana de electro.", lineRanges: [[5132, 5133]] },
  { name: "Cadáver de goblin grisáceo con alteraciones psiónicas", type: "Pista / Misterio", note: "Hallado en el fondo del pozo de entrada de la Cueva del Oleaje (19 de Ches); coincide con el dibujo de Tormentón del Guiverno y los trasgos grises vistos por Nundro.", lineRanges: [[4836, 4850], [5184, 5191]] },
  { name: "Anillo de Protección (antigua Netheril) y cajita enjoyada", type: "Objeto mágico (Raro, sintonizable)", note: "Entregado por Hamun Kost el 17 de Ches por el nombre de Dresina: +1 a CA y salvaciones, y +4 contra desarme o pérdida de agarre (cajita de 25 po).", lineRanges: [[4754, 4770]] },
  { name: "Botas de zancada y salto (Boots of Striding and Springing)", type: "Objeto mágico (Poco común, sintonizable)", note: "Entregadas por Daran Edermath el 18 de Ches en agradecimiento por investigar el Pozo del Búho Viejo.", lineRanges: [[4788, 4790]] },
  { name: "Pergamino arcano de Oscuridad (Darkness)", type: "Pergamino mágico", note: "Entregado por Hamun Kost el 17 de Ches junto a 5 piezas de platino (50 po) al recibir la cabeza del ogro.", lineRanges: [[4736, 4738]] },
  { name: "Dibujo en carbón de goblin con cristal en el cráneo", type: "Pista / Misterio", note: "Garabateado en la pared noroeste de la cueva de Tormentón del Guiverno; coincide con una silueta vista cerca del Pozo del Búho Viejo.", lineRanges: [[4607, 4632], [4740, 4747]] },
  { name: "Estuche de cuero con el Mapa de la Cueva del Oleaje", type: "Objeto clave de campaña", note: "Hallado bajo el colchón del Rey Grol en el Castillo Cragmaw (12 de Ches); Gundren lo confió a la Compañía de Faerûn hasta llegar a Phandalin.", lineRanges: [[3973, 3984]] },
  { name: "Pergamino de Revivir (Revivify) y botín del Castillo Cragmaw", type: "Tesoro y pergamino", note: "Del nido del grell: 120 po, 90 pe, 1 poción de curación, Pergamino de Silencio (usado contra Grol) y Pergamino de Revivir. De la cámara de Grol: 220 pp, 160 pe y 3 pociones de curación (1 usada en Gundren).", lineRanges: [[3758, 3765], [3835, 3836], [3971, 3978]] },
  { name: "Collar de oro con colgante de esmeralda (Entregado)", type: "Reliquia de los Dendrar", note: "Recuperado en Thundertree (11 de Ches) y entregado en mano a Mirna Dendrar en Phandalin el 13 de Ches.", lineRanges: [[3308, 3310], [4145, 4149]] },
  { name: "Bastón ligero grabado con plumas estilizadas", type: "Tesoro (10 po)", note: "Hallado en las panoplias de los barracones del Castillo Cragmaw (12 de Ches).", lineRanges: [[3550, 3551]] },
  { name: "Bastón de Defensa (Staff of Defense)", type: "Objeto mágico (Raro)", note: "Incautado a Iarno Albrek; Alden se sintonizó con él (+1 CA, 10/10 cargas para Mage Armor y Shield).", lineRanges: [[2490, 2500], [2694, 2708]] },
  { name: "Diario en enano de Urmon y 3 frascos de reactivos", type: "Documento clave y botín", note: "Recogidos del taller oeste de Iarno: detalla el Pacto de Phandelver, la Forja de Conjuros y Portadora de Luz, junto a mercurio, bilis de dragón y belladona.", lineRanges: [[2534, 2545]] },
  { name: "Espada corta con gemas, 2 ballestas con plata, brazalete de oro y rana de jade", type: "Botín vendido (460 po)", note: "Vendidos junto a las gemas de Tresendar a Halia Thornton en el Intercambio de Mineros el 8 de Ches por 460 po.", lineRanges: [[2566, 2584], [2730, 2746]] },
  { name: "Piedras semipreciosas y duplicado de llave maestra de Nosk", type: "Tesoro y objeto clave", note: "Recuperados del cinto de Nosk en el barracón sur de Tresendar (50 po en piedras semipreciosas, 13 pp y llave maestra duplicada).", lineRanges: [[3158, 3159]] },
  { name: "Pergamino de Bola de Fuego (consumido)", type: "Pergamino gastado", note: "Alden intentó lanzarlo contra los cuatro osgos bajo Tresendar, pero la magia de tercer círculo se desbordó y el papiro se redujo a cenizas sin efecto.", lineRanges: [[2951, 2953]] },
  { name: "Espada larga Talon (+1)", type: "Objeto mágico", note: "Recuperada en la grieta de la guarida bajo Tresendar.", lineRanges: [[2420, 2460]] },
  { name: "Espada corta mágica de Quintanna Zorn (+1)", type: "Objeto mágico", note: "Regalo de Quintanna Zorn a Krolin.", lineRanges: [[340, 350]] },
  { name: "Bastón nudoso de Sprika (Llama continua)", type: "Objeto mágico", note: "Bastón luminoso que no desprende calor, recuperado de Sprika.", lineRanges: [[678, 682]] },
  { name: "Carta sellada de la Araña Negra", type: "Documento clave", note: "Hallada en el escritorio de Iarno Albrek; confirma su traición y relación con el drow.", lineRanges: [[2488, 2518]] },
  { name: "Llave maestra de hierro", type: "Objeto clave", note: "Incautada al cinto de Iarno Albrek.", lineRanges: [[2488, 2498]] },
  { name: "2 pergaminos y monedas de Iarno", type: "Botín", note: "Recuperados del cofre y escritorio de Iarno Albrek en el inventario común.", lineRanges: [[2488, 2500]] },
  { name: "Figurita de rana de jade con ojos de oro", type: "Tesoro", note: "Hallada en el cofre de Klarg junto a 600 pc, 110 pp y 2 pociones de curación.", lineRanges: [[1952, 1952]] }
];

const ADVENTURE_CATALOG = [
  {
    "id": "ddb_pub_borderlands_quest_dagger_danger_4d4374",
    "title": "Borderlands Quest: Dagger Danger!",
    "collection": "Campañas y Aventuras",
    "levelMin": 1,
    "levelMax": 1,
    "levels": "Nivel 1",
    "status": "completed",
    "adventureId": "adv_dagger",
    "image": "assets/official/catalog/ddb-bq-dagger-danger.jpg",
    "setting": "D&D Genérico (Tierras Fronterizas)",
    "region": "Adaptable a Faerûn (Costa de la Espada / Valles)",
    "durationHours": 3.5,
    "themes": [
      "Mazmorreo",
      "Expedición",
      "Combate"
    ],
    "intro": "Encargo inicial en el Fuerte de las Tierras Fronterizas: la aventurera Quintanna Zorn ofrece 100 po por recuperar su daga familiar con ópalo en una de las Cavernas del Caos.",
    "location": "Tierras Fronterizas (Fuerte y Cavernas del Caos)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_pub_borderlands_quest_goblin_trouble_c343d0",
    "title": "Borderlands Quest: Goblin Trouble",
    "collection": "Campañas y Aventuras",
    "levelMin": 1,
    "levelMax": 1,
    "levels": "Nivel 1",
    "status": "completed",
    "adventureId": "adv_goblin",
    "image": "assets/official/catalog/ddb-bq-goblin-trouble.jpg",
    "setting": "D&D Genérico (Tierras Fronterizas)",
    "region": "Adaptable a Faerûn (Costa de la Espada / Valles)",
    "durationHours": 4,
    "themes": [
      "Mazmorreo",
      "Expedición",
      "Combate"
    ],
    "intro": "El Castellano de la Fortaleza solicita ayuda urgente para rastrear y recuperar el Cuenco de la Abundancia robado por saqueadores en Las Madrigueras.",
    "location": "Tierras Fronterizas (Las Madrigueras)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_pub_intro_to_stormwreck_isle_89e96d",
    "title": "Intro to Stormwreck Isle (parcial)",
    "collection": "Campañas y Aventuras",
    "levelMin": 1,
    "levelMax": 1,
    "levels": "Nivel 1",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-stormwreck-isle.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Costa de la Espada",
    "durationHours": 2.5,
    "themes": [
      "Expedición",
      "Marítimo"
    ],
    "intro": "Travesía hacia la remota Isla del Naufragio de la Tormenta, un santuario marcado por antiguos conflictos dracónicos.",
    "location": "Isla de la Tempestad (Stormwreck Isle)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_pub_frozen_sick_273e72",
    "title": "Frozen Sick",
    "collection": "Campañas y Aventuras",
    "levelMin": 1,
    "levelMax": 3,
    "levels": "Niveles 1–3",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-frozen-sick.jpg",
    "setting": "Exandria (Wildemount)",
    "region": "Adaptable a Faerûn (Valle del Viento Helado / Norte)",
    "durationHours": 8,
    "themes": [
      "Supervivencia"
    ],
    "intro": "Una misteriosa plaga glacial petrifica a sus víctimas en las tierras heladas de Eiselcross; encontrar la cura exige seguir el rastro hasta ruinas congeladas.",
    "location": "Eiselcross / Wildemount (adaptable al Norte)",
    "locationGroup": "Otros mundos / Planos"
  },
  {
    "id": "ddb_pub_lost_mine_of_phandelver_6e0f36",
    "title": "Lost Mine of Phandelver",
    "collection": "Campañas y Aventuras",
    "levelMin": 1,
    "levelMax": 5,
    "levels": "Niveles 1–5",
    "status": "active",
    "adventureId": "adv_phandelver",
    "image": "assets/official/catalog/ddb-lost-mine-phandelver.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Costa de la Espada",
    "durationHours": 25,
    "themes": [
      "Mazmorreo"
    ],
    "intro": "Gundren Buscapié contrata escolta para llevar suministros desde Neverwinter hasta el pueblo fronterizo de Phandalin, donde el bandidaje y antiguas leyendas enanas se entrecruzan.",
    "location": "Phandalin y Costa de la Espada",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_pub_spelljammer_academy_df114c",
    "title": "Spelljammer Academy",
    "collection": "Campañas y Aventuras",
    "levelMin": 1,
    "levelMax": 5,
    "levels": "Niveles 1–5",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-spelljammer-academy.jpg",
    "setting": "Spelljammer (Espacio Salvaje)",
    "region": "Espacio Salvaje (transición opcional desde costa/puerto de Faerûn)",
    "durationHours": 16,
    "themes": [
      "extraplanar"
    ],
    "intro": "Reclutamiento e instrucción en una academia secreta que prepara a nuevos aventureros para surcar el Espacio Salvaje entre mundos.",
    "location": "Espacio Salvaje (desde la Costa de la Espada)",
    "locationGroup": "Otros mundos / Planos"
  },
  {
    "id": "ddb_pub_storm_king_s_thunder_5295a3",
    "title": "Storm King's Thunder",
    "collection": "Campañas y Aventuras",
    "levelMin": 1,
    "levelMax": 11,
    "levels": "Niveles 1–11",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-storm-kings-thunder.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": null,
    "themes": [
      "Fantasía épica"
    ],
    "intro": "Los gigantes han roto el orden ancestral de la Ordenación y asolan el Norte de Faerûn. Los aventureros deberán descubrir el motivo de su furia antes de que la costa quede arrasada.",
    "location": "Norte de Faerûn y Costa de la Espada",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "pbso_adv_phandelver_and_below_the_shattered_obelisk_8b35d8",
    "title": "Phandelver and Below: The Shattered Obelisk",
    "collection": "Campañas y Aventuras",
    "levelMin": 1,
    "levelMax": 12,
    "levels": "Niveles 1–12",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/cover-phandelver.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Costa de la Espada",
    "durationHours": 70,
    "themes": [
      "exploración",
      "mazmorras",
      "misterio",
      "horror fantástico"
    ],
    "intro": "Campaña épica en la región de Phandalin que parte de la búsqueda de la Cueva del Eco de las Olas y se adentra en amenazas cada vez más oscuras bajo la Costa de la Espada.",
    "location": "Phandalin y Costa de la Espada",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_pub_forgotten_realms_heroes_of_faerun_2d8cc7",
    "title": "Forgotten Realms: Heroes of Faerûn",
    "collection": "Campañas y Aventuras",
    "levelMin": 3,
    "levelMax": 3,
    "levels": "Nivel 3",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-heroes-of-faerun.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": null,
    "themes": [
      "Exploración de ruinas"
    ],
    "intro": "Suplemento y arco introductorio centrado en las regiones, facciones y trasfondos heroicos de los Reinos Olvidados.",
    "location": "Reinos Olvidados (Faerûn)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_pub_vecna_nest_of_the_eldritch_eye_0faf72",
    "title": "Vecna: Nest of the Eldritch Eye",
    "collection": "Campañas y Aventuras",
    "levelMin": 3,
    "levelMax": 3,
    "levels": "Nivel 3",
    "status": "active",
    "adventureId": "adv_vecna_nest",
    "image": "assets/official/catalog/ddb-vecna-nest.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": null,
    "themes": [
      "Urbano",
      "Horror fantástico",
      "Conflicto de facciones",
      "Marítimo"
    ],
    "intro": "Extraños cultistas y rumores arcanos emergen en los bajos fondos de Neverwinter, conduciendo a un santuario oculto vinculado al Ojo de Vecna.",
    "location": "Neverwinter",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_pub_prisoner_13_579a83",
    "title": "Prisoner 13",
    "collection": "Campañas y Aventuras",
    "levelMin": 4,
    "levelMax": 4,
    "levels": "Nivel 4",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-prisoner-13.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Valle del Viento Helado (Icewind Dale)",
    "durationHours": 5,
    "themes": [
      "Misterio",
      "Supervivencia",
      "Rescate",
      "Infiltración"
    ],
    "intro": "Misión de infiltración en la gélida fortaleza carcelaria de Revel's End para contactar con una prisionera clave que guarda información vital.",
    "location": "Revel's End (Valle del Viento Helado)",
    "locationGroup": "Valle del Viento Helado"
  },
  {
    "id": "ddb_pub_scions_of_elemental_evil_b4fbdc",
    "title": "Scions of Elemental Evil",
    "collection": "Campañas y Aventuras",
    "levelMin": 4,
    "levelMax": 4,
    "levels": "Nivel 4",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-scions-elemental-evil.jpg",
    "setting": "Greyhawk",
    "region": "Adaptable a Faerûn (Costa de la Espada / Valle del Dessarin)",
    "durationHours": 6,
    "themes": [
      "Exploración de ruinas",
      "Misterio",
      "extraplanar"
    ],
    "intro": "Cultos elementales resurgen en torno a un antiguo templo profanado, poniendo a prueba a un grupo de aventureros en busca de sus cabecillas.",
    "location": "Costa de la Espada / Valle del Dessarin",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_pub_uni_and_the_hunt_for_the_lost_horn_cf5151",
    "title": "Uni and the Hunt for the Lost Horn",
    "collection": "Campañas y Aventuras",
    "levelMin": 4,
    "levelMax": 4,
    "levels": "Nivel 4",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-uni-lost-horn.jpg",
    "setting": "Fantasía Clásica (Reino de D&D)",
    "region": "Adaptable a Faerûn (Bosques Antiguos / Valles)",
    "durationHours": 5,
    "themes": [
      "Fantasía épica"
    ],
    "intro": "Aventura especial junto a los héroes clásicos de Dungeons & Dragons para localizar el cuerno perdido de la unicornio Uni.",
    "location": "Reino de fantasía clásico",
    "locationGroup": "Otros mundos / Planos"
  },
  {
    "id": "ddb_pub_dungeon_masters_world_of_warcraft_play_along_pac_a90cbb",
    "title": "Dungeon Masters: World of Warcraft Play-Along Pack",
    "collection": "Campañas y Aventuras",
    "levelMin": 5,
    "levelMax": 5,
    "levels": "Nivel 5",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-wow-play-along.jpg",
    "setting": "Crossover (Azeroth)",
    "region": "Crossover externo",
    "durationHours": 2.5,
    "themes": [
      "Mazmorreo",
      "Diplomacia",
      "Combate"
    ],
    "intro": "Escenario especial de colaboración ambientado en Azeroth con encuentros tácticos listos para jugar.",
    "location": "Azeroth (Crossover)",
    "locationGroup": "Otros mundos / Planos"
  },
  {
    "id": "ddb_pub_dungeon_masters_deadfall_press_play_along_pack_535780",
    "title": "Dungeon Masters: Deadfall Press Play-Along Pack",
    "collection": "Campañas y Aventuras",
    "levelMin": 6,
    "levelMax": 6,
    "levels": "Nivel 6",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-deadfall-press.png",
    "setting": "Crossover / Promocional",
    "region": "Externo",
    "durationHours": 1.5,
    "themes": [
      "Mazmorreo",
      "Conflicto de facciones"
    ],
    "intro": "Escenario especial independiente con enfrentamientos y misterios centrados en una imprenta maldita.",
    "location": "Escenario independiente",
    "locationGroup": "Otros mundos / Planos"
  },
  {
    "id": "ddb_pub_storm_lord_s_wrath_143a36",
    "title": "Storm Lord’s Wrath",
    "collection": "Campañas y Aventuras",
    "levelMin": 7,
    "levelMax": 9,
    "levels": "Niveles 7–9",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-storm-lords-wrath.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": null,
    "themes": [
      "Fantasía épica"
    ],
    "intro": "Los alrededores de Leilon, al sur de Neverwinter, se ven amenazados por sectarios de la tempestad y saqueadores mientras el pueblo intenta reconstruirse.",
    "location": "Leilon (Costa de la Espada)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_pub_descent_into_the_lost_caverns_of_tsojcanth_32984f",
    "title": "Descent into the Lost Caverns of Tsojcanth",
    "collection": "Campañas y Aventuras",
    "levelMin": 9,
    "levelMax": 9,
    "levels": "Nivel 9",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-tsojcanth.jpg",
    "setting": "Greyhawk",
    "region": "Adaptable a Faerûn (Espina del Mundo / Montañas del Norte)",
    "durationHours": 6,
    "themes": [
      "Mazmorreo",
      "Horror fantástico",
      "Fantasía épica"
    ],
    "intro": "Expedición clásica a las cavernas perdidas de la archimaga Iggwilv en busca de reliquias antiguas y desafíos letales.",
    "location": "Montañas del Norte / Espina del Mundo",
    "locationGroup": "Valle del Viento Helado"
  },
  {
    "id": "ddb_pub_vecna_eve_of_ruin_d1d695",
    "title": "Vecna: Eve of Ruin",
    "collection": "Campañas y Aventuras",
    "levelMin": 10,
    "levelMax": 20,
    "levels": "Niveles 10–20",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-vecna-eve-of-ruin.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": null,
    "themes": [
      "Exploración de ruinas",
      "Urbano",
      "Horror fantástico",
      "Conflicto de facciones"
    ],
    "intro": "Una amenaza multiversal sacude los planos: el archiliche Vecna teje un ritual para rehacer la realidad, obligando a héroes legendarios a recorrer distintos mundos para detenerlo.",
    "location": "Multiverso y Planos",
    "locationGroup": "Otros mundos / Planos"
  },
  {
    "id": "ddb_pub_giants_of_the_star_forge_cfd7e9",
    "title": "Giants of the Star Forge",
    "collection": "Campañas y Aventuras",
    "levelMin": 16,
    "levelMax": 16,
    "levels": "Nivel 16",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-giants-star-forge.jpg",
    "setting": "D&D Multiverso / Gigantes",
    "region": "Adaptable a Faerûn (Montañas del Norte / Espina del Mundo)",
    "durationHours": 5,
    "themes": [
      "Mazmorreo",
      "extraplanar",
      "Fantasía épica"
    ],
    "intro": "Aventura de alto nivel en torno a una forja estelar custodiada por gigantes y maravillas arcanas.",
    "location": "Espina del Mundo / Montañas del Norte",
    "locationGroup": "Valle del Viento Helado"
  },
  {
    "id": "af_adv_robber_baron_a2797e",
    "title": "Robber Baron",
    "collection": "Adventures in Faerûn",
    "levelMin": 1,
    "levelMax": 1,
    "levels": "Nivel 1",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/robber-baron.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Intriga política",
      "Urbano",
      "Expedición",
      "Rescate"
    ],
    "intro": "Aventura corta de nivel 1 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en intriga política, urbano, expedición, rescate.",
    "location": "Costa de la Espada",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "af_adv_the_curse_on_humble_hill_18552b",
    "title": "The Curse on Humble Hill",
    "collection": "Adventures in Faerûn",
    "levelMin": 1,
    "levelMax": 1,
    "levels": "Nivel 1",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-curse-on-humble-hill.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Mazmorreo",
      "Misterio",
      "Horror fantástico"
    ],
    "intro": "Aventura corta de nivel 1 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en mazmorreo, misterio, horror fantástico.",
    "location": "Aldea de Humble Hill",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "af_adv_the_lost_library_of_lethchauntos_b7e8c9",
    "title": "The Lost Library of Lethchauntos",
    "collection": "Adventures in Faerûn",
    "levelMin": 1,
    "levelMax": 3,
    "levels": "Niveles 1–3",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-lost-library-lethchauntos.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 12,
    "themes": [
      "Exploración de ruinas",
      "Urbano",
      "Supervivencia",
      "Conflicto de facciones"
    ],
    "intro": "Aventura corta de niveles 1–3 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en exploración de ruinas, urbano, supervivencia, conflicto de facciones.",
    "location": "Cualquier región de Faerûn",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_the_siege_of_shalespire_priory_23531a",
    "title": "The Siege of Shalespire Priory",
    "collection": "Adventures in Faerûn",
    "levelMin": 2,
    "levelMax": 2,
    "levels": "Nivel 2",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-siege-of-shalespire-priory.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Exploración de ruinas",
      "Combate",
      "Conflicto de facciones"
    ],
    "intro": "Aventura corta de nivel 2 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en exploración de ruinas, combate, conflicto de facciones.",
    "location": "Priorato de Shalespire (Frontera Salvaje)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "af_adv_the_weeping_goddess_b7557c",
    "title": "The Weeping Goddess",
    "collection": "Adventures in Faerûn",
    "levelMin": 2,
    "levelMax": 2,
    "levels": "Nivel 2",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-weeping-goddess.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Exploración de ruinas",
      "Marítimo"
    ],
    "intro": "Aventura corta de nivel 2 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en exploración de ruinas, marítimo.",
    "location": "Leilon / Isla del Ídolo (Costa de la Espada)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "af_adv_calim_crossing_0d89a2",
    "title": "Calim Crossing",
    "collection": "Adventures in Faerûn",
    "levelMin": 3,
    "levelMax": 3,
    "levels": "Nivel 3",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/calim-crossing.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Calimshan",
    "durationHours": 3,
    "themes": [
      "Urbano",
      "Expedición",
      "Supervivencia"
    ],
    "intro": "Aventura corta de nivel 3 ambientada en Calimshan (Reinos Olvidados (Faerûn)), centrada en urbano, expedición, supervivencia.",
    "location": "Desierto de Calim (Calimshan)",
    "locationGroup": "Calimshan"
  },
  {
    "id": "af_adv_fury_grove_8b8e4e",
    "title": "Fury Grove",
    "collection": "Adventures in Faerûn",
    "levelMin": 3,
    "levelMax": 3,
    "levels": "Nivel 3",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/fury-grove.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Exploración de ruinas",
      "Expedición",
      "Conflicto de facciones"
    ],
    "intro": "Aventura corta de nivel 3 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en exploración de ruinas, expedición, conflicto de facciones.",
    "location": "Laughing Hollow (Frontera Salvaje)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "af_adv_the_cost_of_warmth_831673",
    "title": "The Cost of Warmth",
    "collection": "Adventures in Faerûn",
    "levelMin": 3,
    "levelMax": 3,
    "levels": "Nivel 3",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/adventures-in-faerun-cover.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Valle del Viento Helado (Icewind Dale)",
    "durationHours": 3,
    "themes": [
      "Supervivencia",
      "Conflicto de facciones",
      "Marítimo"
    ],
    "intro": "Aventura corta de nivel 3 ambientada en Valle del Viento Helado (Icewind Dale) (Reinos Olvidados (Faerûn)), centrada en supervivencia, conflicto de facciones, marítimo.",
    "location": "Easthaven (Valle del Viento Helado)",
    "locationGroup": "Valle del Viento Helado"
  },
  {
    "id": "af_adv_the_rushdown_well_df8e97",
    "title": "The Rushdown Well",
    "collection": "Adventures in Faerûn",
    "levelMin": 3,
    "levelMax": 3,
    "levels": "Nivel 3",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-rushdown-well.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Islas Moonshae (Moonshae Isles)",
    "durationHours": 3,
    "themes": [
      "Misterio",
      "Intriga política",
      "Rescate",
      "Horror fantástico"
    ],
    "intro": "Aventura corta de nivel 3 ambientada en Islas Moonshae (Moonshae Isles) (Reinos Olvidados (Faerûn)), centrada en misterio, intriga política, rescate, horror fantástico.",
    "location": "Islas Moonshae",
    "locationGroup": "Islas Moonshae"
  },
  {
    "id": "af_adv_the_tenebrous_stone_6ceb6e",
    "title": "The Tenebrous Stone",
    "collection": "Adventures in Faerûn",
    "levelMin": 3,
    "levelMax": 3,
    "levels": "Nivel 3",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-tenebrous-stone.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Exploración de ruinas",
      "Misterio",
      "Horror fantástico",
      "Conflicto de facciones"
    ],
    "intro": "Aventura corta de nivel 3 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en exploración de ruinas, misterio, horror fantástico, conflicto de facciones.",
    "location": "Cantera de basalto (Faerûn)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_the_tomb_of_damara_868fc7",
    "title": "The Tomb of Damara",
    "collection": "Adventures in Faerûn",
    "levelMin": 3,
    "levelMax": 3,
    "levels": "Nivel 3",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-tomb-of-damara.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Los Valles (Dalelands)",
    "durationHours": 3,
    "themes": [
      "Mazmorreo",
      "Horror fantástico",
      "Fantasía épica"
    ],
    "intro": "Aventura corta de nivel 3 ambientada en Los Valles (Dalelands) (Reinos Olvidados (Faerûn)), centrada en mazmorreo, horror fantástico, fantasía épica.",
    "location": "Los Valles (Dalelands)",
    "locationGroup": "Los Valles (Dalelands)"
  },
  {
    "id": "af_adv_tide_of_teeth_231e92",
    "title": "Tide of Teeth",
    "collection": "Adventures in Faerûn",
    "levelMin": 3,
    "levelMax": 3,
    "levels": "Nivel 3",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/tide-of-teeth.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Puerta de Baldur (Baldur's Gate)",
    "durationHours": 3,
    "themes": [
      "Investigación",
      "Urbano",
      "Marítimo"
    ],
    "intro": "Aventura corta de nivel 3 ambientada en Puerta de Baldur (Baldur's Gate) (Reinos Olvidados (Faerûn)), centrada en investigación, urbano, marítimo.",
    "location": "Muelles de Puerta de Baldur",
    "locationGroup": "Puerta de Baldur"
  },
  {
    "id": "af_adv_blood_night_1fff5b",
    "title": "Blood Night",
    "collection": "Adventures in Faerûn",
    "levelMin": 4,
    "levelMax": 4,
    "levels": "Nivel 4",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/blood-night.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Puerta de Baldur (Baldur's Gate)",
    "durationHours": 3,
    "themes": [
      "Urbano",
      "Horror fantástico"
    ],
    "intro": "Aventura corta de nivel 4 ambientada en Puerta de Baldur (Baldur's Gate) (Reinos Olvidados (Faerûn)), centrada en urbano, horror fantástico.",
    "location": "Casa Eomane, Puerta de Baldur",
    "locationGroup": "Puerta de Baldur"
  },
  {
    "id": "af_adv_disinterred_danger_0c777a",
    "title": "Disinterred Danger",
    "collection": "Adventures in Faerûn",
    "levelMin": 4,
    "levelMax": 4,
    "levels": "Nivel 4",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/disinterred-danger.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Mazmorreo",
      "Combate",
      "Conflicto de facciones"
    ],
    "intro": "Aventura corta de nivel 4 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en mazmorreo, combate, conflicto de facciones.",
    "location": "Tierras de los Arpistas (Faerûn)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_gods_long_forgotten_bfeed4",
    "title": "Gods Long Forgotten",
    "collection": "Adventures in Faerûn",
    "levelMin": 4,
    "levelMax": 4,
    "levels": "Nivel 4",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/gods-long-forgotten.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Calimshan",
    "durationHours": 3,
    "themes": [
      "Exploración de ruinas",
      "Urbano",
      "Fantasía épica"
    ],
    "intro": "Aventura corta de nivel 4 ambientada en Calimshan (Reinos Olvidados (Faerûn)), centrada en exploración de ruinas, urbano, fantasía épica.",
    "location": "Calimshan",
    "locationGroup": "Calimshan"
  },
  {
    "id": "af_adv_message_in_a_bottle_6ef4ca",
    "title": "Message in a Bottle",
    "collection": "Adventures in Faerûn",
    "levelMin": 4,
    "levelMax": 4,
    "levels": "Nivel 4",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/message-in-a-bottle.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Islas Moonshae (Moonshae Isles)",
    "durationHours": 3,
    "themes": [
      "Marítimo"
    ],
    "intro": "Aventura corta de nivel 4 ambientada en Islas Moonshae (Moonshae Isles) (Reinos Olvidados (Faerûn)), centrada en marítimo.",
    "location": "Islas Moonshae",
    "locationGroup": "Islas Moonshae"
  },
  {
    "id": "af_adv_retaking_the_terror_76c327",
    "title": "Retaking the Terror",
    "collection": "Adventures in Faerûn",
    "levelMin": 4,
    "levelMax": 4,
    "levels": "Nivel 4",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/retaking-the-terror.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Valle del Viento Helado (Icewind Dale)",
    "durationHours": 3,
    "themes": [
      "Supervivencia",
      "Combate",
      "Fantasía épica"
    ],
    "intro": "Aventura corta de nivel 4 ambientada en Valle del Viento Helado (Icewind Dale) (Reinos Olvidados (Faerûn)), centrada en supervivencia, combate, fantasía épica.",
    "location": "Revel's End (Valle del Viento Helado)",
    "locationGroup": "Valle del Viento Helado"
  },
  {
    "id": "af_adv_the_drowning_forest_14c7c1",
    "title": "The Drowning Forest",
    "collection": "Adventures in Faerûn",
    "levelMin": 4,
    "levelMax": 4,
    "levels": "Nivel 4",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-drowning-forest.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Supervivencia",
      "Marítimo"
    ],
    "intro": "Aventura corta de nivel 4 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en supervivencia, marítimo.",
    "location": "Bosque Ahogado de Calidyrr (Moonshae)",
    "locationGroup": "Islas Moonshae"
  },
  {
    "id": "af_adv_the_lost_dawn_443b52",
    "title": "The Lost Dawn",
    "collection": "Adventures in Faerûn",
    "levelMin": 4,
    "levelMax": 4,
    "levels": "Nivel 4",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-lost-dawn.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Horror fantástico",
      "Fantasía épica"
    ],
    "intro": "Aventura corta de nivel 4 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en horror fantástico, fantasía épica.",
    "location": "Feather Falls (Faerûn)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_wolves_of_amphail_1dc590",
    "title": "Wolves of Amphail",
    "collection": "Adventures in Faerûn",
    "levelMin": 4,
    "levelMax": 4,
    "levels": "Nivel 4",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/wolves-of-amphail.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Investigación",
      "Intriga política",
      "Diplomacia",
      "Combate"
    ],
    "intro": "Aventura corta de nivel 4 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en investigación, intriga política, diplomacia, combate.",
    "location": "Amphail (al norte de Waterdeep)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "af_adv_restoring_freedale_f3ce58",
    "title": "Restoring Freedale",
    "collection": "Adventures in Faerûn",
    "levelMin": 5,
    "levelMax": 5,
    "levels": "Nivel 5",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/restoring-freedale.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Los Valles (Dalelands)",
    "durationHours": 3,
    "themes": [
      "Intriga política",
      "Rescate"
    ],
    "intro": "Aventura corta de nivel 5 ambientada en Los Valles (Dalelands) (Reinos Olvidados (Faerûn)), centrada en intriga política, rescate.",
    "location": "Freedale (Los Valles)",
    "locationGroup": "Los Valles (Dalelands)"
  },
  {
    "id": "af_adv_tears_fall_718f8f",
    "title": "Tears Fall",
    "collection": "Adventures in Faerûn",
    "levelMin": 5,
    "levelMax": 5,
    "levels": "Nivel 5",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/tears-fall.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Urbano"
    ],
    "intro": "Aventura corta de nivel 5 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en urbano.",
    "location": "Waterdeep y alrededores",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "af_adv_the_dallabad_curse_756660",
    "title": "The Dallabad Curse",
    "collection": "Adventures in Faerûn",
    "levelMin": 5,
    "levelMax": 5,
    "levels": "Nivel 5",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-dallabad-curse.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Calimshan",
    "durationHours": 3,
    "themes": [
      "Misterio",
      "Intriga política",
      "Urbano",
      "Horror fantástico"
    ],
    "intro": "Aventura corta de nivel 5 ambientada en Calimshan (Reinos Olvidados (Faerûn)), centrada en misterio, intriga política, urbano, horror fantástico.",
    "location": "Calimshan",
    "locationGroup": "Calimshan"
  },
  {
    "id": "af_adv_the_eyes_of_at_ar_0dbf50",
    "title": "The Eyes of At'ar",
    "collection": "Adventures in Faerûn",
    "levelMin": 5,
    "levelMax": 5,
    "levels": "Nivel 5",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-eyes-of-atar.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Misterio",
      "Urbano",
      "Expedición",
      "Rescate"
    ],
    "intro": "Aventura corta de nivel 5 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en misterio, urbano, expedición, rescate.",
    "location": "Desierto de Anauroch",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_dougan_s_hell_c097cc",
    "title": "Dougan's Hell",
    "collection": "Adventures in Faerûn",
    "levelMin": 6,
    "levelMax": 6,
    "levels": "Nivel 6",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/dougans-hell.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Valle del Viento Helado (Icewind Dale)",
    "durationHours": 3,
    "themes": [
      "Supervivencia",
      "Horror fantástico",
      "Conflicto de facciones",
      "extraplanar"
    ],
    "intro": "Aventura corta de nivel 6 ambientada en Valle del Viento Helado (Icewind Dale) (Reinos Olvidados (Faerûn)), centrada en supervivencia, horror fantástico, conflicto de facciones, extraplanar.",
    "location": "Dougan's Hole (Valle del Viento Helado)",
    "locationGroup": "Valle del Viento Helado"
  },
  {
    "id": "af_adv_shadow_of_the_watch_110a99",
    "title": "Shadow of the Watch",
    "collection": "Adventures in Faerûn",
    "levelMin": 6,
    "levelMax": 6,
    "levels": "Nivel 6",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/shadow-of-the-watch.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Investigación",
      "Intriga política",
      "Urbano",
      "Expedición"
    ],
    "intro": "Aventura corta de nivel 6 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en investigación, intriga política, urbano, expedición.",
    "location": "Faerûn (Tierras Centrales)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_well_of_lies_092012",
    "title": "Well of Lies",
    "collection": "Adventures in Faerûn",
    "levelMin": 6,
    "levelMax": 6,
    "levels": "Nivel 6",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/well-of-lies.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Exploración de ruinas",
      "Misterio",
      "Urbano",
      "Conflicto de facciones"
    ],
    "intro": "Aventura corta de nivel 6 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en exploración de ruinas, misterio, urbano, conflicto de facciones.",
    "location": "Secomber (Valle del Delimbiyr)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "af_adv_wreck_of_the_silverhand_77d4e8",
    "title": "Wreck of the Silverhand",
    "collection": "Adventures in Faerûn",
    "levelMin": 6,
    "levelMax": 6,
    "levels": "Nivel 6",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/wreck-of-the-silverhand.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Islas Moonshae (Moonshae Isles)",
    "durationHours": 3,
    "themes": [
      "Misterio",
      "Marítimo"
    ],
    "intro": "Aventura corta de nivel 6 ambientada en Islas Moonshae (Moonshae Isles) (Reinos Olvidados (Faerûn)), centrada en misterio, marítimo.",
    "location": "Costas de las Islas Moonshae",
    "locationGroup": "Islas Moonshae"
  },
  {
    "id": "af_adv_a_restless_eternity_0b3021",
    "title": "A Restless Eternity",
    "collection": "Adventures in Faerûn",
    "levelMin": 7,
    "levelMax": 7,
    "levels": "Nivel 7",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/a-restless-eternity.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Exploración de ruinas",
      "Urbano",
      "Conflicto de facciones"
    ],
    "intro": "Aventura corta de nivel 7 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en exploración de ruinas, urbano, conflicto de facciones.",
    "location": "Tierras Altas de Rashemen",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_broken_mirrors_22bf8b",
    "title": "Broken Mirrors",
    "collection": "Adventures in Faerûn",
    "levelMin": 7,
    "levelMax": 7,
    "levels": "Nivel 7",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/broken-mirrors.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Exploración de ruinas",
      "Misterio",
      "Urbano",
      "Infiltración"
    ],
    "intro": "Aventura corta de nivel 7 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en exploración de ruinas, misterio, urbano, infiltración.",
    "location": "Costa de la Espada / Mar de las Espadas",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "af_adv_clockwork_memories_9dd436",
    "title": "Clockwork Memories",
    "collection": "Adventures in Faerûn",
    "levelMin": 7,
    "levelMax": 7,
    "levels": "Nivel 7",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/clockwork-memories.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Puerta de Baldur (Baldur's Gate)",
    "durationHours": 3,
    "themes": [
      "Intriga política",
      "Urbano",
      "Conflicto de facciones"
    ],
    "intro": "Aventura corta de nivel 7 ambientada en Puerta de Baldur (Baldur's Gate) (Reinos Olvidados (Faerûn)), centrada en intriga política, urbano, conflicto de facciones.",
    "location": "Puerta de Baldur",
    "locationGroup": "Puerta de Baldur"
  },
  {
    "id": "af_adv_dread_march_of_the_bone_titan_be0ddb",
    "title": "Dread March of the Bone Titan",
    "collection": "Adventures in Faerûn",
    "levelMin": 7,
    "levelMax": 7,
    "levels": "Nivel 7",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/dread-march-of-the-bone-titan.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Mazmorreo",
      "Exploración de ruinas",
      "Expedición",
      "Horror fantástico"
    ],
    "intro": "Aventura corta de nivel 7 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en mazmorreo, exploración de ruinas, expedición, horror fantástico.",
    "location": "Tierras Centrales / Faerûn",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_in_for_a_penny_93f7a9",
    "title": "In for a Penny",
    "collection": "Adventures in Faerûn",
    "levelMin": 7,
    "levelMax": 7,
    "levels": "Nivel 7",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/in-for-a-penny.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Mazmorreo",
      "Exploración de ruinas",
      "Intriga política",
      "Urbano"
    ],
    "intro": "Aventura corta de nivel 7 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en mazmorreo, exploración de ruinas, intriga política, urbano.",
    "location": "Telflamm (Thesk)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_safe_house_standoff_30675e",
    "title": "Safe House Standoff",
    "collection": "Adventures in Faerûn",
    "levelMin": 7,
    "levelMax": 7,
    "levels": "Nivel 7",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/safe-house-standoff.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Urbano",
      "Rescate",
      "Combate",
      "Conflicto de facciones"
    ],
    "intro": "Aventura corta de nivel 7 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en urbano, rescate, combate, conflicto de facciones.",
    "location": "Bastión Zhentarim (Faerûn)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_the_summerlight_ceremony_2bfc82",
    "title": "The Summerlight Ceremony",
    "collection": "Adventures in Faerûn",
    "levelMin": 7,
    "levelMax": 7,
    "levels": "Nivel 7",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/summerlight-ceremony.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Supervivencia",
      "Diplomacia"
    ],
    "intro": "Aventura corta de nivel 7 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en supervivencia, diplomacia.",
    "location": "Valle del Viento Helado (Icewind Dale)",
    "locationGroup": "Valle del Viento Helado"
  },
  {
    "id": "af_adv_the_temple_of_transmutation_2e82e8",
    "title": "The Temple of Transmutation",
    "collection": "Adventures in Faerûn",
    "levelMin": 7,
    "levelMax": 7,
    "levels": "Nivel 7",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-temple-of-transmutation.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Los Valles (Dalelands)",
    "durationHours": 5,
    "themes": [
      "Exploración de ruinas",
      "Intriga política",
      "Fantasía épica"
    ],
    "intro": "Aventura corta de nivel 7 ambientada en Los Valles (Dalelands) (Reinos Olvidados (Faerûn)), centrada en exploración de ruinas, intriga política, fantasía épica.",
    "location": "Myth Drannor (Los Valles)",
    "locationGroup": "Los Valles (Dalelands)"
  },
  {
    "id": "af_adv_hell_ship_4adf9c",
    "title": "Hell Ship",
    "collection": "Adventures in Faerûn",
    "levelMin": 8,
    "levelMax": 8,
    "levels": "Nivel 8",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/hell-ship.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Intriga política",
      "Urbano",
      "Horror fantástico",
      "Combate"
    ],
    "intro": "Aventura corta de nivel 8 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en intriga política, urbano, horror fantástico, combate.",
    "location": "Tierras de la Intriga",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_moving_mountains_410b66",
    "title": "Moving Mountains",
    "collection": "Adventures in Faerûn",
    "levelMin": 8,
    "levelMax": 8,
    "levels": "Nivel 8",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/moving-mountains.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Rescate"
    ],
    "intro": "Aventura corta de nivel 8 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en rescate.",
    "location": "Monte Hlim (High Moor)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "af_adv_the_calimemnon_conspiracy_1ff665",
    "title": "The Calimemnon Conspiracy",
    "collection": "Adventures in Faerûn",
    "levelMin": 8,
    "levelMax": 8,
    "levels": "Nivel 8",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-calimemnon-conspiracy.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Calimshan",
    "durationHours": 3,
    "themes": [
      "Investigación",
      "Intriga política",
      "Urbano",
      "Rescate"
    ],
    "intro": "Aventura corta de nivel 8 ambientada en Calimshan (Reinos Olvidados (Faerûn)), centrada en investigación, intriga política, urbano, rescate.",
    "location": "Calimshan",
    "locationGroup": "Calimshan"
  },
  {
    "id": "af_adv_the_treaty_of_ostoria_0b83fc",
    "title": "The Treaty of Ostoria",
    "collection": "Adventures in Faerûn",
    "levelMin": 8,
    "levelMax": 8,
    "levels": "Nivel 8",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/adventures-in-faerun-cover.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Islas Moonshae (Moonshae Isles)",
    "durationHours": 3,
    "themes": [
      "Intriga política",
      "Diplomacia",
      "Marítimo",
      "Fantasía épica"
    ],
    "intro": "Aventura corta de nivel 8 ambientada en Islas Moonshae (Moonshae Isles) (Reinos Olvidados (Faerûn)), centrada en intriga política, diplomacia, marítimo, fantasía épica.",
    "location": "Islas Moonshae",
    "locationGroup": "Islas Moonshae"
  },
  {
    "id": "af_adv_the_vault_of_velsharoon_3dd4a6",
    "title": "The Vault of Velsharoon",
    "collection": "Adventures in Faerûn",
    "levelMin": 8,
    "levelMax": 8,
    "levels": "Nivel 8",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-vault-of-velsharoon.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Mazmorreo",
      "Exploración de ruinas",
      "Misterio",
      "Infiltración"
    ],
    "intro": "Aventura corta de nivel 8 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en mazmorreo, exploración de ruinas, misterio, infiltración.",
    "location": "Thay / Catacumbas de los Magos Rojos",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_dragon_orb_2a609d",
    "title": "Dragon Orb",
    "collection": "Adventures in Faerûn",
    "levelMin": 9,
    "levelMax": 9,
    "levels": "Nivel 9",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/dragon-orb.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Mazmorreo",
      "Misterio",
      "Conflicto de facciones",
      "Fantasía épica"
    ],
    "intro": "Aventura corta de nivel 9 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en mazmorreo, misterio, conflicto de facciones, fantasía épica.",
    "location": "Faerûn (Culto del Dragón)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_echoes_of_the_shaking_plague_002b0b",
    "title": "Echoes of the Shaking Plague",
    "collection": "Adventures in Faerûn",
    "levelMin": 9,
    "levelMax": 9,
    "levels": "Nivel 9",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/echoes-of-the-shaking-plague.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Misterio",
      "Supervivencia",
      "Horror fantástico"
    ],
    "intro": "Aventura corta de nivel 9 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en misterio, supervivencia, horror fantástico.",
    "location": "Scardale (Tierras Centrales / Valles)",
    "locationGroup": "Los Valles (Dalelands)"
  },
  {
    "id": "af_adv_the_shadow_parliament_70bac4",
    "title": "The Shadow Parliament",
    "collection": "Adventures in Faerûn",
    "levelMin": 9,
    "levelMax": 9,
    "levels": "Nivel 9",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-shadow-parliament.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Puerta de Baldur (Baldur's Gate)",
    "durationHours": 3,
    "themes": [
      "Investigación",
      "Intriga política",
      "Urbano",
      "Horror fantástico"
    ],
    "intro": "Aventura corta de nivel 9 ambientada en Puerta de Baldur (Baldur's Gate) (Reinos Olvidados (Faerûn)), centrada en investigación, intriga política, urbano, horror fantástico.",
    "location": "Parlamento de los Pares, Puerta de Baldur",
    "locationGroup": "Puerta de Baldur"
  },
  {
    "id": "af_adv_what_wakes_below_7b0be2",
    "title": "What Wakes Below",
    "collection": "Adventures in Faerûn",
    "levelMin": 9,
    "levelMax": 9,
    "levels": "Nivel 9",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/what-wakes-below.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Valle del Viento Helado (Icewind Dale)",
    "durationHours": 3,
    "themes": [
      "Mazmorreo",
      "Misterio",
      "Supervivencia",
      "Fantasía épica"
    ],
    "intro": "Aventura corta de nivel 9 ambientada en Valle del Viento Helado (Icewind Dale) (Reinos Olvidados (Faerûn)), centrada en mazmorreo, misterio, supervivencia, fantasía épica.",
    "location": "Infraoscuridad bajo el Valle del Viento Helado",
    "locationGroup": "Valle del Viento Helado"
  },
  {
    "id": "af_adv_silk_and_suffering_fa19f7",
    "title": "Silk and Suffering",
    "collection": "Adventures in Faerûn",
    "levelMin": 10,
    "levelMax": 10,
    "levels": "Nivel 10",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/silk-and-suffering.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Exploración de ruinas",
      "Urbano"
    ],
    "intro": "Aventura corta de nivel 10 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en exploración de ruinas, urbano.",
    "location": "Infraoscuridad (Faerûn)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_the_ashen_faithful_010370",
    "title": "The Ashen Faithful",
    "collection": "Adventures in Faerûn",
    "levelMin": 10,
    "levelMax": 10,
    "levels": "Nivel 10",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-ashen-faithful.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Conflicto de facciones"
    ],
    "intro": "Aventura corta de nivel 10 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en conflicto de facciones.",
    "location": "Arena gladiatoria (Faerûn)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_the_flying_fortress_86c9d6",
    "title": "The Flying Fortress",
    "collection": "Adventures in Faerûn",
    "levelMin": 11,
    "levelMax": 11,
    "levels": "Nivel 11",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-flying-fortress.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Combate",
      "Conflicto de facciones",
      "Fantasía épica"
    ],
    "intro": "Aventura corta de nivel 11 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en combate, conflicto de facciones, fantasía épica.",
    "location": "Cormyr (Caballeros del Dragón Púrpura)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_the_foehammer_horn_3272c4",
    "title": "The Foehammer Horn",
    "collection": "Adventures in Faerûn",
    "levelMin": 11,
    "levelMax": 11,
    "levels": "Nivel 11",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-foehammer-horn.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Mazmorreo",
      "Fantasía épica"
    ],
    "intro": "Aventura corta de nivel 11 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en mazmorreo, fantasía épica.",
    "location": "Campos de los Muertos (Fields of the Dead)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "af_adv_the_blight_on_soubar_7692b9",
    "title": "The Blight on Soubar",
    "collection": "Adventures in Faerûn",
    "levelMin": 12,
    "levelMax": 12,
    "levels": "Nivel 12",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/the-blight-on-soubar.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Mazmorreo",
      "Urbano",
      "Supervivencia",
      "Horror fantástico"
    ],
    "intro": "Aventura corta de nivel 12 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en mazmorreo, urbano, supervivencia, horror fantástico.",
    "location": "Soubar (Tierras Centrales)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_the_mystery_of_myth_rodarnum_709441",
    "title": "The Mystery of Myth Rodarnum",
    "collection": "Adventures in Faerûn",
    "levelMin": 12,
    "levelMax": 12,
    "levels": "Nivel 12",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/adventures-in-faerun-cover.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 2.5,
    "themes": [
      "Exploración de ruinas",
      "Misterio",
      "Fantasía épica"
    ],
    "intro": "Aventura corta de nivel 12 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en exploración de ruinas, misterio, fantasía épica.",
    "location": "Myth Rodarnum (Faerûn)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "af_adv_heart_of_fire_ee2cbd",
    "title": "Heart of Fire",
    "collection": "Adventures in Faerûn",
    "levelMin": 13,
    "levelMax": 13,
    "levels": "Nivel 13",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/heart-of-fire.webp",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Faerûn (Otras regiones)",
    "durationHours": 3,
    "themes": [
      "Mazmorreo",
      "Rescate",
      "Diplomacia",
      "Fantasía épica"
    ],
    "intro": "Aventura corta de nivel 13 ambientada en Faerûn (Otras regiones) (Reinos Olvidados (Faerûn)), centrada en mazmorreo, rescate, diplomacia, fantasía épica.",
    "location": "Guarida de dragón (Faerûn)",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_pub_infernal_machine_rebuild_64e75e",
    "title": "Infernal Machine Rebuild",
    "collection": "Campañas y Aventuras",
    "levelMin": 5,
    "levelMax": 10,
    "levels": "Niveles 5–10",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-infernal-machine-rebuild.jpg",
    "setting": "Multiverso D&D / Oerth (adaptable a Faerûn)",
    "region": "Adaptable a Faerûn (Bosque Alto / Costa de la Espada)",
    "durationHours": 18,
    "themes": [
      "Exploración de ruinas",
      "Viajes temporales",
      "Fantasía épica"
    ],
    "intro": "Arco de aventura de niveles 5–10 centrado en la búsqueda de componentes antiguos ligados a la Máquina Infernal de Lum el Loco.",
    "location": "Bosque Alto / Ruinas antiguas",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_pub_heroes_feast_saving_the_children_s_menu_3cfa87",
    "title": "Heroes’ Feast: Saving the Children’s Menu",
    "collection": "Campañas y Aventuras",
    "levelMin": 10,
    "levelMax": 10,
    "levels": "Nivel 10",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-heroes-feast.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Costa de la Espada",
    "durationHours": 4,
    "themes": [
      "Intriga",
      "Urbano",
      "Exploración"
    ],
    "intro": "Aventura corta de nivel 10 ambientada en la Costa de la Espada en torno a Daggerford y un encargo culinario fuera de lo común.",
    "location": "Daggerford (Costa de la Espada)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_pub_sleeping_dragon_s_wake_8f1b72",
    "title": "Sleeping Dragon’s Wake",
    "collection": "Campañas y Aventuras",
    "levelMin": 9,
    "levelMax": 10,
    "levels": "Niveles 9–10",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-sleeping-dragons-wake.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Costa de la Espada",
    "durationHours": 16,
    "themes": [
      "Costa de la Espada",
      "Facciones",
      "Aventura"
    ],
    "intro": "Continuación de la serie de Leilon para niveles 9–10 en la Costa de la Espada.",
    "location": "Leilon (Costa de la Espada)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_pub_divine_contention_992606",
    "title": "Divine Contention",
    "collection": "Campañas y Aventuras",
    "levelMin": 11,
    "levelMax": 12,
    "levels": "Niveles 11–12",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-divine-contention.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Costa de la Espada",
    "durationHours": 18,
    "themes": [
      "Costa de la Espada",
      "Asedio",
      "Fantasía épica"
    ],
    "intro": "Desenlace de la serie de Leilon para niveles 11–12 en la Costa de la Espada.",
    "location": "Leilon (Costa de la Espada)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_quickplay_heroes_of_baldurs_gate_gem_mine",
    "title": "Heroes of Baldur's Gate — Gem Mine",
    "collection": "Campañas y Aventuras",
    "levelMin": 4,
    "levelMax": 4,
    "levels": "Nivel 4",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-frozen-sick.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Icewind Dale",
    "durationHours": 2.5,
    "themes": [
      "Icewind Dale",
      "Mazmorreo",
      "Quick Play"
    ],
    "intro": "Termalaine, en el Valle del Viento Helado, sufre incursiones de extrañas criaturas. El alcalde solicita ayuda para investigar la antigua Mina de Gemas y sellar su pozo.",
    "location": "Termalaine (Icewind Dale)",
    "locationGroup": "Valle del Viento Helado"
  },
  {
    "id": "ddb_quickplay_dice_hard",
    "title": "Dice Hard",
    "collection": "Campañas y Aventuras",
    "levelMin": 1,
    "levelMax": 1,
    "levels": "Nivel 1",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-deadfall-press.png",
    "setting": "Especial Festivo",
    "region": "Polo Norte (Especial Festivo)",
    "durationHours": 3.5,
    "themes": [
      "Festivo",
      "Sigilo",
      "Quick Play"
    ],
    "intro": "Especial festivo de invierno: unos invitados a la fiesta anual del Polo Norte quedan atrapados cuando unos asaltantes toman el taller de San Nicolás.",
    "location": "Polo Norte (Especial Festivo)",
    "locationGroup": "Otros mundos / Planos"
  },
  {
    "id": "ddb_quickplay_goblin_birthday_party",
    "title": "Goblin Birthday Party",
    "collection": "Campañas y Aventuras",
    "levelMin": 1,
    "levelMax": 3,
    "levels": "Nivel 1+",
    "status": "available",
    "adventureId": null,
    "image": "assets/official/catalog/ddb-bq-goblin-trouble.jpg",
    "setting": "Reinos Olvidados (Faerûn)",
    "region": "Costa de la Espada / Borderlands",
    "durationHours": 2.5,
    "themes": [
      "Exploración",
      "Humor",
      "Quick Play"
    ],
    "intro": "En un barranco boscoso, unos cantos desafinados delatan una cueva tomada por trasgos en plena celebración. Exploración, ingenio y combate rápido.",
    "location": "Cuevas del Caos (Bosque)",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_free_cursed_ship",
    "title": "Cursed Ship",
    "collection": "Encuentros Gratuitos",
    "levelMin": 1,
    "levelMax": 1,
    "levels": "Nivel 1",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Costa de la Espada / Puertos",
    "durationHours": 1.5,
    "themes": ["No-muertos", "Investigación", "Marítimo"],
    "intro": "Un navío decrépito con las velas desgarradas ha ido a la deriva hasta aguas cercanas con una tripulación esquelética. Toca investigar su origen y romper la amenaza.",
    "location": "Navío a la deriva",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_free_harried_hideaway",
    "title": "Harried Hideaway",
    "collection": "Encuentros Gratuitos",
    "levelMin": 1,
    "levelMax": 1,
    "levels": "Nivel 1",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Bosques y caminos rurales",
    "durationHours": 1.5,
    "themes": ["Exploración", "Naturaleza", "Rescate"],
    "intro": "La botánica Jinda Tussletop fue expulsada de su cabaña en el bosque por arañas gigantes y necesita recuperar sus notas y su caja fuerte familiar.",
    "location": "Cabaña en el bosque",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_free_the_snake_pit",
    "title": "The Snake Pit",
    "collection": "Encuentros Gratuitos",
    "levelMin": 1,
    "levelMax": 1,
    "levels": "Nivel 1",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Cualquier ciudad de Faerûn",
    "durationHours": 1.5,
    "themes": ["Urbano", "Alcantarillas", "Combate"],
    "intro": "El rastro del infame bandido Krait y su banda conduce a un antiguo desagüe subterráneo donde se oculta su guarida.",
    "location": "Alcantarillas y desagüe pluvial",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_free_sands_and_suds",
    "title": "Game Night at the Sands and Suds",
    "collection": "Encuentros Gratuitos",
    "levelMin": 2,
    "levelMax": 2,
    "levels": "Nivel 2",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Cualquier ciudad o puerto",
    "durationHours": 1.5,
    "themes": ["Social", "Taberna", "Combate"],
    "intro": "A última hora de la noche en la taberna Sands and Suds, la tensión entre un grupo de trasgos y unos jornaleros está a punto de estallar junto al foso de combate.",
    "location": "Taberna Sands and Suds",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_free_shipwreck_troubles",
    "title": "Shipwreck Troubles",
    "collection": "Encuentros Gratuitos",
    "levelMin": 3,
    "levelMax": 3,
    "levels": "Nivel 3",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Costa de la Espada / Puertos",
    "durationHours": 1.5,
    "themes": ["Marítimo", "Combate", "Rescate"],
    "intro": "El faro costero de un pueblo se ha apagado y los barcos de suministros se estrellan contra los acantilados. Toca despejar la bahía brumosa y volver a encenderlo.",
    "location": "Bahía y faro costero",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_drop_grotto_prison_break",
    "title": "Grotto Prison Break",
    "collection": "D&D Beyond Drops",
    "levelMin": 1,
    "levelMax": 20,
    "levels": "Niveles 1 y 20",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Adaptable a cualquier región",
    "durationHours": 1.5,
    "themes": ["Infiltración", "Rescate", "Storied"],
    "intro": "Una espía aliada con información valiosa ha sido capturada y retenida en una prisión subterránea. Toca infiltrarse, rescatarla y extraer a otros simpatizantes.",
    "location": "Prisión subterránea",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_threshold_guardians",
    "title": "Threshold Guardians",
    "collection": "D&D Beyond Drops",
    "levelMin": 1,
    "levelMax": 9,
    "levels": "Niveles 1 y 9",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Adaptable a cualquier región",
    "durationHours": 1.5,
    "themes": ["Mazmorreo", "No-muertos", "Storied"],
    "intro": "La antigua fortaleza sellada de un culto a la muerte vuelve a mostrar actividad tras años de silencio. El grupo es contratado para investigar qué ha roto el sello.",
    "location": "Fortaleza subterránea sellada",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_abyssal_incursion",
    "title": "Abyssal Incursion",
    "collection": "D&D Beyond Drops",
    "levelMin": 2,
    "levelMax": 8,
    "levels": "Niveles 2 y 8",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Cualquier ciudad de Faerûn",
    "durationHours": 1.5,
    "themes": ["Urbano", "Demonios", "Rescate"],
    "intro": "Un pilar de luz púrpura y una explosión sacuden un templo urbano, desatando cultistas y demonios en plena calle mientras los civiles huyen.",
    "location": "Santuario urbano",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_elemental_eviction",
    "title": "Elemental Eviction",
    "collection": "D&D Beyond Drops",
    "levelMin": 2,
    "levelMax": 13,
    "levels": "Niveles 2 y 13",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Cualquier ciudad de Faerûn",
    "durationHours": 1.5,
    "themes": ["Urbano", "Elementales", "Humor"],
    "intro": "Unos nuevos baños públicos han sido invadidos por elementales traviesos que ahuyentan a la clientela. La dueña contrata al grupo para desalojarlos.",
    "location": "Baños públicos de la ciudad",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_slippery_slope",
    "title": "Slippery Slope",
    "collection": "D&D Beyond Drops",
    "levelMin": 2,
    "levelMax": 7,
    "levels": "Niveles 2 y 7",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Valle del Viento Helado / Montañas",
    "durationHours": 1.5,
    "themes": ["Supervivencia", "Social", "Frío"],
    "intro": "Atrapados en una ventisca brutal tras días de viaje, los aventureros buscan refugio en una cueva de montaña ya ocupada.",
    "location": "Cueva de montaña nevada",
    "locationGroup": "Valle del Viento Helado"
  },
  {
    "id": "ddb_drop_bandit_ambush",
    "title": "Bandit Ambush!",
    "collection": "D&D Beyond Drops",
    "levelMin": 3,
    "levelMax": 9,
    "levels": "Niveles 3 y 9",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Bosques y caminos",
    "durationHours": 1.5,
    "themes": ["Emboscada", "Bosque", "Combate"],
    "intro": "En un sendero estrecho del bosque, el silencio repentino de los animales y unos silbidos sospechosos delatan una emboscada preparada específicamente contra el grupo.",
    "location": "Sendero en el bosque",
    "locationGroup": "Costa de la Espada"
  },
  {
    "id": "ddb_drop_kobold_surprise",
    "title": "Kobold Surprise",
    "collection": "D&D Beyond Drops",
    "levelMin": 3,
    "levelMax": 9,
    "levels": "Niveles 3 y 9",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Colinas y caminos comerciales",
    "durationHours": 1.5,
    "themes": ["Cuevas", "Investigación", "Combate"],
    "intro": "Mercaderes y viajeros desaparecen en las afueras del pueblo mientras se avistan indicios de una guarida kobold en unas cuevas de la ladera.",
    "location": "Complejo de cuevas",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_temple_of_transformation",
    "title": "Temple of Transformation",
    "collection": "D&D Beyond Drops",
    "levelMin": 3,
    "levelMax": 16,
    "levels": "Niveles 3 y 16",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Afueras de cualquier ciudad",
    "durationHours": 1.5,
    "themes": ["Misterio", "Cultos", "Mazmorreo"],
    "intro": "Luces de colores, magia errática y figuras encapuchadas rodean un templo abandonado a las afueras que los lugareños evitan por superstición.",
    "location": "Templo abandonado",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_crown_of_sisters",
    "title": "Crown of Sisters",
    "collection": "D&D Beyond Drops",
    "levelMin": 4,
    "levelMax": 7,
    "levels": "Niveles 4 y 7",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Aldeas y cementerios",
    "durationHours": 2.0,
    "themes": ["No-muertos", "Misterio", "Dilema moral"],
    "intro": "Dos vecinos han desaparecido en un antiguo cementerio de mausoleos tras la llegada de unos saqueadores que buscaban un legado dividido.",
    "location": "Cementerio de las Hermanas de la Espada",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_into_the_mummys_lair",
    "title": "Into the Mummy’s Lair",
    "collection": "D&D Beyond Drops",
    "levelMin": 4,
    "levelMax": 11,
    "levels": "Niveles 4 y 11",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Adaptable a cualquier región",
    "durationHours": 1.5,
    "themes": ["No-muertos", "Acertijos", "Mazmorreo"],
    "intro": "De un osario antaño sellado han comenzado a surgir muertos vivientes. El grupo debe adentrarse para detener la amenaza desde su origen.",
    "location": "Osario sellado",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_urban_vampire_cadre",
    "title": "Urban Vampire Cadre",
    "collection": "D&D Beyond Drops",
    "levelMin": 4,
    "levelMax": 10,
    "levels": "Niveles 4 y 10",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Bajos fondos urbanos",
    "durationHours": 1.5,
    "themes": ["Urbano", "Vampiros", "Investigación"],
    "intro": "Las desapariciones nocturnas en los barrios bajos se disparan y todas las pistas conducen a un viejo templo profanado.",
    "location": "Templo profanado",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_corrupted_grove",
    "title": "Corrupted Grove",
    "collection": "D&D Beyond Drops",
    "levelMin": 5,
    "levelMax": 19,
    "levels": "Niveles 5 y 19",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Cavernas y bosques",
    "durationHours": 1.5,
    "themes": ["Naturaleza", "Corrupción", "Combate"],
    "intro": "La arboleda subterránea de la druida Minjaspra aparece inquietantemente vacía y su estanque central muestra signos de corrupción mágica.",
    "location": "Arboleda subterránea",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_elemental_incursion",
    "title": "Elemental Incursion",
    "collection": "D&D Beyond Drops",
    "levelMin": 5,
    "levelMax": 12,
    "levels": "Niveles 5 y 12",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Ruinas antiguas",
    "durationHours": 1.5,
    "themes": ["Planar", "Elementales", "Combate"],
    "intro": "Mientras exploráis unas ruinas antiguas, un estallido de luz ígnea rasga la realidad y abre un portal al Plano Elemental del Fuego.",
    "location": "Ruinas con portal ígneo",
    "locationGroup": "Otros mundos / Planos"
  },
  {
    "id": "ddb_drop_demonic_cult_summoning",
    "title": "Demonic Cult Summoning",
    "collection": "D&D Beyond Drops",
    "levelMin": 6,
    "levelMax": 17,
    "levels": "Niveles 6 y 17",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Mansión noble",
    "durationHours": 1.5,
    "themes": ["Cultos", "Demonios", "Investigación"],
    "intro": "Lady Darden sospecha que su marido se ha dejado arrastrar por un culto y que utilizan la bodega de la mansión como base de operaciones.",
    "location": "Bodega de la mansión Darden",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_ooze_there",
    "title": "Ooze There?",
    "collection": "D&D Beyond Drops",
    "levelMin": 6,
    "levelMax": 11,
    "levels": "Niveles 6 y 11",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Plano Para-elemental del Barro",
    "durationHours": 2.0,
    "themes": ["Planar", "Cienos", "Rescate"],
    "intro": "Siguiendo a un capitán pirata no-muerto que secuestró a una delegación real, el grupo salta tras su barco por un portal hacia un pantano extraplanar.",
    "location": "Plano Para-elemental del Barro",
    "locationGroup": "Otros mundos / Planos"
  },
  {
    "id": "ddb_drop_knights_of_the_red_dragon",
    "title": "Knights of the Red Dragon",
    "collection": "D&D Beyond Drops",
    "levelMin": 7,
    "levelMax": 13,
    "levels": "Niveles 7 y 13",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Templo en ruinas",
    "durationHours": 2.0,
    "themes": ["Dragones", "Diplomacia", "Combate"],
    "intro": "La dragona roja Andragha exige tributos a un reino cercano. Haciéndose pasar por emisarios de la corona con oro de tributo, el grupo decide si aplacarla o atacarla.",
    "location": "Templo de Andragha",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_no_bones_about_it",
    "title": "No Bones About It",
    "collection": "D&D Beyond Drops",
    "levelMin": 7,
    "levelMax": 15,
    "levels": "Niveles 7 y 15",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Caverna de los Huesos",
    "durationHours": 1.5,
    "themes": ["Infernales", "Cacería", "Combate"],
    "intro": "La líder de un culto infernal escapó de prisión hacia la infame Caverna de los Huesos. Recompensa por traerla de vuelta, viva o muerta.",
    "location": "Caverna de los Huesos",
    "locationGroup": "Otras regiones de Faerûn"
  },
  {
    "id": "ddb_drop_cold_front",
    "title": "Cold Front",
    "collection": "D&D Beyond Drops",
    "levelMin": 11,
    "levelMax": 18,
    "levels": "Niveles 11 y 18",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Cordillera montañosa",
    "durationHours": 2.0,
    "themes": ["Planar", "Dragones", "Frío"],
    "intro": "En pleno verano, ventiscas antinaturales azotan la región. Su rastro lleva a una caverna helada en la cima de la montaña más alta.",
    "location": "Caverna glacial en la cima",
    "locationGroup": "Otros mundos / Planos"
  },
  {
    "id": "ddb_drop_throne_of_the_sphinx",
    "title": "The Throne of the Sphinx",
    "collection": "D&D Beyond Drops",
    "levelMin": 12,
    "levelMax": 18,
    "levels": "Niveles 12 y 18",
    "status": "available",
    "adventureId": null,
    "image": null,
    "setting": "D&D Genérico / Adaptable a Faerûn",
    "region": "Templo de la esfinge",
    "durationHours": 2.0,
    "themes": ["Acertijos", "Pruebas", "Alta Fantasía"],
    "intro": "Para adelantarse a una liche rival que busca un antiguo artefacto, el grupo debe superar las pruebas y acertijos de la sabia esfinge Petraska.",
    "location": "Guarida de Petraska",
    "locationGroup": "Otros mundos / Planos"
  }
];


const MY_LIBRARY = [
    {
        "id":  "core2024_dnd_players_handbook_779664",
        "title":  "Player\u0027s Handbook (2024)",
        "category":  "Manuales y Reglas",
        "source":  "Manuales 2024",
        "region":  "Reglas Oficiales 5e (2024)",
        "image":  "assets/official/catalog/core-phb-2024.webp",
        "inCatalog":  false
    },
    {
        "id":  "core2024_dnd_dungeon_masters_guide_df5c71",
        "title":  "Dungeon Master\u0027s Guide (2024)",
        "category":  "Manuales y Reglas",
        "source":  "Manuales 2024",
        "region":  "Reglas Oficiales 5e (2024)",
        "image":  "assets/official/catalog/core-dmg-2024.webp",
        "inCatalog":  false
    },
    {
        "id":  "core2024_dnd_monster_manual_a58113",
        "title":  "Monster Manual (2024)",
        "category":  "Manuales y Reglas",
        "source":  "Manuales 2024",
        "region":  "Reglas Oficiales 5e (2024)",
        "image":  "assets/official/catalog/core-mm-2024.webp",
        "inCatalog":  false
    },
    {
        "id":  "ddb_pub_d_d_beyond_basic_rules_4f62d8",
        "title":  "D\u0026D Beyond Basic Rules (2024)",
        "category":  "Manuales y Reglas",
        "source":  "D\u0026D Beyond",
        "region":  "Reglas Básicas",
        "image":  "assets/official/catalog/ddb-basic-rules.jpg",
        "inCatalog":  false
    },
    {
        "id":  "ddb_pub_basic_rules_2014_58910c",
        "title":  "Basic Rules (2014)",
        "category":  "Manuales y Reglas",
        "source":  "D\u0026D Beyond",
        "region":  "Reglas Básicas (Legacy)",
        "image":  "assets/official/catalog/ddb-basic-rules-2014.jpg",
        "inCatalog":  false
    },
    {
        "id":  "book_adventures_in_faerun",
        "title":  "Forgotten Realms: Adventures in Faerûn",
        "category":  "Escenarios y Suplementos",
        "source":  "Foundry Oficial",
        "region":  "Reinos Olvidados (Faerûn)",
        "image":  "assets/official/catalog/adventures-in-faerun-cover.webp",
        "inCatalog":  false
    },
    {
        "id":  "ddb_pub_forgotten_realms_heroes_of_faerun_2d8cc7",
        "title":  "Forgotten Realms: Heroes of Faerûn",
        "category":  "Escenarios y Suplementos",
        "source":  "D\u0026D Beyond",
        "region":  "Reinos Olvidados (Faerûn)",
        "image":  "assets/official/catalog/ddb-heroes-of-faerun.jpg",
        "inCatalog":  false
    },
    {
        "id":  "ddb_pub_baldur_s_gate_gazetteer_baaf1f",
        "title":  "Baldur’s Gate Gazetteer",
        "category":  "Escenarios y Suplementos",
        "source":  "D\u0026D Beyond",
        "region":  "Puerta de Baldur (Costa de la Espada)",
        "image":  "assets/official/catalog/ddb-baldurs-gate-gazetteer.jpg",
        "inCatalog":  false
    },
    {
        "id":  "ddb_pub_the_vecna_dossier_93ff36",
        "title":  "The Vecna Dossier",
        "category":  "Escenarios y Suplementos",
        "source":  "D\u0026D Beyond",
        "region":  "Multiverso D\u0026D",
        "image":  "assets/official/catalog/ddb-vecna-dossier.jpg",
        "inCatalog":  false
    },
    {
        "id":  "ddb_pub_thieves_gallery_08be87",
        "title":  "Thieves’ Gallery",
        "category":  "Escenarios y Suplementos",
        "source":  "D\u0026D Beyond",
        "region":  "Reinos Olvidados (Faerûn)",
        "image":  "assets/official/catalog/ddb-thieves-gallery.jpg",
        "inCatalog":  false
    },
    {
        "id":  "ddb_pub_legendary_magic_items_055da8",
        "title":  "Legendary Magic Items",
        "category":  "Escenarios y Suplementos",
        "source":  "D\u0026D Beyond",
        "region":  "Objetos Mágicos",
        "image":  "assets/official/catalog/ddb-legendary-magic-items.jpg",
        "inCatalog":  false
    },
    {
        "id":  "ddb_pub_monstrous_compendium_vol_1_spelljammer_creatures_cdc050",
        "title":  "Monstrous Compendium Vol. 1: Spelljammer Creatures",
        "category":  "Bestiarios",
        "source":  "D\u0026D Beyond",
        "region":  "Spelljammer / Espacio Salvaje",
        "image":  "assets/official/catalog/ddb-mc-vol1-spelljammer.jpg",
        "inCatalog":  false
    },
    {
        "id":  "ddb_pub_monstrous_compendium_vol_2_dragonlance_creatures_049f06",
        "title":  "Monstrous Compendium Vol. 2: Dragonlance Creatures",
        "category":  "Bestiarios",
        "source":  "D\u0026D Beyond",
        "region":  "Krynn (Dragonlance)",
        "image":  "assets/official/catalog/ddb-mc-vol2-dragonlance.jpg",
        "inCatalog":  false
    },
    {
        "id":  "ddb_pub_borderlands_quest_dagger_danger_4d4374",
        "title":  "Borderlands Quest: Dagger Danger!",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Adaptable a Faerûn (Costa de la Espada / Valles)",
        "image":  "assets/official/catalog/ddb-bq-dagger-danger.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_borderlands_quest_goblin_trouble_c343d0",
        "title":  "Borderlands Quest: Goblin Trouble",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Adaptable a Faerûn (Costa de la Espada / Valles)",
        "image":  "assets/official/catalog/ddb-bq-goblin-trouble.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_intro_to_stormwreck_isle_89e96d",
        "title":  "Intro to Stormwreck Isle (parcial)",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Costa de la Espada",
        "image":  "assets/official/catalog/ddb-stormwreck-isle.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_frozen_sick_273e72",
        "title":  "Frozen Sick",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Adaptable a Faerûn (Valle del Viento Helado / Norte)",
        "image":  "assets/official/catalog/ddb-frozen-sick.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_lost_mine_of_phandelver_6e0f36",
        "title":  "Lost Mine of Phandelver",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Costa de la Espada",
        "image":  "assets/official/catalog/ddb-lost-mine-phandelver.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_spelljammer_academy_df114c",
        "title":  "Spelljammer Academy",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Espacio Salvaje (transición opcional desde costa/puerto de Faerûn)",
        "image":  "assets/official/catalog/ddb-spelljammer-academy.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_storm_king_s_thunder_5295a3",
        "title":  "Storm King\u0027s Thunder",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/ddb-storm-kings-thunder.jpg",
        "inCatalog":  true
    },
    {
        "id":  "pbso_adv_phandelver_and_below_the_shattered_obelisk_8b35d8",
        "title":  "Phandelver and Below: The Shattered Obelisk",
        "category":  "Aventuras y Campañas",
        "source":  "Foundry Oficial",
        "region":  "Costa de la Espada",
        "image":  "assets/official/cover-phandelver.webp",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_forgotten_realms_heroes_of_faerun_2d8cc7",
        "title":  "Forgotten Realms: Heroes of Faerûn",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/ddb-heroes-of-faerun.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_vecna_nest_of_the_eldritch_eye_0faf72",
        "title":  "Vecna: Nest of the Eldritch Eye",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/ddb-vecna-nest.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_prisoner_13_579a83",
        "title":  "Prisoner 13",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Valle del Viento Helado (Icewind Dale)",
        "image":  "assets/official/catalog/ddb-prisoner-13.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_scions_of_elemental_evil_b4fbdc",
        "title":  "Scions of Elemental Evil",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Adaptable a Faerûn (Costa de la Espada / Valle del Dessarin)",
        "image":  "assets/official/catalog/ddb-scions-elemental-evil.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_uni_and_the_hunt_for_the_lost_horn_cf5151",
        "title":  "Uni and the Hunt for the Lost Horn",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Adaptable a Faerûn (Bosques Antiguos / Valles)",
        "image":  "assets/official/catalog/ddb-uni-lost-horn.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_dungeon_masters_world_of_warcraft_play_along_pac_a90cbb",
        "title":  "Dungeon Masters: World of Warcraft Play-Along Pack",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Crossover externo",
        "image":  "assets/official/catalog/ddb-wow-play-along.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_dungeon_masters_deadfall_press_play_along_pack_535780",
        "title":  "Dungeon Masters: Deadfall Press Play-Along Pack",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Externo",
        "image":  "assets/official/catalog/ddb-deadfall-press.png",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_storm_lord_s_wrath_143a36",
        "title":  "Storm Lord’s Wrath",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/ddb-storm-lords-wrath.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_descent_into_the_lost_caverns_of_tsojcanth_32984f",
        "title":  "Descent into the Lost Caverns of Tsojcanth",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Adaptable a Faerûn (Espina del Mundo / Montañas del Norte)",
        "image":  "assets/official/catalog/ddb-tsojcanth.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_vecna_eve_of_ruin_d1d695",
        "title":  "Vecna: Eve of Ruin",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/ddb-vecna-eve-of-ruin.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_giants_of_the_star_forge_cfd7e9",
        "title":  "Giants of the Star Forge",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Adaptable a Faerûn (Montañas del Norte / Espina del Mundo)",
        "image":  "assets/official/catalog/ddb-giants-star-forge.jpg",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_robber_baron_a2797e",
        "title":  "Robber Baron",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/robber-baron.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_curse_on_humble_hill_18552b",
        "title":  "The Curse on Humble Hill",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-curse-on-humble-hill.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_lost_library_of_lethchauntos_b7e8c9",
        "title":  "The Lost Library of Lethchauntos",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-lost-library-lethchauntos.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_siege_of_shalespire_priory_23531a",
        "title":  "The Siege of Shalespire Priory",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-siege-of-shalespire-priory.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_weeping_goddess_b7557c",
        "title":  "The Weeping Goddess",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-weeping-goddess.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_calim_crossing_0d89a2",
        "title":  "Calim Crossing",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Calimshan",
        "image":  "assets/official/catalog/calim-crossing.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_fury_grove_8b8e4e",
        "title":  "Fury Grove",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/fury-grove.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_cost_of_warmth_831673",
        "title":  "The Cost of Warmth",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Valle del Viento Helado (Icewind Dale)",
        "image":  "assets/official/catalog/adventures-in-faerun-cover.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_rushdown_well_df8e97",
        "title":  "The Rushdown Well",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Islas Moonshae (Moonshae Isles)",
        "image":  "assets/official/catalog/the-rushdown-well.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_tenebrous_stone_6ceb6e",
        "title":  "The Tenebrous Stone",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-tenebrous-stone.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_tomb_of_damara_868fc7",
        "title":  "The Tomb of Damara",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Los Valles (Dalelands)",
        "image":  "assets/official/catalog/the-tomb-of-damara.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_tide_of_teeth_231e92",
        "title":  "Tide of Teeth",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Puerta de Baldur (Baldur\u0027s Gate)",
        "image":  "assets/official/catalog/tide-of-teeth.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_blood_night_1fff5b",
        "title":  "Blood Night",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Puerta de Baldur (Baldur\u0027s Gate)",
        "image":  "assets/official/catalog/blood-night.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_disinterred_danger_0c777a",
        "title":  "Disinterred Danger",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/disinterred-danger.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_gods_long_forgotten_bfeed4",
        "title":  "Gods Long Forgotten",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Calimshan",
        "image":  "assets/official/catalog/gods-long-forgotten.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_message_in_a_bottle_6ef4ca",
        "title":  "Message in a Bottle",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Islas Moonshae (Moonshae Isles)",
        "image":  "assets/official/catalog/message-in-a-bottle.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_retaking_the_terror_76c327",
        "title":  "Retaking the Terror",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Valle del Viento Helado (Icewind Dale)",
        "image":  "assets/official/catalog/retaking-the-terror.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_drowning_forest_14c7c1",
        "title":  "The Drowning Forest",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-drowning-forest.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_lost_dawn_443b52",
        "title":  "The Lost Dawn",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-lost-dawn.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_wolves_of_amphail_1dc590",
        "title":  "Wolves of Amphail",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/wolves-of-amphail.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_restoring_freedale_f3ce58",
        "title":  "Restoring Freedale",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Los Valles (Dalelands)",
        "image":  "assets/official/catalog/restoring-freedale.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_tears_fall_718f8f",
        "title":  "Tears Fall",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/tears-fall.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_dallabad_curse_756660",
        "title":  "The Dallabad Curse",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Calimshan",
        "image":  "assets/official/catalog/the-dallabad-curse.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_eyes_of_at_ar_0dbf50",
        "title":  "The Eyes of At\u0027ar",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-eyes-of-atar.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_dougan_s_hell_c097cc",
        "title":  "Dougan\u0027s Hell",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Valle del Viento Helado (Icewind Dale)",
        "image":  "assets/official/catalog/dougans-hell.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_shadow_of_the_watch_110a99",
        "title":  "Shadow of the Watch",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/shadow-of-the-watch.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_well_of_lies_092012",
        "title":  "Well of Lies",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/well-of-lies.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_wreck_of_the_silverhand_77d4e8",
        "title":  "Wreck of the Silverhand",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Islas Moonshae (Moonshae Isles)",
        "image":  "assets/official/catalog/wreck-of-the-silverhand.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_a_restless_eternity_0b3021",
        "title":  "A Restless Eternity",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/a-restless-eternity.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_broken_mirrors_22bf8b",
        "title":  "Broken Mirrors",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/broken-mirrors.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_clockwork_memories_9dd436",
        "title":  "Clockwork Memories",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Puerta de Baldur (Baldur\u0027s Gate)",
        "image":  "assets/official/catalog/clockwork-memories.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_dread_march_of_the_bone_titan_be0ddb",
        "title":  "Dread March of the Bone Titan",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/dread-march-of-the-bone-titan.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_in_for_a_penny_93f7a9",
        "title":  "In for a Penny",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/in-for-a-penny.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_safe_house_standoff_30675e",
        "title":  "Safe House Standoff",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/safe-house-standoff.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_summerlight_ceremony_2bfc82",
        "title":  "The Summerlight Ceremony",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/summerlight-ceremony.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_temple_of_transmutation_2e82e8",
        "title":  "The Temple of Transmutation",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Los Valles (Dalelands)",
        "image":  "assets/official/catalog/the-temple-of-transmutation.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_hell_ship_4adf9c",
        "title":  "Hell Ship",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/hell-ship.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_moving_mountains_410b66",
        "title":  "Moving Mountains",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/moving-mountains.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_calimemnon_conspiracy_1ff665",
        "title":  "The Calimemnon Conspiracy",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Calimshan",
        "image":  "assets/official/catalog/the-calimemnon-conspiracy.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_treaty_of_ostoria_0b83fc",
        "title":  "The Treaty of Ostoria",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Islas Moonshae (Moonshae Isles)",
        "image":  "assets/official/catalog/adventures-in-faerun-cover.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_vault_of_velsharoon_3dd4a6",
        "title":  "The Vault of Velsharoon",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-vault-of-velsharoon.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_dragon_orb_2a609d",
        "title":  "Dragon Orb",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/dragon-orb.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_echoes_of_the_shaking_plague_002b0b",
        "title":  "Echoes of the Shaking Plague",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/echoes-of-the-shaking-plague.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_shadow_parliament_70bac4",
        "title":  "The Shadow Parliament",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Puerta de Baldur (Baldur\u0027s Gate)",
        "image":  "assets/official/catalog/the-shadow-parliament.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_what_wakes_below_7b0be2",
        "title":  "What Wakes Below",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Valle del Viento Helado (Icewind Dale)",
        "image":  "assets/official/catalog/what-wakes-below.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_silk_and_suffering_fa19f7",
        "title":  "Silk and Suffering",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/silk-and-suffering.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_ashen_faithful_010370",
        "title":  "The Ashen Faithful",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-ashen-faithful.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_flying_fortress_86c9d6",
        "title":  "The Flying Fortress",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-flying-fortress.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_foehammer_horn_3272c4",
        "title":  "The Foehammer Horn",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-foehammer-horn.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_blight_on_soubar_7692b9",
        "title":  "The Blight on Soubar",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/the-blight-on-soubar.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_the_mystery_of_myth_rodarnum_709441",
        "title":  "The Mystery of Myth Rodarnum",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/adventures-in-faerun-cover.webp",
        "inCatalog":  true
    },
    {
        "id":  "af_adv_heart_of_fire_ee2cbd",
        "title":  "Heart of Fire",
        "category":  "Aventuras y Campañas",
        "source":  "Adventures in Faerûn",
        "region":  "Faerûn (Otras regiones)",
        "image":  "assets/official/catalog/heart-of-fire.webp",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_infernal_machine_rebuild_64e75e",
        "title":  "Infernal Machine Rebuild",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Adaptable a Faerûn (Bosque Alto / Costa de la Espada)",
        "image":  "assets/official/catalog/ddb-infernal-machine-rebuild.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_heroes_feast_saving_the_children_s_menu_3cfa87",
        "title":  "Heroes’ Feast: Saving the Children’s Menu",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Costa de la Espada",
        "image":  "assets/official/catalog/ddb-heroes-feast.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_sleeping_dragon_s_wake_8f1b72",
        "title":  "Sleeping Dragon’s Wake",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Costa de la Espada",
        "image":  "assets/official/catalog/ddb-sleeping-dragons-wake.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_pub_divine_contention_992606",
        "title":  "Divine Contention",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond",
        "region":  "Costa de la Espada",
        "image":  "assets/official/catalog/ddb-divine-contention.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_quickplay_heroes_of_baldurs_gate_gem_mine",
        "title":  "Heroes of Baldur's Gate — Gem Mine",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond (Quick Play)",
        "region":  "Icewind Dale",
        "image":  "assets/official/catalog/ddb-frozen-sick.jpg",
        "inCatalog":  true
    },
    {
        "id":  "ddb_quickplay_dice_hard",
        "title":  "Dice Hard",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond (Quick Play)",
        "region":  "Polo Norte (Especial Festivo)",
        "image":  "assets/official/catalog/ddb-deadfall-press.png",
        "inCatalog":  true
    },
    {
        "id":  "ddb_quickplay_goblin_birthday_party",
        "title":  "Goblin Birthday Party",
        "category":  "Aventuras y Campañas",
        "source":  "D\u0026D Beyond (Quick Play)",
        "region":  "Costa de la Espada / Borderlands",
        "image":  "assets/official/catalog/ddb-bq-goblin-trouble.jpg",
        "inCatalog":  true
    }
];

const FACTIONS_RENOWN = [
  {
    id: "fac_phandalin",
    name: "Phandalin",
    kind: "Comunidad",
    region: "Costa de la Espada",
    renownParty: 5,
    renownKrolin: 5,
    rank: "Héroes locales",
    attitude: "Aliada",
    summary: "Pueblo minero fronterizo donde Krolin y la Compañía de Faerûn se han ganado el respeto y gratitud de sus vecinos y comerciantes.",
    unlockedPerks: [
      "Trato amistoso por defecto entre vecinos y comerciantes (3+).",
      "Refugio y hospitalidad en la Posada Stonehill y casas amigas (3+).",
      "Facilidades comerciales y apoyo para la reforma de la Mansión Tresendar (3+)."
    ],
    history: [
      { date: "7–19 de Ches, 1492 DR", delta: "+5", note: "Rescate de Sildar Hallwinter, Gundren y Nundro Rockseeker; liberación de Tresendar y derrota de Nezznar la Araña Negra." }
    ]
  },
  {
    id: "fac_alianza_de_los_lores",
    name: "Alianza de los Lores",
    kind: "Facción",
    region: "Costa de la Espada y el Norte",
    renownParty: 5,
    renownKrolin: 5,
    rank: "Aliados de confianza (3+)",
    attitude: "Aliada",
    summary: "Coalición de ciudades-estado y señores del Norte que vela por la estabilidad de la Costa de la Espada. Reconocimiento inicial obtenido vía Sildar Hallwinter y consolidado ante el Capitán Merrick Thorne en Neverwinter.",
    unlockedPerks: [
      "Trato amistoso, refugio de emergencia y apoyo básico de la Alianza (DMG 2024, 3+).",
      "Nobles de Amphail, Daggerford y Yartar amistosos por defecto (Heroes of Faerûn, 3+).",
      "Acceso a encargos de confianza en Neverwinter y salvoconducto en el Distrito del Muelle."
    ],
    history: [
      { date: "8–20 de Ches, 1492 DR", delta: "+2", note: "Captura de Iarno Albrek, estabilización de Phandalin y recomendación de Sildar Hallwinter." },
      { date: "22 de Ches, 1492 DR", delta: "+2", note: "Encargo del Distrito del Muelle de Neverwinter para el Capitán Merrick Thorne: captura de Bren, rendición incruenta de Vesper, carga intacta y libros de ruta sobre Malrik Vane." },
      { date: "23 de Ches, 1492 DR", delta: "+1", note: "Desmantelamiento de la célula de Vecna bajo Neverwinter y entrega con vida de Zalryr y sus notas al Capitán Merrick Thorne." }
    ]
  }
];

window.CAMPAIGN_DATA = {
  CAMPAIGN_META,
  CHARACTERS,
  FACTIONS_RENOWN,
  QUESTS,
  RUMORS,
  ADVENTURES,
  TIMELINE,
  LOCATIONS,
  LOOT_AND_CLUES,
  ADVENTURE_CATALOG,
  MY_LIBRARY
};

export const menuData = {
  es: {
    nav: {
      specials: "Especiales del Día",
      menu: "Menú Digital",
      kids: "Menú Infantil",
      hours: "Horarios",
      printed: "Carta Física",
      location: "Ubicación"
    },
    hero: {
      tag: "Tradición y Sabor Auténtico de Tierra Caliente",
      title: "Delicias Luvianos",
      subtitle: "Auténtica comida tradicional mexicana en Austin, Texas. Famosos por nuestras tortillas hechas a mano al momento, porciones generosas y exquisito mole de la casa.",
      address: "589 E Rundberg Ln, Austin, TX 78753",
      phone: "(512) 550-5835",
      callUs: "Llamar Ahora",
      whatsappUs: "Ordenar por WhatsApp",
      viewMenu: "Explorar Menú",
      viewTodaySpecial: "Ver Especial de Hoy",
      seeGallery: "Galería de Platillos",
      musicNotice: "Música ambiental tradicional disponible",
    },
    dailySpecials: {
      heading: "Especiales del Día",
      subtitle: "Guisos de olla, caldos recién hechos y tradiciones de Guerrero que cambian cada día de la semana.",
      todayBadge: "Hoy en Cocina",
      tomorrowBadge: "Especiales de Mañana Martes",
      mondayNotice: "Los lunes descansamos. Aquí puedes ver lo que cocinamos mañana martes desde las 8:00 AM o explorar toda la semana.",
      viewFullWeek: "Ver calendario semanal",
      viewSingleDay: "Ver por día",
      orderCta: "Apartar o pedir por teléfono",
      tortillaNote: "Servidos bien calientes con tortillas recién hechas a mano",
      days: [
        {
          dayIndex: 2,
          shortName: "Mar",
          name: "Martes",
          hours: "8:00 AM – 11:30 PM",
          headline: "Caldo reconfortante y sazón de Tierra Caliente",
          dishes: [
            {
              id: "esp-martes-caldo-pollo",
              name: "Caldo de Pollo de Rancho",
              badge: "Especial del Martes",
              image: "/dishes/caldo de pollo.png",
              description: "Caldo casero bien calientito con piezas de pollo, elote, calabacitas, ejotes y arroz, acompañado de tortillas hechas a mano.",
              highlights: ["Recién hecho", "Con verduras frescas", "Tortillas a mano"]
            },
            {
              id: "esp-martes-costillas-ciruelas",
              name: "Costillas en Salsa Verde con Ciruelas",
              badge: "Receta de Luvianos",
              image: "/dishes/Carne de puerco con Ciruelas.png",
              description: "Joya regional guerrerense: suaves costillas de puerco guisadas en salsa verde de tomatillo con ciruelas criollas del monte, arroz y frijoles.",
              highlights: ["Sabor de Tierra Caliente", "Arroz y frijoles", "Tortillas a mano"]
            }
          ]
        },
        {
          dayIndex: 3,
          shortName: "Mié",
          name: "Miércoles",
          hours: "8:00 AM – 11:30 PM",
          headline: "Clásicos guerrerenses recién salidos del comal",
          dishes: [
            {
              id: "esp-miercoles-aporreado",
              name: "Aporreado Estilo Tierra Caliente",
              badge: "Tradición Guerrerense",
              image: "/dishes/aporreado.png",
              description: "Auténtico aporreado de cecina seca deshebrada con huevo, guisado en salsa ranchera tatemada de jitomate y chile, con arroz y frijoles con queso.",
              highlights: ["Cecina tradicional", "Frijoles con queso", "Tortillas a mano"]
            },
            {
              id: "esp-miercoles-pollo-tomatillo",
              name: "Pollo en Salsa de Tomatillo",
              badge: "Especial del Miércoles",
              image: "/dishes/pollo en salsa tomillo.png",
              description: "Tiernas piezas de pollo cocinadas a fuego lento en salsa verde asada de tomatillo, acompañadas de arroz mexicano y frijoles refritos.",
              highlights: ["Salsa verde tatemada", "Arroz y frijoles", "Tortillas a mano"]
            }
          ]
        },
        {
          dayIndex: 4,
          shortName: "Jue",
          name: "Jueves",
          hours: "8:00 AM – 11:30 PM",
          headline: "Tradicional Jueves Pozolero estilo Guerrero",
          dishes: [
            {
              id: "esp-jueves-pozole",
              name: "Pozole Rojo Tradicional",
              badge: "Jueves Pozolero",
              featured: true,
              image: "/dishes/pozole.png?v=2",
              description: "El ritual de cada jueves: maíz cacahuazintle reventado y carne suave de puerco en caldillo rojo profundo, servido con lechuga, rábanos, cebolla, orégano, limón, tostadas y taquitos dorados.",
              highlights: ["Guarnición completa", "Con tostadas y taquitos", "Receta guerrerense"]
            }
          ]
        },
        {
          dayIndex: 5,
          shortName: "Vie",
          name: "Viernes",
          hours: "7:00 AM – 12:00 AM",
          headline: "Sazón casero de olla para abrir el fin de semana",
          dishes: [
            {
              id: "esp-viernes-caldo-res",
              name: "Caldo de Res y Albóndigas",
              badge: "Especial del Viernes",
              image: "/dishes/caldo de res con albondigas.png",
              description: "Sustancioso caldo casero con carne de res y albóndigas sazonadas con yerbabuena, elote dulce, calabacita, zanahoria y repollo.",
              highlights: ["Res + Albóndigas", "Verduras de temporada", "Tortillas a mano"]
            },
            {
              id: "esp-viernes-verdolagas",
              name: "Costillas en Salsa con Verdolagas",
              badge: "Guiso de Campo",
              image: "/dishes/Costillas de puerco con Verdolagas.png?v=2",
              description: "Costillitas de cerdo suaves bañadas en salsa casera con verdolagas frescas, acompañadas de arroz mexicano y frijoles con queso fresco.",
              highlights: ["Verdolagas frescas", "Arroz y frijoles", "Tortillas a mano"]
            }
          ]
        },
        {
          dayIndex: 6,
          shortName: "Sáb",
          name: "Sábado",
          hours: "7:00 AM – 12:00 AM",
          headline: "Doble mole artesanal y menudo caliente desde temprano",
          dishes: [
            {
              id: "esp-sabado-mole-rojo",
              name: "Mole Rojo Artesanal",
              badge: "Receta de la Casa",
              image: "/dishes/Mole.png",
              description: "Nuestro emblemático mole rojo estilo Luvianos de chiles secos y especias tostadas sobre pollo tierno, arroz mexicano y tortillas recién hechas.",
              highlights: ["Sello de la casa", "Arroz mexicano", "Tortillas a mano"]
            },
            {
              id: "esp-sabado-mole-verde",
              name: "Mole Verde de Pepita",
              badge: "Especial Sabatino",
              image: "/dishes/mole-verde.png",
              description: "Espeso y aromático mole verde guerrerense preparado con semilla de calabaza, tomatillo y hierbas frescas sobre piezas de pollo con arroz.",
              highlights: ["Pepita molida", "Receta tradicional", "Tortillas a mano"]
            },
            {
              id: "esp-sabado-menudo",
              name: "Menudo Rojo Tradicional",
              badge: "Fin de Semana",
              image: "/dishes/menudo.png?v=2",
              description: "Menudo rojo bien caliente desde las 7:00 AM en caldillo tradicional, acompañado de cebolla picada, cilantro fresco, chile verde, limones y tortillas hechas a mano.",
              highlights: ["Desde las 7:00 AM", "Calientito", "Tortillas a mano"]
            }
          ]
        },
        {
          dayIndex: 0,
          shortName: "Dom",
          name: "Domingo",
          hours: "6:00 AM – 12:00 AM",
          headline: "Domingo familiar de Chivo, Quesabirrias y Menudo desde las 6:00 AM",
          dishes: [
            {
              id: "esp-domingo-chivo",
              name: "Barbacoa de Chivo (Servido y por Libras)",
              badge: "Rey del Domingo",
              image: "/dishes/BARBACOA DE CHIVO.png",
              description: "Jugoso chivo cocinado lentamente con chiles secos y hojas de aguacate. Pídelo en plato servido con consomé caliente o por libras para llevar en familia.",
              highlights: ["Plato Servido", "Venta por Libras", "Incluye Consomé"]
            },
            {
              id: "esp-domingo-quesabirrias",
              name: "Quesabirrias de Chivo con Consomé",
              badge: "Favorito Dominical",
              image: "/dishes/quesabirrias.png",
              description: "Tortillas doradas al comal en adobo rojo rellenas de abundante chivo deshebrado y queso Oaxaca fundido, con su vaso de consomé para chopear.",
              highlights: ["Queso fundido", "Con consomé caliente", "Crujientes al comal"]
            },
            {
              id: "esp-domingo-menudo",
              name: "Menudo Dominical",
              badge: "Desde las 6:00 AM",
              image: "/dishes/menudo.png?v=2",
              description: "El clásico menudo rojo de domingo preparado a fuego lento toda la noche, acompañado de tortillas recién palmeadas, limón, cebolla y orégano.",
              highlights: ["Abierto 6:00 AM", "Para comer o llevar", "Tortillas a mano"]
            }
          ]
        }
      ]
    },
    kidsMenu: {
      heading: "Menú Infantil",
      subtitle: "Porciones pensadas para los más pequeños de la familia, preparadas al momento, 100% sin picante y servidas en nuestra vajilla tradicional.",
      noSpicePromise: "100% Sin Picante • Salsas siempre por separado",
      swapNote: "¿Tu peque prefiere arroz en lugar de papas o su Hot Dog simple sin mayonesa? Solo díselo a nuestro equipo al ordenar.",
      allergenAction: "Consultar guía de alérgenos",
      items: [
        {
          id: "kids-mini-tacos",
          name: "Mini Tacos con Arroz",
          subtitle: "Suaves y recién hechos",
          image: "/dishes/kids-mini-tacos.png",
          description: "Dos mini taquitos de carne asada finamente picada en tortilla de maíz suave, acompañados de arroz mexicano casero con verduritas.",
          includes: ["2 Mini Tacos de Carne", "Arroz Mexicano", "Tortilla Suave de Maíz"],
          dietaryNote: "Tortilla 100% maíz • Sin picante"
        },
        {
          id: "kids-chicken-nuggets",
          name: "Chicken Nuggets con Papas",
          subtitle: "Doraditos y crujientes",
          image: "/dishes/kids-chicken-nuggets.png",
          description: "Seis nuggets de pollo doraditos al instante, servidos con una porción generosa de papas a la francesa sazonadas y catsup aparte.",
          includes: ["6 Nuggets de Pollo", "Papas a la Francesa", "Catsup por Separado"],
          dietaryNote: "Contiene trigo • Sin picante"
        },
        {
          id: "kids-hot-dog",
          name: "Hot Dog Clásico con Papas",
          subtitle: "Pan suavecito al comal",
          image: "/dishes/kids-hot-dog.png",
          description: "Salchicha clásica en pan suave ligeramente tostado, acompañado de papas a la francesa doraditas y su vasito de catsup aparte.",
          includes: ["Hot Dog en Pan Suave", "Papas a la Francesa", "Catsup por Separado"],
          dietaryNote: "Contiene trigo (pídelo con o sin mayonesa)"
        },
        {
          id: "kids-hamburguesa",
          name: "Hamburguesa con Queso y Papas",
          subtitle: "Jugosa y recién hecha",
          image: "/dishes/hamburguesa.png",
          description: "Carne a la plancha con queso amarillo derretido en pan brioche suave y doradito, servida con papas a la francesa sazonadas y catsup aparte.",
          includes: ["Hamburguesa con Queso", "Papas a la Francesa", "Catsup por Separado"],
          dietaryNote: "Contiene trigo y lácteos • Sin picante"
        }
      ]
    },
    hours: {
      title: "Horario de Atención",
      subtitle: "Ven a disfrutar con tu familia o pide para llevar",
      days: [
        { day: "Lunes", time: "Cerrado", closed: true },
        { day: "Martes - Jueves", time: "8:00 AM - 11:00 PM / 11:30 PM", closed: false },
        { day: "Viernes - Sábado", time: "7:00 AM - 12:00 AM", closed: false },
        { day: "Domingo", time: "6:00 AM - 12:00 AM", closed: false },
      ],
      noticeDeliveryTitle: "Ordena para Llevar (WhatsApp o Teléfono)",
      noticeDeliveryText: "Pide directo para llevar por WhatsApp o llámanos al (512) 550-5835 y recoge tu orden recién hecha en 589 E Rundberg Ln.",
      features: [
        "Tortillas 100% hechas a mano",
        "Asientos al aire libre cubiertos",
        "Porciones abundantes y generosas",
        "Ambiente 100% familiar y casual"
      ]
    },
    meatsBanner: {
      title: "Carnes al Gusto para tus Antojitos",
      subtitle: "Elige cualquiera de nuestras carnes para tus tacos, pambazos, tortas, gorditas, sopes, huaraches, burritos, quesadillas y gringas:",
      list: [
        "Adobada",
        "Cecina",
        "Bistec",
        "Chorizo",
        "Pastor",
        "Fajita de Res",
        "Fajita de Pollo",
        "Tripa",
        "Carnitas",
        "Campechano",
        "Barbacoa",
        "Chicharrón",
        "Tinga Roja",
        "Tinga Verde"
      ]
    },
    categories: [
      { id: "all", name: "Todos los Platillos" },
      { id: "especialidades", name: "Guisos & Especialidades" },
      { id: "antojitos", name: "Antojitos Mexicanos" },
      { id: "mariscos", name: "Mariscos & Caldos" },
      { id: "sopas", name: "Caldos Tradicionales" },
      { id: "ninos", name: "Menú Infantil" },
    ],
    items: [
      {
        id: "mole",
        name: "Pollo en Mole Rojo Tradicional",
        category: "especialidades",
        image: "/dishes/Mole.png",
        description: "Nuestra receta estrella artesanal de mole estilo Luvianos con tierna pieza de pollo, arroz mexicano, frijoles y tortillas recién hechas.",
        tags: ["Especial Sábado", "Especialidad de la Casa"]
      },
      {
        id: "mole-verde",
        name: "Pollo en Mole Verde de Pepita",
        category: "especialidades",
        image: "/dishes/mole-verde.png",
        description: "Auténtico mole verde guerrerense espeso de semilla de calabaza, tomatillo y hierbas frescas con piezas de pollo, arroz y tortillas a mano.",
        tags: ["Especial Sábado", "Tradición"]
      },
      {
        id: "barbacoa-chivo",
        name: "Barbacoa de Chivo (Servido y por Libras)",
        category: "especialidades",
        image: "/dishes/BARBACOA DE CHIVO.png",
        description: "Jugosa barbacoa de chivo cocinada lentamente con hierbas de olor y chiles secos, servida con consomé o por libras para llevar en domingo.",
        tags: ["Especial Domingo", "Tradicional"]
      },
      {
        id: "quesabirrias",
        name: "Quesabirrias de Chivo con Consomé",
        category: "especialidades",
        image: "/dishes/quesabirrias.png",
        description: "Tortillas doradas en adobo al comal rellenas de barbacoa de chivo y queso Oaxaca derretido, servidas con consomé caliente, cebolla y cilantro.",
        tags: ["Especial Domingo", "Con Consomé"]
      },
      {
        id: "aporreado",
        name: "Aporreado Estilo Tierra Caliente",
        category: "especialidades",
        image: "/dishes/aporreado.png",
        description: "Clásico de Guerrero con cecina seca deshebrada y huevo guisados en salsa ranchera tatemada, acompañado de arroz y frijoles con queso fresco.",
        tags: ["Especial Miércoles", "Guerrerense"]
      },
      {
        id: "costillas-verdolagas",
        name: "Costillas de Puerco con Verdolagas",
        category: "especialidades",
        image: "/dishes/Costillas de puerco con Verdolagas.png?v=2",
        description: "Suaves costillitas de cerdo bañadas en salsa casera con verdolagas frescas, arroz y frijoles. El auténtico sabor de campo.",
        tags: ["Especial Viernes", "Casero"]
      },
      {
        id: "carne-ciruelas",
        name: "Costillas en Salsa Verde con Ciruelas",
        category: "especialidades",
        image: "/dishes/Carne de puerco con Ciruelas.png",
        description: "Platillo típico de Tierra Caliente: costillas de puerco en salsa verde tatemada con ciruelas criollas del monte, arroz y frijoles.",
        tags: ["Especial Martes", "Exclusivo Luvianos"]
      },
      {
        id: "espinazo-puerco",
        name: "Espinazo de Puerco",
        category: "especialidades",
        image: "/dishes/Espinazo de puerco.png",
        description: "Rico y sustancioso guisado tradicional de espinazo con chile y especias, acompañado de arroz y frijoles.",
        tags: ["Auténtico"]
      },
      {
        id: "pollo-tomatillo",
        name: "Pollo en Salsa de Tomatillo",
        category: "especialidades",
        image: "/dishes/pollo en salsa tomillo.png",
        description: "Piezas de pollo sazonadas a fuego lento en exquisita salsa verde asada de tomatillo, acompañadas de arroz y frijoles con queso.",
        tags: ["Especial Miércoles", "Casero"]
      },
      {
        id: "milanesa-pollo",
        name: "Milanesa de Pollo Empanizada",
        category: "especialidades",
        image: "/dishes/milanesa de pollo.png",
        description: "Pechuga de pollo empanizada dorada y crujiente, servida con arroz, frijoles, ensalada fresca y tortillas a mano.",
        tags: ["Favorito"]
      },
      {
        id: "pozole",
        name: "Pozole Rojo Estilo Guerrero",
        category: "sopas",
        image: "/dishes/pozole.png?v=2",
        description: "Tradicional pozole rojo de los jueves con maíz cacahuazintle y carne de puerco, servido con lechuga, rábanos, cebolla, limón, tostadas y taquitos.",
        tags: ["Especial Jueves", "Jueves Pozolero"]
      },
      {
        id: "menudo",
        name: "Menudo Rojo Tradicional",
        category: "sopas",
        image: "/dishes/menudo.png?v=2",
        description: "Reconfortante menudo rojo de sábado y domingo acompañado de cebolla picada, cilantro fresco, chile verde, limones y tortillas recién hechas a mano.",
        tags: ["Sábado y Domingo", "Fin de Semana"]
      },
      {
        id: "caldo-res-albondigas",
        name: "Caldo de Res con Albóndigas",
        category: "sopas",
        image: "/dishes/caldo de res con albondigas.png",
        description: "Suculento caldo con verduras frescas de temporada, carne de res y sabrosas albóndigas caseras sazonadas con yerbabuena.",
        tags: ["Especial Viernes", "Casero"]
      },
      {
        id: "caldo-pollo",
        name: "Caldo de Pollo de Rancho",
        category: "sopas",
        image: "/dishes/caldo de pollo.png",
        description: "Caldo nutritivo y calientito con verduras frescas, arroz y piezas de pollo sazonadas al estilo tradicional.",
        tags: ["Especial Martes", "Nutritivo"]
      },
      {
        id: "albondigas",
        name: "Albóndigas en Caldillo",
        category: "sopas",
        image: "/dishes/ALBONDIGA.png",
        description: "Esferas de carne molida sazonada con yerbabuena en un caldillo suave de jitomate con verduras.",
        tags: ["Tradición"]
      },
      {
        id: "tacos",
        name: "Tacos con Tortilla a Mano",
        category: "antojitos",
        image: "/dishes/TACOS.png",
        description: "Servidos en generosa tortilla de maíz recién hecha a mano, rellenos con la carne de tu elección, cebolla picada, cilantro fresco y limones.",
        tags: ["Más Vendido", "Carne a Elección"]
      },
      {
        id: "burrito",
        name: "Burrito Gigante",
        category: "antojitos",
        image: "/dishes/burrito.png",
        description: "Gran tortilla de harina calientita rellena con la carne de tu elección, frijoles, arroz, lechuga fresca, queso y crema.",
        tags: ["Generoso", "Carne a Elección"]
      },
      {
        id: "huarache",
        name: "Huarache Preparado",
        category: "antojitos",
        image: "/dishes/Huarache.png",
        description: "Base alargada de masa de maíz hecha a mano con frijoles, servida con la carne de tu elección, lechuga fresca, queso fresco y crema.",
        tags: ["Tradicional", "Carne a Elección"]
      },
      {
        id: "sopes",
        name: "Sopes Caseros",
        category: "antojitos",
        image: "/dishes/sopes.png",
        description: "Sopes de masa gruesa hechos a mano con frijoles refritos, la carne de tu elección, lechuga rallada, queso fresco y crema.",
        tags: ["Hechos a Mano", "Carne a Elección"]
      },
      {
        id: "gordita",
        name: "Gorditas Rellenas",
        category: "antojitos",
        image: "/dishes/gordita.png",
        description: "Gorditas de maíz recién hechas a mano rellenas con la carne de tu elección, frijoles, lechuga, queso y crema.",
        tags: ["A Mano", "Carne a Elección"]
      },
      {
        id: "gringa",
        name: "Gringa Preparada",
        category: "antojitos",
        image: "/dishes/gringa.png",
        description: "Tortilla de harina doradita al comal con abundante queso fundido y la carne de tu elección (pastor, bistec, fajita, adobada y más).",
        tags: ["Queso Fundido", "Carne a Elección"]
      },
      {
        id: "pambazo",
        name: "Pambazo Tradicional",
        category: "antojitos",
        image: "/dishes/pambazo.png",
        description: "Pan bañado en salsa de chile guajillo y doradito al comal, relleno con la carne de tu elección (o tradicional de papas con chorizo), lechuga, queso y crema.",
        tags: ["Carne a Elección", "Especial"]
      },
      {
        id: "torta",
        name: "Torta Mexicana",
        category: "antojitos",
        image: "/dishes/torta.png",
        description: "Pan telera calientito con frijoles y mayonesa, preparado con la carne de tu elección, aguacate, jitomate, lechuga y jalapeños.",
        tags: ["Clásico", "Carne a Elección"]
      },
      {
        id: "tostada",
        name: "Tostadas Preparadas",
        category: "antojitos",
        image: "/dishes/tostada.png",
        description: "Crujiente tortilla dorada con frijoles, la carne de tu elección, abundante lechuga fresca, jitomate, aguacate, queso y crema.",
        tags: ["Crujiente", "Carne a Elección"]
      },
      {
        id: "enchiladas-verdes",
        name: "Enchiladas Verdes",
        category: "antojitos",
        image: "/dishes/enchiladas verdes.png",
        description: "Tortillas bañadas en salsa verde de tomatillo tatemada, rellenas de pollo o la carne de tu elección, con lechuga, queso fresco y crema.",
        tags: ["Recomendado", "Carne a Elección"]
      },
      {
        id: "enchiladas-rojas",
        name: "Enchiladas Rojas",
        category: "antojitos",
        image: "/dishes/enchiladas-rojas.png",
        description: "Tradicionales enchiladas bañadas en adobo rojo casero de chiles secos, rellenas con la carne de tu elección, lechuga, queso y crema.",
        tags: ["Sabor de Casa", "Carne a Elección"]
      },
      {
        id: "flautas",
        name: "Flautas Crujientes",
        category: "antojitos",
        image: "/dishes/flautas.png",
        description: "Tacos dorados bien crujientes rellenos de pollo o carne a elegir, servidos con lechuga fresca, crema, queso y aguacate.",
        tags: ["Crujientes"]
      },
      {
        id: "quesadilla-especial",
        name: "Quesadilla Especial",
        category: "antojitos",
        image: "/dishes/quesadilla espacial.png",
        description: "Tortilla grande de maíz recién hecha a mano al comal con queso fundido y la carne de tu elección.",
        tags: ["Hecha a Mano", "Carne a Elección"]
      },
      {
        id: "quesadillas-doradas",
        name: "Quesadillas Doradas",
        category: "antojitos",
        image: "/dishes/quesadillas doradas.png",
        description: "Quesadillas de masa de maíz fritas y crujientes rellenas de queso con la carne de tu elección, servidas con lechuga, crema y queso.",
        tags: ["Crujientes", "Carne a Elección"]
      },
      {
        id: "aguachiles",
        name: "Aguachiles Frescos",
        category: "mariscos",
        image: "/dishes/Aguachiles.png",
        description: "Camarones frescos curtidos en jugo de limón recién exprimido con serrano y pepino, cebolla morada y aguacate.",
        tags: ["Fresco", "Picosito"]
      },
      {
        id: "camarones-diabla",
        name: "Camarones a la Diabla",
        category: "mariscos",
        image: "/dishes/Camarones A La Diabla.png",
        description: "Camarones salteados en una salsa ardiente de chiles secos y chipotle con arroz y ensalada.",
        tags: ["Picante", "Mariscos"]
      },
      {
        id: "caldo-camaron",
        name: "Caldo de Camarón",
        category: "mariscos",
        image: "/dishes/caldo de camaron.png",
        description: "Reconfortante caldo costeño de camarones frescos con zanahorias, papas y un toque de epazote.",
        tags: ["Reconfortante"]
      },
      {
        id: "caldo-mariscos",
        name: "Caldo de Mariscos / 7 Mares",
        category: "mariscos",
        image: "/dishes/caldo de mariscos.png",
        description: "Sopa marinera con surtido de mariscos en un concentrado caldo especiado con hierbas finas.",
        tags: ["Completo"]
      },
      {
        id: "cat-kids-mini-tacos",
        name: "Mini Tacos con Arroz (Infantil)",
        category: "ninos",
        image: "/dishes/kids-mini-tacos.png",
        description: "Dos mini tacos de carne asada en tortilla de maíz suave servidos con arroz mexicano casero. 100% sin picante.",
        tags: ["Menú Infantil", "Sin Picante"]
      },
      {
        id: "cat-kids-nuggets",
        name: "Chicken Nuggets con Papas (Infantil)",
        category: "ninos",
        image: "/dishes/kids-chicken-nuggets.png",
        description: "Seis nuggets de pollo doraditos servidos con papas a la francesa sazonadas y vasito de catsup aparte.",
        tags: ["Menú Infantil", "Favorito"]
      },
      {
        id: "cat-kids-hotdog",
        name: "Hot Dog con Papas (Infantil)",
        category: "ninos",
        image: "/dishes/kids-hot-dog.png",
        description: "Salchicha clásica en pan suave ligeramente tostado, acompañado de papas a la francesa y catsup aparte.",
        tags: ["Menú Infantil", "Sin Picante"]
      },
      {
        id: "hamburguesa",
        name: "Hamburguesa con Queso y Papas",
        category: "ninos",
        image: "/dishes/hamburguesa.png",
        description: "Hamburguesa a la plancha con queso fundido en pan doradito, acompañada de abundantes papas a la francesa sazonadas y catsup aparte.",
        tags: ["Menú Infantil", "Con Papas"]
      }
    ],
    physicalMenu: {
      title: "Cartas del Menú Físico",
      subtitle: "Consulta los menús impresos originales del restaurante",
      images: [
        { src: "/menu-base/WhatsApp Image 2026-10-17 at 11.34.11 AM.jpeg", alt: "Menú Impreso Cara 1" },
        { src: "/menu-base/WhatsApp Image 2026-10-17 at 11.34.11 AMyt.jpeg", alt: "Menú Impreso Cara 2" },
        { src: "/menu-base/WhatsApp Image 2026-10-17 at 11.34.12 AM.jpeg", alt: "Menú Impreso Cara 3" }
      ]
    },
    footer: {
      title: "Delicias Luvianos Austin",
      description: "Orgullo guerrerense y mexicano en Rundberg Ln. Te esperamos con el sabor que te transporta a casa.",
      location: "Ubicación",
      contact: "Contacto",
      rights: "Todos los derechos reservados."
    }
  },
  en: {
    nav: {
      specials: "Daily Specials",
      menu: "Digital Menu",
      kids: "Kids Menu",
      hours: "Hours",
      printed: "Printed Menu",
      location: "Location"
    },
    hero: {
      tag: "Authentic Guerrero & Tierra Caliente Heritage",
      title: "Delicias Luvianos",
      subtitle: "Authentic traditional Mexican cuisine in Austin, Texas. Renowned for our fresh handmade corn tortillas, generous portions, and signature homemade mole.",
      address: "589 E Rundberg Ln, Austin, TX 78753",
      phone: "(512) 550-5835",
      callUs: "Call to Order",
      whatsappUs: "Order on WhatsApp",
      viewMenu: "Explore Menu",
      viewTodaySpecial: "See Today's Special",
      seeGallery: "Dish Gallery",
      musicNotice: "Traditional background music available",
    },
    dailySpecials: {
      heading: "Daily Specials",
      subtitle: "Slow-simmered regional Guerrero stews and traditional broths freshly prepared for each day of the week.",
      todayBadge: "Cooking Today",
      tomorrowBadge: "Tomorrow's Tuesday Specials",
      mondayNotice: "We rest on Mondays. Here is what will be simmering fresh tomorrow Tuesday starting at 8:00 AM, or browse the full week.",
      viewFullWeek: "View weekly calendar",
      viewSingleDay: "View by day",
      orderCta: "Call to order or reserve",
      tortillaNote: "Served piping hot with fresh handmade corn tortillas",
      days: [
        {
          dayIndex: 2,
          shortName: "Tue",
          name: "Tuesday",
          hours: "8:00 AM – 11:30 PM",
          headline: "Comforting ranch broth & Tierra Caliente pork ribs",
          dishes: [
            {
              id: "esp-martes-caldo-pollo",
              name: "Ranch-Style Chicken Broth (Caldo de Pollo)",
              badge: "Tuesday Special",
              image: "/dishes/caldo de pollo.png",
              description: "Piping-hot homestyle chicken broth simmered with tender chicken pieces, sweet corn, squash, green beans, rice, and warm handmade tortillas.",
              highlights: ["Simmered fresh", "Garden vegetables", "Handmade tortillas"]
            },
            {
              id: "esp-martes-costillas-ciruelas",
              name: "Pork Ribs in Green Salsa with Wild Plums",
              badge: "Luvianos Heritage",
              image: "/dishes/Carne de puerco con Ciruelas.png",
              description: "A treasured Tierra Caliente regional dish: tender pork ribs braised in roasted green tomatillo salsa with native Mexican hog plums (ciruelas), rice, and beans.",
              highlights: ["Regional specialty", "Rice & beans included", "Handmade tortillas"]
            }
          ]
        },
        {
          dayIndex: 3,
          shortName: "Wed",
          name: "Wednesday",
          hours: "8:00 AM – 11:30 PM",
          headline: "Guerrero country classics straight from the comal",
          dishes: [
            {
              id: "esp-miercoles-aporreado",
              name: "Guerrero-Style Aporreado",
              badge: "Tierra Caliente Classic",
              image: "/dishes/aporreado.png",
              description: "Shredded cured beef cecina scrambled with golden eggs and simmered in a fire-roasted tomato and chile ranchero sauce, served with rice and queso-topped beans.",
              highlights: ["Traditional cecina", "Beans with queso fresco", "Handmade tortillas"]
            },
            {
              id: "esp-miercoles-pollo-tomatillo",
              name: "Chicken in Roasted Tomatillo Salsa",
              badge: "Wednesday Special",
              image: "/dishes/pollo en salsa tomillo.png",
              description: "Tender chicken pieces slow-simmered in a tangy roasted green tomatillo sauce, accompanied by Mexican rice and refried pinto beans.",
              highlights: ["Fire-roasted tomatillo", "Rice & beans", "Handmade tortillas"]
            }
          ]
        },
        {
          dayIndex: 4,
          shortName: "Thu",
          name: "Thursday",
          hours: "8:00 AM – 11:30 PM",
          headline: "Traditional Guerrero-Style Pozole Thursday",
          dishes: [
            {
              id: "esp-jueves-pozole",
              name: "Traditional Red Pozole (Pozole Rojo)",
              badge: "Pozole Thursday",
              featured: true,
              image: "/dishes/pozole.png?v=2",
              description: "A true Guerrero Thursday tradition: tender pork and plump hominy simmered in deep red guajillo broth, served with crisp lettuce, radishes, onion, oregano, lime, tostadas, and crispy rolled taquitos.",
              highlights: ["Full garnish platter", "Tostadas & crispy taquitos", "Thursday exclusive"]
            }
          ]
        },
        {
          dayIndex: 5,
          shortName: "Fri",
          name: "Friday",
          hours: "7:00 AM – 12:00 AM",
          headline: "Hearty homestyle stews to welcome the weekend",
          dishes: [
            {
              id: "esp-viernes-caldo-res",
              name: "Beef & Mint-Meatball Broth (Caldo de Res y Albóndigas)",
              badge: "Friday Special",
              image: "/dishes/caldo de res con albondigas.png",
              description: "Rich slow-cooked beef soup featuring tender beef cuts, homemade mint-seasoned meatballs, sweet corn, squash, carrots, and cabbage.",
              highlights: ["Beef & meatballs", "Fresh vegetables", "Handmade tortillas"]
            },
            {
              id: "esp-viernes-verdolagas",
              name: "Pork Ribs with Verdolagas (Purslane)",
              badge: "Country Stew",
              image: "/dishes/Costillas de puerco con Verdolagas.png?v=2",
              description: "Succulent pork ribs simmered in savory salsa with fresh purslane greens (verdolagas), served alongside Mexican rice and beans with queso fresco.",
              highlights: ["Fresh purslane greens", "Rice & beans", "Handmade tortillas"]
            }
          ]
        },
        {
          dayIndex: 6,
          shortName: "Sat",
          name: "Saturday",
          hours: "7:00 AM – 12:00 AM",
          headline: "Dual handcrafted Red & Green Moles plus morning Menudo",
          dishes: [
            {
              id: "esp-sabado-mole-rojo",
              name: "Handcrafted Red Mole (Mole Rojo)",
              badge: "House Signature",
              image: "/dishes/Mole.png",
              description: "Our renowned Luvianos-style red mole crafted from toasted dried chilies and spices over tender chicken, served with Mexican rice and handmade tortillas.",
              highlights: ["House signature", "Mexican rice", "Handmade tortillas"]
            },
            {
              id: "esp-sabado-mole-verde",
              name: "Pumpkin-Seed Green Mole (Mole Verde)",
              badge: "Saturday Special",
              image: "/dishes/mole-verde.png",
              description: "Velvety Guerrero green mole ground from toasted pumpkin seeds (pepita), tomatillos, and fresh herbs over tender chicken pieces with rice.",
              highlights: ["Ground pepita sauce", "Guerrero recipe", "Handmade tortillas"]
            },
            {
              id: "esp-sabado-menudo",
              name: "Traditional Red Menudo",
              badge: "Weekend Classic",
              image: "/dishes/menudo.png?v=2",
              description: "Steaming traditional red Menudo ready from 7:00 AM, served with a fresh side of diced onion, cilantro, chopped green serrano chile, limes, and handmade tortillas.",
              highlights: ["Ready at 7:00 AM", "Piping hot", "Handmade tortillas"]
            }
          ]
        },
        {
          dayIndex: 0,
          shortName: "Sun",
          name: "Sunday",
          hours: "6:00 AM – 12:00 AM",
          headline: "Sunday Goat Barbacoa, Quesabirrias & 6:00 AM Menudo",
          dishes: [
            {
              id: "esp-domingo-chivo",
              name: "Goat Barbacoa (Plated or By the Pound)",
              badge: "Sunday Crown Jewel",
              image: "/dishes/BARBACOA DE CHIVO.png",
              description: "Slow-braised goat meat infused with dried chilies and aromatic herbs. Order it plated with hot consomé and tortillas, or by the pound for the whole family.",
              highlights: ["Plated Dinner", "Sold By the Pound", "Includes Consomé"]
            },
            {
              id: "esp-domingo-quesabirrias",
              name: "Goat Quesabirrias with Consomé",
              badge: "Sunday Favorite",
              image: "/dishes/quesabirrias.png",
              description: "Adobo-dipped corn tortillas crisped on the griddle with juicy shredded goat barbacoa and melted Oaxaca cheese, served with rich dipping consomé.",
              highlights: ["Melted Oaxaca cheese", "Hot dipping consomé", "Crisped on the comal"]
            },
            {
              id: "esp-domingo-menudo",
              name: "Sunday Morning Menudo",
              badge: "From 6:00 AM",
              image: "/dishes/menudo.png?v=2",
              description: "Classic overnight-simmered red Menudo ready at 6:00 AM sharp, served with freshly pressed corn tortillas, lime, diced onion, and oregano.",
              highlights: ["Open 6:00 AM", "Dine-in or Takeout", "Handmade tortillas"]
            }
          ]
        }
      ]
    },
    kidsMenu: {
      heading: "Kids Menu",
      subtitle: "Kid-approved portions cooked fresh to order, 100% mild with zero spice, and served on our traditional handcrafted pottery.",
      noSpicePromise: "100% Mild & Spice-Free • Salsas always on the side",
      swapNote: "Prefer Mexican rice instead of fries, or a plain Hot Dog bun with no mayo? Just let us know when ordering.",
      allergenAction: "View allergen guide",
      items: [
        {
          id: "kids-mini-tacos",
          name: "Mini Tacos & Rice",
          subtitle: "Soft, warm & mild",
          image: "/dishes/kids-mini-tacos.png",
          description: "Two soft mini corn tacos topped with finely diced grilled steak, served alongside fluffy homemade Mexican rice with veggies.",
          includes: ["2 Mini Steak Tacos", "Mexican Rice", "Soft Corn Tortillas"],
          dietaryNote: "100% corn tortilla • Zero spice"
        },
        {
          id: "kids-chicken-nuggets",
          name: "Chicken Nuggets & Fries",
          subtitle: "Golden & crispy",
          image: "/dishes/kids-chicken-nuggets.png",
          description: "Six golden-crisp chicken nuggets cooked fresh to order with a generous side of seasoned french fries and ketchup on the side.",
          includes: ["6 Crispy Nuggets", "Seasoned Fries", "Ketchup Cup on Side"],
          dietaryNote: "Contains wheat • Zero spice"
        },
        {
          id: "kids-hot-dog",
          name: "Classic Hot Dog & Fries",
          subtitle: "Toasted soft bun",
          image: "/dishes/kids-hot-dog.png",
          description: "Classic all-beef style frank in a lightly toasted soft bun, served with golden seasoned french fries and a side cup of ketchup.",
          includes: ["Soft-Bun Hot Dog", "Seasoned Fries", "Ketchup Cup on Side"],
          dietaryNote: "Contains wheat (with or without mayo)"
        },
        {
          id: "kids-hamburguesa",
          name: "Cheeseburger & Fries",
          subtitle: "Juicy & made to order",
          image: "/dishes/hamburguesa.png",
          description: "Griddled beef patty topped with melted American cheese on a toasted brioche bun, served with seasoned french fries and ketchup on the side.",
          includes: ["Cheeseburger", "Seasoned Fries", "Ketchup Cup on Side"],
          dietaryNote: "Contains wheat & dairy • Zero spice"
        }
      ]
    },
    hours: {
      title: "Business Hours",
      subtitle: "Come enjoy with your family or call ahead for takeout",
      days: [
        { day: "Monday", time: "Closed", closed: true },
        { day: "Tuesday - Thursday", time: "8:00 AM - 11:00 PM / 11:30 PM", closed: false },
        { day: "Friday - Saturday", time: "7:00 AM - 12:00 AM", closed: false },
        { day: "Sunday", time: "6:00 AM - 12:00 AM", closed: false },
      ],
      noticeDeliveryTitle: "Order for Takeout (WhatsApp or Phone)",
      noticeDeliveryText: "Message us directly on WhatsApp or call (512) 550-5835 for fast, piping-hot takeout pick-up at 589 E Rundberg Ln.",
      features: [
        "100% Handcrafted Tortillas",
        "Covered Outdoor Patio Seating",
        "Hearty & Generous Portions",
        "Casual Family-Friendly Environment"
      ]
    },
    meatsBanner: {
      title: "Choice of Meats (Carnes al Gusto)",
      subtitle: "Choose any of our freshly prepared meats for your tacos, pambazos, tortas, gorditas, sopes, huaraches, burritos, quesadillas, and gringas:",
      list: [
        "Adobada (Marinated Pork)",
        "Cecina (Salted Beef)",
        "Bistec (Grilled Steak)",
        "Chorizo",
        "Al Pastor",
        "Beef Fajita",
        "Chicken Fajita",
        "Tripa (Crispy Tripe)",
        "Carnitas",
        "Campechano (Mixed)",
        "Barbacoa",
        "Chicharrón",
        "Red Chicken Tinga",
        "Green Chicken Tinga"
      ]
    },
    categories: [
      { id: "all", name: "All Dishes" },
      { id: "especialidades", name: "Specialties & Stews" },
      { id: "antojitos", name: "Mexican Street Food" },
      { id: "mariscos", name: "Seafood" },
      { id: "sopas", name: "Soups & Broths" },
      { id: "ninos", name: "Kids Menu" },
    ],
    items: [
      {
        id: "mole",
        name: "Chicken in Traditional Red Mole",
        category: "especialidades",
        image: "/dishes/Mole.png",
        description: "Our signature handcrafted Luvianos-style red mole sauce served over tender chicken, with Mexican rice, beans, and warm handmade tortillas.",
        tags: ["Saturday Special", "House Specialty"]
      },
      {
        id: "mole-verde",
        name: "Chicken in Pumpkin-Seed Green Mole",
        category: "especialidades",
        image: "/dishes/mole-verde.png",
        description: "Rich Guerrero-style green mole crafted from ground pumpkin seeds, tomatillos, and fresh herbs over tender chicken with Mexican rice.",
        tags: ["Saturday Special", "Traditional"]
      },
      {
        id: "barbacoa-chivo",
        name: "Goat Barbacoa (Plated or By the Pound)",
        category: "especialidades",
        image: "/dishes/BARBACOA DE CHIVO.png",
        description: "Juicy slow-cooked goat meat infused with dried peppers and herbs, served plated with consomé or sold by the pound on Sundays.",
        tags: ["Sunday Special", "Traditional"]
      },
      {
        id: "quesabirrias",
        name: "Goat Quesabirrias with Consomé",
        category: "especialidades",
        image: "/dishes/quesabirrias.png",
        description: "Crispy adobo-dipped corn tortillas folded with slow-braised goat barbacoa and melted Oaxaca cheese, served with hot consomé for dipping.",
        tags: ["Sunday Special", "With Consomé"]
      },
      {
        id: "aporreado",
        name: "Guerrero-Style Aporreado",
        category: "especialidades",
        image: "/dishes/aporreado.png",
        description: "Tierra Caliente specialty of shredded cured beef cecina scrambled with egg in fire-roasted ranchero salsa, with rice and queso-topped beans.",
        tags: ["Wednesday Special", "Regional"]
      },
      {
        id: "costillas-verdolagas",
        name: "Pork Ribs with Verdolagas (Purslane)",
        category: "especialidades",
        image: "/dishes/Costillas de puerco con Verdolagas.png?v=2",
        description: "Tender pork ribs simmered in savory salsa with fresh purslane greens, rice, and beans. Pure country-style Mexican home cooking.",
        tags: ["Friday Special", "Homestyle"]
      },
      {
        id: "carne-ciruelas",
        name: "Pork Ribs in Green Salsa with Wild Plums",
        category: "especialidades",
        image: "/dishes/Carne de puerco con Ciruelas.png",
        description: "A cherished Tierra Caliente specialty featuring tender pork ribs braised in roasted green tomatillo salsa with Mexican wild plums, rice, and beans.",
        tags: ["Tuesday Special", "Luvianos Exclusive"]
      },
      {
        id: "espinazo-puerco",
        name: "Pork Backbone Stew (Espinazo)",
        category: "especialidades",
        image: "/dishes/Espinazo de puerco.png",
        description: "Hearty and deeply flavorful pork stew cooked with traditional chilies and spices, served with rice and beans.",
        tags: ["Authentic"]
      },
      {
        id: "pollo-tomatillo",
        name: "Chicken in Roasted Tomatillo Salsa",
        category: "especialidades",
        image: "/dishes/pollo en salsa tomillo.png",
        description: "Chicken pieces slow-simmered in a tangy fire-roasted green tomatillo sauce, served with Mexican rice and refried beans.",
        tags: ["Wednesday Special", "Homestyle"]
      },
      {
        id: "milanesa-pollo",
        name: "Crispy Breaded Chicken Cutlet",
        category: "especialidades",
        image: "/dishes/milanesa de pollo.png",
        description: "Golden-crisp breaded chicken breast served with traditional rice, refried beans, fresh garden salad, and handmade tortillas.",
        tags: ["Guest Favorite"]
      },
      {
        id: "pozole",
        name: "Guerrero-Style Red Pozole",
        category: "sopas",
        image: "/dishes/pozole.png?v=2",
        description: "Our Thursday Pozole tradition: tender pork and hominy in deep red guajillo broth with lettuce, radishes, onion, lime, tostadas, and crispy taquitos.",
        tags: ["Thursday Special", "Pozole Thursday"]
      },
      {
        id: "menudo",
        name: "Traditional Red Menudo",
        category: "sopas",
        image: "/dishes/menudo.png?v=2",
        description: "Weekend traditional red honeycomb tripe Menudo served Saturday and Sunday mornings with diced onion, fresh cilantro, chopped green chile, limes, and handmade tortillas.",
        tags: ["Sat & Sun Special", "Weekend"]
      },
      {
        id: "caldo-res-albondigas",
        name: "Beef & Meatball Garden Stew",
        category: "sopas",
        image: "/dishes/caldo de res con albondigas.png",
        description: "Simmered beef broth laden with sweet corn, carrots, squash, cabbage, beef cuts, and tender mint-infused meatballs.",
        tags: ["Friday Special", "Homestyle"]
      },
      {
        id: "caldo-pollo",
        name: "Ranch-Style Chicken Broth",
        category: "sopas",
        image: "/dishes/caldo de pollo.png",
        description: "Soothing chicken soup with seasonal vegetables, rice, and tender chicken pieces served with handmade tortillas.",
        tags: ["Tuesday Special", "Nutritious"]
      },
      {
        id: "albondigas",
        name: "Mexican Meatball Soup",
        category: "sopas",
        image: "/dishes/ALBONDIGA.png",
        description: "Seasoned mint-infused beef meatballs swimming in a savory light roasted tomato and vegetable broth.",
        tags: ["Traditional"]
      },
      {
        id: "tacos",
        name: "Handmade Tortilla Tacos",
        category: "antojitos",
        image: "/dishes/TACOS.png",
        description: "Served on freshly pressed warm corn tortillas, filled with your choice of meat, chopped onions, fresh cilantro, and lime wedges.",
        tags: ["Best Seller", "Choice of Meat"]
      },
      {
        id: "burrito",
        name: "Jumbo Mexican Burrito",
        category: "antojitos",
        image: "/dishes/burrito.png",
        description: "Warm oversized flour tortilla filled with your choice of meat, beans, rice, melted cheese, crisp lettuce, and crema.",
        tags: ["Generous", "Choice of Meat"]
      },
      {
        id: "huarache",
        name: "Artisanal Huarache",
        category: "antojitos",
        image: "/dishes/Huarache.png",
        description: "Oblong handmade masa base with refried beans, topped with your choice of meat, crisp lettuce, queso fresco, and Mexican crema.",
        tags: ["Traditional", "Choice of Meat"]
      },
      {
        id: "sopes",
        name: "Homestyle Sopes",
        category: "antojitos",
        image: "/dishes/sopes.png",
        description: "Thick hand-pinched corn masa cakes topped with refried beans, your choice of meat, shredded lettuce, queso fresco, and crema.",
        tags: ["Handmade", "Choice of Meat"]
      },
      {
        id: "gordita",
        name: "Stuffed Masa Gorditas",
        category: "antojitos",
        image: "/dishes/gordita.png",
        description: "Piping-hot handmade corn pockets stuffed with your choice of meat, beans, lettuce, cheese, and crema.",
        tags: ["Handcrafted", "Choice of Meat"]
      },
      {
        id: "gringa",
        name: "Mexican Gringa",
        category: "antojitos",
        image: "/dishes/gringa.png",
        description: "Griddled flour tortilla layered with melted cheese and your choice of meat (al pastor, steak, fajita, adobada, and more).",
        tags: ["Melted Cheese", "Choice of Meat"]
      },
      {
        id: "pambazo",
        name: "Authentic Pambazo",
        category: "antojitos",
        image: "/dishes/pambazo.png",
        description: "Fluffy roll dipped in guajillo chile sauce and toasted on the griddle, filled with your choice of meat (or classic potatoes & chorizo), lettuce, crema, and cheese.",
        tags: ["Choice of Meat", "Special"]
      },
      {
        id: "torta",
        name: "Classic Mexican Torta",
        category: "antojitos",
        image: "/dishes/torta.png",
        description: "Toasted telera bread with beans and mayo, loaded with your choice of meat, fresh avocado, tomato, lettuce, and pickled jalapeños.",
        tags: ["Classic", "Choice of Meat"]
      },
      {
        id: "tostada",
        name: "Crispy Tostadas",
        category: "antojitos",
        image: "/dishes/tostada.png",
        description: "Crunchy fried corn tortilla topped with refried beans, your choice of meat, crisp lettuce, tomato, avocado, cheese, and crema.",
        tags: ["Crunchy", "Choice of Meat"]
      },
      {
        id: "enchiladas-verdes",
        name: "Green Tomatillo Enchiladas",
        category: "antojitos",
        image: "/dishes/enchiladas verdes.png",
        description: "Corn tortillas bathed in roasted green tomatillo salsa, filled with chicken or your choice of meat, topped with lettuce, queso fresco, and crema.",
        tags: ["Recommended", "Choice of Meat"]
      },
      {
        id: "enchiladas-rojas",
        name: "Red Chile Enchiladas",
        category: "antojitos",
        image: "/dishes/enchiladas-rojas.png",
        description: "Tortillas dipped in homemade dried red chile sauce, filled with your choice of meat, served with crisp lettuce, queso fresco, and crema.",
        tags: ["Homestyle", "Choice of Meat"]
      },
      {
        id: "flautas",
        name: "Crispy Taquitos / Flautas",
        category: "antojitos",
        image: "/dishes/flautas.png",
        description: "Golden fried rolled corn tortillas filled with shredded chicken or meat of your choice, garnished with lettuce, crema, cheese, and avocado.",
        tags: ["Extra Crispy"]
      },
      {
        id: "quesadilla-especial",
        name: "Special Handmade Quesadilla",
        category: "antojitos",
        image: "/dishes/quesadilla espacial.png",
        description: "Large fresh corn masa tortilla pressed by hand on the griddle, filled with melted cheese and your choice of meat.",
        tags: ["Handmade", "Choice of Meat"]
      },
      {
        id: "quesadillas-doradas",
        name: "Fried Golden Quesadillas",
        category: "antojitos",
        image: "/dishes/quesadillas doradas.png",
        description: "Crispy golden fried corn masa turnovers stuffed with melted cheese and your choice of meat, served with lettuce, crema, and cheese.",
        tags: ["Crispy", "Choice of Meat"]
      },
      {
        id: "aguachiles",
        name: "Fiery Lime Shrimp Aguachile",
        category: "mariscos",
        image: "/dishes/Aguachiles.png",
        description: "Fresh raw shrimp cured in vibrant lime juice blended with serrano pepper and cucumber, crowned with avocado and red onions.",
        tags: ["Fresh", "Spicy"]
      },
      {
        id: "camarones-diabla",
        name: "Deviled Spicy Shrimp (A La Diabla)",
        category: "mariscos",
        image: "/dishes/Camarones A La Diabla.png",
        description: "Jumbo shrimp sautéed in a fiery, rich red chile and chipotle sauce, accompanied by Mexican rice and crisp salad.",
        tags: ["Spicy", "Seafood"]
      },
      {
        id: "caldo-camaron",
        name: "Coastal Shrimp Soup",
        category: "mariscos",
        image: "/dishes/caldo de camaron.png",
        description: "Steaming traditional coastal broth featuring whole shrimp, carrots, potatoes, and fragrant Mexican epazote herbs.",
        tags: ["Comforting"]
      },
      {
        id: "caldo-mariscos",
        name: "7 Seas Seafood Medley Stew",
        category: "mariscos",
        image: "/dishes/caldo de mariscos.png",
        description: "Hearty fisherman soup loaded with a variety of fresh seafood in a deeply simmered herb and chile reduction.",
        tags: ["House Favorite"]
      },
      {
        id: "cat-kids-mini-tacos",
        name: "Mini Tacos & Rice (Kids)",
        category: "ninos",
        image: "/dishes/kids-mini-tacos.png",
        description: "Two soft mini steak corn tacos served with fluffy homemade Mexican rice. 100% mild with zero spice.",
        tags: ["Kids Menu", "Mild"]
      },
      {
        id: "cat-kids-nuggets",
        name: "Chicken Nuggets & Fries (Kids)",
        category: "ninos",
        image: "/dishes/kids-chicken-nuggets.png",
        description: "Six golden-crisp chicken nuggets served with seasoned french fries and ketchup cup on the side.",
        tags: ["Kids Menu", "Favorite"]
      },
      {
        id: "cat-kids-hotdog",
        name: "Classic Hot Dog & Fries (Kids)",
        category: "ninos",
        image: "/dishes/kids-hot-dog.png",
        description: "Classic frank in a lightly toasted soft bun, served with seasoned french fries and ketchup on the side.",
        tags: ["Kids Menu", "Mild"]
      },
      {
        id: "hamburguesa",
        name: "Cheeseburger & Fries",
        category: "ninos",
        image: "/dishes/hamburguesa.png",
        description: "Juicy griddled burger with melted cheese on a toasted bun, served with crispy seasoned french fries and ketchup on the side.",
        tags: ["Kids Menu", "With Fries"]
      }
    ],
    physicalMenu: {
      title: "Original Printed Menus",
      subtitle: "Browse the authentic on-site paper menus from the restaurant",
      images: [
        { src: "/menu-base/WhatsApp Image 2026-10-17 at 11.34.11 AM.jpeg", alt: "Physical Menu Page 1" },
        { src: "/menu-base/WhatsApp Image 2026-10-17 at 11.34.11 AMyt.jpeg", alt: "Physical Menu Page 2" },
        { src: "/menu-base/WhatsApp Image 2026-10-17 at 11.34.12 AM.jpeg", alt: "Physical Menu Page 3" }
      ]
    },
    footer: {
      title: "Delicias Luvianos Austin",
      description: "Heart of Guerrero & Authentic Mexican soul in Austin on Rundberg Ln. Serving you generous portions with genuine handmade love.",
      location: "Location",
      contact: "Contact Us",
      rights: "All rights reserved."
    }
  }
};

const categories = [
  {
    id: "arenal",
    label: "Colección Arenal",
    short: "Arenal",
    description:
      "Pinturas, prints y joyería con verdes profundos, turquesas de lago y rojos volcánicos inspirados en La Fortuna.",
    categoryNote: "Paisaje, volcán y color en piezas de taller.",
    image: "assets/col-orwise-hero.png",
    imageAlt: "Piezas artísticas inspiradas en el volcán Arenal y la naturaleza de Costa Rica",
    position: "35% 18%",
  },
  {
    id: "cuadros",
    label: "Cuadros originales",
    short: "Cuadros",
    description:
      "Piezas únicas sobre canvas o papel texturizado, firmadas por Kim y listas para enmarcar o colgar.",
    categoryNote: "Obras únicas con fauna, gesto y color tropical.",
    image: "Galeria/cuadro-jaguar.jpeg",
    imageAlt: "Cuadro original de jaguar con rana y vegetación tropical",
    position: "50% 64%",
  },
  {
    id: "prints",
    label: "Impresiones artísticas",
    short: "Prints",
    description:
      "Reproducciones cuidadas de ilustraciones botánicas, aves tropicales, paisaje y color costarricense.",
    categoryNote: "Color coleccionable para llevar la obra a casa.",
    image: "Galeria/cuadro-colibri.jpeg",
    imageAlt: "Obra de colibrí y flor utilizada como referencia visual para prints artísticos",
    position: "50% 60%",
  },
  {
    id: "joyeria",
    label: "Joyería artesanal",
    short: "Joyería",
    description:
      "Collares y aretes armados a mano con piedras, cuentas, metal y pequeñas composiciones de color.",
    categoryNote: "Collares, aretes y sets hechos con detalle.",
    image: "Galeria/Joyeria/collar4.jpeg",
    imageAlt: "Set de collar y aretes artesanales en tonos verdes",
    position: "50% 50%",
  },
  {
    id: "magnetos",
    label: "Magnetos",
    short: "Magnetos",
    description:
      "Mini obras para regalar: hojas, flores, volcán, playa y bosque en formatos pequeños y coleccionables.",
    categoryNote: "Mini piezas de color para regalar o coleccionar.",
    image: "assets/col-orwise-products.png",
    imageAlt: "Composición de productos pequeños y piezas artísticas de Color Wise",
    position: "52% 76%",
  },
];

const products = [
  {
    id: "volcan-arenal-original",
    name: "Arenal en calma",
    category: ["arenal", "cuadros"],
    price: 86000,
    materials: "Acrílico sobre canvas texturizado",
    dimensions: "40 x 50 cm",
    availability: "Disponible, pieza única",
    story:
      "Una vista del Arenal al final de la tarde, cuando el lago toma un azul turquesa intenso y el bosque se vuelve casi negro. Kim trabajó capas de verde y rojo volcánico para conservar esa sensación de profundidad.",
    image: "assets/col-orwise-products.png",
    position: "21% 18%",
    featured: true,
  },
  {
    id: "print-tucan-bosque",
    name: "Tucán entre heliconias",
    category: ["prints"],
    price: 18000,
    materials: "Print giclée sobre papel algodón",
    dimensions: "28 x 35 cm",
    availability: "Edición abierta",
    story:
      "Inspirado en caminatas donde los colores del tucán aparecen como una pintura viva entre hojas húmedas y flores rojas.",
    image: "assets/col-orwise-products.png",
    position: "72% 18%",
    featured: true,
  },
  {
    id: "anillos-ojo-protector",
    name: "Anillos Ojo Protector",
    category: ["joyeria"],
    price: 9000,
    materials: "Alambre plateado ajustable, cuentas de vidrio y piedras de color",
    dimensions: "Ajustable, talla por confirmar",
    availability: "Disponibles - precio sugerido por unidad",
    story:
      "Anillos de alambre con pequeños centros de color, pensados como amuletos ligeros para uso diario.",
    image: "Galeria/Joyeria/anillo4.jpeg",
    position: "50% 52%",
    featured: false,
  },
  {
    id: "set-bosque-mineral",
    name: "Set Bosque Mineral",
    category: ["joyeria", "arenal"],
    price: 32000,
    materials: "Cuentas minerales, cordón negro, dije metálico y aretes a juego",
    dimensions: "Collar ajustable y aretes cortos",
    availability: "Disponible - precio sugerido por set",
    story:
      "Combinación de verdes, negros y tonos tierra que conecta con bosque húmedo, piedra volcánica y textura natural.",
    image: "Galeria/Joyeria/aretes-collares.jpeg",
    position: "50% 58%",
    featured: true,
  },
  {
    id: "aretes-gotas-arenal",
    name: "Aretes Gotas del Arenal",
    category: ["joyeria", "arenal"],
    price: 12000,
    materials: "Ganchos metálicos y cuentas tipo gota en tonos turquesa, ámbar y perla",
    dimensions: "Largo aproximado por confirmar",
    availability: "Disponibles - precio sugerido por par",
    story:
      "Pares cortos con color puntual, fáciles de combinar y con una lectura fresca inspirada en agua, luz y volcán.",
    image: "Galeria/Joyeria/aretes.jpeg",
    position: "50% 52%",
    featured: true,
  },
  {
    id: "aretes-naturaleza-mini",
    name: "Aretes Naturaleza Mini",
    category: ["joyeria"],
    price: 8500,
    materials: "Bisutería artesanal con dijes, cuentas pequeñas y ganchos metálicos",
    dimensions: "Varias medidas",
    availability: "Disponibles - precio sugerido por par",
    story:
      "Línea de aretes pequeños para compra rápida, regalo o combinación por color dentro de la colección.",
    image: "Galeria/Joyeria/aretes2.jpeg",
    position: "50% 44%",
    featured: false,
  },
  {
    id: "collar-mariposas-color",
    name: "Collar Mariposas de Color",
    category: ["joyeria"],
    price: 22000,
    materials: "Cuentas multicolor, cadena metálica, dijes de mariposa y dije central",
    dimensions: "Largo ajustable por confirmar",
    availability: "Disponible - precio sugerido",
    story:
      "Collar alegre con acentos de mariposa, pensado para destacar sobre prendas sencillas con una paleta tropical.",
    image: "Galeria/Joyeria/collar12.jpeg",
    position: "50% 54%",
    featured: false,
  },
  {
    id: "collar-cuarzo-rosa",
    name: "Collar Cuarzo Rosa",
    category: ["joyeria"],
    price: 28000,
    materials: "Cuentas rosadas, cadena metálica y dije rectangular tipo cuarzo",
    dimensions: "Largo medio con extensión",
    availability: "Disponible - precio sugerido",
    story:
      "Pieza delicada de tonos rosados con un dije central limpio, ideal para una compra de regalo o uso cotidiano elegante.",
    image: "Galeria/Joyeria/collar3.jpeg",
    position: "50% 50%",
    featured: true,
  },
  {
    id: "set-selva-verde",
    name: "Set Selva Verde",
    category: ["joyeria", "arenal"],
    price: 32000,
    materials: "Cuentas verdes, cadena metálica, dije floral y aretes a juego",
    dimensions: "Collar medio y aretes cortos",
    availability: "Disponible - precio sugerido por set",
    story:
      "Set con verdes suaves y acentos florales que funciona como pieza protagonista sin sentirse pesada.",
    image: "Galeria/Joyeria/collar4.jpeg",
    position: "50% 50%",
    featured: true,
  },
  {
    id: "set-brisa-turquesa",
    name: "Set Brisa Turquesa",
    category: ["joyeria", "arenal"],
    price: 30000,
    materials: "Cuentas blancas y turquesas, cadena metálica, dije central y aretes a juego",
    dimensions: "Collar medio y aretes cortos",
    availability: "Disponible - precio sugerido por set",
    story:
      "Un set claro y luminoso, con contraste entre blanco, verde agua y un dije central de carácter artesanal.",
    image: "Galeria/Joyeria/collar6.jpeg",
    position: "50% 50%",
    featured: false,
  },
  {
    id: "set-coral-volcanico",
    name: "Set Coral Volcánico",
    category: ["joyeria", "arenal"],
    price: 30000,
    materials: "Cuentas rojas, cadena metálica, dije central y aretes a juego",
    dimensions: "Collar medio y aretes cortos",
    availability: "Disponible - precio sugerido por set",
    story:
      "Una composición cálida en rojos intensos, pensada para quien quiere una pieza con fuerza y presencia.",
    image: "Galeria/Joyeria/collar7.jpeg",
    position: "50% 50%",
    featured: true,
  },
  {
    id: "collar-noche-azul",
    name: "Collar Noche Azul",
    category: ["joyeria"],
    price: 28000,
    materials: "Cuentas azules y blancas con cadena metálica",
    dimensions: "Largo medio con cierre",
    availability: "Disponible - precio sugerido",
    story:
      "Collar de contraste azul profundo y perlas claras, útil para looks neutros o conjuntos de noche.",
    image: "Galeria/Joyeria/collar8.jpeg",
    position: "50% 50%",
    featured: false,
  },
  {
    id: "cuadrito-protect-energy",
    name: "Cuadrito Protect Your Energy",
    category: ["joyeria"],
    price: 18000,
    materials: "Pintura artesanal sobre soporte pequeño",
    dimensions: "Formato pequeño, medida por confirmar",
    availability: "Disponible - pieza decorativa",
    story:
      "Objeto decorativo de energía protectora con sol, manos y color intenso, incluido dentro de esta colección por la carpeta recibida.",
    image: "Galeria/Joyeria/cuadro-sol.jpeg",
    position: "50% 50%",
    featured: false,
  },
  {
    id: "pulseras-trenza-dije",
    name: "Pulseras Trenza con Dije",
    category: ["joyeria"],
    price: 8000,
    materials: "Hilo trenzado, cordón ajustable y dije metálico pequeño",
    dimensions: "Ajustable",
    availability: "Disponibles - precio sugerido por unidad",
    story:
      "Pulseras de macramé de entrada, con color fuerte y dije central para compra casual o regalo pequeño.",
    image: "Galeria/Joyeria/pulsera10.jpeg",
    position: "50% 50%",
    featured: false,
  },
  {
    id: "pulsera-san-benito-roja",
    name: "Pulsera San Benito Roja",
    category: ["joyeria"],
    price: 9000,
    materials: "Hilo rojo, medalla San Benito y cierre ajustable",
    dimensions: "Ajustable",
    availability: "Disponible - precio sugerido por unidad",
    story:
      "Pulsera simbólica de protección con una presentación lista para regalo.",
    image: "Galeria/Joyeria/pulsera11.jpeg",
    position: "50% 50%",
    featured: false,
  },
  {
    id: "pulseras-codigo-morse-love",
    name: "Pulseras Código Morse I Love You",
    category: ["joyeria"],
    price: 12000,
    materials: "Hilo, cuentas negras y blancas, cierre ajustable",
    dimensions: "Set ajustable de 2 unidades",
    availability: "Disponible - precio sugerido por set",
    story:
      "Set de pulseras de código Morse con mensaje afectivo, ideal para pareja, amistad o regalo discreto.",
    image: "Galeria/Joyeria/pulsera4.jpeg",
    position: "50% 50%",
    featured: false,
  },
  {
    id: "pulseras-flor-de-rio",
    name: "Pulseras Flor de Río",
    category: ["joyeria"],
    price: 15000,
    materials: "Cadena dorada o plateada, dijes florales y cuentas de color",
    dimensions: "Ajustable",
    availability: "Disponibles - precio sugerido por unidad",
    story:
      "Pulseras de cadena fina con flores y cuentas colgantes, pensadas para lucir varias capas de color.",
    image: "Galeria/Joyeria/pulseras1.jpeg",
    position: "50% 50%",
    featured: false,
  },
  {
    id: "pulseras-jardin-tropical",
    name: "Pulseras Jardín Tropical",
    category: ["joyeria"],
    price: 15000,
    materials: "Cadena metálica, dijes de flor y cuentas multicolor",
    dimensions: "Ajustable",
    availability: "Disponibles - precio sugerido por unidad",
    story:
      "Variantes delicadas con dijes colgantes y color tropical, pensadas para usar solas o combinadas.",
    image: "Galeria/Joyeria/pulseras2.jpeg",
    position: "50% 52%",
    featured: true,
  },
  {
    id: "pulseras-colibri-macrame",
    name: "Pulseras Colibrí de Macramé",
    category: ["joyeria", "arenal"],
    price: 13000,
    materials: "Hilo de macramé, cordón ajustable y dije de colibrí tejido",
    dimensions: "Ajustable",
    availability: "Disponibles - precio sugerido por unidad",
    story:
      "Pulseras con colibrí tejido, una pieza muy alineada con la identidad natural y colorida de COL_ORWISE.",
    image: "Galeria/Joyeria/pulseras3.jpeg",
    position: "50% 50%",
    featured: true,
  },
  {
    id: "magnetos-botanicos",
    name: "Set de magnetos botánicos",
    category: ["magnetos"],
    price: 15000,
    materials: "Cerámica esmaltada, imán y pintura sellada",
    dimensions: "Set de 6 unidades, 4 cm",
    availability: "Disponible",
    story:
      "Miniaturas de hojas, flor, volcán y costa para llevar un fragmento de paisaje a superficies cotidianas.",
    image: "assets/col-orwise-products.png",
    position: "52% 76%",
    featured: true,
  },
  {
    id: "bosque-rojo-abstracto",
    name: "Bosque rojo",
    category: ["cuadros"],
    price: 48000,
    materials: "Acrílico y tinta sobre canvas",
    dimensions: "25 x 25 cm",
    availability: "Disponible",
    story:
      "Un estudio abstracto de hojas, sombra y destellos cálidos. La pieza trabaja con gestos rápidos y salpicaduras controladas.",
    image: "assets/col-orwise-products.png",
    position: "82% 72%",
    featured: false,
  },
  {
    id: "print-costa-turquesa",
    name: "Costa turquesa",
    category: ["prints"],
    price: 20000,
    materials: "Print sobre papel mate de archivo",
    dimensions: "30 x 40 cm",
    availability: "Disponible",
    story:
      "Un recuerdo de playa y montaña en capas suaves de azul, arena y verde. Ideal para combinar con piezas Arenal.",
    image: "assets/col-orwise-hero.png",
    position: "44% 78%",
    featured: false,
  },
  {
    id: "cuadro-ave-coral",
    name: "Ave coral",
    category: ["cuadros"],
    price: 54000,
    materials: "Acrílico sobre canvas pequeño",
    dimensions: "30 x 24 cm",
    availability: "Reservable",
    story:
      "Una pieza luminosa donde el ave aparece entre hojas y flores como un acento de coral, amarillo y turquesa.",
    image: "assets/col-orwise-hero.png",
    position: "25% 48%",
    featured: true,
  },
  {
    id: "cuadro-jaguar",
    name: "Jaguar y rana de ojos rojos",
    category: ["cuadros"],
    price: 125000,
    materials: "Acrílico sobre canvas, pieza original",
    dimensions: "Formato grande, medida por confirmar",
    availability: "Disponible - precio sugerido",
    story:
      "Una composición de biodiversidad costarricense con jaguar, rana, orquídea y hojas tropicales. Por su escala visual, detalle y presencia, funciona como pieza central para sala, oficina o espacio comercial.",
    image: "Galeria/cuadro-jaguar.jpeg",
    position: "50% 72%",
    featured: true,
    artworkType: "Cuadro disponible",
  },
  {
    id: "cuadro-tucan",
    name: "Tucán tropical",
    category: ["cuadros"],
    price: 82000,
    materials: "Acrílico sobre canvas, pieza original",
    dimensions: "Formato vertical, medida por confirmar",
    availability: "Disponible - precio sugerido",
    story:
      "Un cuadro luminoso inspirado en aves tropicales, follaje y color intenso. Ideal para quien busca una obra alegre con identidad costarricense clara.",
    image: "Galeria/cuadro-tucan.jpeg",
    position: "50% 62%",
    featured: true,
    artworkType: "Cuadro disponible",
  },
  {
    id: "cuadro-quetzal",
    name: "Quetzal del bosque nuboso",
    category: ["cuadros"],
    price: 76000,
    materials: "Acrílico sobre canvas, pieza original",
    dimensions: "Formato vertical, medida por confirmar",
    availability: "Disponible - precio sugerido",
    story:
      "Una pieza de ave y vegetación tropical con una paleta fresca. El quetzal aporta un carácter elegante y natural para espacios íntimos.",
    image: "Galeria/cuadro-quetzal.jpeg",
    position: "50% 66%",
    featured: true,
    artworkType: "Cuadro disponible",
  },
  {
    id: "cuadro-puma",
    name: "Puma entre hojas",
    category: ["cuadros"],
    price: 110000,
    materials: "Acrílico sobre canvas, pieza original",
    dimensions: "Formato vertical, medida por confirmar",
    availability: "Disponible - precio sugerido",
    story:
      "Obra de felino con alto impacto visual. El precio sugerido sube por presencia, detalle anatómico y composición de gran carácter.",
    image: "Galeria/cuadro-puma.jpeg",
    position: "50% 62%",
    featured: true,
    artworkType: "Cuadro disponible",
  },
  {
    id: "cuadro-jaguar-ii",
    name: "Jaguar II",
    category: ["cuadros"],
    price: 98000,
    materials: "Acrílico sobre canvas, pieza original",
    dimensions: "Formato vertical, medida por confirmar",
    availability: "Disponible - precio sugerido",
    story:
      "Variación de jaguar con una lectura más compacta y decorativa. Mantiene la fuerza del tema felino con un formato más fácil de ubicar.",
    image: "Galeria/cuadro-jaguar2.jpeg",
    position: "50% 64%",
    featured: false,
    artworkType: "Cuadro disponible",
  },
  {
    id: "cuadro-colibri",
    name: "Colibrí en flor",
    category: ["cuadros"],
    price: 74000,
    materials: "Acrílico sobre canvas, pieza original",
    dimensions: "Formato vertical, medida por confirmar",
    availability: "Disponible - precio sugerido",
    story:
      "Una obra ligera y colorida, pensada para aportar movimiento y naturaleza en un formato accesible dentro de la colección.",
    image: "Galeria/cuadro-colibri.jpeg",
    position: "50% 62%",
    featured: false,
    artworkType: "Cuadro disponible",
  },
  {
    id: "cuadro-perezoso",
    name: "Perezoso entre hojas",
    category: ["cuadros"],
    price: 92000,
    materials: "Acrílico sobre canvas, pieza original",
    dimensions: "Formato horizontal, medida por confirmar",
    availability: "Disponible - precio sugerido",
    story:
      "Por su formato horizontal y tema amable, es una pieza muy útil para comedor, recibidor o habitación. El valor sugerido considera una presencia mayor en pared.",
    image: "Galeria/Cuadro-Perezoso.jpeg",
    position: "50% 58%",
    featured: false,
    artworkType: "Cuadro disponible",
  },
  {
    id: "cuadro-guardian-bosque",
    name: "Guardián del bosque",
    category: ["cuadros"],
    price: 88000,
    materials: "Acrílico sobre canvas, pieza original",
    dimensions: "Formato vertical, medida por confirmar",
    availability: "Disponible - precio sugerido",
    story:
      "Una pieza más simbólica, con rostro, mariposas, hojas y luz central. Tiene una intención mística que puede atraer compradores buscando una obra con presencia narrativa.",
    image: "Galeria/cuadro-guardianbosque.jpeg",
    position: "50% 58%",
    featured: false,
    artworkType: "Cuadro disponible",
  },
  {
    id: "cuadro-rana-flor",
    name: "Rana flor",
    category: ["cuadros"],
    price: 72000,
    materials: "Acrílico sobre canvas, pieza original",
    dimensions: "Formato vertical, medida por confirmar",
    availability: "Disponible - precio sugerido",
    story:
      "Una obra fresca de biodiversidad, ideal para compradores que quieren color, naturaleza y una escala decorativa sencilla.",
    image: "Galeria/cuadro-ranaflor.jpeg",
    position: "50% 62%",
    featured: false,
    artworkType: "Cuadro disponible",
  },
];

const muralPieces = [
  {
    title: "Mural frase ilustrada",
    image: "Galeria/mural-1.jpeg",
    width: 1204,
    height: 1600,
    price: 180000,
    note: "Desde",
    description: "Lettering, bicicleta y elementos florales para pared decorativa interior.",
  },
  {
    title: "Mural botánico",
    image: "Galeria/mural-2.jpeg",
    width: 1204,
    height: 1600,
    price: 220000,
    note: "Desde",
    description: "Composición orgánica para espacios que necesitan color, frescura y movimiento.",
  },
  {
    title: "Mural tropical compacto",
    image: "Galeria/mural-4.jpeg",
    width: 1204,
    height: 1600,
    price: 160000,
    note: "Desde",
    description: "Intervención decorativa de menor escala para una pared puntual o rincón especial.",
  },
  {
    title: "Mural fauna y bosque",
    image: "Galeria/mural-5.jpeg",
    width: 1204,
    height: 1600,
    price: 260000,
    note: "Desde",
    description: "Escena natural con mayor detalle, ideal para comercios, alojamientos o áreas comunes.",
  },
  {
    title: "Mural panorámico",
    image: "Galeria/mural-6.jpeg",
    width: 1600,
    height: 1204,
    price: 320000,
    note: "Desde",
    description: "Formato horizontal para una pared principal con lectura amplia desde varios puntos.",
  },
  {
    title: "Mural de personaje",
    image: "Galeria/mural-7.jpeg",
    width: 1204,
    height: 1600,
    price: 280000,
    note: "Desde",
    description: "Ilustración mural con figura central y acabado narrativo personalizado.",
  },
  {
    title: "Mural naturaleza",
    image: "Galeria/mural-8.jpeg",
    width: 1204,
    height: 1600,
    price: 240000,
    note: "Desde",
    description: "Diseño de vegetación y color para ambientes cálidos, creativos o turísticos.",
  },
  {
    title: "Mural bosque cultural",
    image: "Galeria/mural-9.jpeg",
    width: 1600,
    height: 1204,
    price: 380000,
    note: "Desde",
    description: "Mural de mayor complejidad con personaje, fauna, profundidad y recorrido visual.",
  },
];

const formatPrice = (value) =>
  new Intl.NumberFormat("es-CR", {
    style: "currency",
    currency: "CRC",
    maximumFractionDigits: 0,
  }).format(value);

const CRC_PER_USD_REFERENCE = 452.51;

const formatUSD = (crcValue) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(crcValue / CRC_PER_USD_REFERENCE));

const state = {
  cart: JSON.parse(localStorage.getItem("col_orwise_cart") || "[]"),
  shopCategory: "all",
  shopSort: "featured",
};

const selectors = {
  header: document.querySelector("[data-header]"),
  nav: document.querySelector("[data-nav]"),
  menuToggle: document.querySelector("[data-menu-toggle]"),
  cartCount: document.querySelector("[data-cart-count]"),
  featuredProducts: document.querySelector("[data-featured-products]"),
  categoryCards: document.querySelector("[data-category-cards]"),
  shopFilters: document.querySelector("[data-shop-filters]"),
  shopProducts: document.querySelector("[data-shop-products]"),
  shopCount: document.querySelector("[data-shop-count]"),
  sortProducts: document.querySelector("[data-sort-products]"),
  categoryTabs: document.querySelector("[data-category-tabs]"),
  categoryProducts: document.querySelector("[data-category-products]"),
  categoryTitle: document.querySelector("[data-category-title]"),
  categoryKicker: document.querySelector("[data-category-kicker]"),
  categoryDescription: document.querySelector("[data-category-description]"),
  productDetail: document.querySelector("[data-product-detail]"),
  relatedProducts: document.querySelector("[data-related-products]"),
  cartItems: document.querySelector("[data-cart-items]"),
  cartSubtotal: document.querySelector("[data-cart-subtotal]"),
  cartShipping: document.querySelector("[data-cart-shipping]"),
  cartTotal: document.querySelector("[data-cart-total]"),
  checkoutItems: document.querySelector("[data-checkout-items]"),
  checkoutTotal: document.querySelector("[data-checkout-total]"),
  availableArtworkSections: document.querySelectorAll("[data-available-artworks]"),
  muralGallery: document.querySelector("[data-mural-gallery]"),
};

function refreshMotion() {
  if (window.ColorWiseMotion) window.ColorWiseMotion.refresh();
}

function saveCart() {
  localStorage.setItem("col_orwise_cart", JSON.stringify(state.cart));
}

function getCartLines() {
  return state.cart
    .map((item) => {
      const product = products.find((candidate) => candidate.id === item.id);
      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean);
}

function getCartTotals() {
  const subtotal = getCartLines().reduce((total, item) => total + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 2800 : 0;
  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
  };
}

function productCard(product, index = 0) {
  return `
    <article class="product-card" data-reveal="up" style="--cw-delay: ${(index % 3) * 90}ms">
      <a class="product-image" href="#producto/${product.id}" aria-label="Ver ${product.name}">
        <img src="${product.image}" alt="${product.name}" style="object-position: ${product.position}" />
      </a>
      <div class="product-card-body">
        <p>${getCategoryNames(product.category).join(" · ")}</p>
        <h3><a href="#producto/${product.id}">${product.name}</a></h3>
        <div class="product-meta">
          <strong>${formatPrice(product.price)}</strong>
          <small>${formatUSD(product.price)} aprox.</small>
          <span>${product.availability}</span>
        </div>
        <button class="icon-btn add-btn" type="button" data-add-to-cart="${product.id}" aria-label="Agregar ${product.name} al carrito">
          <span>+</span>
        </button>
      </div>
    </article>
  `;
}

function shopPieceCard(product, index) {
  const catalogNumber = String(index + 1).padStart(2, "0");

  return `
    <article class="shop-piece" data-reveal="up" style="--piece-index: ${index}; --cw-delay: ${(index % 3) * 90}ms">
      <div class="shop-piece-register" aria-hidden="true">
        <span>Pieza ${catalogNumber}</span>
        <span>COL / CR</span>
      </div>
      <a class="shop-piece-image" href="#producto/${product.id}" aria-label="Ver ${product.name}" data-reveal="${["mask-up", "mask-left", "mask-right"][index % 3]}" data-reveal-delay="${(index % 3) * 90 + 90}">
        <img loading="lazy" decoding="async" src="${product.image}" alt="${product.name}" style="object-position: ${product.position}" />
      </a>
      <div class="shop-piece-copy">
        <p class="shop-piece-category">${getCategoryNames(product.category).join(" · ")}</p>
        <h3><a href="#producto/${product.id}">${product.name}</a></h3>
        <div class="shop-piece-details">
          <p class="shop-piece-price">
            <strong>${formatPrice(product.price)}</strong>
            <small>${formatUSD(product.price)} aprox.</small>
          </p>
          <p class="shop-piece-availability"><span aria-hidden="true"></span>${product.availability}</p>
        </div>
        <div class="shop-piece-actions">
          <a class="shop-piece-link" href="#producto/${product.id}">
            <span>Ver pieza</span>
            <svg viewBox="0 0 44 18" aria-hidden="true" focusable="false">
              <path d="M2 10 C14 7 27 12 41 8 M34 3 L42 8 L36 15" />
            </svg>
          </a>
          <button class="shop-add-action" type="button" data-add-to-cart="${product.id}" aria-label="Agregar ${product.name} al carrito">
            <span>Agregar</span><b aria-hidden="true">+</b>
          </button>
        </div>
      </div>
    </article>
  `;
}

function artworkCard(product, index = 0, context = "") {
  if (context === "shop") {
    const catalogNumber = String(index + 1).padStart(2, "0");

    return `
      <article class="shop-artwork-piece" data-reveal="up" style="--artwork-index: ${index}; --cw-delay: ${(index % 3) * 90}ms">
        <a href="#producto/${product.id}" class="shop-artwork-photo" aria-label="Ver ${product.name}">
          <span class="shop-artwork-frame" aria-hidden="true"></span>
          <img loading="lazy" decoding="async" src="${product.image}" alt="${product.name}" style="object-position: ${product.position}" />
        </a>
        <div class="shop-artwork-caption">
          <p><span>Pieza ${catalogNumber}</span><span>${product.artworkType || "Cuadro disponible"}</span></p>
          <h3><a href="#producto/${product.id}">${product.name}</a></h3>
          <div>
            <strong>${formatPrice(product.price)} <small>${formatUSD(product.price)} aprox.</small></strong>
            <span>${product.availability}</span>
          </div>
          <a class="shop-artwork-link" href="#producto/${product.id}">Ver pieza <span aria-hidden="true">↗</span></a>
        </div>
      </article>
    `;
  }

  /* La dirección de la máscara alterna para que la rejilla no se descubra
     siempre igual, como al recorrer una sala. */
  const masks = ["mask-up", "mask-left", "mask-right"];

  return `
    <article class="artwork-card" data-reveal="up" style="--cw-delay: ${(index % 3) * 90}ms">
      <a href="#producto/${product.id}" class="artwork-photo" aria-label="Ver ${product.name}" data-reveal="${masks[index % masks.length]}" data-reveal-delay="${(index % 3) * 90 + 90}">
        <img src="${product.image}" alt="${product.name}" style="object-position: ${product.position}" />
        <span class="artwork-badge">${product.artworkType || "Cuadro disponible"}</span>
        <div class="artwork-caption">
          <p>Precio sugerido</p>
          <h3>${product.name}</h3>
          <strong>${formatPrice(product.price)} <small>${formatUSD(product.price)} aprox.</small></strong>
        </div>
      </a>
    </article>
  `;
}

function muralPlate(piece, index, layout) {
  const catalogNumber = String(index + 1).padStart(2, "0");
  return `
    <article class="mural-plate mural-plate--${layout}" data-reveal="${index % 2 === 0 ? "left" : "right"}" style="--mural-index: ${index}">
      <figure>
        <div class="mural-plate-image" data-reveal="${index % 2 === 0 ? "mask-left" : "mask-right"}" data-reveal-delay="140">
          <img
            src="${piece.image}"
            alt="${piece.title}. ${piece.description}"
            width="${piece.width}"
            height="${piece.height}"
            loading="lazy"
            decoding="async"
          />
          <span class="mural-image-register mural-image-register--top" aria-hidden="true"></span>
          <span class="mural-image-register mural-image-register--bottom" aria-hidden="true"></span>
        </div>
        <figcaption>
          <span class="mural-catalog-number">${catalogNumber}</span>
          <div>
            <p>Mural personalizado</p>
            <h2>${piece.title}</h2>
            <p class="mural-plate-description">${piece.description}</p>
            <strong>Referencia inicial · ${piece.note} ${formatPrice(piece.price)} <small>${formatUSD(piece.price)} aprox.</small></strong>
          </div>
        </figcaption>
      </figure>
    </article>
  `;
}

function renderAvailableArtworks() {
  const availableArtworks = products.filter((product) => product.artworkType === "Cuadro disponible");

  selectors.availableArtworkSections.forEach((section) => {
    const limit = section.dataset.availableArtworks === "home" ? 6 : availableArtworks.length;
    const context = section.dataset.availableArtworks === "shop" ? "shop" : "";
    section.innerHTML = availableArtworks
      .slice(0, limit)
      .map((product, index) => artworkCard(product, index, context))
      .join("");
  });
}

function renderMurals() {
  if (!selectors.muralGallery) return;
  const exhibitionOrder = [7, 5, 4, 3, 0, 1, 2, 6];
  const pieces = exhibitionOrder.map((pieceIndex) => muralPieces[pieceIndex]);

  selectors.muralGallery.innerHTML = `
    ${muralPlate(pieces[0], 0, "hero")}

    <div class="mural-wall mural-wall--first">
      ${muralPlate(pieces[1], 1, "tower")}
      ${muralPlate(pieces[2], 2, "panorama")}
    </div>

    <figure class="mural-detail-study" data-reveal="up">
      <div data-reveal="mask-up" data-reveal-delay="140">
        <img
          src="${pieces[0].image}"
          alt="Detalle de ${pieces[0].title}"
          width="${pieces[0].width}"
          height="${pieces[0].height}"
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption><span>DETALLE / OBRA 01</span> Acercamiento a la pincelada</figcaption>
    </figure>

    <div class="mural-wall mural-wall--second">
      ${muralPlate(pieces[3], 3, "architecture")}
      <div class="mural-wall-pair">
        ${muralPlate(pieces[4], 4, "lettering")}
        ${muralPlate(pieces[5], 5, "lettering-alt")}
      </div>
    </div>

    <div class="mural-wall mural-wall--closing">
      ${muralPlate(pieces[6], 6, "sunset")}
      ${muralPlate(pieces[7], 7, "detail")}
    </div>
  `;
}

function getCategoryNames(categoryIds) {
  return categoryIds
    .map((id) => categories.find((category) => category.id === id)?.short)
    .filter(Boolean);
}

function getProductsForCategory(categoryId) {
  const list = products.filter((product) => product.category.includes(categoryId));
  return categoryId === "cuadros" ? list.filter((product) => product.artworkType === "Cuadro disponible") : list;
}

function renderCategories() {
  selectors.categoryCards.innerHTML = categories
    .map(
      (category, index) => `
        <a class="category-card category-card-${category.id}" href="#categoria/${category.id}" aria-label="Explorar ${category.label}" data-reveal="up">
          <img loading="lazy" decoding="async" src="${category.image}" alt="${category.imageAlt || category.label}" style="object-position: ${category.position}" />
          <span class="category-card-index">0${index + 1}</span>
          <span class="category-card-mark" aria-hidden="true"></span>
          <div class="category-card-copy">
            <p>${category.short}</p>
            <h3>${category.label}</h3>
            <span class="category-card-note">${category.categoryNote}</span>
            <span class="category-card-cta">Explorar colección</span>
          </div>
        </a>
      `,
    )
    .join("");

  selectors.shopFilters.innerHTML = [
    `<button class="filter-chip is-active" type="button" data-filter="all" aria-pressed="true">Todo</button>`,
    ...categories.map(
      (category) => `<button class="filter-chip" type="button" data-filter="${category.id}" aria-pressed="false">${category.short}</button>`,
    ),
  ].join("");

  selectors.categoryTabs.innerHTML = categories
    .map((category) => `<a class="filter-chip" href="#categoria/${category.id}">${category.short}</a>`)
    .join("");
}

function renderFeatured() {
  if (!selectors.featuredProducts) return;
  selectors.featuredProducts.innerHTML = products.filter((product) => product.featured).map(productCard).join("");
}

function renderShop() {
  let list = [...products];

  if (state.shopCategory !== "all") {
    list = getProductsForCategory(state.shopCategory);
  }

  if (state.shopSort === "low") {
    list.sort((a, b) => a.price - b.price);
  } else if (state.shopSort === "high") {
    list.sort((a, b) => b.price - a.price);
  } else {
    list.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  selectors.shopCount.textContent = list.length;
  selectors.shopProducts.innerHTML = list.map(shopPieceCard).join("");

  document.querySelectorAll("[data-filter]").forEach((button) => {
    const isActive = button.dataset.filter === state.shopCategory;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  refreshMotion();
}

function renderCategory(categoryId = "arenal") {
  const category = categories.find((candidate) => candidate.id === categoryId) || categories[0];
  const list = getProductsForCategory(category.id);

  selectors.categoryKicker.textContent = "Categoría";
  selectors.categoryTitle.textContent = category.label;
  selectors.categoryDescription.textContent = category.description;
  selectors.categoryProducts.innerHTML = list.map(productCard).join("");

  selectors.categoryTabs.querySelectorAll("a").forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#categoria/${category.id}`);
  });

  refreshMotion();
}

function renderProduct(productId = products[0].id) {
  const product = products.find((candidate) => candidate.id === productId) || products[0];
  const related = products
    .filter((candidate) => candidate.id !== product.id && candidate.category.some((id) => product.category.includes(id)))
    .slice(0, 3);
  const whatsappText = encodeURIComponent(`Hola Kim, quiero consultar por la pieza "${product.name}" de COL_ORWISE.`);

  selectors.productDetail.innerHTML = `
    <div class="product-gallery">
      <div class="main-product-image">
        <img src="${product.image}" alt="${product.name}" style="object-position: ${product.position}" />
      </div>
      <div class="thumb-row" aria-label="Vistas de producto">
        <span><img src="${product.image}" alt="" style="object-position: ${product.position}" /></span>
        <span><img src="assets/col-orwise-hero.png" alt="" style="object-position: 70% 45%" /></span>
        <span><img src="assets/kim-studio.png" alt="" style="object-position: 48% 54%" /></span>
      </div>
    </div>
    <div class="product-info">
      <p class="eyebrow">${getCategoryNames(product.category).join(" · ")}</p>
      <h1>${product.name}</h1>
      <p class="price">${formatPrice(product.price)} <small>${formatUSD(product.price)} aprox.</small></p>
      <dl class="detail-list">
        <div>
          <dt>Materiales</dt>
          <dd>${product.materials}</dd>
        </div>
        <div>
          <dt>Dimensiones</dt>
          <dd>${product.dimensions}</dd>
        </div>
        <div>
          <dt>Disponibilidad</dt>
          <dd>${product.availability}</dd>
        </div>
      </dl>
      <div class="story-box">
        <h2>Historia detrás de la pieza</h2>
        <p>${product.story}</p>
      </div>
      <div class="product-actions">
        <button class="btn btn-primary" type="button" data-add-to-cart="${product.id}">Agregar al carrito</button>
        <a class="btn btn-secondary" href="https://wa.me/50688880000?text=${whatsappText}" target="_blank" rel="noreferrer">
          Consultar por WhatsApp
        </a>
      </div>
    </div>
  `;

  selectors.relatedProducts.innerHTML = related.map(productCard).join("");
}

function renderCart() {
  const lines = getCartLines();
  const totals = getCartTotals();

  selectors.cartCount.textContent = state.cart.reduce((total, item) => total + item.quantity, 0);

  if (!lines.length) {
    selectors.cartItems.innerHTML = `
      <div class="empty-state">
        <h2>Tu carrito está vacío</h2>
        <p>Explora piezas disponibles y agrega tus favoritas.</p>
        <a class="btn btn-primary" href="#tienda">Ir a la tienda</a>
      </div>
    `;
  } else {
    selectors.cartItems.innerHTML = lines
      .map(
        (item) => `
          <article class="cart-item">
            <img src="${item.image}" alt="${item.name}" style="object-position: ${item.position}" />
            <div>
              <h2>${item.name}</h2>
              <p>${item.materials}</p>
              <strong>${formatPrice(item.price)}</strong>
              <small>${formatUSD(item.price)} aprox.</small>
            </div>
            <div class="quantity-control" aria-label="Cantidad de ${item.name}">
              <button type="button" data-decrease="${item.id}" aria-label="Reducir cantidad">-</button>
              <span>${item.quantity}</span>
              <button type="button" data-increase="${item.id}" aria-label="Aumentar cantidad">+</button>
            </div>
            <button class="remove-btn" type="button" data-remove="${item.id}">Quitar</button>
          </article>
        `,
      )
      .join("");
  }

  selectors.cartSubtotal.textContent = formatPrice(totals.subtotal);
  selectors.cartShipping.textContent = formatPrice(totals.shipping);
  selectors.cartTotal.textContent = formatPrice(totals.total);
  renderCheckoutSummary();
}

function renderCheckoutSummary() {
  const lines = getCartLines();
  const totals = getCartTotals();

  selectors.checkoutItems.innerHTML = lines.length
    ? lines
        .map(
          (item) => `
            <div class="checkout-line">
              <span>${item.name} x ${item.quantity}</span>
              <strong>${formatPrice(item.price * item.quantity)}</strong>
            </div>
          `,
        )
        .join("")
    : `<p class="muted">No hay productos en el carrito.</p>`;

  selectors.checkoutTotal.textContent = formatPrice(totals.total);
}

function addToCart(productId) {
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ id: productId, quantity: 1 });
  }
  saveCart();
  renderCart();
  showCartPulse();
}

function changeQuantity(productId, delta) {
  const item = state.cart.find((line) => line.id === productId);
  if (!item) return;
  item.quantity += delta;

  if (item.quantity <= 0) {
    state.cart = state.cart.filter((line) => line.id !== productId);
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function showCartPulse() {
  selectors.cartCount.classList.add("is-pulsing");
  window.setTimeout(() => selectors.cartCount.classList.remove("is-pulsing"), 450);
}

function setActiveView(viewName) {
  document.querySelectorAll("[data-view]").forEach((view) => {
    view.classList.toggle("is-active", view.dataset.view === viewName);
  });

  document.querySelectorAll(".primary-nav a").forEach((link) => {
    const target = link.getAttribute("href").replace("#", "").split("/")[0];
    link.classList.toggle("is-active", target === viewName);
  });

  selectors.nav.classList.remove("is-open");
  selectors.menuToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
  refreshMotion();
}

function route() {
  const hash = window.location.hash.replace("#", "") || "inicio";
  const [view, param] = hash.split("/");

  if (view === "producto") {
    renderProduct(param);
    setActiveView("producto");
    return;
  }

  if (view === "categoria") {
    renderCategory(param);
    setActiveView("categoria");
    return;
  }

  const allowedViews = ["inicio", "tienda", "murales", "carrito", "checkout", "artista", "personalizadas", "contacto"];
  setActiveView(allowedViews.includes(view) ? view : "inicio");
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-to-cart]");
    const increaseButton = event.target.closest("[data-increase]");
    const decreaseButton = event.target.closest("[data-decrease]");
    const removeButton = event.target.closest("[data-remove]");
    const filterButton = event.target.closest("[data-filter]");

    if (addButton) {
      addToCart(addButton.dataset.addToCart);
    }

    if (increaseButton) {
      changeQuantity(increaseButton.dataset.increase, 1);
    }

    if (decreaseButton) {
      changeQuantity(decreaseButton.dataset.decrease, -1);
    }

    if (removeButton) {
      removeFromCart(removeButton.dataset.remove);
    }

    if (filterButton) {
      state.shopCategory = filterButton.dataset.filter;
      renderShop();
    }
  });

  selectors.sortProducts.addEventListener("change", (event) => {
    state.shopSort = event.target.value;
    renderShop();
  });

  selectors.menuToggle.addEventListener("click", () => {
    const isOpen = selectors.nav.classList.toggle("is-open");
    selectors.menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector("[aria-live]");
      if (status) {
        status.textContent = "Gracias. Tu mensaje quedó listo para coordinar la respuesta de Kim.";
      }
      form.reset();
    });
  });

  window.addEventListener("hashchange", route);
}

function initProcessJourney() {
  const processSection = document.querySelector("[data-process-journey]");
  if (!processSection) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    processSection.classList.add("is-visible");
    return;
  }

  document.documentElement.classList.add("process-motion-ready");
  const processObserver = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      processSection.classList.add("is-visible");
      processObserver.disconnect();
    },
    { threshold: 0.16 },
  );

  processObserver.observe(processSection);
}

function init() {
  renderCategories();
  renderAvailableArtworks();
  renderMurals();
  renderFeatured();
  renderShop();
  renderCategory("arenal");
  renderProduct(products[0].id);
  renderCart();
  bindEvents();
  initProcessJourney();
  route();
}

init();

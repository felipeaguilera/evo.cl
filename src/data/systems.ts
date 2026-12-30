// Sistemas que EVO muestra en la portada y en /sistemas/<slug>/.
// Se cuentan por la solucion, nunca por el cliente: sin nombres, logos ni capturas reales.
export interface Copy { es: string; en: string }
export interface System {
  slug: string; name: Copy; line: Copy; title: Copy; lead: Copy;
  io: { label: Copy; text: Copy }[]; text: Copy[];
  steps: { title: Copy; text: Copy }[]; includes: Copy[]; fit: Copy;
}

export const systems: System[] = [
  {
    "slug": "fichas",
    "name": {
      "es": "Sistema de Fichas",
      "en": "Datasheet Generator"
    },
    "line": {
      "es": "Un producto, múltiples formatos: los mismos datos salen impresos y en la web.",
      "en": "One product, multiple formats: the same data goes to print and to the web."
    },
    "title": {
      "es": "Un producto.<br>Múltiples formatos.",
      "en": "One product.<br>Multiple formats."
    },
    "lead": {
      "es": "Un generador de fichas de producto. Los datos se escriben una vez y salen como PDF para imprimir y como página web para el teléfono.",
      "en": "A product sheet generator. Data is written once and comes out as a PDF for print and as a web page for the phone."
    },
    "io": [
      {
        "label": {
          "es": "Entra",
          "en": "In"
        },
        "text": {
          "es": "Datos, fotos y planos de cada producto",
          "en": "Data, photos and drawings for each product"
        }
      },
      {
        "label": {
          "es": "Proceso",
          "en": "Process"
        },
        "text": {
          "es": "Una plantilla con la marca de la empresa",
          "en": "A template in the company brand"
        }
      },
      {
        "label": {
          "es": "Sale",
          "en": "Out"
        },
        "text": {
          "es": "PDF en A4, página web y catálogo",
          "en": "A4 PDF, web page and catalog"
        }
      }
    ],
    "text": [
      {
        "es": "Una ficha técnica viaja: la abre un técnico en terreno, la adjunta un vendedor y la cita un comprador en una orden. Cada uno la necesita en un formato distinto, con el mismo dato correcto.",
        "en": "A technical sheet travels: a technician opens it on site, a salesperson attaches it and a buyer cites it in an order. Each one needs a different format with the same correct data."
      },
      {
        "es": "El sistema separa <strong>contenido y diseño</strong>. Si cambia una medida, se corrige en un lugar y se generan de nuevo todos los formatos. Hay una versión de una página y otra extendida, para productos con más especificaciones.",
        "en": "The system separates <strong>content and design</strong>. If a measurement changes, it is corrected in one place and every format is generated again. There is a one-page version and an extended one for products with more specifications."
      }
    ],
    "steps": [
      {
        "title": {
          "es": "Ordenar los datos",
          "en": "Organize the data"
        },
        "text": {
          "es": "Se define qué campos lleva cada producto, en qué orden y con qué unidades.",
          "en": "Define which fields each product carries, in what order and in which units."
        }
      },
      {
        "title": {
          "es": "Diseñar la plantilla",
          "en": "Design the template"
        },
        "text": {
          "es": "Se prueba con el producto más simple y con el más complejo.",
          "en": "It is tested with the simplest product and the most complex one."
        }
      },
      {
        "title": {
          "es": "Generar",
          "en": "Generate"
        },
        "text": {
          "es": "Cada ficha sale en sus formatos, con número de revisión y fecha.",
          "en": "Each sheet comes out in its formats, with revision number and date."
        }
      },
      {
        "title": {
          "es": "Sumar",
          "en": "Add"
        },
        "text": {
          "es": "Un producto nuevo entra al mismo sistema, sin diseñar de nuevo.",
          "en": "A new product enters the same system, with no redesign."
        }
      }
    ],
    "includes": [
      {
        "es": "Ficha estándar y ficha extendida",
        "en": "Standard and extended sheet"
      },
      {
        "es": "PDF en A4 listo para imprimir o adjuntar",
        "en": "A4 PDF ready to print or attach"
      },
      {
        "es": "Versión web que se lee en el teléfono",
        "en": "Web version that reads well on a phone"
      },
      {
        "es": "Catálogo completo en un archivo",
        "en": "Full catalog in one file"
      }
    ],
    "fit": {
      "es": "Fabricantes, talleres y distribuidores con productos técnicos.",
      "en": "Manufacturers, workshops and distributors with technical products."
    }
  },
  {
    "slug": "infuser",
    "name": {
      "es": "Infuser",
      "en": "Infuser"
    },
    "line": {
      "es": "Infunde cientos de fichas de producto en el sistema de una tienda, revisadas antes de escribir nada.",
      "en": "Infuses hundreds of product pages into a store’s system, reviewed before anything is written."
    },
    "title": {
      "es": "Cientos de fichas,<br>una sola carga.",
      "en": "Hundreds of pages,<br>one load."
    },
    "lead": {
      "es": "Una herramienta que toma fichas de producto ya preparadas y las carga en el sistema de la tienda, con sus fotos, por lotes de a cientos.",
      "en": "A tool that takes product pages already prepared and loads them into the store’s system, photos included, in batches of hundreds."
    },
    "io": [
      {
        "label": {
          "es": "Entra",
          "en": "In"
        },
        "text": {
          "es": "Cápsulas: un archivo por producto con texto, fotos y datos de control",
          "en": "Capsules: one file per product with copy, photos and control data"
        }
      },
      {
        "label": {
          "es": "Proceso",
          "en": "Process"
        },
        "text": {
          "es": "Revisión contra el sistema, sin escribir",
          "en": "Review against the system, without writing"
        }
      },
      {
        "label": {
          "es": "Sale",
          "en": "Out"
        },
        "text": {
          "es": "Fichas cargadas, verificadas y un reporte",
          "en": "Pages loaded and verified, plus a report"
        }
      }
    ],
    "text": [
      {
        "es": "Cargar un producto a mano significa abrirlo, pegar el texto, subir las fotos en orden y guardar. Con uno es fácil. Con un contenedor de 200 productos son días de trabajo repetido, donde cada error queda publicado.",
        "en": "Loading a product by hand means opening it, pasting the copy, uploading photos in order and saving. With one it is easy. With a container of 200 products it is days of repeated work, where every mistake gets published."
      },
      {
        "es": "El Infuser <strong>revisa primero y escribe después</strong>. Avisa qué productos existen, qué fotos faltan y qué ya está cargado. Correrlo de nuevo no duplica nada. Funciona dentro del sistema de la empresa, con la sesión de quien ya tiene acceso, y nunca pide ni guarda contraseñas.",
        "en": "The Infuser <strong>reviews first and writes later</strong>. It reports which products exist, which photos are missing and what is already loaded. Running it again duplicates nothing. It works inside the company’s own system, with the session of someone who already has access, and never asks for or stores passwords."
      }
    ],
    "steps": [
      {
        "title": {
          "es": "Encapsular",
          "en": "Encapsulate"
        },
        "text": {
          "es": "Cada producto se prepara en una cápsula: descripción, galería y datos de control.",
          "en": "Each product is prepared in a capsule: description, gallery and control data."
        }
      },
      {
        "title": {
          "es": "Revisar",
          "en": "Review"
        },
        "text": {
          "es": "Cada cápsula se compara con lo que hay en el sistema. Todavía no se escribe nada.",
          "en": "Each capsule is compared with what is in the system. Nothing is written yet."
        }
      },
      {
        "title": {
          "es": "Infundir",
          "en": "Infuse"
        },
        "text": {
          "es": "Sube fotos y descripción en la misma corrida, producto por producto.",
          "en": "It uploads photos and description in the same run, product by product."
        }
      },
      {
        "title": {
          "es": "Verificar",
          "en": "Verify"
        },
        "text": {
          "es": "Vuelve a leer cada ficha y entrega un reporte del lote.",
          "en": "It reads each page back and delivers a batch report."
        }
      }
    ],
    "includes": [
      {
        "es": "Preparación de textos y fotos",
        "en": "Preparation of copy and photos"
      },
      {
        "es": "Vista previa antes de cargar",
        "en": "Preview before loading"
      },
      {
        "es": "Niveles de ficha, de la básica a la destacada",
        "en": "Page tiers, from basic to featured"
      },
      {
        "es": "Reporte por lote y registro histórico",
        "en": "Batch report and history"
      }
    ],
    "fit": {
      "es": "Tiendas y distribuidores que reciben cientos de productos por temporada.",
      "en": "Stores and distributors that receive hundreds of products per season."
    }
  },
  {
    "slug": "campanas",
    "name": {
      "es": "Campañas",
      "en": "Campaigns"
    },
    "line": {
      "es": "Una idea gráfica resuelta una vez y desplegada en todos los formatos, en un solo panel.",
      "en": "One graphic idea, solved once and deployed in every format, in a single panel."
    },
    "title": {
      "es": "Una idea,<br>todos los canales.",
      "en": "One idea,<br>every channel."
    },
    "lead": {
      "es": "Un sistema para producir y entregar campañas: la gráfica se adapta a cada canal y el equipo encuentra todo en un panel privado.",
      "en": "A system to produce and deliver campaigns: the graphics adapt to each channel and the team finds everything in a private panel."
    },
    "io": [
      {
        "label": {
          "es": "Entra",
          "en": "In"
        },
        "text": {
          "es": "Una fecha, un producto y un mensaje",
          "en": "A date, a product and a message"
        }
      },
      {
        "label": {
          "es": "Proceso",
          "en": "Process"
        },
        "text": {
          "es": "Arte libre sobre una capa de marca fija",
          "en": "Free artwork over a fixed brand layer"
        }
      },
      {
        "label": {
          "es": "Sale",
          "en": "Out"
        },
        "text": {
          "es": "Piezas para web, redes, correo y tienda",
          "en": "Pieces for web, social, email and store"
        }
      }
    ],
    "text": [
      {
        "es": "Un lanzamiento sale el mismo día en el sitio, en redes, por correo y en la vitrina. Son muchas medidas y varias versiones, y alguien siempre termina buscando el archivo correcto en un chat.",
        "en": "A launch goes out the same day on the site, on social, by email and in the shop window. That means many sizes and several versions, and someone always ends up looking for the right file in a chat."
      },
      {
        "es": "El arte de cada campaña es libre. Lo que se repite es <strong>la capa de marca</strong>: logos, precios, legales y medidas. El panel muestra solo la versión vigente, con su medida y su vista previa.",
        "en": "The artwork of each campaign is free. What repeats is <strong>the brand layer</strong>: logos, prices, legal copy and sizes. The panel shows only the current version, with its size and preview."
      }
    ],
    "steps": [
      {
        "title": {
          "es": "Definir",
          "en": "Define"
        },
        "text": {
          "es": "Mensaje, fechas y canales de la campaña.",
          "en": "Message, dates and channels for the campaign."
        }
      },
      {
        "title": {
          "es": "Diseñar",
          "en": "Design"
        },
        "text": {
          "es": "La idea se resuelve en la pieza principal y se adapta al resto.",
          "en": "The idea is solved in the main piece and adapted to the rest."
        }
      },
      {
        "title": {
          "es": "Desplegar",
          "en": "Deploy"
        },
        "text": {
          "es": "Las piezas quedan en el panel, listas para descargar.",
          "en": "Pieces go to the panel, ready to download."
        }
      },
      {
        "title": {
          "es": "Reportar",
          "en": "Report"
        },
        "text": {
          "es": "Cada mes, un resumen breve con acceso a todo lo entregado.",
          "en": "Each month, a short summary with access to everything delivered."
        }
      }
    ],
    "includes": [
      {
        "es": "Piezas para web, redes, correo y tienda",
        "en": "Pieces for web, social, email and store"
      },
      {
        "es": "Panel privado con acceso por usuario",
        "en": "Private panel with access per user"
      },
      {
        "es": "Historial de campañas",
        "en": "Campaign history"
      },
      {
        "es": "Reporte mensual",
        "en": "Monthly report"
      }
    ],
    "fit": {
      "es": "Equipos de marketing con campañas todos los meses.",
      "en": "Marketing teams running campaigns every month."
    }
  },
  {
    "slug": "brand-kits",
    "name": {
      "es": "Brand kits para personas y para IA",
      "en": "Brand kits for people and for AI"
    },
    "line": {
      "es": "Una guía para que la marca se vea y suene igual en todas partes, la use una persona o una IA.",
      "en": "A guide that keeps the brand looking and sounding the same everywhere, whether a person or an AI uses it."
    },
    "title": {
      "es": "La consistencia<br>es la clave.",
      "en": "Consistency<br>is key."
    },
    "lead": {
      "es": "Una guía de marca publicada como sitio web, con un paquete adicional escrito para asistentes de IA. Las personas la leen y las herramientas la aplican.",
      "en": "A brand guide published as a website, with an additional package written for AI assistants. People read it and tools apply it."
    },
    "io": [
      {
        "label": {
          "es": "Entra",
          "en": "In"
        },
        "text": {
          "es": "La marca: logo, colores, tipografía y voz",
          "en": "The brand: logo, colors, typography and voice"
        }
      },
      {
        "label": {
          "es": "Proceso",
          "en": "Process"
        },
        "text": {
          "es": "Reglas claras, con ejemplos de sí y de no",
          "en": "Clear rules, with examples of do and don’t"
        }
      },
      {
        "label": {
          "es": "Sale",
          "en": "Out"
        },
        "text": {
          "es": "Sitio, descargas y paquete para IA",
          "en": "Website, downloads and AI package"
        }
      }
    ],
    "text": [
      {
        "es": "Casi todas las empresas tienen un logo. Pocas se ven y suenan igual en todas partes. Y hoy, cuando gran parte de los textos y piezas pasa por un asistente de IA que no conoce la marca, cada resultado sale distinto.",
        "en": "Almost every company has a logo. Few look and sound the same everywhere. And now that much of the writing and design goes through an AI assistant that does not know the brand, every result comes out different."
      },
      {
        "es": "Por eso el kit se entrega <strong>en dos lecturas</strong>. Una visual, con logos para descargar y colores que se copian con un clic. Y otra en instrucciones y archivos que el asistente carga antes de escribir o diseñar.",
        "en": "That is why the kit is delivered <strong>in two readings</strong>. A visual one, with logos to download and colors copied with a click. And another in instructions and files that the assistant loads before writing or designing."
      }
    ],
    "steps": [
      {
        "title": {
          "es": "Definir",
          "en": "Define"
        },
        "text": {
          "es": "Qué se conserva, qué se ajusta y qué idea sostiene la marca.",
          "en": "What is kept, what is adjusted and which idea holds the brand."
        }
      },
      {
        "title": {
          "es": "Documentar",
          "en": "Document"
        },
        "text": {
          "es": "Cada regla lleva un ejemplo aplicado y uno que no corresponde.",
          "en": "Each rule has one correct example and one that does not fit."
        }
      },
      {
        "title": {
          "es": "Empaquetar",
          "en": "Package"
        },
        "text": {
          "es": "Logos, tipografías y plantillas, más el paquete para IA.",
          "en": "Logos, typefaces and templates, plus the AI package."
        }
      },
      {
        "title": {
          "es": "Probar",
          "en": "Test"
        },
        "text": {
          "es": "Se pide una pieza real al asistente y se corrige la guía con el resultado.",
          "en": "A real piece is requested from the assistant and the guide is corrected with the result."
        }
      }
    ],
    "includes": [
      {
        "es": "Sitio de marca con link propio",
        "en": "Brand site with its own link"
      },
      {
        "es": "Logos en SVG y PNG",
        "en": "Logos in SVG and PNG"
      },
      {
        "es": "Guía de voz con ejemplos",
        "en": "Voice guide with examples"
      },
      {
        "es": "Paquete de marca para asistentes de IA",
        "en": "Brand package for AI assistants"
      }
    ],
    "fit": {
      "es": "Empresas que ya usan IA para escribir o diseñar y quieren sonar siempre igual.",
      "en": "Companies already using AI to write or design that want to always sound the same."
    }
  },
  {
    "slug": "destilacion",
    "name": {
      "es": "Destilación de presencia online",
      "en": "Online presence distillation"
    },
    "line": {
      "es": "Contenido destilado a lo esencial, más fácil de administrar y de hacer crecer.",
      "en": "Content distilled to the essentials, easier to manage and grow."
    },
    "title": {
      "es": "Contenido destilado,<br>fácil de hacer crecer.",
      "en": "Distilled content,<br>easier to grow."
    },
    "lead": {
      "es": "Un proceso para renovar un sitio existente. Se revisa todo lo que hay, se conserva lo que funciona y queda una versión más corta y rápida, fácil de administrar y lista para crecer.",
      "en": "A process to renew an existing site. Everything is reviewed, what works is kept, and the result is a shorter, faster version that is easy to manage and ready to grow."
    },
    "io": [
      {
        "label": {
          "es": "Entra",
          "en": "In"
        },
        "text": {
          "es": "El sitio actual, con todo lo acumulado",
          "en": "The current site, with everything it has accumulated"
        }
      },
      {
        "label": {
          "es": "Proceso",
          "en": "Process"
        },
        "text": {
          "es": "Revisar, separar y volver a escribir",
          "en": "Review, separate and rewrite"
        }
      },
      {
        "label": {
          "es": "Sale",
          "en": "Out"
        },
        "text": {
          "es": "Un sitio claro, liviano y al día",
          "en": "A clear, light and current site"
        }
      }
    ],
    "text": [
      {
        "es": "Los sitios se llenan de a poco: una sección para una campaña, un banner que nadie sacó, un menú que ya no calza. Ninguna decisión fue mala, pero el conjunto deja de explicar qué hace la empresa.",
        "en": "Sites fill up little by little: a section for a campaign, a banner nobody removed, a menu that no longer fits. No single decision was bad, but the whole stops explaining what the company does."
      },
      {
        "es": "La destilación <strong>parte por lo que ya existe</strong>, no por una página en blanco. También sirve para tiendas online, donde lo que se ordena son categorías, fichas y navegación. Este sitio pasó por el mismo proceso.",
        "en": "Distillation <strong>starts from what already exists</strong>, not from a blank page. It also works for online stores, where categories, product pages and navigation are what gets organized. This site went through the same process."
      }
    ],
    "steps": [
      {
        "title": {
          "es": "Inventariar",
          "en": "Inventory"
        },
        "text": {
          "es": "Páginas, enlaces, textos y velocidad, en escritorio y en el teléfono.",
          "en": "Pages, links, copy and speed, on desktop and on the phone."
        }
      },
      {
        "title": {
          "es": "Separar",
          "en": "Separate"
        },
        "text": {
          "es": "Qué se queda, qué se junta y qué se va.",
          "en": "What stays, what is merged and what goes."
        }
      },
      {
        "title": {
          "es": "Reconstruir",
          "en": "Rebuild"
        },
        "text": {
          "es": "Diseño y textos nuevos sobre una base liviana.",
          "en": "New design and copy on a light foundation."
        }
      },
      {
        "title": {
          "es": "Verificar",
          "en": "Verify"
        },
        "text": {
          "es": "Se prueba en varios tamaños y se cuidan los links antiguos.",
          "en": "It is tested at several sizes and old links are taken care of."
        }
      }
    ],
    "includes": [
      {
        "es": "Diagnóstico del sitio actual",
        "en": "Diagnosis of the current site"
      },
      {
        "es": "Estructura y textos nuevos",
        "en": "New structure and copy"
      },
      {
        "es": "Diseño para teléfono y escritorio",
        "en": "Design for phone and desktop"
      },
      {
        "es": "Publicación y revisión en vivo",
        "en": "Launch and live review"
      }
    ],
    "fit": {
      "es": "Empresas con un sitio de varios años que ya no las representa.",
      "en": "Companies with a site several years old that no longer represents them."
    }
  },
  {
    "slug": "equipos",
    "name": {
      "es": "Seguimiento de equipos",
      "en": "Team tracking"
    },
    "line": {
      "es": "Personas, documentos y capacitaciones de una empresa, al día y desde el teléfono.",
      "en": "A company’s people, documents and training, up to date and from a phone."
    },
    "title": {
      "es": "Toda la empresa,<br>al día.",
      "en": "The whole company,<br>up to date."
    },
    "lead": {
      "es": "Un portal privado que reúne la nómina, los documentos vigentes y las capacitaciones de una empresa. Está pensado para abrirse en terreno, desde el teléfono.",
      "en": "A private portal that brings together a company’s staff list, current documents and training. It is designed to be opened on site, from a phone."
    },
    "io": [
      {
        "label": {
          "es": "Entra",
          "en": "In"
        },
        "text": {
          "es": "Nómina, reglamentos y presentaciones",
          "en": "Staff list, rules and presentations"
        }
      },
      {
        "label": {
          "es": "Proceso",
          "en": "Process"
        },
        "text": {
          "es": "Cada actividad se asocia a las personas",
          "en": "Each activity is linked to people"
        }
      },
      {
        "label": {
          "es": "Sale",
          "en": "Out"
        },
        "text": {
          "es": "Historial por persona y registros",
          "en": "History per person and records"
        }
      }
    ],
    "text": [
      {
        "es": "Cada persona de una empresa tiene documentos, capacitaciones y compromisos que hay que mantener vigentes. En carpetas y planillas, saber quién tiene qué toma más tiempo que hacerlo.",
        "en": "Each person in a company has documents, training and commitments that must be kept current. With folders and spreadsheets, knowing who has what takes longer than doing it."
      },
      {
        "es": "El portal responde <strong>dos preguntas</strong>: qué tiene cada persona y qué actividad viene ahora. Los documentos muestran siempre su versión vigente, y las próximas capacitaciones se ordenan por fecha.",
        "en": "The portal answers <strong>two questions</strong>: what each person has and which activity comes next. Documents always show their current version, and upcoming training is ordered by date."
      }
    ],
    "steps": [
      {
        "title": {
          "es": "Reunir",
          "en": "Gather"
        },
        "text": {
          "es": "Nómina y documentos en un solo lugar, con su versión.",
          "en": "Staff list and documents in one place, with their version."
        }
      },
      {
        "title": {
          "es": "Planificar",
          "en": "Plan"
        },
        "text": {
          "es": "Las actividades se reparten en un calendario, por urgencia.",
          "en": "Activities are spread over a calendar, by urgency."
        }
      },
      {
        "title": {
          "es": "Capacitar",
          "en": "Train"
        },
        "text": {
          "es": "Presentaciones claras, con la marca de la empresa.",
          "en": "Clear presentations in the company brand."
        }
      },
      {
        "title": {
          "es": "Registrar",
          "en": "Record"
        },
        "text": {
          "es": "La hoja de registro sale lista para imprimir y firmar.",
          "en": "The record sheet comes out ready to print and sign."
        }
      }
    ],
    "includes": [
      {
        "es": "Ficha por persona",
        "en": "Profile per person"
      },
      {
        "es": "Documentos con control de versión",
        "en": "Version-controlled documents"
      },
      {
        "es": "Calendario de actividades",
        "en": "Activity calendar"
      },
      {
        "es": "Acceso privado por usuario",
        "en": "Private access per user"
      }
    ],
    "fit": {
      "es": "Empresas y asesores que hoy siguen a sus equipos con carpetas y planillas.",
      "en": "Companies and advisors who currently keep track of their teams with folders and spreadsheets."
    }
  }
];

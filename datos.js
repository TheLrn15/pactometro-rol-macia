// ============================================================
//  DATOS DEL PACTÓMETRO — este es el único archivo que editas.
//  Cada partido: { n: "Nombre", e: escaños, c: "#color" }
//  Banderas: guarda las imágenes en la carpeta /banderas
//  (ej. banderas/reino-unido.png). Si falta, se muestra la inicial.
// ============================================================
const P = (n, e, c) => ({ n, e, c });
const vacia = nombre => ({ nombre, partidos: [] });
// Fusiones y escisiones (solo para la pestaña "Comparar elecciones"):
//   DE(partido, "nombre en las elecciones anteriores", ...)
//   Escisión: DE(P("Verdes", 15, "#2e9e5b"), "Progresistas")   → los Verdes salen de los Progresistas
//   Fusión:   DE(P("Frente Unido", 80, "#444"), "Partido A", "Partido B")
// "Anteriores" = el año que aparece justo debajo en la lista "anios". Si el nombre no cambia, no hace falta DE.
const DE = (partido, ...antes) => ({ ...partido, de: antes });
// Independientes: en el pactómetro se suman uno a uno con − y +. Uso: IND(8)
const IND = (e, n = "Independientes") => ({ n, e, c: "#8a8a8a", ind: true });
// Escaños vacantes: se dibujan huecos y no cuentan para la mayoría. Uso: VAC() o VAC(3)
const VAC = (e = 1) => ({ n: e > 1 ? "Vacantes" : "Vacante", e, c: "#999999", v: true });
// Hemiciclo estilo Westminster (forma: "westminster"): Gobierno abajo, Oposición arriba,
// Crossbench a la derecha y Speaker a la izquierda.
//   GOB(P(...))    → partido del gobierno
//   CROSS(P(...))  → partido crossbench
//   Sin marcar     → oposición. IND(...) y VAC(...) van a Crossbench automáticamente.
//   SPK()          → el Speaker (1 escaño, no vota ni cuenta para la mayoría). SPK("Nombre", "#color")
//   Si no marcas ningún GOB, el gobierno es el partido más grande.
const GOB = p => ({ ...p, rol: "gob" });
const CROSS = p => ({ ...p, rol: "cross" });
const SPK = (n = "Speaker", c = "#555555") => ({ n, e: 1, c, spk: true });

const DATOS = [
  { id: "imperio-galactico", pais: "Imperio Galáctico", parlamento: "Asamblea Imperial",
    forma: "rosco",
    camaras: [{ nombre: "Senado Galáctico", anios: [
      { anio: 506, partidos: [
        P("Consejo Imperial", 350, "#E2E2E2"),
        P("Gran Coalición Imperial", 335, "#1D57BA"),
        P("Alianza Rebelde", 127, "#FA2422"),
        P("Partido Justicialista Confederal", 118, "#C358DA"),
        P("Partido Tradición Imperial", 118, "#000000"),
        IND(1)
      ]},
      { anio: 504, partidos: [
        DE(P("Gran Coalición Imperial", 400, "#1D57BA"), "Partido Nacional-Conservador"),
        DE(P("Alianza Rebelde", 60, "#FA2422"), "Frente Popular", "La Libertad Avanza", "Partido Imperial-Comunista"),
        P("Partido Justicialista Confederal", 35, "#C358DA"),
        IND(1)
      ]},
      { anio: 499, partidos: [
	DE(P("Partido Nacional-Conservador", 400, "#257742"), "Galaxia por el Cambio"),
        P("La Libertad Avanza", 152, "#fff51d"),
        P("Partido Sith Oscuro Espacial", 67, "#6d0003"),
        P("Frente Popular", 55, "#ee131b"),
        P("Partido Imperial-Comunista", 8, "#000000"),
        IND(11)
      ]},
      { anio: "498 (c)", partidos: [
	DE(P("Galaxia por el Cambio", 134, "#257742"), "Partido Imperial"),
	DE(P("La Libertad Avanza", 125, "#fff51d"), "La Libertad Avanza", "Partido Conservador Centrista"),
        P("Frente Popular", 32, "#ee131b"),
        P("Partido Imperial-Comunista", 5, "#000000"),
        IND(5)
      ]},
      { anio: "498", partidos: [
	DE(P("Frente Popular", 98, "#ee131b"), "Grupo Progresista"),
        P("Partido Imperial", 69, "#257742"),
        P("La Libertad Avanza", 46, "#fff51d"),
	DE(P("Partido Conservador Centrista", 45, "#1F72DA"), "Grupo Conservador"),
        P("Partido Sith Oscuro Espacial", 18, "#6d0003"),
        P("Partido Imperial-Comunista", 15, "#000000"),
        IND(10)
      ]},
      { anio: "493 (II)", partidos: [
	DE(P("Partido Imperial", 84, "#257742"), "Grupo Imperial"),
        P("Grupo Conservador", 81, "#1F72DA"),
        P("Grupo Socioliberal", 75, "#F1D253"),
        P("Grupo Progresista", 43, "#DD1961"),
        P("Ideológicamente indecisos", 15, "#BD7415"),
        IND(10)
      ]},
      { anio: "493 (I)", partidos: [
        P("Grupo Conservador", 150, "#1F72DA"),
        P("Grupo Socioliberal", 130, "#F1D253"),
        P("Grupo Imperial", 100, "#257742"),
        P("Grupo Progresista", 60, "#DD1961"),
        P("Ideológicamente indecisos", 5, "#BD7415"),
        IND(25)
      ]},
      { anio: "490", partidos: [
        P("Grupo Socioliberal", 215, "#F1D253"),
        P("Grupo Conservador", 153, "#1F72DA"),
        P("Grupo Imperial", 70, "#257742"),
        P("Ideológicamente indecisos", 30, "#BD7415"),
        P("Grupo Progresista", 7, "#DD1961"),
        IND(17)
      ]},
      { anio: "475", partidos: [
        P("Grupo Socioliberal", 200, "#F1D253"),
        P("Grupo Conservador", 85, "#1F72DA"),
        P("Grupo Imperial", 65, "#257742"),
        P("Ideológicamente indecisos", 35, "#BD7415"),
        P("Grupo Progresista", 25, "#DD1961"),
        IND(90)
      ]}
    ]}]},

  // Ejemplo con datos de muestra (sustitúyelos por los tuyos)
{
  id: "reino-unido",
  pais: "Reino Unido",
  parlamento: "Parlamento",
  forma: "westminster", // también se aplica a los parlamentos descentralizados
  camaras: [
    {
      nombre: "Parlamento",
      anios: [
        {
          anio: "2208",
          partidos: [
            GOB(P("Partido Laborista Clarista", 432, "#E4003B")),
            P("Friday North", 132, "#00137F"),
            P("Partido Conservador y Unionista Clarista", 91, "#0087DC"),
            CROSS(P("Sinn Féin", 32, "#326760")),
            SPK() // de muestra: el Speaker
          ]
        },
        {
          anio: "2196",
          partidos: [
            GOB(P("Friday North", 379, "#00137F")),
            P("Partido Conservador y Unionista Clarista", 210, "#0087DC"),
            P("Partido Laborista Clarista", 31, "#E4003B"),
            CROSS(P("Partido Clarista", 30, "#460046")),
            SPK() // de muestra: el Speaker
          ]
        }
      ]
    }
  ],
  subs: {
    titulo: "Parlamentos descentralizados",
    camaras: [
      {
        nombre: "Gran Bretaña",
        partidos: [
          P("Coalición Clarista Democrática", 212, "#F82550"),
          P("Partido Socialista Católico", 50, "#E93A95"),
          P("Sindicato de Campesinos", 30, "#D45659"),
          P("Unión de Trabajadores Industriales", 25, "#B94430"),
          P("Tea Party", 5, "#2296FF")
        ]
      }
    ]
  }
},



{
  id: "estados-unidos",
  pais: "Estados Unidos",
  parlamento: "Congreso",
  camaras: [
    {
      nombre: "Cámara de Representantes",
      anios: [
        {
          anio: "2208",
          partidos: [
            P("Partido Republicano-Demócrata", 3628, "#0000FF"),
            P("Partido Whig", 1372, "#E9EA2A")
          ]
        },
        {
          anio: "2200",
          partidos: [
            P("Partido Republicano-Demócrata", 4862, "#F82625"),
            P("Veronica Party", 105, "#5EBD3D"),
            P("Texas National Party", 33, "#000000")
          ]
        },
        {
          anio: "2200 (c)",
          partidos: [
            P("Partido Republicano-Demócrata", 4867, "#F82625"),
            P("Veronica Party", 208, "#5EBD3D"),
            P("Texas National Party", 105, "#000000")
          ]
        },
        {
          anio: "2194",
          partidos: [
            P("Partido Socialista Obrero Galáctico", 1800, "#8E1907"),
            P("Partido Republicano-Demócrata", 1060, "#0000FF"),
            P("Partido Rapero Americano", 420, "#1E9D2C"),
            P("Partido Obrero de Unificación Proletaria", 398, "#E70906"),
            P("Partido Pacifista de Hippies y Perroflas", 322, "#4ECB89"),
          ]
        }
      ]
    },
    {
      nombre: "Senado",
      anios: [
        {
          anio: "2208",
          partidos: [
            P("Partido Republicano-Demócrata", 650, "#0000FF"),
            P("Partido Whig", 250, "#E9EA2A")
          ]
        },
        {
          anio: "2200",
          partidos: [
            P("Partido Republicano-Demócrata", 825, "#F82625"),
            P("Veronica Party", 110, "#5EBD3D"),
            P("Texas National Party", 65, "#000000")
          ]
        },
        {
          anio: "2200 (c)",
          partidos: [
            P("Partido Republicano-Demócrata", 756, "#F82625"),
            P("Veronica Party", 135, "#5EBD3D"),
            P("Texas National Party", 109, "#000000")
          ]
        }
      ]
    }
  ],
  subs: {
    titulo: "Legislaturas estatales",
    camaras: [
      // California
      {
        nombre: "California",
        camaras: [
          {
            nombre: "Asamblea",
            anios: [
              {
                anio: "505",
                partidos: [
                  P("Partido Republicano-Demócrata de California", 864, "#0000FF"),
                  P("American National Party", 541, "#41CBA7"),
                  P("Californian People's Party", 200, "#AD0097"),
                  P("Coalición de la Unión Proletaria", 25, "#FFD800"),
                  DE(P("Reform California", 18, "#4D0575"), "Centric Party"),
                  P("Whig Party", 10, "#E3FF2A"),
                  P("Wolfering Unida", 10, "#8500E7"),
                  P("Californian National Party", 2, "#1E75BC"),
                  P("Marivaso Existe", 1, "#3f9b44"),
                  P("Alianza Halterista", 1, "#000000")
                ]
              },
              {
                anio: "499",
                partidos: [
                  P("Partido Republicano-Demócrata de California", 791, "#0000FF"),
                  DE(P("American National Party", 485, "#41CBA7"), "Law & Order Coalition"),
                  DE(P("Centric Party", 145, "#42E85A"), "Corpo Party"),
                  P("Californian People's Party", 121, "#AD0097"),
                  P("Coalición de la Unión Proletaria", 61, "#FFD800"),
                  P("Whig Party", 33, "#E3FF2A"),
                  P("Libertarian Party", 21, "#FFFE27"),
                  P("Californian Communist Party", 7, "#F80314"),
                  P("Socialist Californian Party", 6, "#1DA7C3"),
                  P("Los Santos Chad Party", 1, "#3698d5"),
                  P("Marivaso Existe", 1, "#3f9b44")
                ]
              },
              {
                anio: "493",
                partidos: [
                  P("Partido Republicano-Demócrata de California", 500, "#0000FF"),
                  P("Corpo Party", 490, "#808080"),
                  P("Law & Order Coalition", 247, "#00599D"),
                  P("Coalición de la Unión Proletaria", 185, "#FFD800"),
                  P("Californian People's Party", 170, "#AD0097"),
                  P("Partido Nixonista de California", 68, "#F22826"),
                  P("Los Santos Chad Party", 1, "#3698d5"),
                  P("Marivaso Existe", 1, "#3f9b44")
                ]
              }
            ]
          },
          {
            nombre: "Senado",
            anios: [
              {
                anio: "505",
                partidos: [
                  P("Partido Republicano-Demócrata de California", 362, "#0000FF"),
                  P("American National Party", 238, "#41CBA7"),
                  P("Californian People's Party", 84, "#AD0097"),
                  P("Coalición de la Unión Proletaria", 5, "#FFD800"),
                  DE(P("Reform California", 4, "#4D0575"), "Centric Party")
                ]
              },
              {
                anio: "499",
                partidos: [
                  P("Partido Republicano-Demócrata de California", 352, "#0000FF"),
                  DE(P("American National Party", 237, "#41CBA7"), "Law & Order Coalition"),
                  DE(P("Centric Party", 45, "#42E85A"), "Corpo Party"),
                  P("Californian People's Party", 42, "#AD0097"),
                  P("Whig Party", 6, "#E3FF2A"),
                  P("Libertarian Party", 6, "#FFFE27"),
                  P("Coalición de la Unión Proletaria", 5, "#FFD800")
                ]
              },
              {
                anio: "493",
                partidos: [
                  P("Partido Republicano-Demócrata de California", 348, "#0000FF"),
                  P("Corpo Party", 337, "#808080"),
                  P("Law & Order Coalition", 107, "#00599D"),
                  P("Coalición de la Unión Proletaria", 100, "#FFD800"),
                  P("Californian People's Party", 98, "#AD0097"),
                  P("Partido Nixonista de California", 14, "#F22826")
                ]
              }
            ]
          }
        ],
        subs: {
          titulo: "Parlamentos estatales",
          camaras: [
            {
              nombre: "Colorado",
              partidos: [
                P("Partido Republicano-Demócrata de California", 364, "#0000FF"),
                P("Californian People's Party", 85, "#AD0097"),
                P("Reform California", 55, "#4D0575"),
                P("Coalición de la Unión Proletaria", 15, "#FFD800"),
                P("Partido Sionista", 10, "#1F5AA5")
              ]
            },
            {
              nombre: "Japón",
              anios: [
                {
                  anio: 506,
                  partidos: [
                    P("Partido Liberal Democrático - Californian People's Party", 191, "#AD0097"),
                    DE(P("Partido Socialista Japonés - Partido Republicano-Demócrata", 186, "#0000FF"), "Partido Socialista Jarlponés - Partido Republicano-Demócrata"),
                    P("Coalición de la Unión Proletaria - Japón", 3, "#FFD800"),
                    P("Partido Nacionalista Japonés", 1, "#4D0575")
                  ]
                },
                {
                  anio: 499,
                  partidos: [
                    P("Partido Socialista Jarlponés - Partido Republicano-Demócrata", 186, "#0000FF"),
                    P("Partido Conservador y Corporativo - Centric Party", 97, "#42E85A"),
                    P("Partido Liberal Democrático - Californian People's Party", 78, "#AD0097"),
                    P("Partido Libertario de Jarlpón - Whig Party", 1, "#E3FF2A"),
                    P("Coalición de la Unión Proletaria - Japón", 3, "#FFD800")
                  ]
                }
              ]
            },
            {
              nombre: "Wolfering",
              anios: [
                {
                  anio: 506,
                  partidos: [
                    DE(P("Wolfering Unida", 207, "#8500E7"), "Frente Panpopular Panwolferino"),
                    P("Frente Democrático Wolferino", 111, "#237DF7"),
                    P("Coalición de la Unión Proletaria Wolfering", 23, "#FFD800"),
                    P("Alianza Halterista", 15, "#000000")
                  ]
                },
                {
                  anio: 502,
                  partidos: [
                    P("Frente Democrático Wolferino", 160, "#237DF7"),
                    P("Frente Panpopular Panwolferino", 150, "#8500E7"),
                    P("ELWC", 23, "#000000"),
                    P("Coalición de la Unión Proletaria Wolfering", 18, "#FFD800")
                  ]
                },
                {
                  anio: 499,
                  partidos: [
                    P("Frente Panpopular Panwolferino", 185, "#8500E7"),
                    P("Frente Democrático Wolferino", 145, "#237DF7"),
                    P("Coalición de la Unión Proletaria Wolfering", 15, "#FFD800"),
                    P("Partido Nixonista de California - Huarga", 5, "#DE0702")
                  ]
                }
              ]
            }
          ]
        }
      },

      // Nixon D. C.
      {
        nombre: "Nixon D. C.",
        camaras: [
          {
            nombre: "Cámara de Representantes",
            partidos: [
              P("Partido Republicano-Demócrata", 2655, "#0000FF"),
              P("Partido Whig", 345, "#E9EA2A")
            ]
          },
          {
            nombre: "Senado",
            partidos: [
              P("Partido Republicano-Demócrata", 1600, "#0000FF"),
              P("Partido Whig", 100, "#E9EA2A")
            ]
          }
        ]
      },

      // Texas
      {
        nombre: "Texas",
        camaras: [
          {
            nombre: "Cámara de Representantes",
            anios: [
              {
                anio: "2208",
                partidos: [
                  P("Partido Republicano-Demócrata", 600, "#0000FF"),
                  P("Partido Whig", 330, "#E9EA2A")
                ]
              },
              {
                anio: "2201",
                partidos: [
                  P("Partido Republicano-Demócrata", 715, "#F82625"),
                  P("Partido Whig", 215, "#ae489c")
                ]
              },
              {
                anio: "2200",
                partidos: [
                  P("Partido Republicano-Demócrata", 613, "#F82625"),
                  P("Texas National Party", 217, "#000000"),
                  P("Partido Whig", 100, "#ae489c")
          ]
        }
      ]
    },
    {
            nombre: "Senado",
            anios: [
              {
                anio: "2208",
                partidos: [
                  P("Partido Republicano-Demócrata", 110, "#0000FF"),
                  P("Partido Whig", 60, "#E9EA2A")
                ]
              },
              {
                anio: "2201",
                partidos: [
                  P("Partido Republicano-Demócrata", 170, "#F82625"),
                  P("Partido Whig", 150, "#ae489c")
                ]
              },
              {
                anio: "2200",
                partidos: [
                  P("Partido Republicano-Demócrata", 140, "#F82625"),
                  P("Texas National Party", 120, "#000000"),
                  P("Partido Whig", 70, "#ae489c")
                ]
              }
            ]
          }
        ]
      },

      // Florida
      {
        nombre: "Florida",
        camaras: [
          {
            nombre: "Cámara de Representantes",
            anios: [
              {
                anio: "2208",
                partidos: [
                  P("Partido Republicano-Demócrata", 725, "#0000FF"),
                  P("Partido Whig", 205, "#E9EA2A")
                ]
              },
              {
                anio: "2200",
                partidos: [
                  P("Partido Republicano-Demócrata", 156, "#F82625"),
                  P("Miami para Todos", 84, "#FFB901")
          ]
        }
      ]
    },
    {
            nombre: "Senado",
            anios: [
              {
                anio: "2208",
                partidos: [
                  P("Partido Republicano-Demócrata", 250, "#0000FF"),
                  P("Partido Whig", 50, "#E9EA2A")
                ]
              },
              {
                anio: "2200",
                partidos: [
                  P("Partido Republicano-Demócrata", 52, "#F82625"),
                  P("Miami para Todos", 28, "#FFB901")
                ]
              }
            ]
          }
        ]
      },

      // Nueva Nueva York
      {
        nombre: "Nueva Nueva York",
        camaras: [
          {
            nombre: "Cámara de Representantes",
            partidos: [
              P("Partido Republicano-Demócrata", 650, "#0000FF"),
              P("Partido Whig", 50, "#E9EA2A")
            ]
          },
          {
            nombre: "Senado",
            partidos: [
              P("Partido Republicano-Demócrata", 500, "#0000FF"),
              P("Partido Whig", 100, "#E9EA2A")
            ]
          }
        ]
      },

      // Illinois
      {
        nombre: "Illinois",
        camaras: [
          {
            nombre: "Cámara de Representantes",
            partidos: [
              P("Partido Republicano-Demócrata", 80, "#0000FF"),
              P("Partido Whig", 20, "#E9EA2A")
            ]
          },
          {
            nombre: "Senado",
            partidos: [
              P("Partido Republicano-Demócrata", 20, "#0000FF"),
              P("Partido Whig", 3, "#E9EA2A")
            ]
          }
        ]
      }
    ]
  }
},

{
  id: "union-proletaria",
  pais: "Unión Proletaria",
  parlamento: "Sophiet Supremo",
camaras: [
  {
    nombre: "Sophiet de la Unión",
    anios: [
      {
        anio: 2214,
        partidos: [
          P("Unión Democrática Conspiranoica", 476, "#003FEC"),
          P("Partido Demócrata ", 421, "#1DB4FF"),
          P("Partido Comunista de la Unión Proletaria ", 165, "#F42F1F"),
          P("Partido Nacional-Comunista", 73, "#821B1C"),
          P("Unión Grande y Libre", 42, "#1C7BA9"),
          P("Frente Nacional", 41, "#0068B9"),
          P("Alianza Pedrina", 1, "#0045C6"),
          P("Eiwa Libre", 1, "#1AB3EF")
        ]
      },
      {
        anio: 2208,
        partidos: [
          P("Partido Comunista de la Unión Proletaria ", 490, "#F42F1F"),
          P("Unión Democrática Conspiranoica", 288, "#003FEC"),
          P("Partido Popular Proletario ", 202, "#17B5FE"),
          P("Unión Grande y Libre", 102, "#1C7BA9"),
          P("Partido Demócrata ", 71, "#1DB4FF"),
          P("Partido Nacional-Comunista", 46, "#821B1C"),
          P("Ahora Socialismos", 21, "#0068B9")
        ]
      }
    ]
  },
  {
    nombre: "Sophiet de las Nacionalidades",
    anios: [
      {
        anio: 2214,
        partidos: [
          P("Partido Demócrata ", 265, "#1DB4FF"),
          P("Unión Democrática Conspiranoica", 233, "#003FEC"),
          P("Partido Comunista de la Unión Proletaria ", 85, "#F42F1F"),
          P("Partido Nacional-Comunista", 45, "#821B1C"),
          P("Unión Grande y Libre", 20, "#1C7BA9"),
          P("Frente Nacional", 10, "#0068B9"),
          P("Alianza Pedrina", 1, "#0045C6"),
          P("Eiwa Libre", 1, "#1AB3EF")
        ]
      },
      {
        anio: 2208,
        partidos: [
          P("Partido Comunista de la Unión Proletaria ", 262, "#F42F1F"),
          P("Partido Popular Proletario ", 152, "#17B5FE"),
          P("Unión Democrática Conspiranoica", 149, "#003FEC"),
          P("Partido Demócrata ", 40, "#1DB4FF"),
          P("Unión Grande y Libre", 32, "#1C7BA9"),
          P("Partido Nacional-Comunista", 19, "#821B1C"),
          P("Ahora Socialismos", 6, "#0068B9")
        ]
      }
    ]
  }
],
  subs: {
    titulo: "Legislaturas estatales",
    camaras: [
      {
        nombre: "Pedro Sánchez",
        camaras: [
          {
            nombre: "Parlamento",
               anios: [
                {
                 anio: 2214,
            partidos: [
	      P("Partido Fénix", 245, "#FF8806"),
              P("Partido Demócrata de Pedro Sánchez", 155, "#1DB4FF"),
              P("Unión Democrática Conspiranoica", 155, "#003FEC"),
              P("Partido Comunista de la Unión Proletaria", 31, "#F42F1F"),
              P("Alianza Pedrina", 25, "#0045C6"),
              P("Unión Grande y Libre", 11, "#1C7BA9"),
              P("Frente Nacional", 10, "#2B00C8"),
              P("Eiwa Libre", 6, "#1AB3EF"),
          P("Partido Nacional-Comunista", 5, "#821B1C")
            ]
	   },
                {
                  anio: 2212,
                  partidos: [
                    DE(
                      P("Partido Demócrata de Pedro Sánchez", 291, "#1DB4FF"),
                      "Partido Popular Proletario"
                    ),
                    P("Unión Democrática Conspiranoica", 172, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 60, "#F42F1F"),
                    P("Alianza Pedrina", 50, "#0045C6"),
                    P("Eiwa Libre", 30, "#1AB3EF"),
                    P("Frente Nacional", 21, "#2B00BF"),
                    P("Unión Grande y Libre", 20, "#1C7BA9")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 120, "#F42F1F"),
                    P("Partido Popular Proletario", 345, "#1DB4FF"),
                    P("Unión Democrática Conspiranoica", 136, "#003FEC"),
                    P("Partido Nacional-Comunista", 20, "#821B1C"),
                    P("Partido Socialista Obrero Proletario", 5, "#F3A716")
                  ]
                }
              ]
          }
        ],
        subs: {
          titulo: "Parlamentos estatales",
          camaras: [
              {
              nombre: "Eldia",
               anios: [
                {
                 anio: 2209,
                  partidos: [
                    P("Sindicato Eldiano de Socialismo Redentor - Unión Democrática Conspiranoica", 15, "#003FEC"),
                    P("Partido Demócrata Proletario Eldiano - Partido Demócrata", 10, "#1DB4FF"),
                    P("Partido Nacional Socialista Eldiano", 3, "#985252")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Falange Eldiana", 10, "#985252"),
                    P("Sindicato Eldiano de Socialismo Redentor - Unión Democrática Conspiranoica", 5, "#003FEC")
                  ]
                }
              ]
            },
            {
              nombre: "Elvisland",
              partidos: [
          	P("Partido Comunista de la Unión Proletaria ", 120, "#F42F1F"),
          	P("Partido Popular Proletario ", 60, "#17B5FE"),
          	P("Unión Democrática Conspiranoica", 52, "#003FEC"),
          	P("Partido Socialista Obrero Proletario", 15, "#FF8800"),
          	P("Skratzels", 25, "#5EBD3D")
              ]
            },
            {
              nombre: "Miaurly",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Frente Nacional", 90, "#0068B9"),
                    P("Frente Popular Miaurliano", 84, "#8B49E0"),
                    P("Partido Demócrata Miaurliano", 10, "#1DB4FF")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    DE(P("Frente Popular Miaurliano", 80, "#8B49E0"),
                      "Partido Socialista Obrero de Miaurly",
                      "Partido Socialista Obrero Proletario",
                      "Partido Democrático de Miaurliano"),
                    P("Frente Nacional", 71, "#0068B9"),
                    P("Partido Demócrata Miaurliano", 33, "#1DB4FF")
                  ]
                },
                {
                  anio: 2206,
                  partidos: [
                    P("Frente Nacional", 105, "#0068B9"),
                    P("Partido Demócrata Miaurliano", 32, "#1DB4FF"),
                    P("Partido Socialista Obrero de Miaurly", 25, "#F42F1F"),
                    P("Partido Democrático de Miaurliano", 25, "#003FEC"),
                    P("Partido Socialista Obrero Proletario", 10, "#FD870B")
                  ]
                }
              ]
            },
            {
              nombre: "Nueva Alcafrán",
              partidos: [
                P("Partido Demócrata de Nueva Alcafrán", 95, "#1DB4FF"),
                P("Unión Democrática Conspiranoica", 88, "#003FEC"),
                P("Partido Socialista de Nueva Alcafrán - Partido Comunista de la Unión Proletaria", 75, "#F42F1F"),
                P("Unión de Nueva Alcafrán Grande y Libre", 20, "#1C7BA9"),
                P("Alianza Pedrina de Nueva Alcafrán", 15, "#0045C6"),
                P("Frente Nacional", 7, "#2B00BF")
              ]
            }
          ]
        }
      },
      {
        nombre: "Andalucía",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    DE(
                      P("Partido Demócrata Andaluz", 755, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Partido Comunista de la Unión Proletaria", 250, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 180, "#003FEC")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Popular Proletario", 750, "#1DB4FF"),
                    P("Partido Comunista de la Unión Proletaria", 255, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 175, "#003FEC"),
                    P("Partido Nacional-Comunista", 5, "#821B1C")
                  ]
                },
        ]
      },
      {
        nombre: "Área de los Tres Estados",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 361, "#F42F1F"),
                    P("Partido Demócrata del Área de los Tres Estados", 130, "#1DB4FF"),
                    P("Unión Democrática Conspiranoica", 102, "#003FEC"),
                    P("Partido Nacional-Comunista", 15, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 320, "#F42F1F"),
                    P("Partido Demócrata del Área de los Tres Estados", 160, "#1DB4FF"),
                    P("Unión Democrática Conspiranoica", 102, "#003FEC"),
                    P("Partido Nacional-Comunista", 25, "#821B1C")
                  ]
                },
        ]
      },
{
  nombre: "Arstotzka",
  anios: [
    {
      anio: 2212,
      partidos: [
        P("Partido Comunista de la Unión Proletaria", 137, "#F42F1F"),
        P("Unión Democrática Conspiranoica", 81, "#003FEC"),
        DE(
          P("Partido Demócrata de Arstotzka", 50, "#1DB4FF"),
          "Partido Popular Proletario"
        )
      ]
    },
    {
      anio: 2208,
      partidos: [
        P("Partido Comunista de la Unión Proletaria", 120, "#F42F1F"),
        P("Partido Popular Proletario", 105, "#1DB4FF"),
        P("Unión Democrática Conspiranoica", 35, "#003FEC"),
        P("Partido Nacional-Comunista", 6, "#821B1C"),
        P("Partido Socialista Obrero Proletario", 3, "#F3A716")
      ]
    }
  ]
},
      {
        nombre: "Bueldavia",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 93, "#003FEC"),
                    P("Unión Grande y Libre", 58, "#1C7BA9"),
                    DE(
                      P("Partido Demócrata Bueldavo", 30, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Partido Comunista de la Unión Proletaria", 28, "#F42F1F")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 86, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 41, "#F42F1F"),
                    P("Partido Nacional Bueldavo", 36, "#FFC502"),
                    P("Partido Popular Proletario", 34, "#1DB4FF"),
        	    P("Partido Nacional-Comunista", 7, "#821B1C"),
        	    P("Partido Socialista Obrero Proletario", 5, "#F3A716")
                  ]
                },
        ]
      },
      {
        nombre: "Catalunya",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    DE(
                      P("Partido Demócrata Catalán", 487, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Partido Comunista de la Unión Proletaria", 305, "#F42F1F"),
          	    P("Unión Democrática Conspiranoica", 221, "#003FEC"),
          	    P("Partido Socialista Obrero Proletario", 80, "#F3A716"),
          	    P("Partido Nacional-Comunista", 15, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Popular Proletario", 64, "#1DB4FF"),
                    P("Partido Comunista de la Unión Proletaria", 319, "#F42F1F"),
          	    P("Unión Democrática Conspiranoica", 89, "#003FEC"),
          	    P("Convergència Democràtica de Catalunya", 380, "#00E7B6"),
          	    P("Partido Socialista Obrero Proletario", 125, "#F3A716"),
          	    P("Partido Nacional-Comunista", 25, "#821B1C")
                  ]
                },
        ]
      },
      {
        nombre: "Chaina",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 355, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 301, "#F42F1F"),
                    DE(
                      P("Partido Demócrata Chaino", 100, "#1DB4FF"),
                      "Partido Popular Proletario"
		    )
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 320, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 285, "#F42F1F"),
                    P("Partido Popular Proletario", 160, "#1DB4FF")
                  ]
                },
        ]
      },
      {
        nombre: "Cubazuela",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 146, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 60, "#F42F1F"),
                    DE(
                      P("Partido Demócrata de Cubazuela", 50, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Partido Nacional-Comunista", 21, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Popular Proletario", 135, "#1DB4FF"),
                    P("Partido Comunista de la Unión Proletaria", 65, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 45, "#003FEC"),
                    P("Partido Nacional-Comunista", 32, "#821B1C")
                  ]
                },
        ]
      },
      {
        nombre: "Elsweyr",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 252, "#003FEC"),
                    P("Unión Grande y Libre", 82, "#1C7BA9"),
                    P("Partido Comunista de la Unión Proletaria", 74, "#F42F1F"),
                    P("Frente Nacional", 70, "#000000"),
                    P("Partido Demócrata de Elsweyr", 63, "#1DB4FF"),
                    P("Partido Nacional-Comunista", 6, "#821B1C")
                  ]
                },
                {
                  anio: 2209,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 208, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 85, "#F42F1F"),
                    P("Unión Grande y Libre", 75, "#1C7BA9"),
                    DE(
                      P("Partido Demócrata de Elsweyr", 71, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Frente Nacional", 64, "#000000"),
                    P("Partido Nacional-Comunista", 34, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Frente Nacional", 256, "#1C7BA9"),
                    P("Unión Democrática Conspiranoica", 163, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 75, "#F42F1F"),
                    P("Partido Popular Proletario", 27, "#1DB4FF"),
                    P("Partido Nacional-Comunista", 16, "#821B1C")
                  ]
                },
        ]
      },
      {
        nombre: "España",
              anios: [
                {
                  anio: 2212,
                  partidos: [
          	    P("Partido Comunista de la Unión Proletaria", 152, "#F42F1F"),
          	    P("Unión Democrática Conspiranoica", 100, "#003FEC"),
          	    P("Partido Demócrata Español", 128, "#1DB4FF"),
          	    P("Partido Nacional-Comunista", 5, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
          	    P("Partido Comunista de la Unión Proletaria", 145, "#F42F1F"),
          	    P("Unión Democrática Conspiranoica", 98, "#003FEC"),
          	    P("Partido Demócrata Español", 127, "#1DB4FF"),
          	    P("Partido Nacional-Comunista", 15, "#821B1C")
                  ]
                },
        ]
      },
      {
        nombre: "Galiza",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    DE(
                      P("Partido Demócrata Gallego", 301, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Unión Democrática Conspiranoica", 137, "#003FEC"),
		    P("Partido Comunista de la Unión Proletaria", 110, "#F42F1F")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Popular Proletario", 350, "#1DB4FF"),
                    P("Partido Comunista de la Unión Proletaria", 120, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 72, "#003FEC"),
                    P("Partido Nacional-Comunista", 5, "#821B1C")
                  ]
                },
        ]
      },
      {
        nombre: "Gavilonia",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    DE(
                      P("Partido Demócrata de Gavilonia", 100, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Unión Democrática Conspiranoica", 46, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 34, "#F42F1F")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido de la Gobernación", 106, "#616161"),
                    P("Partido Popular Proletario", 32, "#1DB4FF"),
                    P("Partido Comunista de la Unión Proletaria", 25, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 16, "#003FEC"),
                    P("Partido Nacional-Comunista", 1, "#821B1C")
                  ]
                },
        ]
      },
      {
        nombre: "Germania",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 566, "#003FEC"),
                    DE(
                      P("Partido Demócrata Germano", 350, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Partido Comunista de la Unión Proletaria", 320, "#F42F1F"),
                    P("Partido Nacional-Comunista", 12, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 526, "#003FEC"),
                    P("Partido Popular Proletario", 355, "#1DB4FF"),
                    P("Partido Comunista de la Unión Proletaria", 315, "#F42F1F"),
                    P("Partido Nacional-Comunista", 52, "#821B1C"),
                  ]
                },
        ]
      },
      {
        nombre: "Invernalia",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 470, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 175, "#003FEC"),
                    DE(
                      P("Partido Demócrata de Invernalia", 148, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Partido Nacional-Comunista", 37, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 526, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 134, "#003FEC"),
                    P("Partido Popular Proletario", 128, "#1DB4FF"),
                    P("Partido Nacional-Comunista", 52, "#821B1C")
                  ]
                },
        ]
      },
      {
        nombre: "Itolia",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 328, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 320, "#003FEC"),
                    DE(
                      P("Partido Demócrata Itoilano", 45, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 350, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 308, "#F42F1F"),
                    P("Partido Popular Proletario", 25, "#1DB4FF"),
                    P("Partido Nacional-Comunista", 10, "#821B1C")
                  ]
                },
        ]
      },
      {
        nombre: "Jakelandia",
        partidos: [
          P("Partido Demócrata de Jakelandia", 164, "#1DB4FF"),
          P("Partido Comunista de la Unión Proletaria", 90, "#F42F1F"),
          P("Unión Democrática Conspiranoica", 36, "#003FEC"),
          P("Unión Grande y Libre", 20, "#1C7BA9")
        ]
      },
      {
        nombre: "Jarlpón",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 182, "#003FEC"),
                    DE(
                      P("Partido Demócrata Jarlponés", 106, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Partido Comunista de la Unión Proletaria", 100, "#F42F1F"),
                    P("Partido Nacional-Comunista", 25, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 325, "#F42F1F"),
                    P("Partido Popular Proletario", 56, "#1DB4FF"),
                    P("Unión Democrática Conspiranoica", 72, "#003FEC"),
                    P("Partido Nacional-Comunista", 10, "#821B1C"),
                  ]
                },
        ]
      },
      {
        nombre: "La Mancha",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    DE(
                      P("Partido Demócrata de La Mancha", 180, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Unión Democrática Conspiranoica", 106, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 48, "#F42F1F")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("CDM", 141, "#53A272"),
                    P("Partido Popular Proletario", 83, "#1DB4FF"),
                    P("Unión Democrática Conspiranoica", 62, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 48, "#F42F1F"),
        	    P("Partido Socialista Obrero Proletario", 5, "#F3A716")
                  ]
                },
        ]
      },
      {
        nombre: "Nilfgaard",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    DE(P("Unión Grande y Libre", 353, "#1C7BA9"),
                      "Partido Wahabista de Nilfgaard",),
                    P("Unión Democrática Conspiranoica", 290, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 135, "#F42F1F"),
                    DE(P("Partido Demócrata de Nilfgaard", 108, "#1DB4FF"),
                      "Partido Popular Proletario",)
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Wahabista de Nilfgaard", 253, "#1C7BA9"),
                    P("Unión Democrática Conspiranoica", 240, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 235, "#F42F1F"),
                    P("Partido Popular Proletario", 112, "#1DB4FF"),
                    P("Partido Socialista Obrero Proletario", 46, "#F3A716"),
                  ]
                },
        ]
      },
      {
        nombre: "Nova",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 215, "#003FEC"),
                    DE(
                      P("Partido Demócrata Novano", 74, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Partido Comunista de la Unión Proletaria", 62, "#F42F1F"),
                    P("Partido Nacional-Comunista", 30, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 185, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 72, "#F42F1F"),
                    P("Partido Popular Proletario", 64, "#1DB4FF"),
                    P("Partido Nacional-Comunista", 50, "#821B1C"),
                    P("Partido Socialista Obrero Proletario", 10, "#F3A716")
                  ]
                },
        ]
      },
      {
        nombre: "Mercurio",
        partidos: [
          P("Unión de Brujas Libres - Unión Democrática Conspiranoica", 185, "#003FEC"),
          P("Alianza Astacassia - Partido Demócrata", 93, "#1DB4FF"),
          P("Partido Corporativo - Unión Grande y Libre", 64, "#1C7BA9"),
          P("Partido Moderado Mercuriano - Partido Comunista de la Unión Proletaria", 30, "#FD4A8B")
        ]
      },
      {
        nombre: "Peasa",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Unión Grande y Libre", 200, "#1C7BA9"),
                    P("Unión Democrática Conspiranoica", 184, "#003FEC"),
                    DE(
                      P("Partido Demócrata de Peasa", 60, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Partido Comunista de la Unión Proletaria", 30, "#F42F1F"),
                    P("Partido Nacional-Comunista", 25, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Nacional-Comunista", 340, "#821B1C"),
                    P("Unión Democrática Conspiranoica", 102, "#003FEC"),
                    P("Partido Popular Proletario", 32, "#1DB4FF"),
                    P("Partido Comunista de la Unión Proletaria", 25, "#F42F1F")
                  ]
                },
        ]
      },
      {
        nombre: "Pedrogrado",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    DE(P("Partido Demócrata de Pedrogrado", 140, "#1DB4FF"),
                      "JAMONCITO",),
                    P("Partido Comunista de la Unión Proletaria", 93, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 60, "#003FEC")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("JAMONCITO", 86, "#5EBD3D"),
                    P("Partido Comunista de la Unión Proletaria", 85, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 77, "#003FEC"),
          	    P("Partido Popular Proletario", 41, "#1DB4FF"),
                  ]
                },
        ]
      },
      {
        nombre: "Poñen",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 314, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 181, "#F42F1F"),
                    DE(
                      P("Partido Demócrata de Poñen", 120, "#1DB4FF"),
                      "Partido Popular Proletario"
		    )
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 320, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 225, "#003FEC"),
                    P("Partido Popular Proletario", 155, "#1DB4FF"),
                    P("Partido Nacional-Comunista", 15, "#821B1C")
                  ]
                },
        ]
      },
      {
        nombre: "Pravda",
        partidos: [
          P("Partido Comunista de la Unión Proletaria", 180, "#F42F1F"),
          P("Unión Democrática Conspiranoica", 84, "#003FEC"),
          P("Partido Nacional-Comunista", 65, "#821B1C"),
          P("Unión Grande y Libre", 30, "#1C7BA9"),
          P("Partido Demócrata de Pravda", 21, "#1DB4FF")
        ]
      },
      {
        nombre: "Reino Desunido",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 128, "#F42F1F"),
                    DE(
                      P("Partido Demócrata de Invernalia", 61, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Unión Democrática Conspiranoica", 31, "#003FEC"),
                    P("Partido Nacional-Comunista", 6, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 127, "#F42F1F"),
                    P("Partido Popular Proletario", 58, "#1DB4FF"),
                    P("Unión Democrática Conspiranoica", 34, "#003FEC"),
                    P("Partido Nacional-Comunista", 12, "#821B1C"),
                  ]
                },
        ]
      },
      {
        nombre: "Rumanía",
        partidos: [
          P("Unión Democrática Conspiranoica", 297, "#003FEC"),
          P("Partido Demócrata Rumano", 250, "#1DB4FF"),
          P("Partido Comunista de la Unión Proletaria", 100, "#F42F1F"),
          P("Partido Nacional-Comunista", 75, "#821B1C")
        ]
      },
      {
        nombre: "Rusia",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 510, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 330, "#003FEC"),
                    P("Partido Nacional-Comunista", 100, "#821B1C"),
                    DE(
                      P("Partido Demócrata Ruso", 72, "#1DB4FF"),
                      "Partido Popular Proletario"
		    )
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 150, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 824, "#F42F1F"),
                    P("Partido Popular Proletario", 27, "#1DB4FF"),
                    P("Partido Nacional-Comunista", 120, "#821B1C"),
                    P("Unión Ucraniana", 106, "#AEA000")
                  ]
                },
        ]
      },
      {
        nombre: "Téxico",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 216, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 184, "#003FEC"),
                    DE(
                      P("Partido Demócrata Texicano", 56, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
          	    P("Partido Nacional-Comunista", 5, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 320, "#F42F1F"),
                    P("Partido Popular Proletario", 51, "#1DB4FF"),
                    P("Unión Democrática Conspiranoica", 42, "#003FEC"),
                    P("Partido Nacional-Comunista", 12, "#821B1C"),
                    P("Partido Socialista Obrero Proletario", 15, "#F3A716")
                  ]
                },
        ]
      },
      {
        nombre: "Trenezuela",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                   P("Unión Democrática Conspiranoica", 100, "#003FEC"),
                    DE(
                      P("Partido Demócrata Trenezolano", 35, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                    P("Partido Comunista de la Unión Proletaria", 25, "#F42F1F"),
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 65, "#F42F1F"),
                    P("Partido Popular Proletario", 54, "#1DB4FF"),
                    P("Unión Democrática Conspiranoica", 23, "#003FEC"),
                    P("Partido Nacional-Comunista", 5, "#821B1C")
                  ]
                },
        ]
      },
      {
        nombre: "Tuba",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 100, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 50, "#F42F1F"),
                    DE(
                      P("Partido Demócrata de Tuba", 43, "#1DB4FF"),
                      "Partido Popular Proletario"
		    ),
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Partido Comunista de la Unión Proletaria", 125, "#F42F1F"),
                    P("Partido Popular Proletario", 36, "#1DB4FF"),
                    P("Unión Democrática Conspiranoica", 27, "#003FEC"),
                    P("Partido Nacional-Comunista", 5, "#821B1C")
                  ]
                },
        ]
      },
      {
        nombre: "Ucrania",
        camaras: [
          {
            nombre: "Rada Suprema",
            anios: [
              {
                anio: 2212,
                partidos: [
                  P("Servidor del Pueblo Ucraniano", 135, "#2577FF"),
                  DE(P("UCD Ucrania", 42, "#003FEC"),
                    "Partido Demócrata de Ucrania"),
                  P("Partido Comunista de Ucrania", 25, "#F42F1F"),
                  P("Partido Nacional-Comunista Ruso de Ucrania", 15, "#821B1C")
                ]
              },
              {
                anio: 2208,
                partidos: [
                  P("Servidor del Pueblo Ucraniano", 130, "#2577FF"),
                  P("Partido Demócrata de Ucrania", 42, "#003FEC"),
                  P("Partido Nacional-Comunista Ruso de Ucrania", 30, "#821B1C"),
                  P("Partido Comunista de Ucrania", 25, "#F42F1F"),
                  P("Partido Popular de Ucrania", 5, "#1DB4FF")
                ]
              }
            ]
          }
        ]
      },
      {
        nombre: "Valiria",
              anios: [
                {
                  anio: 2212,
                  partidos: [
          	    P("Partido Nacional Valirio", 169, "#0073E0"),
                    P("Partido Demócrata de Valiria", 151, "#1DB4FF"),
                    P("Partido Comunista de la Unión Proletaria", 140, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 120, "#003FEC"),
                    P("Partido Nacional-Comunista", 25, "#821B1C")
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
          	    P("Partido Nacional Valirio", 156, "#0073E0"),
                    P("Partido Demócrata de Valiria", 106, "#1DB4FF"),
                    P("Partido Comunista de la Unión Proletaria", 135, "#F42F1F"),
                    P("Unión Democrática Conspiranoica", 120, "#003FEC"),
                    P("Partido Nacional-Comunista", 52, "#821B1C"),
                    P("Partido Socialista Obrero Proletario", 35, "#F3A716")
                  ]
                },
        ]
      },
      {
        nombre: "Yummoslavia",
              anios: [
                {
                  anio: 2212,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 186, "#003FEC"),
                    P("Partido Comunista de la Unión Proletaria", 37, "#F42F1F"),
                    DE(
                      P("Partido Demócrata de Yummoslavia", 42, "#1DB4FF"),
                      "Partido Popular Proletario"
		    )
                  ]
                },
                {
                  anio: 2208,
                  partidos: [
                    P("Unión Democrática Conspiranoica", 186, "#003FEC"),
                    P("Partido Popular Proletario", 42, "#1DB4FF"),
                    P("Partido Comunista de la Unión Proletaria", 37, "#F42F1F")
                  ]
                },
        ]
      }
    ]
  }
},

  { id: "estados-unidos-latinos", pais: "Estados Unidos Latinos", parlamento: "Parlamento",
    camaras: [{ nombre: "Parlamento", partidos: [
      P("Partido Justicialista", 62, "#0ECBF1"), P("Movimiento de Regeneración Nacional", 60, "#FA4443"),
      P("La Libertad Avanza", 38, "#F0E22A") ] }] },

  { id: "republica-federal-galactica", pais: "República Federal Galáctica", parlamento: "Soviet Supremo",
    camaras: [
      { nombre: "Duma Estatal", partidos: [
        P("Galaxia Unida", 150, "#035CB6"),
        P("Partido Nixonista Galáctico", 82, "#2900BC"),
        P("Partido Liberal de Lothal", 20, "#09AA64"),
      ]}]},

  { id: "asgard", pais: "Asgard", parlamento: "Storting",
  camaras: [
    {
      partidos: [
        P("Falange Harmónica Asgardiana", 70, "#36BBC4"),
        P("Partido Laborista Asgardiano", 40, "#D23232"),
        P("Partido Experto de Obreros y Campesinos", 8, "#9D1B1B"),
        P("Partido Fonsequista de Asgard", 3, "#57AEFE"),
        P("Partido del Legado de Odín", 3, "#E17D05"),
        P("Partido Vikingo del Centro Asgardiano", 1, "#3AA146")
      ]
    }
  ]
},
  { id: "primera-republica-galactica", pais: "Primera República Galáctica", parlamento: "Senado Galáctico",
    forma: "rosco",
    camaras: [{ nombre: "Senado Galáctico", partidos: [
      P("Primera Orden", 215, "#000000"), P("Partido Conservador Nacional de Gromblom", 115, "#078695"),
      P("Partido Liberal", 34, "#F2BA0D"), P("Partido Socialista Obrero Espacial", 25, "#FE0000"), P("Partido Nazi", 20, "#07AB64"), P("Partido Proletario Galáctico", 7, "#B82A29"), P("Partido Nixonista Espacial", 7, "#145AE0"), P("Partido Clarista Gromblomita", 7, "#FF5C62") ] }] },
  { id: "ummah", pais: "Principado Unido de Ummah", parlamento: "Parlamento",
    camaras: [vacia("Parlamento")] },
  { id: "kessel", pais: "Kessel", parlamento: "Asamblea Nacional",
    camaras: [{ nombre: "Asamblea Nacional", partidos: [
      P("Partido Demócrata de Kessel", 161, "#152384"), P("Partido del Poder Popular", 109, "#E61E2B"),
      P("Partido para la Reconstrucción de Kessel", 12, "#0073CF"), P("Partido Progresista", 4, "#D6001C"),
      P("Partido de la Reforma", 3, "#FF7210"),
      P("Partido de la Renta Básica", 1, "#00D2C3"),
      P("Partido Socialdemócrata", 1, "#F58400"),
      IND(8),                             // 8 asamblearios independientes (se suman con − y +)
      VAC(1)                              // 1 escaño vacante
    ] }] },

  { id: "beleriand", pais: "Beleriand", parlamento: "Parlamento",
    camaras: [{ nombre: "Parlamento", anios: [
      { anio: "504", partidos: [
        P("Partido Radical Beleriandés", 51, "#1AA7EE"),
        P("La PSOE", 25, "#1C21D3"),	
        P("Falange Harmónica Élfica", 20, "#2DD7E8"),
        P("Frente Popular", 18, "#CA1A1C"),
        IND(6)                             // 6 asamblearios independientes (se suman con − y +)
      ]},
      { anio: "502 II", partidos: [
        P("Frente Popular Élfico", 62, "#1C21D3"),
        P("Partido Radical Beleriandés", 40, "#1AA7EE"),
        P("Falange Harmónica Élfica", 11, "#2DD7E8"),
        P("Partido del Círculo Sagrado", 5, "#007A86"),
        IND(2)                             // 2 asamblearios independientes (se suman con − y +)
      ]},
      { anio: "502 I", partidos: [
        DE(P("Frente Popular Élfico", 63, "#1C21D3"), "Partido Nixonista Élfico"),
        P("Partido Radical Beleriandés", 49, "#1AA7EE"),
        P("Partido del Círculo Sagrado", 5, "#007A86"),
        IND(3)                             // 3 asamblearios independientes (se suman con − y +)
      ]},
      { anio: "498", partidos: [
        P("Partido Nixonista Élfico", 61, "#1C21D3"),
        P("Partido Nacional Tekulo", 47, "#05F9BF"),
        P("Partido de los Elfos Centristas", 45, "#00A8E1"),
        P("Partido Laborista Tekulo", 36, "#ED5959"),
        IND(11)                             // 11 asamblearios independientes (se suman con − y +)
      ]}
    ]}]},


{
  id: "reich-germano",
  pais: "Reich Federal Germano",
  parlamento: "Parlamento",
  camaras: [
    {
      nombre: "Reichstag",
      anios: [
        {
          anio: "506",
          partidos: [
            P("Christlich Demokratische Union", 296, "#000000"),
            P("Nixonische Partei Deutschlands", 251, "#0000FF"),
            P("Sozialdemokratische Partei Deutschlands", 147, "#E30013"),
            DE(P("Alternative für Deutschland", 75, "#00ADEF"), "Nationalsozialistische Deutsche Arbeiterpartei"),
            P("Freie Demokratische Partei", 25, "#FFD600"),
            P("Sozialistische Einheitspartei Deutschlands", 24, "#DC241F"),
            P("Nationale Partei der Ordnung", 10, "#AEAEAE"),
            P("Baviera Unida", 5, "#0098D4"),
            P("Unión Austríaca", 5, "#C2C6D7"),
            P("Kommunistische Partei des Deutschen Volkes", 1, "#770000")
          ]
        },
        {
          anio: "504 (II)",
          partidos: [
            P("Christlich Demokratische Union", 261, "#000000"),
            P("Nixonische Partei Deutschlands", 161, "#0000FF"),
            P("Sozialdemokratische Partei Deutschlands", 100, "#E30013"),
            P("Nationalsozialistische Deutsche Arbeiterpartei", 55, "#934A06"),
            P("Freie Demokratische Partei", 20, "#FFD600"),
            P("Neu Hydra", 19, "#000000"),
            P("Baviera Unida", 8, "#0098D4"),
            P("Unión Austríaca", 7, "#C2C6D7")
          ]
        },
        {
          anio: "504 (I)",
          partidos: [
            P("Christlich Demokratische Union", 226, "#000000"),
            P("Nixonische Partei Deutschlands", 138, "#0000FF"),
            P("Sozialdemokratische Partei Deutschlands", 120, "#E30013"),
            P("Nationalsozialistische Deutsche Arbeiterpartei", 72, "#934A06"),
            P("Neu Hydra", 30, "#000000"),
            P("Freie Demokratische Partei", 25, "#FFD600"),
            P("Unión Austríaca", 10, "#C2C6D7"),
            P("Baviera Unida", 9, "#0098D4")
          ]
        }
      ]
    },
    {
      nombre: "Bundesrat",
      partidos: [
        P("Christlich Demokratische Union", 540, "#000000"),
        P("Nixonische Partei Deutschlands", 335, "#0000FF"),
        P("Sozialdemokratische Partei Deutschlands", 255, "#E30013"),
        P("Alternative für Deutschland", 40, "#00ADEF"),
        P("Freie Demokratische Partei", 10, "#FFD600"),
        P("Sozialistische Einheitspartei Deutschlands", 5, "#DC241F"),
        P("Baviera Unida", 5, "#0098D4"),
        P("Unión Austríaca", 5, "#C2C6D7")
      ]
    }
  ],
  subs: {
    titulo: "Parlamentos estatales",
    camaras: [
      {
        nombre: "Brandeburgo",
        anios: [
          {
            anio: "2216",
            partidos: [
              P("Sozialdemokratische Partei Deutschlands", 110, "#E30013"),
              P("Christlich Demokratische Union", 110, "#000000"),
              P("Nixonische Partei Deutschlands", 107, "#0000FF"),
              P("Alternative für Deutschland", 46, "#00ADEF"),
              P("Liberal-Demokratische Partei Deutschlands", 22, "#FFD600"),
              P("Sozialistische Einheitspartei Deutschlands", 14, "#DC241F"),
              P("Kommunistische Partei des Deutschen Volkes", 2, "#770000")
            ]
          },
          {
            anio: "2214",
            partidos: [
              P("Nixonische Partei Deutschlands", 202, "#0000FF"),
              P("Christlich Demokratische Union", 104, "#000000"),
              P("Alternative für Deutschland", 50, "#00ADEF"),
              P("Sozialdemokratische Partei Deutschlands", 31, "#E30013"),
              P("Liberal-Demokratische Partei Deutschlands", 24, "#FFD600")
            ]
          },
          {
            anio: "2209",
            partidos: [
              P("Nixonische Partei Deutschlands", 165, "#0000FF"),
              DE(P("Christlich Demokratische Union", 93, "#000000"), "Jedilich Demokratische Union"),
              P("Liberal-Demokratische Partei Deutschlands", 60, "#FFD600"),
              DE(P("Alternative für Deutschland", 44, "#00ADEF"), "Harmonische Übereinstimmung Deutschlands"),
              P("Sozialistische Einheitspartei Deutschlands", 24, "#DC241F"),
              DE(P("Sozialdemokratische Partei Deutschlands", 23, "#E30013"), "Deutsche Sozialdemokratische Partei"),
              P("Kommunistische Partei des Deutschen Volkes", 2, "#770000")
            ]
          },
          {
            anio: "2204",
            partidos: [
              P("Nixonische Partei Deutschlands", 125, "#0000FF"),
              P("Jedilich Demokratische Union", 93, "#000000"),
              P("Liberal-Demokratische Partei Deutschlands", 60, "#FFD600"),
              P("Sozialistische Einheitspartei Deutschlands", 54, "#DC241F"),
              P("Harmonische Übereinstimmung Deutschlands", 44, "#00ADEF"),
              P("Deutsche Sozialdemokratische Partei", 23, "#E30013"),
              P("Kommunistische Partei des Deutschen Volkes", 2, "#770000")
            ]
          },
          {
            anio: "2200 (II)",
            partidos: [
              P("Sozialistische Einheitspartei Deutschlands", 97, "#DC241F"),
              P("Nixonische Partei Deutschlands", 82, "#0000FF"),
              P("Jedilich Demokratische Union", 80, "#000000"),
              DE(P("Liberal-Demokratische Partei Deutschlands", 70, "#FFD600"), "Sehr Loyale Partei Seiner Majestät des Kaisers"),
              P("Harmonische Übereinstimmung Deutschlands", 50, "#00ADEF"),
              P("Deutsche Sozialdemokratische Partei", 20, "#E30013"),
              P("Kommunistische Partei des Deutschen Volkes", 2, "#770000")
            ]
          },
          {
            anio: "2200 (I)",
            partidos: [
              P("Sozialistische Einheitspartei Deutschlands", 93, "#DC241F"),
              P("Jedilich Demokratische Union", 75, "#000000"),
              P("Sehr Loyale Partei Seiner Majestät des Kaisers", 65, "#E4315B"),
              P("Nixonische Partei Deutschlands", 62, "#0000FF"),
              P("Deutsche Sozialdemokratische Partei", 40, "#E30013"),
              P("Harmonische Übereinstimmung Deutschlands", 35, "#00ADEF"),
              P("Vereintes Deutschland", 25, "#7AB34A"),
              P("Kommunistische Partei des Deutschen Volkes", 6, "#770000")
            ]
          }
        ]
      }
    ]
  }
},

  { id: "estados-unidos-galacticos", pais: "Estados Unidos Galácticos", parlamento: "Congreso",
    camaras: [{ nombre: "Congreso", anios: [
      { anio: "506 II", partidos: [
        P("Make America Great Again", 134, "#FF0000"),
        DE(P("El Gran PSOE", 130, "#A5131E"), "Zpedripe Rodranchález Obrero Espacial"),	
        DE(P("Partido Socioliberal Galáctico", 53, "#E7EC6C"), "Partido Socioliberal de Frankfurt"),	
        DE(P("La Izquierda", 20, "#0E5EDB"), "Partido Nixonista Espacial"),
        P("Partido de Centro Moderado", 20, "#53B0FE"),
        P("Partido Justicialista", 12, "#0ECBF5")
      ]},
      { anio: "506 I", partidos: [
        P("Make America Great Again", 214, "#FF0000"),
        P("Zpedripe Rodranchález Obrero Espacial", 54, "#CD3135"),
        P("Partido Socialista Obrero Espacial", 46, "#FF434B"),
        P("Partido de Centro Moderado", 40, "#53B0FE"),
        P("Partido Socioliberal de Frankfurt", 16, "#E7EC6C"),
        P("Partido Nixonista Espacial", 2, "#0E5EDB"),
        P("Partido Comunista de Frankfurt", 2, "#E00003")
      ]}
    ]}]},

{
  id: "krypton",
  pais: "República de Krypton",
  parlamento: "Congreso",
  camaras: [
    {
      nombre: "Congreso",
      partidos: [
        P("Hope Party", 85, "#125AE0"),
        P("Partido Latino de los Hijos de Cristo", 42, "#2297FE")
      ]
    },
    {
      nombre: "Consejo",
      partidos: [
        P("Hope Party", 18, "#125AE0"),
        P("Partido Latino de los Hijos de Cristo", 7, "#2297FE")
      ]
    }
  ]
},

{ id: "naboo", pais: "Naboo", parlamento: "Círculo Ecuestre",
    camaras: [{ nombre: "Círculo Ecuestre", anios: [
      { anio: "2208", partidos: [
      P("Coalición Harmónica", 70, "#66CAFB"),
      P("Partido Socialista Obrero de Naboo", 13, "#F20000"),
      P("Partido Separatista de Naboo", 13, "#4562C8"),
      IND(4)                             // 4 asamblearios independientes (se suman con − y +)
      ]},
      { anio: "2200", partidos: [
      P("Coalición Harmónica", 75, "#66CAFB"),
      P("Partido Socialista Obrero de Naboo", 13, "#F20000"),
      P("Partido Separatista de Naboo", 10, "#4562C8"),
      P("Partido Palanquista", 2, "#000000"),
      ]}
    ]}]},

  { id: "australia-hungria", pais: "Australia-Hungría", parlamento: "Parlamento",
    camaras: [{ nombre: "Parlamento", partidos: [
      P("Partido Clarista de Australia-Hungría", 79, "#E93B3B"),
      P("Partido Nixonista de Australia-Hungría", 68, "#0000FF"),
      P("Partido Liberal de Australia-Hungría", 36, "#E1D700")
    ] }] },

  { id: "andor-ra", pais: "Andor-Ra", parlamento: "Parlament",
    camaras: [{ nombre: "Parlament", partidos: [
      P("Renovació Andor-rana Progressista", 50, "#FC7C01"),
      P("Converjedia i Unió", 40, "#0E63C0"),
      P("Partit dels Sithialistes d'Andor-Ra", 10, "#EA0607"),
      P("Partido Imperial Andor-Rano", 10, "#36E422")
    ] }] },

  { id: "alexelcapo", pais: "Alexelcapo", parlamento: "Parlamento",
    camaras: [{ nombre: "Parlamento", partidos: [
      P("Agrupación de Amigos de Tilco", 28, "#F1E90A"),
      P("Partido Pirata", 17, "#10064D"),
      P("Bounty Party", 15, "#38C5D7"),
      P("Babor Unido", 12, "#9655E5"),
      P("Partido Pitufo", 10, "#E60031"),
      P("Partido Médico e Industrial de Alexelcapo", 8, "#027D8D"),
      P("Partido de la Agrupación de Reapers de Alexelcapo", 7, "#74013A"),
      P("Federación de Comerciantes de Alexelcapo", 3, "#72D956")
    ] }] }
];

// Ruta de la bandera de cada país (por defecto banderas/<id>.png)
DATOS.forEach(p => p.bandera = p.bandera || `banderas/${p.id}.png`);
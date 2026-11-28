// ============================================================
//  DATOS DEL PACTÓMETRO — este es el único archivo que editas.
//  Cada partido: { n: "Nombre", e: escaños, c: "#color" }
//  Banderas: guarda las imágenes en la carpeta /banderas
//  (ej. banderas/reino-unido.png). Si falta, se muestra la inicial.
// ============================================================
const P = (n, e, c) => ({ n, e, c });
const vacia = nombre => ({ nombre, partidos: [] });

const DATOS = [
  { id: "imperio-galactico", pais: "Imperio Galáctico", parlamento: "Asamblea Imperial",
    camaras: [vacia("Asamblea Imperial")] },

  // Ejemplo con datos de muestra (sustitúyelos por los tuyos)
  { id: "reino-unido", pais: "Reino Unido", parlamento: "Parlamento",
    camaras: [{ nombre: "Parlamento", partidos: [
      P("Izquierda", 250, "#c0392b"), P("Verdes", 40, "#2e9e5b"),
      P("Liberales", 60, "#e6a817"), P("Derecha", 220, "#1f5fa8"),
      P("Nacionalistas", 50, "#6b4c9a") ] }] },

  { id: "estados-unidos", pais: "Estados Unidos", parlamento: "Congreso",
    camaras: [
      { nombre: "Cámara de Representantes", partidos: [P("Partido Republicano-Demócrata", 3628, "#0000FF"), P("Partido Whig", 1372, "#E9EA2A")] },
      { nombre: "Senado", partidos: [P("Partido Republicano-Demócrata", 650, "#0000FF"), P("Partido Whig", 250, "#E9EA2A")] },
    ],
    subs: { titulo: "Legislaturas estatales", camaras: [
      // Un estado puede tener varias cámaras: usa "camaras" en lugar de "partidos"
      { nombre: "California", camaras: [
        { nombre: "Asamblea", partidos: [
          P("Partido Republicano-Demócrata de California", 864, "#0000FF"), P("American National Party", 541, "#41CBA7"),
          P("Californian People's Party", 200, "#AD0097"), P("Coalición de la Unión Proletaria", 25, "#FFD800"), P("Reform California", 18, "#4D0575"), 
          P("Whig Party", 10, "#E3FF2A"), P("Wolfering Unida", 10, "#8500E7"), P("Californian National Party", 2, "#E3FF2A"), P("Marivaso Existe", 1, "#3f9b44"),
	  P("Alianza Halterista", 1, "#000000") ] },
        { nombre: "Senado", partidos: [
          P("Partido Republicano-Demócrata de California", 362, "#0000FF"), P("American National Party", 238, "#41CBA7"),
          P("Californian People's Party", 84, "#AD0097"), P("Coalición de la Unión Proletaria", 5, "#FFD800"), P("Reform California", 4, "#4D0575") ] }
      ] },
      { nombre: "Texas", camaras: [
        { nombre: "Cámara de Representantes", partidos: [
          P("Partido Republicano-Demócrata", 600, "#0000FF"), P("Partido Whig", 330, "#E9EA2A") ] },
        { nombre: "Senado", partidos: [
          P("Partido Republicano-Demócrata", 110, "#0000FF"), P("Partido Whig", 60, "#E9EA2A") ] }
      ] },
      { nombre: "Florida", camaras: [
        { nombre: "Cámara de Representantes", partidos: [
          P("Partido Republicano-Demócrata", 725, "#0000FF"), P("Partido Whig", 205, "#E9EA2A") ] },
        { nombre: "Senado", partidos: [
          P("Partido Republicano-Demócrata", 250, "#0000FF"), P("Partido Whig", 50, "#E9EA2A") ] }
      ] },
      { nombre: "Nueva Nueva York", camaras: [
        { nombre: "Cámara de Representantes", partidos: [
          P("Partido Republicano-Demócrata", 650, "#0000FF"), P("Partido Whig", 50, "#E9EA2A") ] },
        { nombre: "Senado", partidos: [
          P("Partido Republicano-Demócrata", 500, "#0000FF"), P("Partido Whig", 100, "#E9EA2A") ] }
      ] },
      { nombre: "Illinois", camaras: [
        { nombre: "Cámara de Representantes", partidos: [
          P("Partido Republicano-Demócrata", 80, "#0000FF"), P("Partido Whig", 20, "#E9EA2A") ] },
        { nombre: "Senado", partidos: [
          P("Partido Republicano-Demócrata", 20, "#0000FF"), P("Partido Whig", 3, "#E9EA2A") ] }
      ] }
    ] } },

  { id: "union-proletaria", pais: "Unión Proletaria", parlamento: "Sophiet Supremo",
    camaras: [vacia("Sophiet de la Unión"), vacia("Sophiet de las Nacionalidades")],
    subs: { titulo: "Parlamentos estatales", camaras: [vacia("Estado 1")] } },

  { id: "estados-unidos-latinos", pais: "Estados Unidos Latinos", parlamento: "Parlamento",
    camaras: [vacia("Parlamento")] },
  { id: "republica-federal-galactica", pais: "República Federal Galáctica", parlamento: "Soviet Supremo",
    camaras: [vacia("Soviet Supremo")] },
  { id: "asgard", pais: "Asgard", parlamento: "Storting",
    camaras: [vacia("Storting")] },
  { id: "primera-republica-galactica", pais: "Primera República Galáctica", parlamento: "Senado Galáctico",
    camaras: [vacia("Senado Galáctico")] },
  { id: "ummah", pais: "Principado Unido de Ummah", parlamento: "Parlamento",
    camaras: [vacia("Parlamento")] },
  { id: "kessel", pais: "Kessel", parlamento: "Asamblea Nacional",
    camaras: [vacia("Asamblea Nacional")] },
  { id: "beleriand", pais: "Beleriand", parlamento: "Parlamento",
    camaras: [vacia("Parlamento")] },
  { id: "reich-germano", pais: "Reich Federal Germano", parlamento: "Parlamento",
    camaras: [vacia("Bundestag"), vacia("Bundesrat")] },
  { id: "estados-unidos-galacticos", pais: "Estados Unidos Galácticos", parlamento: "Congreso",
    camaras: [vacia("Congreso")] },
  { id: "krypton", pais: "República de Krypton", parlamento: "Congreso",
    camaras: [vacia("Congreso")] }
];

// Ruta de la bandera de cada país (por defecto banderas/<id>.png)
DATOS.forEach(p => p.bandera = p.bandera || `banderas/${p.id}.png`);
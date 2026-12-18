const catalogoOriginal = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consulta general",
      servicios: [
        { nombre: "Consulta básica", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 95000 },
      ],
      subcategorias: [],
    },
    {
      nombre: "Especializada",
      servicios: [
        { nombre: "Dermatología", precio: 110000 },
        { nombre: "Cardiología", precio: 140000 },
      ],
      subcategorias: [],
    },
    {
      nombre: "Vacunación",
      servicios: [
        { nombre: "Triple felina", precio: 120000 },
        { nombre: "Antirrábica", precio: 55000 },
      ],
      subcategorias: [],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [{ nombre: "Con anestesia", precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
  ],
};

function contarServicios(categoria) {
  const servicios = categoria?.servicios ?? [];
  const subcategorias = categoria?.subcategorias ?? [];
  const propios = servicios.length;
  let hijosTotal = 0;
  for (const sub of subcategorias) {
    hijosTotal += contarServicios(sub);
  }
  return propios + hijosTotal;
}

function listarCatalogo(categoria, nivel = 0) {
  const indent = "  ".repeat(nivel);
  const servicios = categoria?.servicios ?? [];
  const subcategorias = categoria?.subcategorias ?? [];
  console.log(`${indent}[${categoria.nombre}]`);
  for (const srv of servicios) {
    console.log(`${indent}  - ${srv.nombre}: ${Number(srv.precio).toLocaleString("es-CO")} COP`);
  }
  for (const sub of subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

function profundidad(categoria) {
  const subcategorias = categoria?.subcategorias ?? [];
  if (subcategorias.length === 0) {
    return 1;
  }
  let maxHija = 0;
  for (const sub of subcategorias) {
    const profHija = profundidad(sub);
    if (profHija > maxHija) {
      maxHija = profHija;
    }
  }
  return 1 + maxHija;
}

function buscarServicio(categoria, nombreServicio) {
  const servicios = categoria?.servicios ?? [];
  const subcategorias = categoria?.subcategorias ?? [];
  for (const srv of servicios) {
    if (srv.nombre === nombreServicio) {
      return srv;
    }
  }
  for (const sub of subcategorias) {
    const encontrado = buscarServicio(sub, nombreServicio);
    if (encontrado !== null) {
      return encontrado;
    }
  }
  return null;
}

function rutaDeServicio(categoria, nombreServicio) {
  const servicios = categoria?.servicios ?? [];
  const subcategorias = categoria?.subcategorias ?? [];
  for (const srv of servicios) {
    if (srv.nombre === nombreServicio) {
      return [categoria.nombre, srv.nombre];
    }
  }
  for (const sub of subcategorias) {
    const rutaHija = rutaDeServicio(sub, nombreServicio);
    if (rutaHija !== null) {
      return [categoria.nombre, ...rutaHija];
    }
  }
  return null;
}

function sumarPreciosRama(categoria) {
  const servicios = categoria?.servicios ?? [];
  const subcategorias = categoria?.subcategorias ?? [];
  let suma = 0;
  for (const srv of servicios) {
    suma += Number(srv.precio) || 0;
  }
  for (const sub of subcategorias) {
    suma += sumarPreciosRama(sub);
  }
  return suma;
}

function precioPaquete(categoria, descuento = 0.1) {
  const bruto = sumarPreciosRama(categoria);
  return Math.round(bruto * (1 - descuento));
}

function serviciosEnRango(categoria, min, max, acumulador = []) {
  const servicios = categoria?.servicios ?? [];
  const subcategorias = categoria?.subcategorias ?? [];
  for (const srv of servicios) {
    if (srv.precio >= min && srv.precio <= max) {
      acumulador.push(srv);
    }
  }
  for (const sub of subcategorias) {
    serviciosEnRango(sub, min, max, acumulador);
  }
  return acumulador;
}

module.exports = {
  catalogoOriginal,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  sumarPreciosRama,
  precioPaquete,
  serviciosEnRango,
};
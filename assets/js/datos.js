/*! Copyright (c) 2026 Trinova Studio. Todos los derechos reservados. Ver LICENSE. */
// Catálogo de muestra: marca, precios y medidas inventados para la demo.
window.CATALOGO = {
  sitios: { techo: 'Techo', mesa: 'Mesa', pie: 'Pie', pared: 'Pared' },
  lamparas: [
    { id: 'peana', n: 'Peana', t: 'Lámpara de mesa', s: 'mesa', p: 159, lm: 700, med: '22 cm de diámetro, 34 cm de alto', mat: 'Vidrio opal soplado, mármol verde y latón', peso: '1,4 kg', d: 'Un globo de vidrio sobre un taco de mármol. El peso está abajo, así que no se mueve aunque tires del cable.' },
    { id: 'campana', n: 'Campana', t: 'Lámpara de techo', s: 'techo', p: 145, lm: 900, med: '44 cm de diámetro, 27 cm de alto', mat: 'Acero lacado en verde y latón', peso: '1,1 kg', d: 'Recoge la luz y la baja a la mesa sin deslumbrar a quien está sentado. Por dentro es blanca para no perder nada.' },
    { id: 'vara', n: 'Vara', t: 'Lámpara de pie', s: 'pie', p: 245, lm: 800, med: '146 cm de alto, base de 28 cm', mat: 'Latón macizo cepillado', peso: '1,7 kg', d: 'Para leer. El foco gira y se inclina, y la luz cae en el libro, no en los ojos de quien tienes delante.' },
    { id: 'halo', n: 'Halo', t: 'Aplique de pared', s: 'pared', p: 135, lm: 900, med: '34 cm de diámetro, 6 cm de fondo', mat: 'Latón cepillado y acero negro', peso: '1,3 kg', d: 'La luz sale por detrás del disco y resbala por la pared. No se ve la bombilla desde ningún sitio.' },
    { id: 'seta', n: 'Seta', t: 'Lámpara de mesa', s: 'mesa', p: 129, lm: 600, med: '34 cm de diámetro, 39 cm de alto', mat: 'Acero lacado en rojo teja', peso: '1,8 kg', d: 'La cúpula tapa la bombilla y deja un círculo de luz alrededor. Buena compañía para una mesilla o un aparador.' },
    { id: 'luna', n: 'Luna', t: 'Lámpara de techo', s: 'techo', p: 189, lm: 1200, med: '32 cm de diámetro, cable de 2 m', mat: 'Vidrio opal soplado y latón', peso: '2,0 kg', d: 'Alumbra la habitación entera por igual. El vidrio está soplado en una pieza y no deja ver la bombilla.' },
    { id: 'flexo', n: 'Flexo', t: 'Lámpara de mesa', s: 'mesa', p: 139, lm: 650, med: '60 cm de alto, brazo de 34 cm', mat: 'Acero, muelle visto y latón', peso: '1,3 kg', d: 'Dos brazos y un muelle: lo pones donde quieras y ahí se queda. Es la lámpara de trabajar de toda la vida.' },
    { id: 'columna', n: 'Columna', t: 'Lámpara de pie', s: 'pie', p: 279, lm: 1500, med: '114 cm de alto, base de 22 cm', mat: 'Vidrio opal y mármol verde', peso: '4,2 kg', d: 'Un tubo de luz de más de un metro. En un rincón oscuro, el rincón deja de serlo.' },
    { id: 'lino', n: 'Lino', t: 'Lámpara de mesa', s: 'mesa', p: 119, lm: 800, med: '37 cm de diámetro, 49 cm de alto', mat: 'Cerámica esmaltada y pantalla de lino', peso: '1,5 kg', d: 'La tela filtra la luz y se nota la trama cuando está encendida. La pantalla se quita y se cepilla.' },
    { id: 'regla', n: 'Regla', t: 'Lámpara de techo', s: 'techo', p: 329, lm: 2600, med: '116 cm de largo, 4 cm de grueso', mat: 'Latón cepillado y cable de acero', peso: '1,6 kg', d: 'Para mesas largas: ilumina de punta a punta, sin zonas a oscuras. Se regula la altura desde el techo.' },
    { id: 'duo', n: 'Dúo', t: 'Aplique de pared', s: 'pared', p: 98, lm: 1000, med: '9 cm de diámetro, 21 cm de alto', mat: 'Acero cepillado', peso: '0,7 kg', d: 'Alumbra hacia arriba y hacia abajo. Dos en un pasillo bastan para no volver a encender el techo.' },
    { id: 'candil', n: 'Candil', t: 'Lámpara de mesa sin cable', s: 'mesa', p: 89, lm: 250, med: '15 cm de diámetro, 26 cm de alto', mat: 'Aluminio torneado', peso: '0,6 kg', d: 'Con batería: de la mesa a la terraza y de vuelta. Se carga por USB-C y aguanta una cena larga.' }
  ],
  // lúmenes por metro cuadrado y lámparas que se proponen, por orden
  salas: { salon: ['Salón', 150, ['luna', 'vara', 'seta', 'duo', 'columna', 'regla']], comedor: ['Comedor', 180, ['regla', 'peana', 'halo', 'duo', 'luna']], dormitorio: ['Dormitorio', 100, ['campana', 'lino', 'duo', 'peana']], estudio: ['Estudio', 250, ['regla', 'flexo', 'columna', 'halo', 'luna']] },
  envio: { precio: 9, gratis: 150 }
};

-- Datos de prueba para BLOKY Dev: reservas y PQRS de ejemplo (Mary, 2026-12-01).
--
-- Para qué: probar en BLOKY y en ALICE las bandejas de Reservas y PQRS con casos variados, sin tener que
-- crearlos uno por uno: reservas confirmadas, por aprobar, canceladas, rechazadas, vencidas y terminadas;
-- PQRS abiertas, en gestión, por vencer, vencidas, resueltas y cerradas con calificación.
--
-- Quién lo corre: el responsable de integración (Daniel) o Justo, en la base de la copropiedad «Edificio Cocora»
-- de BLOKY Dev (Mary, 2026-12-01). Sirve para cualquier otra copropiedad de prueba
-- (las tablas de `apps/bloky-api/src/datos/migraciones/copropiedad/`: unidad, residencia, elemento,
-- zona_reglas, reserva, pqrs, pqrs_mensaje, pqrs_estado). Nunca en producción.
--
-- Qué toma de la base: las unidades vigentes (las 6 primeras por código) y las personas que viven en ellas;
-- las zonas reservables de la Estructura (salón, piscina, gimnasio, parque, espacio, parqueadero). A la zona
-- que todavía no tiene reglas le pone unas de prueba (8 a 22 h, turnos de 4 horas).
--
-- Se puede correr dos veces: cada registro tiene un id fijo y, si ya está, no se vuelve a crear.
-- Las fechas son relativas a hoy, así que siempre hay reservas que vienen y PQRS por vencer.
-- Todo lo creado lleva «datos-de-prueba» en quién lo creó o respondió, para reconocerlo.
-- Valores tomados de `apps/bloky-api/src/dominio/reglas.ts` (develop, 2026-11-28): radicado PQRS-AAAA-NNNN
-- (RN-12), plazo de 15 días (RN-13), aviso a 3 días (RN-471).

DO $$
DECLARE
  unidades   uuid[];
  nombres    text[];
  personas   text[];
  zonas      uuid[];
  limites    integer[];
  n_u        integer;
  n_z        integer;
  i          integer;
  u          integer;
  z          integer;
  hoy        date := (now() AT TIME ZONE 'America/Bogota')::date;
  anio       integer := extract(year FROM (now() AT TIME ZONE 'America/Bogota'))::integer;
  siguiente  integer;
  pid        uuid;
  -- Las reservas: dias desde hoy, hora, horas, personas, estado, motivo, cancelada_por
  r_dias     integer[] := ARRAY[1, 2, 3, 5, 7, 4, 6, -2, -5, -1, 9, 10];
  r_hora     integer[] := ARRAY[10, 14, 18, 8, 16, 12, 18, 14, 10, 18, 8, 12];
  r_pers     integer[] := ARRAY[12, 4, 25, 2, 8, 6, 30, 10, 3, 15, 5, 20];
  r_estado   text[]    := ARRAY['confirmada','confirmada','solicitada','confirmada','solicitada','cancelada','rechazada','cerrada','cerrada','vencida','confirmada','solicitada'];
  r_motivo   text[]    := ARRAY[NULL, NULL, NULL, NULL, NULL,
                                'Se nos cruzó con un viaje familiar.',
                                'Ese día hay mantenimiento del salón; por favor escoge otra fecha.',
                                NULL, NULL, NULL, NULL, NULL];
  r_cancela  text[]    := ARRAY[NULL, NULL, NULL, NULL, NULL, 'residente', NULL, NULL, NULL, NULL, NULL, NULL];
  -- Las PQRS: tipo, categoria, asunto, descripcion, ubicacion, dias desde que se radico, estado
  p_tipo     text[] := ARRAY['queja','reclamo','peticion','queja','reclamo','sugerencia','peticion','queja','reclamo','sugerencia'];
  p_cat      text[] := ARRAY['convivencia','mantenimiento','administracion','convivencia','mantenimiento','otro','seguridad','convivencia','administracion','mantenimiento'];
  p_asunto   text[] := ARRAY[
    'Ruido después de las 11 de la noche',
    'Filtración de agua en el techo del baño',
    'Copia del reglamento de propiedad horizontal',
    'Mascota sin correa en las zonas comunes',
    'El ascensor de la torre se detiene entre pisos',
    'Poner bicicletero en el sótano',
    'La cámara de la entrada vehicular no graba',
    'Basura en el pasillo del piso 5',
    'Cobro de intereses que no reconozco',
    'Cambiar las luces del parqueadero por LED'];
  p_desc     text[] := ARRAY[
    'Los fines de semana el apartamento de arriba tiene música alta hasta la madrugada. Pido que la administración les recuerde el horario.',
    'Desde las lluvias de esta semana cae agua del techo del baño social. Parece venir del apartamento de arriba o de la placa.',
    'Necesito una copia del reglamento vigente para revisar las reglas de las mascotas.',
    'Varias veces he visto un perro grande sin correa en el parque infantil. Los niños se asustan.',
    'Ayer el ascensor se quedó quieto entre el piso 3 y el 4 por unos minutos. Pido revisarlo con el técnico.',
    'Propongo instalar un bicicletero en el sótano; muchos residentes usan bicicleta y no hay dónde dejarla.',
    'Al revisar un incidente, portería dijo que la cámara de la entrada vehicular no está grabando.',
    'Dejan bolsas de basura en el pasillo en vez de llevarlas al cuarto de basuras.',
    'En la cuenta de este mes aparecen intereses de mora, pero pagué a tiempo. Adjunto el soporte del pago.',
    'Las luces del parqueadero son viejas y gastan mucha energía; sugiero cambiarlas por LED.'];
  p_lugar    text[] := ARRAY[NULL, 'Baño social del apartamento', NULL, 'Parque infantil', 'Ascensor de la torre', 'Sótano', 'Entrada vehicular', 'Pasillo del piso 5', NULL, 'Parqueadero'];
  p_dias     integer[] := ARRAY[1, 4, 13, 20, 8, 2, 25, 30, 14, 40];
  p_estado   text[] := ARRAY['abierta','en_gestion','abierta','abierta','en_gestion','abierta','resuelta','cerrada','en_gestion','cerrada'];
  p_respuesta text[] := ARRAY[NULL,
    'Ya enviamos al técnico de mantenimiento a revisar la placa. Te contamos qué encuentra.',
    NULL, NULL,
    'Llamamos a la empresa del ascensor; vienen el jueves a hacer la revisión.',
    NULL,
    'El técnico cambió el disco de la grabadora y la cámara ya graba. Quedó probado con portería.',
    'Enviamos un comunicado a la torre y portería está pendiente. Gracias por avisar.',
    'Estamos revisando tu pago con el banco. Te respondemos esta semana.',
    'El consejo aprobó el cambio y ya se instalaron las luces LED.'];
  p_puntaje  integer[] := ARRAY[NULL, NULL, NULL, NULL, NULL, NULL, NULL, 4, NULL, 5];
  radicada   timestamptz;
  vence      date;
BEGIN
  -- Las unidades y quien vive en cada una (o un nombre de prueba si nadie vive todavía).
  SELECT array_agg(id ORDER BY codigo) INTO unidades
    FROM (SELECT id, coalesce(codigo, identificador) AS codigo FROM unidad WHERE retirada_en IS NULL ORDER BY 2 LIMIT 6) x;
  n_u := coalesce(array_length(unidades, 1), 0);
  IF n_u = 0 THEN RAISE EXCEPTION 'Esta copropiedad no tiene unidades: primero carga la estructura.'; END IF;
  personas := ARRAY[]::text[]; nombres := ARRAY[]::text[];
  FOR u IN 1..n_u LOOP
    personas := personas || coalesce((SELECT persona_id FROM residencia WHERE unidad_id = unidades[u] AND tipo = 'persona' AND estado = 'vigente' AND rol IN ('propietario','arrendatario','familiar') ORDER BY (rol <> 'arrendatario'), (rol <> 'propietario'), creada_en LIMIT 1), 'datos-de-prueba-' || u);
    nombres  := nombres  || coalesce((SELECT nombre FROM residencia WHERE unidad_id = unidades[u] AND tipo = 'persona' AND estado = 'vigente' AND rol IN ('propietario','arrendatario','familiar') ORDER BY (rol <> 'arrendatario'), (rol <> 'propietario'), creada_en LIMIT 1),
                                     (ARRAY['Laura Gómez','Carlos Ruiz','Diana Patiño','Jorge Ríos','Ana Restrepo','Felipe Mora'])[u]);
  END LOOP;

  -- Las zonas reservables; a la que no tiene reglas se le ponen unas de prueba.
  INSERT INTO zona_reglas (elemento_id, descripcion, hora_inicio, hora_fin, duracion, modo, aforo, cupo_mensual, anticipacion_horas,
                           limite_cancelacion_horas, requiere_aprobacion, parqueadero_visitantes, actualizado_por)
  SELECT e.id, 'Reglas de prueba', 8, 22, 4,
         CASE WHEN e.tipo IN ('piscina','gimnasio','parque') THEN 'compartido' ELSE 'exclusivo' END,
         CASE WHEN e.tipo IN ('piscina','gimnasio','parque') THEN 20 ELSE 40 END,
         4, 24, 24, e.tipo = 'salon', e.tipo = 'parqueadero', 'datos-de-prueba'
    FROM elemento e
   WHERE e.retirado_en IS NULL AND e.tipo IN ('salon','piscina','gimnasio','parque','espacio','parqueadero')
     AND NOT EXISTS (SELECT 1 FROM zona_reglas r WHERE r.elemento_id = e.id);
  SELECT array_agg(e.id ORDER BY e.nombre), array_agg(r.limite_cancelacion_horas ORDER BY e.nombre) INTO zonas, limites
    FROM elemento e JOIN zona_reglas r ON r.elemento_id = e.id
   WHERE e.retirado_en IS NULL AND r.desactivada_en IS NULL AND e.tipo IN ('salon','piscina','gimnasio','parque','espacio','parqueadero');
  n_z := coalesce(array_length(zonas, 1), 0);

  -- Las reservas.
  IF n_z = 0 THEN
    RAISE NOTICE 'No hay zonas reservables en la Estructura: no se crean reservas.';
  ELSE
    FOR i IN 1..array_length(r_dias, 1) LOOP
      u := 1 + (i - 1) % n_u;
      z := 1 + (i - 1) % n_z;
      pid := md5('datos-de-prueba-reserva-' || i)::uuid;
      INSERT INTO reserva (id, elemento_id, unidad_id, persona_id, persona_nombre, fecha, hora_inicio, hora_fin, personas, estado,
                           limite_cancelacion_horas, creada_en, respondida_en, respondida_por, cancelada_por, motivo, terminada_en, automatica)
      VALUES (pid, zonas[z], unidades[u], personas[u], nombres[u], hoy + r_dias[i], r_hora[i], least(r_hora[i] + 4, 22), r_pers[i], r_estado[i],
              limites[z],
              now() - interval '3 days',
              CASE WHEN r_estado[i] IN ('confirmada','rechazada','cerrada','vencida') THEN now() - interval '2 days' END,
              CASE WHEN r_estado[i] IN ('confirmada','rechazada','cerrada','vencida') THEN 'datos-de-prueba' END,
              r_cancela[i], r_motivo[i],
              CASE WHEN r_estado[i] IN ('cerrada','vencida') THEN (hoy + r_dias[i])::timestamp + make_interval(hours => least(r_hora[i] + 4, 22)) END,
              r_estado[i] IN ('cerrada','vencida'))
      ON CONFLICT (id) DO NOTHING;
    END LOOP;
  END IF;

  -- Las PQRS, con su radicado consecutivo del año, la conversación y los cambios de estado.
  SELECT coalesce(max(split_part(radicado, '-', 3)::int), 0) INTO siguiente FROM pqrs WHERE radicado LIKE 'PQRS-' || anio || '-%';
  FOR i IN 1..array_length(p_tipo, 1) LOOP
    pid := md5('datos-de-prueba-pqrs-' || i)::uuid;
    CONTINUE WHEN EXISTS (SELECT 1 FROM pqrs WHERE id = pid);
    u := 1 + (i - 1) % n_u;
    siguiente := siguiente + 1;
    radicada := now() - make_interval(days => p_dias[i]);
    vence := (radicada AT TIME ZONE 'America/Bogota')::date + 15;
    INSERT INTO pqrs (id, radicado, unidad_id, persona_id, persona_nombre, tipo, categoria, asunto, descripcion, ubicacion, estado,
                      radicada_en, fecha_limite, resuelta_en, cerrada_en, puntaje, comentario, calificada_en, calificada_por)
    VALUES (pid, 'PQRS-' || anio || '-' || lpad(siguiente::text, 4, '0'), unidades[u], personas[u], nombres[u], p_tipo[i], p_cat[i],
            p_asunto[i], p_desc[i], p_lugar[i], p_estado[i], radicada, vence,
            CASE WHEN p_estado[i] IN ('resuelta','cerrada') THEN radicada + interval '3 days' END,
            CASE WHEN p_estado[i] = 'cerrada' THEN radicada + interval '5 days' END,
            p_puntaje[i],
            CASE WHEN p_puntaje[i] IS NOT NULL THEN 'Gracias por la respuesta tan rápida.' END,
            CASE WHEN p_puntaje[i] IS NOT NULL THEN radicada + interval '5 days' END,
            CASE WHEN p_puntaje[i] IS NOT NULL THEN personas[u] END);
    -- Lo que escribió quien la radicó.
    INSERT INTO pqrs_mensaje (id, pqrs_id, autor, autor_id, autor_nombre, texto, creado_en)
    VALUES (md5('datos-de-prueba-pqrs-msg-' || i || '-1')::uuid, pid, 'residente', personas[u], nombres[u], p_desc[i], radicada);
    -- La respuesta de la administración y los cambios de estado.
    IF p_respuesta[i] IS NOT NULL THEN
      INSERT INTO pqrs_mensaje (id, pqrs_id, autor, autor_id, autor_nombre, texto, creado_en)
      VALUES (md5('datos-de-prueba-pqrs-msg-' || i || '-2')::uuid, pid, 'administracion', 'datos-de-prueba', 'Administración', p_respuesta[i], radicada + interval '1 day');
      INSERT INTO pqrs_estado (pqrs_id, de, a, por, en) VALUES (pid, 'abierta', 'en_gestion', 'datos-de-prueba', radicada + interval '1 day');
    END IF;
    IF p_estado[i] IN ('resuelta','cerrada') THEN
      INSERT INTO pqrs_estado (pqrs_id, de, a, por, en) VALUES (pid, 'en_gestion', 'resuelta', 'datos-de-prueba', radicada + interval '3 days');
    END IF;
    IF p_estado[i] = 'cerrada' THEN
      INSERT INTO pqrs_estado (pqrs_id, de, a, por, en) VALUES (pid, 'resuelta', 'cerrada', personas[u], radicada + interval '5 days');
    END IF;
  END LOOP;

  RAISE NOTICE 'Listo: reservas y PQRS de prueba en % unidades y % zonas.', n_u, n_z;
END $$;

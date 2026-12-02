# ADR-0037 — La página del pase sin app dibuja el QR con `qrcode-generator` y vive en BLOKY por ahora

- **Estado:** Aceptada
- **Fecha:** 2026-12-02
- **Decide:** Daniel (responsable de integración)
- **Relacionados:** RN-409, RN-418, T-180

## Contexto

El pase sin app le llega a la visita por WhatsApp, con un enlace a una página que le pide su documento y le muestra un
código QR (RN-418). Esa página tiene que **dibujar un QR en el navegador**, y ni BLOKY ni el middleware tenían con qué.
Además, la página debería ser de la **página web de IDIKY**, que todavía no existe.

## Decisión

1. **La página vive en la app de BLOKY** (`Bloky-Idiky/apps/bloky`), en `/pase/<copropiedad>/<código>`, sin sesión, igual
   que la invitación a una reunión. **Cuando exista la página web de IDIKY, se muda allá**: el middleware arma el enlace con
   su dirección pública, así que el cambio es de una sola línea de configuración.
2. **El QR se dibuja con `qrcode-generator` 2.0.4** (licencia MIT, sin dependencias propias, unos pocos KB). Solo calcula la
   cuadrícula; el dibujo es un SVG que arma la página. Versión fija.
3. **El contenido del QR no cambia:** es el mismo pase firmado que ya lee la portería.

## Opciones consideradas

| Opción | A favor | En contra | Veredicto |
|---|---|---|---|
| `qrcode-generator` en la app | Pequeña, sin dependencias, muy usada | Una dependencia más | **Elegida** |
| Escribir el generador de QR | Ninguna dependencia | Unas 300 líneas delicadas; un error deja a la visita en la puerta | Descartada |
| Dibujar el QR en el middleware | Cualquier página lo mostraría sin librería | La dependencia queda en el punto de acceso a los datos | Descartada |
| Un servicio externo de QR | Nada que instalar | El pase firmado saldría a un tercero | Descartada |

## Consecuencias

- La app de BLOKY tiene una dependencia más. La app del residente (ALICE) no la necesita para esto: ya no dibuja ese QR.
- La página web de IDIKY, cuando se haga, necesitará dibujar el QR: puede usar la misma librería.

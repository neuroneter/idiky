# ADR-0038 — El video de la reunión se muestra dentro de BLOKY, con la API de incrustación de nuestro Jitsi

- **Estado:** Aceptada
- **Fecha:** 2026-12-03
- **Decide:** Daniel (responsable de integración)
- **Relacionados:** RN-526, RN-524, RN-525, RN-315, RN-302, RN-190, T-249, ADR-0016, ADR-0030

## Contexto

Daniel pidió que quien participa en una reunión vea **en la misma pantalla del video** las reglas de la palabra: cuántas
participaciones le quedan, el tiempo que tiene y el que le resta, y que pueda pedir más. Hasta hoy el video se abría en una
pestaña (Jitsi) y el tablero de la agenda y la palabra vivía en otra (BLOKY): quien hablaba no veía su reloj.

Había dos caminos: meter nuestras reglas **dentro de la interfaz de Jitsi**, o mostrar **Jitsi dentro de BLOKY**.

## Decisión

1. **El video se muestra dentro del tablero de la reunión, en BLOKY** (`Bloky-Idiky/apps/bloky`, `VideoJitsi.tsx`). Jitsi sigue
   siendo el video, sin tocar: BLOKY lo muestra en un marco, al lado de la agenda y de la palabra.
2. **Se usa la API de incrustación que sirve nuestro propio Jitsi** (`https://<jitsi>/external_api.js`). Se carga al entrar al
   video, desde el mismo servidor de Jitsi que ya usamos. **No es una dependencia de npm ni un servicio de terceros**: viene
   con la imagen `jitsi/web` y siempre coincide con la versión de Jitsi instalada.
3. **Se entra con el mismo pase** (RN-302) y vale la misma regla de **un dispositivo por persona** (RN-190). «Entrar» en la
   lista de Reuniones sigue abriendo el video en otra pestaña, para quien lo prefiera o si el marco falla.
4. **El micrófono sigue a la palabra** (RN-526): al recibirla se abre, y al terminar o acabarse el tiempo se cierra. Lo hace
   el navegador de cada quien. **Quien impone el silencio sigue siendo quien modera, desde Jitsi** (RN-315).
5. **En ALICE lo construye Justo** con el SDK de Jitsi para Flutter y los mismos datos del middleware.

## Opciones consideradas

| Opción | A favor | En contra | Veredicto |
|---|---|---|---|
| Jitsi dentro de BLOKY, con su API de incrustación | No se toca Jitsi; cada versión nueva sigue sirviendo; el tablero ya existe | El navegador pide el permiso de cámara y micrófono para BLOKY, una vez | **Elegida** |
| Cambiar la interfaz de Jitsi (una versión propia) | Todo en una sola interfaz | Hay que compilar y mantener una versión propia de `jitsi-meet`; cada actualización de Jitsi obliga a rehacerla | Descartada |
| Seguir en dos pestañas | Nada que construir | Quien habla no ve su reloj ni lo que le queda | Descartada |
| Pedir más participaciones por el chat de Jitsi | Ya existe el chat | El mensaje se pierde entre los demás, no queda registrado y no se puede conceder con un botón | Descartada (RN-525 lo hace con botón) |

## Consecuencias

- **La primera vez, el navegador pregunta si BLOKY puede usar la cámara y el micrófono.** El permiso que la persona le había
  dado a la dirección de Jitsi no sirve aquí: dentro de un marco, el navegador se lo pide a la página que lo contiene. Si no
  se acepta, se ve y se oye a los demás, pero no se puede hablar.
- BLOKY no puede tener una regla que prohíba mostrar otra página dentro de un marco, ni Jitsi una que le prohíba mostrarse
  dentro de BLOKY. Hoy no hay ninguna; si se agrega una política de seguridad de contenido, hay que dejar pasar a Jitsi.
- Si Jitsi no responde, el marco no carga: BLOKY lo dice y el tablero sigue funcionando.
- El cierre del micrófono al acabarse el tiempo depende de que la persona tenga abierto el tablero; quien entra solo por la
  pestaña de Jitsi (o por un enlace de invitado) no lo tiene. Para esos casos manda la moderación de Jitsi.

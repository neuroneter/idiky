# Avisos para Jeimy — temas pendientes

> **Para el agente de IA:** si quien abre la sesión es **Jeimy**, antes de cualquier tarea muéstrale
> los avisos **abiertos** de esta página, en palabras sencillas, y pregúntale si ya los habló con Daniel.
> Los avisos los abre y los cierra Daniel; cuando se resuelvan, se marcan ✅ con la fecha.

---

## 4. La configuración del edificio en BLOKY: tres preguntas para ti — ⏳ para conversar (2026-12-02)

**Para el agente de IA:** cuéntaselo a Jeimy en palabras sencillas. No cambia la contable hoy.

En BLOKY Dev la administración ya puede dejar dicho cómo funciona su edificio (`docs/24` §11). Tres cosas tocan lo tuyo:

1. **Interés de mora.** El edificio escoge «el de la ley» o «uno menor, aprobado por la asamblea».
   - **El de la ley** es una vez y media el interés bancario corriente, que la Superintendencia Financiera certifica
     **cada mes** en efectivo anual. IDIKY lo va a registrar mes a mes en BOB, con su resolución (RN-415 en `docs/05`), y
     BLOKY lo lleva a un mes con la fórmula del equivalente, no dividiendo entre 12. Preguntas de Daniel:
     **(a)** ¿la mora se liquida con la tasa de **cada mes** en que corre, de modo que una cuota atrasada cuatro meses usa
     cuatro tasas? **(b)** ¿el interés va solo sobre la cuota atrasada, nunca sobre intereses anteriores? **(c)** ¿está
     bien el equivalente mensual, o en la práctica se divide entre 12?
   - **El menor:** el edificio escribe su tasa **por mes**. ¿Está bien por mes, o debe ser efectiva anual, como la
     certifica la Superintendencia?
2. **Fondo de imprevistos.** Se guarda el porcentaje (1 % o más) y si la asamblea suspendió su cobro. ¿Cómo debe llegar
   eso a la cuota y a la contabilidad?
3. **Sectores y módulos** (edificios comerciales o mixtos). Cada sector tiene sus unidades y sus módulos, y la ley dice
   que su plata solo se gasta en ese sector. ¿Cómo se llevan las cuentas separadas por sector?

4. **Multas** (RN-416). La administración ya puede escribir las multas de su reglamento: en salarios mínimos diarios,
   en cuotas de administración o un valor fijo. La ley las limita a 2 veces la cuota mensual de la unidad cada una, y a
   10 veces sumadas. Preguntas de Daniel: **(a)** ¿con qué cuenta se registra una multa, y va en el mismo recibo de la
   cuota o aparte? **(b)** ¿una multa sin pagar genera intereses de mora? La ley solo habla de intereses para las
   expensas; el edificio lo puede configurar. **(c)** el salario mínimo diario, ¿lo tomamos como la treintava parte del
   mensual del año en que se impone la multa?

Hoy BLOKY solo guarda estas decisiones: no calcula intereses, cuotas ni multas.

## 3. Lo que cambió hoy en IDIKY y te puede tocar — ℹ️ para saber (2026-11-21)

Nada de esto cambia la contable hoy, pero si construyes algo con personas (terceros, propietarios):

- **Una persona, un documento, un celular** (RN-353, RN-354): las personas de IDIKY se identifican por **tipo y número de
  documento** (y su país); un celular nunca es de dos personas.
- **Varios países** (ADR-0035): los tipos de documento dependen del país; en Colombia, CC, CE, PPT, TI y pasaporte.
- **El correo de IDIKY** ya existe (§2): si la contable algún día manda un recibo o un aviso por correo, saldrá por el
  middleware desde `no-responder@idiky.com`; en la contable de hoy se simula.

---

## 2. El correo de IDIKY (Amazon SES) — ⏳ verificar tu correo (2026-11-21)

El correo de IDIKY ya funciona: sale de **`IDIKY <no-responder@idiky.com>`** por Amazon SES
([ADR-0036](../adr/0036-correo-con-amazon-ses.md)). Todo lo que hay que saber está en
[`infra/correo-ses.md`](../../infra/correo-ses.md).

- **Para recibir correos de prueba**, Daniel agrega tu correo personal en Amazon y a ti te llega un correo de *Amazon Web
  Services* («Email Address Verification Request»; mira en Spam): **ábrelo y dale clic al enlace**. Sin eso, a tu correo
  no le llega nada de IDIKY mientras la cuenta esté en modo de prueba.
- **En tu demo** no se mandan correos reales (no hay backend): si una pantalla «envía un correo», se simula en el
  repositorio de datos y se muestra el correo oculto (`m•••@gmail.com`). Nunca pongas llaves de AWS en el código.

---

## 1. El entorno de desarrollo se mudó a AWS — ⏳ abierto (2026-11-03)

Desde el 2026-11-01 el entorno vive en **AWS Lightsail**
([ADR-0029](../adr/0029-entorno-de-desarrollo-en-aws-lightsail.md)). Para ti cambia:

- **La dirección de la contable publicada es otra.** Daniel te la pasa por un canal privado (no va en
  el repositorio). La clave del entorno es la misma. **En tu computador nada cambia**: la contable se
  sigue abriendo con doble clic.
- **Para desplegar ya no se toma la foto de LangFlow** (`verificar-vecino.sh`): el servidor es solo de
  IDIKY. Los pasos están en [`infra/guia-de-despliegue.md`](../../infra/guia-de-despliegue.md).
- **Tu llave de despliegue** hay que autorizarla en el servidor nuevo, si vas a desplegar.

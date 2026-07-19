# Plan Maestro — De Prototipo a Play Store
### Proyecto: Finzo (app de presupuesto)

Este documento es tu "mapa" permanente. Guárdalo y **pégalo al inicio de cualquier chat nuevo** (con Claude, ChatGPT, o quien sea) para que esa IA sepa exactamente en qué fase vas, sin que tengas que explicar todo de nuevo.

---

## 🧠 Cómo vamos a resolver el problema de "quedarme sin tokens a mitad de camino"

Este es el punto más importante, léelo primero.

El chat (esta conversación) **no es** donde debe vivir tu proyecto. Es solo donde das órdenes. El proyecto real debe vivir en dos lugares permanentes que ninguna IA puede borrar ni olvidar:

1. **GitHub** (gratis) → ahí vive el código completo de tu app, versión por versión. Cualquier IA, en cualquier cuenta, puede abrir ese repositorio y continuar exactamente donde quedó, porque lee el código real, no depende de "recordar" la conversación.
2. **Un archivo llamado `ESTADO_DEL_PROYECTO.md`** dentro de ese mismo repositorio → es un resumen corto que dice: en qué fase estamos, qué está hecho, qué falta, y qué decisiones ya tomamos (colores, nombre, funciones). Cada IA que trabaje contigo debe actualizar este archivo al terminar.

**Tu rutina cada vez que abras un chat nuevo (con Claude o ChatGPT, no importa cuál):**
> "Aquí está mi proyecto: [enlace a tu repositorio de GitHub]. Lee el archivo ESTADO_DEL_PROYECTO.md primero para saber en qué vamos, y luego seguimos con lo siguiente: [tu orden]."

Con esto, nunca "empiezas de cero" — solo cambias de asistente, pero el proyecto sigue intacto.

---

## 🧰 Herramientas que vamos a usar (todas tienen plan gratuito)

| Herramienta | Para qué sirve | Costo |
|---|---|---|
| **GitHub** | Guardar el código de tu app de forma permanente (la "memoria" del proyecto) | Gratis |
| **Expo (React Native)** | Convertir el diseño que ya tienes en una app Android real e instalable | Gratis |
| **Firebase** | Base de datos real, login real, guardar presupuestos/movimientos/metas de verdad | Gratis (hasta cierto uso, más que suficiente para empezar) |
| **Claude Code** (o ChatGPT con Canvas/Code) | El "programador" que ejecuta tus órdenes sobre el código | Ya lo tienes |
| **Google Play Console** | Publicar la app en la tienda | Pago único de **US$ 25** (una sola vez, de por vida) |
| **AdMob** (Google) | Mostrar anuncios y ganar dinero por publicidad | Gratis |
| **Google Play Billing** | Cobrar la suscripción "Premium" dentro de la app | Gratis (Google cobra comisión solo cuando vendes) |

No necesitas saber usar ninguna de estas herramientas a fondo — la IA hace el trabajo técnico, tú solo creas las cuentas cuando se pidan (son formularios simples, como crear un correo).

---

## 📅 FASES DEL PROYECTO

### FASE 0 — Cimientos (antes de programar nada)
**Qué haces tú:**
- Crear cuenta gratuita en GitHub (github.com).
- Crear cuenta gratuita en Firebase (firebase.google.com) con tu correo de Google.
- Decidir el nombre final de la app y su ícono (puede ser provisional).

**Qué hace la IA:**
- Crear el repositorio en GitHub y subir el proyecto.
- Crear el archivo `ESTADO_DEL_PROYECTO.md` inicial.

✅ *Resultado:* tu proyecto ya tiene una casa permanente.

---

### FASE 1 — Convertir el prototipo en app real
**Qué pasa aquí:** el diseño que ya viste funcionando (splash, login, home, historial, reportes, ahorro, premium) se reconstruye con Expo/React Native — la misma idea visual, pero ahora como una app Android de verdad, instalable en un celular.

**Qué haces tú:** nada técnico. Solo revisar cómo se ve en tu celular (Expo permite probarla al instante escaneando un código QR, sin instalar nada raro) y decir "sí" o "cambia esto".

**Qué hace la IA:** todo el código.

✅ *Resultado:* una app que abre en tu celular real, aunque todavía con datos de prueba.

---

### FASE 2 — Conectar los datos reales (Firebase)
Reemplazamos los datos falsos (presupuestos, movimientos, metas de ahorro) por datos reales que se guardan de verdad y no se borran al cerrar la app:
- Registro e inicio de sesión reales.
- Cada usuario ve solo su propia información.
- Todo lo que agregues (gastos, ingresos, metas) se guarda en la nube.

✅ *Resultado:* la app ya funciona "de verdad", no es una simulación.

---

### FASE 3 — Pulido final
- Revisar que cada botón, pantalla y animación funcione igual de bien que en el prototipo.
- Ajustar detalles visuales, textos, e íconos.
- Preparar el ícono de la app y la "splash screen" en los tamaños que pide Google.

---

### FASE 4 — Monetización
Aquí decides cómo quieres ganar dinero (se puede combinar):
- **Anuncios (AdMob):** ingresos por publicidad mostrada a usuarios gratuitos.
- **Suscripción Premium:** ya tienes la pantalla diseñada — se conecta a Google Play Billing para que el cobro sea real.
- **Versión de pago única:** menos recomendable para apps nuevas, pero es una opción.

*Recomendación simple para empezar:* versión gratis con anuncios + Premium sin anuncios y con las funciones extra que ya diseñamos (Ahorro, exportar PDF/Excel, etc.).

---

### FASE 5 — Pruebas antes de publicar
- Se instala la app en 2-3 celulares reales (tuyo, de un familiar) para revisar que todo funcione sin errores.
- Se corrigen los últimos detalles.

---

### FASE 6 — Publicación en Play Store
**Qué haces tú:**
- Pagar la cuota única de Google Play Console (US$ 25).
- Responder un cuestionario simple de Google (clasificación de edad, tipo de contenido) — la IA te dice exactamente qué marcar.
- Subir capturas de pantalla (la IA te dice cuáles y de qué tamaño).

**Qué hace la IA:**
- Preparar la ficha de la tienda (descripción, título, política de privacidad — obligatoria, la redacta la IA).
- Generar el archivo final (.aab) listo para subir.

✅ *Resultado:* tu app está en revisión de Google (tarda entre unas horas y pocos días).

---

### FASE 7 — Después de publicar
- Ver estadísticas de descargas e ingresos.
- Responder reseñas de usuarios.
- Ir agregando funciones nuevas o corrigiendo errores según lo que pidas.

---

## 📌 Regla de oro para cada sesión nueva con cualquier IA

1. Comparte el enlace de tu repositorio de GitHub.
2. Pide que lea `ESTADO_DEL_PROYECTO.md` primero.
3. Da tu orden en lenguaje simple (ej: "cambia el botón de rojo a azul", "agrega tal función").
4. Al final de la sesión, pide: **"Actualiza el archivo ESTADO_DEL_PROYECTO.md con lo que hicimos hoy."**

Con esa rutina, no importa si usas Claude hoy y ChatGPT mañana — el proyecto nunca pierde continuidad.

---

## ¿Por dónde empezamos?

El siguiente paso lógico es la **Fase 0**: crear tu cuenta de GitHub y de Firebase. Cuando la tengas lista, dime y seguimos con la Fase 1 (convertir el prototipo en app real).

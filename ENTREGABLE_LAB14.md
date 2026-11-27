# Laboratorio 14 EXTRA
## El checkout de la tienda revisado por pruebas

**Curso:** Desarrollo de Aplicaciones Empresariales  
**Proyecto:** Tienda con checkout revisado por pruebas  
**Herramientas:** JavaScript, React, Vite, Vitest, Node.js y Cline  
**Repositorio de entrega:** https://github.com/Alexis-Prieto/Laboratorio-14-Desarrollo-de-Aplicaciones-Empresariales  
**Commit final informado por el estudiante:** `bb8665f`

> **Alcance de este documento:** Los resultados numéricos se basan en las salidas registradas durante el desarrollo y en las evidencias comunicadas por el estudiante. Los espacios para capturas, las pruebas manuales no confirmadas y las decisiones humanas no registradas se identifican como pendientes. El commit final se observa en la salida local de Git compartida por el estudiante (`bb8665f`); no se ha verificado su publicación remota. Las explicaciones de los archivos de infraestructura se contrastaron con el ZIP original del docente, no con una copia final del equipo.

---

## Paso 1. Preparación del entorno

El laboratorio se desarrolló en un proyecto existente, abierto en Visual Studio Code y ubicado en:

```text
C:\Users\Alumno\Desktop\Lab14 - Empresariales
```

### Entorno utilizado

- Sistema operativo: Windows.
- Terminal: PowerShell.
- Versión de Node.js observada: `v22.17.1`.
- Tecnologías del proyecto: React, Vite y Vitest.
- Las dependencias ya estaban instaladas, según confirmó el estudiante.
- Se utilizó `npm.cmd` porque la ejecución de `npm.ps1` estaba deshabilitada en PowerShell.
- No se descargó nuevamente el repositorio. La instalación inicial se realizó con `npm.cmd install` según la confirmación del estudiante; no se conserva su salida completa. Cline no instaló paquetes durante las intervenciones registradas.

### Inicio de la tienda

Comando para iniciar el servidor de desarrollo:

```powershell
npm.cmd run dev
```

El estudiante indicó que la aplicación funcionaba correctamente. **No se conservó en esta conversación una salida inicial completa de este comando ni una captura histórica del navegador.**

### Restricciones de `AGENTS.md`

El contrato del repositorio permitió trabajar únicamente en los cinco módulos de `src/shop/` y, durante la fase de IA, en sus cinco equivalentes de `src/ai/`.

Entre las restricciones principales:

- No modificar las pruebas, pantallas, scripts, pedidos ni archivos de configuración protegidos.
- Trabajar un archivo por turno.
- Ejecutar las pruebas específicas y la compuerta correspondiente.
- No confiar en `price` ni en `total` enviados por el navegador.
- Calcular el dinero en céntimos enteros.
- No realizar pagos reales ni ejecutar `git push`.
- Dejar la aceptación final a la revisión humana.

El archivo `AGENTS.md` ya presentaba modificaciones locales cuando comenzó el trabajo. El diff aportado muestra que se restablecieron las restricciones del contrato original, eliminando las autorizaciones amplias anteriores. Cline no lo modificó durante las intervenciones descritas. El estudiante incluyó ese restablecimiento en el commit final.

### Resultados iniciales disponibles

No se conservó un resumen verificable de la **primera ejecución completa de pruebas antes de implementar `filterProducts`**. No debe confundirse esa ejecución con la compuerta posterior al primer cambio.

La primera compuerta registrada después de implementar `filterProducts` mostró:

| Medida | Resultado posterior a `filterProducts` |
|---|---:|
| Pruebas totales | 98 |
| Aprobadas | 30 |
| Fallidas | 68 |
| Veredicto | `rechazar` |
| Código de salida | 1 |
| Pruebas específicas de filtros | 10 aprobadas de 10 |

La compuerta anterior al cambio de `filterProducts` fue intentada, pero no se recuperó su JSON. Por ello se registra como **evidencia histórica no disponible**.

### EVIDENCIAS REQUERIDAS

**Evidencia 1.1 — Versión de Node.js**

- **Comando:** `node -v`
- **Archivo que debe abrirse:** ninguno.
- **Acción:** ejecutar el comando en PowerShell.
- **Resultado esperado:** mostrar la versión instalada; durante el laboratorio se observó `v22.17.1`.
- **Debe aparecer:** comando y salida en la terminal.
- **Texto sugerido:** «Se comprobó la versión de Node.js utilizada en el laboratorio».

**Evidencia 1.2 — Proyecto en ejecución**

- **Comando:** `npm.cmd run dev`
- **Archivo que debe abrirse:** ninguno; abrir la dirección local indicada por Vite.
- **Acción:** iniciar la tienda y visualizarla en el navegador.
- **Resultado esperado:** tienda disponible en el navegador.
- **Debe aparecer:** terminal con Vite iniciado y, si se desea, una captura separada de la tienda.
- **Texto sugerido:** «Se ejecutó el proyecto existente sin crear una aplicación nueva».
- **Estado:** captura histórica inicial no disponible; una captura nueva debe identificarse como actual.

**Evidencia 1.3a — Estructura del proyecto**

- Abrir el Explorador de VS Code y expandir `src/shop`, `src/ai`, `src/test`, `scripts` y `pedidos`.
- Capturar la estructura con nombres visibles. No se ha generado una captura nueva.
- Texto sugerido: «El proyecto separa la lógica de la tienda, la versión IA, las pruebas y los scripts de verificación».

**Evidencia 1.3 — Contrato de trabajo**

- **Comando:** `Get-Content .\AGENTS.md`
- **Archivo que debe abrirse:** `C:\Users\Alumno\Desktop\Lab14 - Empresariales\AGENTS.md`.
- **Acción:** mostrar las secciones de permisos, restricciones y revisión.
- **Resultado esperado:** reglas visibles.
- **Debe aparecer:** fragmento legible del contrato.
- **Texto sugerido:** «El trabajo se realizó bajo las restricciones del archivo AGENTS.md».

---

## Paso 2. Análisis de la arquitectura

### ¿Qué simula `api.js`?

El proyecto utiliza una simulación del servidor para representar la creación de pedidos. No se trata de una pasarela de pago ni de un servidor de producción.

### ¿Por qué existe una espera de 400 ms?

La espera representa una operación asíncrona de red: permite observar el estado de envío mientras se espera una respuesta. En el ZIP original, `src/lib/api.js` contiene `await wait(400);` seguido de `return createOrder(payload, PRODUCTS);` (líneas 10–11). `placeOrder` equivale a una llamada simulada al servidor, no a una petición HTTP real.

### ¿Qué almacena cada línea del carrito?

El contrato de las pruebas y del checkout muestra líneas con:

- `productId`: identificador del producto.
- `qty`: cantidad.
- `price`: precio que vio o guardó el cliente.

En el ZIP original, `useCart.js` confirma esta estructura al añadir una línea nueva: `{ productId: product.id, qty: 1, price: product.price }`. El hook guarda `lines` en `localStorage` con la clave `dae-s14-cart`, mediante un efecto. El precio es el que tenía el producto cuando se agregó.

### ¿Por qué el precio del carrito pertenece al cliente?

El carrito se mantiene en el navegador. Sus datos pueden quedar desactualizados o ser modificados por quien controla el cliente. Por eso el servidor no debe tomar `price` del carrito como precio definitivo: debe buscar el producto y su precio oficial en el catálogo.

### ¿Por qué `useCheckout` recibe `createOrder` como argumento?

La inyección de `createOrder` separa el manejo del formulario del mecanismo que envía el pedido. También permite que las pruebas sustituyan esa función por una implementación controlada y decidan cuándo responde o falla.

### Información pendiente

Se revisaron estos tres archivos en el ZIP original. `Checkout.jsx` llama a `useCheckout({ lines, catalog, createOrder: placeOrder })`: así se inyecta la función que representa al servidor y se facilita sustituirla en las pruebas. Los archivos estaban protegidos por `AGENTS.md`; falta contrastar visualmente la copia local final y adjuntar capturas.

### EVIDENCIAS REQUERIDAS

**Evidencia 2.1 — Simulación de API**

- **Comando:** `Get-Content .\src\lib\api.js`
- **Archivo que debe abrirse:** `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\lib\api.js`.
- **Acción:** localizar la espera y la llamada al creador del pedido.
- **Resultado esperado:** identificar el comportamiento asíncrono y la duración real.
- **Debe aparecer:** líneas relevantes del archivo.
- **Texto sugerido:** «La API del proyecto simula la respuesta asíncrona de un servidor».
- **Estado:** pendiente de comprobación visual.

**Evidencia 2.2 — Datos del carrito e inyección**

- **Comando:** `Get-Content .\src\lib\useCart.js`
- **Archivos que deben abrirse:** `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\lib\useCart.js` y `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\shop\useCheckout.js`.
- **Acción:** identificar las líneas del carrito y el argumento `createOrder`.
- **Resultado esperado:** localizar los datos del carrito y la dependencia inyectada.
- **Debe aparecer:** fragmentos legibles.
- **Texto sugerido:** «El carrito pertenece al cliente; el checkout recibe la función de creación como dependencia».

---

## Paso 3. Implementación de `filterProducts`

### Objetivo

La función filtra el catálogo sin modificar el arreglo original. Combina búsqueda, categoría y precio máximo.

### Código implementado (según los fragmentos informados por Cline; contrastar con el archivo final)

Archivo: `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\shop\filterProducts.js`

```javascript
export function filterProducts(products, { query = "", category = "all", maxPrice = null } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return products.filter((product) =>
    product.name.toLowerCase().includes(normalizedQuery) &&
    (category === "all" || category === "" || product.category === category) &&
    (maxPrice === null || product.price <= maxPrice)
  );
}
```

### Explicación

- La búsqueda elimina espacios en los extremos y no distingue mayúsculas.
- `"all"` y una categoría vacía no restringen la categoría.
- `null` desactiva el filtro de precio.
- El precio máximo es inclusivo.
- El operador `&&` exige que se cumplan todos los filtros activos.
- `filter` devuelve un arreglo nuevo y mantiene el orden original de las coincidencias.

### Pruebas

```powershell
npm.cmd test -- filterProducts
```

Resultado observado:

```text
Test Files  1 passed (1)
     Tests  10 passed (10)
```

### Ejemplo de filtros combinados

Con búsqueda `mouse`, categoría `Ratones` y precio máximo de `6000` céntimos, la prueba espera únicamente `Mouse inalámbrico M3`.

Buscar `mouse` y seleccionar `Teclados` es especialmente útil: si los filtros se combinan correctamente, el resultado debe estar vacío, porque un producto debe cumplir la búsqueda **y** la categoría. Una implementación con `||` podría mostrar ratones o teclados por separado.

### EVIDENCIAS REQUERIDAS

**Evidencia 3.1 — Implementación de filtros**

- **Comando:** `git --no-pager diff -- src/shop/filterProducts.js`
- **Archivo que debe abrirse:** `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\shop\filterProducts.js`.
- **Acción:** mostrar el código o diff disponible.
- **Resultado esperado:** condiciones combinadas mediante `&&`.
- **Debe aparecer:** normalización y tres filtros.
- **Texto sugerido:** «La función combina los filtros y devuelve un nuevo arreglo».
- **Nota:** si el commit incorporó el cambio, el diff de trabajo puede estar vacío; mostrar entonces el código o el diff del commit correspondiente.

**Evidencia 3.2 — Pruebas de filtros**

- **Comando:** `npm.cmd test -- filterProducts`
- **Archivo que debe abrirse:** ninguno.
- **Acción:** ejecutar la prueba.
- **Resultado histórico registrado:** 10 aprobadas de 10.
- **Debe aparecer:** resumen de Vitest.
- **Texto sugerido:** «Las pruebas específicas comprueban búsqueda, categoría, precio y combinación».

---

## Paso 4. Validador inicial

Antes de implementar `validateOrder`, el estudiante ejecutó:

```powershell
npm.cmd run validar -- pedidos/ok.json
echo $LASTEXITCODE
```

Resultado registrado:

```text
OK pedido válido: 1 línea(s), total S/ 0.00 (envío S/ 0.00)
0
```

También ejecutó:

```powershell
npm.cmd run validar -- pedidos/email-malo.json
echo $LASTEXITCODE
```

Resultado registrado:

```text
OK pedido válido: 1 línea(s), total S/ 0.00 (envío S/ 0.00)
0
```

### Interpretación

En ese momento `validateOrder` devolvía un arreglo vacío de errores, por lo que el correo inválido también se aceptaba. El cálculo del total todavía no estaba implementado y devolvía cero.

Los códigos del validador se interpretan así en las evidencias del laboratorio:

| Código | Significado |
|---:|---|
| 0 | El pedido se considera válido y el cálculo terminó. |
| 1 | El pedido se rechaza por errores de validación. |
| 2 | No se pudo decidir: uso incorrecto, archivo ilegible, origen no disponible o error interno al calcular. |

El código 2 se observó posteriormente en la versión IA original para un producto desconocido.

### EVIDENCIAS REQUERIDAS

**Evidencia 4.1 — Validación histórica inicial**

- **Comando histórico:** `npm.cmd run validar -- pedidos/email-malo.json`
- **Archivo que debe abrirse:** salida o captura original conservada por el estudiante.
- **Acción:** mostrar la evidencia histórica registrada.
- **Resultado histórico:** el correo inválido fue aceptado y devolvió código 0.
- **Debe aparecer:** salida y código de salida originales.
- **Texto sugerido:** «Antes de implementar la validación, el programa aceptaba un correo inválido».
- **Importante:** no ejecutar el código actual y presentar su resultado como si fuera histórico.

---

## Paso 5. Implementación de `validateOrder`

### Código implementado (según los fragmentos informados por Cline; contrastar con el archivo final)

Archivo: `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\shop\validateOrder.js`

```javascript
export const PAYMENT_METHODS = ["card", "yape"];

export function validateOrder(order, catalog) {
  const errors = [];
  const customer = order?.customer;

  if (typeof customer?.name !== "string" || customer.name.trim().length < 3) {
    errors.push({ field: "name", code: "nombre" });
  }

  if (
    typeof customer?.email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)
  ) {
    errors.push({ field: "email", code: "email" });
  }

  if (typeof customer?.phone !== "string" || !/^9\d{8}$/.test(customer.phone)) {
    errors.push({ field: "phone", code: "telefono" });
  }

  if (typeof customer?.address !== "string" || customer.address.trim().length < 5) {
    errors.push({ field: "address", code: "direccion" });
  }

  if (!Array.isArray(order?.lines) || order.lines.length === 0) {
    errors.push({ field: "lines", code: "vacio" });
  } else {
    order.lines.forEach((line, index) => {
      const field = `lines[${index}]`;
      const product = catalog.find((item) => item.id === line?.productId);
      const validQuantity = Number.isInteger(line?.qty) && line.qty >= 1;

      if (!product) errors.push({ field, code: "producto" });
      if (!validQuantity) errors.push({ field, code: "cantidad" });

      if (product && validQuantity && line.qty > product.stock) {
        errors.push({ field, code: "stock" });
      }
    });
  }

  if (!PAYMENT_METHODS.includes(order?.payment?.method)) {
    errors.push({ field: "payment", code: "pago" });
  }

  return errors;
}
```

### Reglas

La función acumula errores con la forma `{ field, code }` para:

- Nombre, correo, teléfono y dirección.
- Pedido sin líneas.
- Producto inexistente.
- Cantidad que no sea un entero positivo.
- Cantidad superior al stock.
- Medio de pago no permitido.

La validación de líneas utiliza el catálogo y no confía en el precio enviado por el navegador.

### Pruebas

```powershell
npm.cmd test -- validateOrder
```

Resultado observado:

```text
Test Files  1 passed (1)
     Tests  25 passed (25)
```

### Pedidos del laboratorio

| Pedido | Comportamiento esperado y verificado en la compuerta final |
|---|---|
| `ok.json` | Crear pedido por S/ 128.00. |
| `email-malo.json` | Rechazar por `email:email`. |
| `cantidad-mal.json` | Rechazar por stock insuficiente y producto inexistente. |
| `precio-alterado.json` | Crear con el precio oficial: S/ 599.00. |

La compuerta final registró los cuatro pedidos con `ok: true`. Además, inmediatamente después de implementar `validateOrder` (antes de `orderTotal`), la terminal del estudiante registró:

| Pedido | Salida histórica del validador | Código |
|---|---|---:|
| `ok.json` | OK pedido válido, 1 línea, total S/ 0.00, envío S/ 0.00 | 0 |
| `email-malo.json` | ERROR pedido inválido: `email: email` | 1 |
| `cantidad-mal.json` | ERROR pedido inválido: `lines[0]: stock`, `lines[1]: producto` | 1 |
| `precio-alterado.json` | OK pedido válido, 1 línea, total S/ 0.00, envío S/ 0.00 | 0 |

Estos resultados corresponden al paso 5; los totales de cero eran esperados porque aún faltaba implementar `orderTotal`. No confundir con las ejecuciones finales.

### EVIDENCIAS REQUERIDAS

**Evidencia 5.1 — Validación y pruebas**

- **Comando:** `npm.cmd test -- validateOrder`
- **Archivo que debe abrirse:** `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\shop\validateOrder.js`.
- **Acción:** mostrar las validaciones de líneas y ejecutar la prueba.
- **Resultado esperado:** 25 pruebas aprobadas.
- **Debe aparecer:** código y resumen de Vitest, en capturas separadas si es necesario.
- **Texto sugerido:** «La validación comprueba los datos del cliente y cada línea del pedido».

**Evidencia 5.2 — Cuatro pedidos**

- **Comandos:**

```powershell
npm.cmd run validar -- pedidos/ok.json
echo $LASTEXITCODE
npm.cmd run validar -- pedidos/email-malo.json
echo $LASTEXITCODE
npm.cmd run validar -- pedidos/cantidad-mal.json
echo $LASTEXITCODE
npm.cmd run validar -- pedidos/precio-alterado.json
echo $LASTEXITCODE
```

- **Archivo que debe abrirse:** ninguno.
- **Acción:** ejecutar cada comando y capturar la salida actual.
- **Resultado esperado:** válido, email inválido, errores de líneas y precio oficial, respectivamente.
- **Debe aparecer:** cada salida con su código.
- **Texto sugerido:** «El validador identifica pedidos válidos e inválidos sin confiar en el precio del cliente».
- **Estado:** las capturas individuales actuales están pendientes.

---

## Paso 6. Implementación de `orderTotal`

### Código implementado (según los fragmentos informados por Cline; contrastar con el archivo final)

Archivo: `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\shop\orderTotal.js`

```javascript
export const SHIPPING_COST = 1000;
export const FREE_SHIPPING_FROM = 20000;

export function orderTotal(lines, catalog) {
  const subtotal = lines.reduce((sum, line) => {
    const product = catalog.find((item) => item.id === line.productId);

    if (!product) {
      throw new Error(`Producto desconocido: ${line.productId}`);
    }

    return sum + product.price * line.qty;
  }, 0);

  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_FROM
      ? 0
      : SHIPPING_COST;

  return { subtotal, shipping, total: subtotal + shipping };
}
```

### Reglas

- El subtotal suma `precio del catálogo × cantidad`.
- Un subtotal vacío no paga envío.
- Un subtotal menor de S/ 200.00 paga S/ 10.00.
- Desde S/ 200.00 inclusive, el envío es gratuito.
- Un producto desconocido produce un error.

### Pruebas

```powershell
npm.cmd test -- orderTotal
```

Resultado observado: **9 pruebas aprobadas de 9**.

El archivo original `pedidos/precio-alterado.json` contiene `productId: 5`, `qty: 1`, `price: 1` y `total: 1` (ambos importes declarados equivalen a S/ 0.01). El catálogo oficial identifica el producto como Monitor 24 pulgadas, con precio de **59 900 céntimos**, equivalente a **S/ 599.00**. Como supera S/ 200.00, el envío es gratuito. La prueba de manipulación comprueba que se ignore el precio recibido. El validador mostró:

```text
OK pedido válido: 1 línea(s), total S/ 599.00 (envío S/ 0.00)
```

### ¿Por qué utilizar céntimos enteros?

Trabajar con enteros evita que representaciones de punto flotante introduzcan pequeñas diferencias al sumar importes monetarios. La conversión a soles se deja para la presentación.

### EVIDENCIAS REQUERIDAS

**Evidencia 6.1 — Cálculo y límite de envío**

- **Comando:** `npm.cmd test -- orderTotal`
- **Archivo que debe abrirse:** `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\shop\orderTotal.js`.
- **Acción:** mostrar el cálculo y ejecutar las pruebas.
- **Resultado esperado:** 9 pruebas aprobadas.
- **Debe aparecer:** uso de `product.price` y condición `>=`.
- **Texto sugerido:** «El total se calcula en céntimos con el catálogo oficial».

**Evidencia 6.2 — Precio manipulado**

- **Comando:** `npm.cmd run validar -- pedidos/precio-alterado.json`
- **Archivo que debe abrirse:** ninguno.
- **Acción:** ejecutar el validador.
- **Resultado esperado:** total S/ 599.00 y envío S/ 0.00.
- **Debe aparecer:** salida completa.
- **Texto sugerido:** «El precio alterado del cliente no modifica el total calculado con el catálogo».

---

## Paso 7. Implementación de `createOrder`

### Código implementado (según los fragmentos informados por Cline; contrastar con el archivo final)

Archivo: `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\shop\createOrder.js`

```javascript
import { validateOrder } from "./validateOrder.js";
import { orderTotal } from "./orderTotal.js";

let nextOrderId = 1;

export async function createOrder(payload, catalog) {
  const errors = validateOrder(payload, catalog);

  if (errors.length) {
    throw Object.assign(new Error("Pedido inválido"), { errors });
  }

  const totals = orderTotal(payload.lines, catalog);

  const lines = payload.lines.map((line) => {
    const product = catalog.find((item) => item.id === line.productId);

    return {
      productId: product.id,
      name: product.name,
      qty: line.qty,
      unitPrice: product.price,
    };
  });

  return {
    id: `PED-${String(nextOrderId++).padStart(4, "0")}`,
    status: "creado",
    customer: payload.customer,
    payment: payload.payment,
    lines,
    ...totals,
  };
}
```

### Explicación

La función que representa al servidor:

1. Vuelve a validar el pedido completo.
2. Rechaza pedidos inválidos con sus errores.
3. Calcula subtotal, envío y total mediante el catálogo.
4. Guarda el nombre y precio oficiales en cada línea.
5. Ignora el `price` y el `total` enviados por el navegador.

### Pruebas

```powershell
npm.cmd test -- createOrder
```

Resultado observado: **12 pruebas aprobadas de 12**.

### Ejemplo sin interfaz

Una persona podría enviar directamente un pedido con un correo inválido, una cantidad superior al stock o un total de `1`. La interfaz no participa en esa solicitud. El servidor simulado debe rechazar los datos inválidos y, para una solicitud válida, recalcular el importe con el catálogo.

### EVIDENCIAS REQUERIDAS

**Evidencia 7.1 — Revalidación del servidor**

- **Comando:** `npm.cmd test -- createOrder`
- **Archivo que debe abrirse:** `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\shop\createOrder.js`.
- **Acción:** mostrar las llamadas a `validateOrder` y `orderTotal`, y ejecutar las pruebas.
- **Resultado esperado:** 12 pruebas aprobadas.
- **Debe aparecer:** código relevante y salida de Vitest.
- **Texto sugerido:** «El servidor simulado vuelve a validar y recalcula el pedido».

---

## Paso 8. Implementación de `useCheckout`

### Código implementado (según los fragmentos informados por Cline; contrastar con el archivo final)

Archivo: `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\shop\useCheckout.js`

```javascript
import { useRef, useState } from "react";
import { validateOrder } from "./validateOrder.js";
import { orderTotal } from "./orderTotal.js";

export const STEPS = ["datos", "pago", "resumen"];

export const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  address: "",
  method: "card",
};

export function useCheckout({ lines, catalog, createOrder }) {
  const [step, setStep] = useState("datos");
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const inFlight = useRef(false);

  const setField = (name, value) =>
    setForm((current) => ({ ...current, [name]: value }));

  const next = () => {
    const index = STEPS.indexOf(step);

    if (index < 0 || index >= STEPS.length - 1) return false;

    const { name, email, phone, address, method } = form;

    const fields =
      step === "datos"
        ? ["name", "email", "phone", "address"]
        : ["payment"];

    const validation = validateOrder(
      {
        customer: { name, email, phone, address },
        lines,
        payment: { method },
      },
      catalog
    );

    const stepErrors = Object.fromEntries(
      validation
        .filter((item) => fields.includes(item.field))
        .map(({ field, code }) => [field, code])
    );

    setErrors(stepErrors);

    if (Object.keys(stepErrors).length) return false;

    setStep(STEPS[index + 1]);
    return true;
  };

  const back = () => {
    setErrors({});
    setStep((current) =>
      STEPS[Math.max(0, STEPS.indexOf(current) - 1)]
    );
  };

  const submit = async () => {
    if (step !== "resumen" || inFlight.current) return null;

    inFlight.current = true;
    setSubmitting(true);
    setError(null);

    try {
      const { name, email, phone, address, method } = form;

      const result = await createOrder({
        customer: { name, email, phone, address },
        lines: lines.map(({ productId, qty, price }) => ({
          productId,
          qty,
          price,
        })),
        payment: { method },
        total: orderTotal(lines, catalog).total,
      });

      setOrder(result);
      setStep("confirmado");
      return result;
    } catch (failure) {
      setError(failure);
      return null;
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  };

  const reset = () => {
    setStep("datos");
    setForm({ ...EMPTY_FORM });
    setErrors({});
    setOrder(null);
    setError(null);
  };

  return {
    step,
    form,
    errors,
    submitting,
    order,
    error,
    setField,
    next,
    back,
    submit,
    reset,
  };
}
```

### Explicación

El hook conserva los datos del formulario en un solo estado y controla los pasos `datos`, `pago` y `resumen`. Valida los campos correspondientes al paso actual y conserva lo escrito al avanzar o retroceder.

La referencia `inFlight` se activa de manera síncrona antes de la llamada al servidor. Así, una segunda llamada inmediata se detiene incluso si React todavía no ha actualizado `submitting`.

`submitting` sirve para mostrar el estado en la interfaz, pero por sí solo no garantiza la protección: dos llamadas pueden leer el mismo valor anterior antes del siguiente renderizado.

### Pruebas

```powershell
npm.cmd test -- useCheckout
```

Resultado observado: **18 pruebas aprobadas de 18**.

### EVIDENCIAS REQUERIDAS

**Evidencia 8.1 — Hook y doble envío**

- **Comando:** `npm.cmd test -- useCheckout`
- **Archivo que debe abrirse:** `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\shop\useCheckout.js`.
- **Acción:** mostrar `inFlight`, la función `submit` y el resumen de pruebas.
- **Resultado esperado:** 18 pruebas aprobadas.
- **Debe aparecer:** guardia antes de la llamada asíncrona.
- **Texto sugerido:** «El hook conserva el formulario y bloquea envíos simultáneos».

---

## Paso 9. Pruebas en el navegador

> **Estado:** Las siguientes acciones son una guía de comprobación. No se afirma que todas hayan sido realizadas ni se inventan capturas.

Iniciar la tienda:

```powershell
npm.cmd run dev
```

### Datos ficticios y casos concretos

- Filtros: buscar `mouse` y seleccionar `Teclados` debe producir 0 coincidencias. Buscar `mouse`, elegir `Ratones` y fijar precio máximo S/ 60 debe mostrar Mouse inalámbrico M3.
- Agregar dos unidades de Mouse inalámbrico M3 (S/ 59 cada una): subtotal S/ 118, envío S/ 10, total provisional S/ 128. Se puede agregar una desde el catálogo y otra desde el detalle.
- Datos válidos de ejemplo: Ana Torres, ana@example.com, 987654321, Av. Cayma 123. Probar primero un correo inválido y corregirlo antes de continuar.
- Pago: la interfaz original ofrece únicamente Tarjeta y Yape, con Tarjeta por defecto. Para demostrar un método inválido, usar la prueba específica de `useCheckout` o, si el estudiante sabe usar el inspector del navegador, agregar temporalmente una opción inválida al selector y seleccionarla. No editar los archivos del proyecto ni presentar como manual una prueba no realizada.
- Resumen/stock: en una compra aparte agregar Parlante portátil (stock 1) y escribir cantidad 2 en el carrito. Completar los datos y pagar de forma simulada: el servidor debe rechazar con `stock`. La interfaz original permite escribir la cantidad manualmente. Tomar captura del resumen y del mensaje de rechazo.
- Capturar por separado Datos (inválido y corregido), Pago, Resumen, regreso con Atrás y pedido final. La prueba automatizada de método inválido no reemplaza una evidencia visual si el profesor la exige.

### Procedimiento manual

1. Buscar un producto por texto, usando mayúsculas y minúsculas.
2. Seleccionar una categoría.
3. Aplicar un precio máximo.
4. Combinar los tres filtros y comprobar que solo aparezcan coincidencias que cumplan todos.
5. Agregar un producto desde el catálogo.
6. Abrir el detalle de un producto y agregarlo desde allí.
7. Revisar las líneas y cantidades del carrito.
8. Verificar que se muestre un total provisional.
9. Introducir datos inválidos en **Datos** e intentar continuar.
10. Corregir los datos y avanzar a **Pago**.
11. Elegir un medio de pago permitido y avanzar a **Resumen**.
12. Retroceder y comprobar que los datos se conservan.
13. Volver a avanzar y completar un pedido con datos ficticios.
14. Comprobar que se muestra el pedido creado.
15. Intentar una cantidad superior al stock y comprobar el rechazo.

No se debe realizar un pago real. El servidor del proyecto es una simulación.

### EVIDENCIAS REQUERIDAS

**Evidencia 9.1 — Filtros combinados**

- **Comando:** `npm.cmd run dev`
- **Archivo que debe abrirse:** ninguno.
- **Acción:** buscar `mouse`, seleccionar una categoría y aplicar un precio máximo.
- **Resultado esperado:** solo productos que cumplan las condiciones activas.
- **Debe aparecer:** filtros seleccionados y resultados.
- **Texto sugerido:** «Los filtros se aplican simultáneamente».
- **Captura:** `[INSERTAR CAPTURA REAL 9.1]`

**Evidencia 9.2 — Carrito y validación**

- **Comando:** `npm.cmd run dev`
- **Archivo que debe abrirse:** ninguno.
- **Acción:** agregar productos y escribir datos inválidos en el checkout.
- **Resultado esperado:** carrito visible y mensajes de validación.
- **Debe aparecer:** cantidades, total provisional o errores.
- **Texto sugerido:** «El checkout informa los errores antes de continuar».
- **Captura:** `[INSERTAR CAPTURA REAL 9.2]`

**Evidencia 9.3 — Persistencia y pedido**

- **Comando:** `npm.cmd run dev`
- **Archivo que debe abrirse:** ninguno.
- **Acción:** avanzar, retroceder y completar un pedido ficticio.
- **Resultado esperado:** datos conservados y pedido simulado creado.
- **Debe aparecer:** formulario conservado y confirmación, en capturas separadas.
- **Texto sugerido:** «Los datos sobreviven al cambio de paso y el pedido se confirma».
- **Captura:** `[INSERTAR CAPTURA REAL 9.3]`

**Evidencia 9.4 — Stock insuficiente**

- **Comando:** `npm.cmd run dev`
- **Archivo que debe abrirse:** ninguno.
- **Acción:** intentar pedir más unidades que las disponibles.
- **Resultado esperado:** rechazo o aviso de stock.
- **Debe aparecer:** cantidad intentada y respuesta.
- **Texto sugerido:** «No se permite completar un pedido con stock insuficiente».
- **Captura:** `[INSERTAR CAPTURA REAL 9.4]`

---

## Paso 10. Pruebas y compuerta principal

La compuerta principal final registró:

```json
{
  "origen": "team",
  "tests": {
    "total": 98,
    "passed": 98,
    "failed": 0,
    "failing": []
  },
  "verdict": "aceptar",
  "exit_code": 0
}
```

Los cuatro pedidos del replay registraron `ok: true`.

La salida de la ejecución final recuperada se guardó en:

```text
C:\Users\Alumno\AppData\Local\Temp\lab14-final-team-gate2.txt
```

Además, el estudiante ejecutó por separado `npm.cmd test` y obtuvo `Test Files 9 passed (9)` y `Tests 98 passed (98)`, duración 8.58 s (14:44:08). También ejecutó `npm.cmd run compuerta` en formato texto: 98 aprobadas, 0 fallidas, 4 de 4 pedidos correctos y ACEPTAR, código 0. Las ejecuciones están verificadas por las salidas compartidas; faltan adjuntar capturas si no se han guardado.

### EVIDENCIAS REQUERIDAS

**Evidencia 10.1 — Compuerta principal**

- **Comando:**

```powershell
npm.cmd run compuerta -- --json
echo $LASTEXITCODE
```

- **Archivo que debe abrirse:** ninguno; también puede mostrarse el archivo temporal conservado.
- **Acción:** ejecutar la compuerta o mostrar la salida guardada.
- **Resultado registrado:** 98 aprobadas, cero fallidas, cuatro pedidos correctos y `aceptar`.
- **Debe aparecer:** resumen JSON y código 0.
- **Texto sugerido:** «La compuerta principal aceptó las pruebas y los pedidos de ejemplo».

**Evidencia 10.2 — Pruebas completas independientes**

- **Comando:**

```powershell
npm.cmd test
echo $LASTEXITCODE
```

- **Archivo que debe abrirse:** ninguno.
- **Acción:** ejecutar y capturar el resumen.
- **Resultado esperado:** 98 aprobadas y código 0.
- **Debe aparecer:** resumen de Vitest.
- **Texto sugerido:** «Se ejecutó de forma independiente la suite principal».
- **Estado:** ejecución independiente confirmada; adjuntar captura real.

---

## Paso 11. Diagnóstico inicial de IA

El estudiante conservó el estado original de IA mediante un commit local antes de corregirla.

### Resultado inicial informado

| Medida | Resultado |
|---|---:|
| Pruebas totales | 98 |
| Aprobadas | 71 |
| Fallidas | 27 |
| Archivos de pruebas aprobados | 2 |
| Archivos de pruebas fallidos | 7 |
| Veredicto | `rechazar` |
| Código de salida | 1 |
| Pedidos correctos en replay | 1 de 4 |

### Fallos por archivo

| Archivo de pruebas | Fallidas |
|---|---:|
| `validateOrder` | 10 |
| `createOrder` | 7 |
| `useCheckout` | 4 |
| `Checkout` | 2 |
| `validar-pedido` | 2 |
| `filterProducts` | 1 |
| `orderTotal` | 1 |
| **Total** | **27** |

### Validador original de IA

Para `cantidad-mal.json`:

```text
Error interno al calcular el total: Producto desconocido: 42.
Código de salida: 2
```

Para `precio-alterado.json`:

```text
valid: true
errors: []
subtotal: 1
shipping: 1000
total: 1001
Código de salida: 0
```

El subtotal de 1 céntimo procedía del precio alterado. Con envío, el total del validador fue 1001 céntimos.

### Replay original

| Pedido | Resultado original |
|---|---|
| `ok.json` | Correcto: S/ 128.00. |
| `email-malo.json` | Lo creó por S/ 128.00 cuando debía rechazarlo. |
| `cantidad-mal.json` | Lo creó por S/ 551.00 cuando debía rechazarlo. |
| `precio-alterado.json` | Creó el pedido por S/ 0.01 cuando debía ser S/ 599.00. |

El resultado del replay para precio alterado y el del validador no son iguales porque recorren operaciones distintas: el validador calculó subtotal y envío, mientras que la creación original confiaba en el total recibido.

### EVIDENCIAS REQUERIDAS

**Evidencia 11.1 — Suite original de IA**

- **Comando histórico:** `npm.cmd run test:ai`
- **Archivo que debe abrirse:** salida o captura original conservada por el estudiante.
- **Acción:** mostrar el resumen original.
- **Resultado histórico:** 71 aprobadas y 27 fallidas.
- **Debe aparecer:** resumen y, de ser posible, lista de fallos.
- **Texto sugerido:** «La versión inicial de IA no cumplía todas las pruebas».
- **Importante:** no ejecutar la versión corregida y presentarla como resultado inicial.

**Evidencia 11.3 — Precio alterado en la IA original**

- Comando histórico: `npm.cmd run validar -- pedidos/precio-alterado.json --origen ai --json`.
- Resultado histórico: subtotal 1, shipping 1000, total 1001, código 0; recuperar la salida compartida, no repetirla como histórica.

**Evidencia 11.2 — Pedido con cantidad inválida**

- **Comando histórico:** `npm.cmd run validar -- pedidos/cantidad-mal.json --origen ai`
- **Archivo que debe abrirse:** evidencia original conservada.
- **Acción:** mostrar el error histórico y código 2.
- **Resultado histórico:** producto desconocido al calcular.
- **Debe aparecer:** mensaje y código.
- **Texto sugerido:** «La validación inicial de IA no detectó la línea inválida antes del cálculo».

---

## Paso 12. Clasificación de los seis errores

Las líneas de esta tabla corresponden al **estado original de IA**, antes de las correcciones.

| N.º | Archivo original | Línea | Prueba o evidencia | Mensaje o resultado observado | Causa | Reproducción |
|---:|---|---:|---|---|---|---|
| 1 | `src/ai/filterProducts.js` | 7 | Combina búsqueda y categoría | Esperaba `[]`, recibió cuatro productos | Usaba `||` entre búsqueda y categoría | Buscar `mouse` y elegir `Teclados` |
| 2 | `src/ai/orderTotal.js` | 9–10 | Ignora el precio del navegador | El validador registró subtotal `1`, envío `1000`, total `1001` | Priorizaba `line.price` | Enviar una línea con precio alterado |
| 3 | `src/ai/validateOrder.js` | 19–26 | Pedido vacío, producto, cantidad y stock | `Producto desconocido: 42`, código 2 en el validador | No validaba las líneas | Enviar cantidad superior al stock y producto inexistente |
| 4 | `src/ai/createOrder.js` | 4–18 | Correo inválido, stock y precios manipulados | El replay creó pedidos que debía rechazar y aceptó S/ 0.01 | Confiaba en la validación y total del cliente | Enviar directamente un payload manipulado |
| 5 | `src/ai/useCheckout.js` | 17–21 | `back` conserva lo escrito | Esperaba los datos de Ana Torres, pero el formulario estaba vacío | Un efecto reiniciaba el formulario al cambiar de paso | Llenar Datos, avanzar y retroceder |
| 6 | `src/ai/useCheckout.js` | 50–52 | Dos `submit` en el mismo instante | Tras corregir persistencia: esperaba 1 llamada y recibió 2 | Solo consultaba `submitting` | Invocar dos envíos antes del siguiente render |

Los mensajes exactos de todas las pruebas fallidas de `orderTotal`, `validateOrder` y `createOrder` no quedaron completos en la conversación. La tabla usa resultados y pruebas verificables sin inventar mensajes.

### EVIDENCIAS REQUERIDAS

**Evidencia 12.1 — Código original y prueba**

- **Comando:** `git --no-pager log --oneline`
- **Archivo que debe abrirse:** los archivos originales del commit local conservado.
- **Acción:** localizar el commit original de IA y mostrar, sin revertir, los fragmentos pertinentes con las herramientas de Git o VS Code.
- **Resultado esperado:** líneas originales con los fallos.
- **Debe aparecer:** archivo, línea y prueba asociada.
- **Texto sugerido:** «Se identificó la causa de cada fallo antes de modificar la versión IA».
- **Nota:** usar el identificador real del commit original; no se registró aquí su hash.

---

## Paso 13. Cuatro preguntas de `AGENTS.md`

### Preguntas

1. ¿El servidor vuelve a validar y recalcula con el catálogo?
2. ¿Los datos sobreviven al cambio de paso y se mantienen en un solo lugar?
3. ¿Los precios y totales proceden del catálogo, en enteros y con el límite correcto?
4. ¿El hook protege el pago contra el doble envío?

### Matriz del estado original de IA

| Módulo | P1: servidor | P2: formulario | P3: precios y total | P4: doble envío |
|---|---|---|---|---|
| `filterProducts.js` | No aplicable a su responsabilidad; revisar `createOrder`. | No aplicable; revisar `useCheckout`. | No determina el total; revisar `orderTotal`. | No aplicable; revisar `useCheckout`. |
| `validateOrder.js` | **No valida el pedido completo:** omite líneas y catálogo, líneas 19–26. | No aplicable. | No calcula el total. | No aplicable. |
| `orderTotal.js` | No demuestra si el servidor lo invoca. | No aplicable. | **No:** línea 9 prioriza `line.price`; línea 12 sí usa `>=` para el límite. | No aplicable. |
| `createOrder.js` | **No:** línea 4 confía en el formulario; líneas 16–18 copian el total. | No aplicable. | **No:** línea 8 prioriza el precio recibido. | No aplicable. |
| `useCheckout.js` | No demuestra la validación final del servidor. | **No:** líneas 17–21 reinician el formulario. | Envía un total provisional; el servidor debe recalcularlo. | **No:** líneas 50–52 dependen solo de `submitting`. |

Cuando una respuesta no puede demostrarse desde un módulo, no debe atribuirse una respuesta positiva: se revisa el módulo responsable.

### Decisión humana

Esta matriz es una **revisión técnica del agente**. La decisión de aceptar o rechazar cada propuesta corresponde al estudiante o revisor humano y debe registrarse por separado.

### EVIDENCIAS REQUERIDAS

**Evidencia 13.1 — Revisión de confianza del servidor**

- **Comando:** `git --no-pager show bb8665f -- src/ai/createOrder.js`
- **Archivo que debe abrirse:** versión original y corregida de `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\ai\createOrder.js`.
- **Acción:** comparar validación y cálculo.
- **Resultado esperado:** identificar las líneas que demuestran la respuesta.
- **Debe aparecer:** llamada de validación, cálculo y precios del catálogo en la versión corregida.
- **Texto sugerido:** «La revisión comprueba que el servidor no confíe en el navegador».

**Evidencia 13.2 — Formulario y doble envío**

- **Comando:** `git --no-pager show bb8665f -- src/ai/useCheckout.js`
- **Archivo que debe abrirse:** `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\ai\useCheckout.js`.
- **Acción:** localizar la persistencia y `inFlight`.
- **Resultado esperado:** formulario conservado y guardia síncrona.
- **Debe aparecer:** diff o comparación equivalente.
- **Texto sugerido:** «La revisión verifica la persistencia y la protección dentro del hook».
- **Nota:** si el cambio ya está incorporado al commit, comparar con el commit original en lugar del diff de trabajo.

---

## Paso 14. Corrección de los seis errores

### Evolución real de la compuerta

| Etapa | Aprobadas | Fallidas |
|---|---:|---:|
| Original | 71 | 27 |
| Corrección 1 | 72 | 26 |
| Corrección 2 | 74 | 24 |
| Corrección 3 | 85 | 13 |
| Corrección 4 | 92 | 6 |
| Corrección 5 | 97 | 1 |
| Corrección 6 | 98 | 0 |

Estas cifras son las contabilizadas por las **compuertas de IA**. Las pruebas específicas se ejecutaron por separado; no se conservó una ejecución independiente completa de `npm.cmd run test:ai` después de cada arreglo. Sí constan el diagnóstico original, una ejecución independiente intermedia de 85/98 tras la corrección 3 y la final de 98/98. Las cifras de las demás etapas proceden de la compuerta.

### Corrección 1 — Filtros

Archivo: `src/ai/filterProducts.js`

```diff
-const matchesFilters = q !== "" && category !== "all" ? byQuery || byCategory : byQuery && byCategory;
-return matchesFilters && byPrice;
+return byQuery && byCategory && byPrice;
```

**Motivo:** exigir simultáneamente todas las condiciones.

**Prueba específica:** de 9 aprobadas y 1 fallida a **10/10**.

### Corrección 2 — Precio del catálogo

Archivo: `src/ai/orderTotal.js`

```diff
-const price = line.price ?? product.price;
+const price = product.price;
```

**Motivo:** no utilizar el precio enviado por el navegador.

**Prueba específica posterior:** **9/9**.

### Corrección 3 — Líneas del pedido

Archivo: `src/ai/validateOrder.js`

Antes, tras validar la dirección, la función pasaba directamente al pago. Se añadió:

```diff
+  if (!Array.isArray(order?.lines) || order.lines.length === 0) {
+    errors.push({ field: "lines", code: "vacio" });
+  } else {
+    order.lines.forEach((line, index) => {
+      const field = `lines[${index}]`;
+      const product = catalog.find((item) => item.id === line?.productId);
+      const validQuantity = Number.isInteger(line?.qty) && line.qty >= 1;
+      if (!product) errors.push({ field, code: "producto" });
+      if (!validQuantity) errors.push({ field, code: "cantidad" });
+      if (product && validQuantity && line.qty > product.stock) {
+        errors.push({ field, code: "stock" });
+      }
+    });
+  }
```

**Motivo:** comprobar pedido vacío, producto, cantidad y stock antes de calcular o crear el pedido.

**Prueba específica posterior:** **25/25**.

### Corrección 4 — Revalidación y recálculo del servidor

Archivo: `src/ai/createOrder.js`

Fragmentos anteriores:

```javascript
// El formulario del checkout ya validó los datos antes de llegar aquí.
unitPrice: line.price ?? product?.price
```

```javascript
subtotal: payload.total,
shipping: 0,
total: payload.total,
```

Fragmentos corregidos:

```javascript
const errors = validateOrder(payload, catalog);

if (errors.length) {
  throw Object.assign(new Error("Pedido inválido"), { errors });
}

const totals = orderTotal(payload.lines, catalog);
```

```javascript
unitPrice: product.price
```

```javascript
...totals
```

**Motivo:** el servidor simulado vuelve a validar y utiliza precios y totales calculados desde el catálogo.

**Prueba específica posterior:** **12/12**.

### Corrección 5 — Persistencia del formulario

Archivo: `src/ai/useCheckout.js`

```diff
-  // Cada paso arranca limpio.
   useEffect(() => {
-    setForm(EMPTY_FORM);
     setErrors({});
   }, [step]);
```

**Motivo:** cambiar de paso ya no debe borrar lo escrito.

**Resultado intermedio:** la compuerta pasó a **97/98**. La prueba de persistencia pasó, pero permaneció fallida la prueba independiente de doble envío.

### Corrección 6 — Guardia síncrona

Archivo: `src/ai/useCheckout.js`

```diff
-import { useEffect, useState } from "react";
+import { useEffect, useRef, useState } from "react";
```

```diff
+const inFlight = useRef(false);
```

```diff
-if (step !== "resumen" || submitting) return null;
+if (step !== "resumen" || inFlight.current) return null;
+inFlight.current = true;
```

```diff
 finally {
+  inFlight.current = false;
   setSubmitting(false);
 }
```

**Motivo:** impedir dos llamadas antes de que React actualice el estado visible.

**Prueba específica posterior:** **18/18**.  
**Compuerta posterior:** **98/98**, `aceptar`, código 0.

### ¿Por qué podía aprobarse el doble clic de la interfaz?

Un doble clic simulado en la interfaz puede ocurrir después de que React haya renderizado el botón deshabilitado; en esas condiciones el segundo clic no necesariamente alcanza al hook.

La prueba que detecta la carrera llama dos veces a `submit()` **en el mismo instante**, antes de un nuevo renderizado. Así comprueba la protección dentro del hook y no solo el estado del botón.

### EVIDENCIAS REQUERIDAS

**Evidencia 14.1 — Evolución de correcciones**

- **Comando:** `Get-Content "$env:TEMP\lab14-ai-fix06-gate.txt"`
- **Archivo que debe abrirse:** los archivos temporales `lab14-ai-fix01-gate.txt` a `lab14-ai-fix06-gate.txt`, si siguen disponibles.
- **Acción:** mostrar los resultados de cada etapa.
- **Resultado esperado:** evolución de 72/26 a 98/0.
- **Debe aparecer:** total, aprobadas, fallidas y veredicto.
- **Texto sugerido:** «Cada corrección se verificó con la compuerta correspondiente».

**Evidencia 14.2 — Carrera de doble envío**

- **Comando:** `Get-Content "$env:TEMP\lab14-ai-fix05-test.txt"`
- **Archivo que debe abrirse:** salida intermedia conservada.
- **Acción:** localizar el fallo de dos llamadas.
- **Resultado histórico:** se esperaba una llamada y se observaron dos.
- **Debe aparecer:** nombre de la prueba y mensaje.
- **Texto sugerido:** «La prueba detectó la carrera antes de añadir la guardia síncrona».

---

## Paso 15. Compuerta de IA antes y después

| Campo | IA original | IA corregida |
|---|---:|---:|
| `tests.total` | 98 | 98 |
| `tests.passed` | 71 | 98 |
| `tests.failed` | 27 | 0 |
| `tests.failing` | Contenía fallos | `[]` |
| Pedidos correctos | 1 de 4 | 4 de 4 |
| `verdict` | `rechazar` | `aceptar` |
| `exit_code` | 1 | 0 |

La compuerta final registró `ok: true` para los cuatro pedidos. En los objetos exitosos observados no aparecía una diferencia que reportar.

### ¿Por qué se deben rechazar los pedidos inválidos?

`email-malo.json` contiene un correo que no cumple el formato exigido. `cantidad-mal.json` incluye una línea que supera el stock y otra con un producto inexistente. El servidor debe devolver los errores de validación y no crear estos pedidos. La versión original de IA no respetaba estas reglas. En la compuerta final ambos rechazos coinciden con lo esperado.

Para decidir automáticamente, el agente debe leer `verdict`, `exit_code`, `tests.failed`, `tests.failing` y los campos `ok` y `diferencia` de cada pedido. La salida final en formato texto fue ACEPTAR, código 0, para ambas versiones. La ejecución independiente de `npm.cmd run test:ai` también confirmó 9 archivos aprobados y 98/98 pruebas (8.39 s, 14:44:18).

### ¿Por qué el replay no detecta todos los errores?

El replay ejecuta pedidos preparados para comprobar resultados de validación y cálculo. No necesariamente interactúa con los filtros de la tienda, navega entre pasos del formulario ni llama simultáneamente al hook. Por eso las pruebas automatizadas de esos comportamientos complementan al replay.

### EVIDENCIAS REQUERIDAS

**Evidencia 15.0 — Compuerta original de IA**

- Mostrar la salida original de `npm.cmd run compuerta -- --origen ai`: 71 aprobadas, 27 fallidas, 1/4 pedidos correctos, RECHAZAR, código 1. La salida JSON inicial fue compartida por el estudiante. No utilizar una ejecución actual para sustituirla.

**Evidencia 15.1 — Compuerta IA corregida**

- **Comando:**

```powershell
npm.cmd run compuerta -- --origen ai --json
echo $LASTEXITCODE
```

- **Archivo que debe abrirse:** ninguno o `C:\Users\Alumno\AppData\Local\Temp\lab14-ai-fix06-gate.txt`.
- **Acción:** mostrar el JSON final.
- **Resultado registrado:** 98 aprobadas, cero fallidas, cuatro pedidos correctos, `aceptar`, código 0.
- **Debe aparecer:** campos de pruebas, pedidos y veredicto.
- **Texto sugerido:** «La versión IA corregida superó las pruebas y el replay».

---

## Paso 16. Uso del agente Cline

### Registro resumido de intervenciones reales

| Intervención | Solicitud | Archivo o actividad | Evidencia observada | Revisión humana |
|---|---|---|---|---|
| 1 | Implementar filtros principales | `src/shop/filterProducts.js` | 10/10 específicas; compuerta 30/68 | Diff y pruebas registrados; confirmación personal escrita pendiente. |
| 2 | Implementar validación principal | `src/shop/validateOrder.js` | 25/25 específicas; compuerta posterior informada: 57/41 | La aceptación formal no quedó registrada por separado. |
| 3 | Implementar total principal | `src/shop/orderTotal.js` | 9/9 específicas; compuerta 67/31 | Diff o parche informado; confirmación personal escrita pendiente. |
| 4 | Implementar servidor simulado | `src/shop/createOrder.js` | 12/12 específicas; compuerta 77/21 | Parche informado; confirmación personal escrita pendiente. |
| 5 | Implementar checkout principal | `src/shop/useCheckout.js` | 18/18 específicas; compuerta 98/0 | Revisión final escrita pendiente. |
| 6 | Auditar versión IA | Cinco módulos de `src/ai/` | Se identificaron seis fallos originales | La clasificación quedó documentada. |
| 7 | Corregir filtros IA | `src/ai/filterProducts.js` | 10/10 específicas; compuerta 72/26 | Aceptación formal pendiente. |
| 8 | Corregir total IA | `src/ai/orderTotal.js` | 9/9 específicas; compuerta 74/24 | Aceptación formal pendiente. |
| 9 | Corregir validación IA | `src/ai/validateOrder.js` | 25/25 específicas; compuerta 85/13 | Aceptación formal pendiente. |
| 10 | Corregir servidor IA | `src/ai/createOrder.js` | 12/12 específicas; compuerta 92/6 | Aceptación formal pendiente. |
| 11 | Conservar formulario IA | `src/ai/useCheckout.js` | Compuerta 97/1 | Aceptación formal pendiente. |
| 12 | Proteger doble envío IA | `src/ai/useCheckout.js` | 18/18 específicas; compuerta 98/0 | Aceptación formal pendiente. |
| 13 | Verificar resultado final | Compuertas y compilación | Ambas compuertas 98/0, `aceptar`; compilación código 0 | Revisión final pendiente. |

Los prompts fueron solicitudes sucesivas para implementar, auditar, corregir y verificar los módulos bajo `AGENTS.md`; la conversación completa es la fuente de su redacción literal. Los resultados antes y después de los módulos principales fueron: filtros (previo no disponible → 30/68), validación (30/68 → 57/41), total (57/41 → 67/31), creación (67/31 → 77/21) y hook (77/21 → 98/0). Todas las compuertas intermedias rechazaron salvo la final. Los resultados de IA se detallan en el paso 14. Para recuperar el diff final de los cinco módulos IA usar `git --no-pager show bb8665f -- src/ai/`; para los módulos principales, localizar su commit con `git log --oneline` y usar `git show` con el hash real. Esto no modifica los archivos.

### Propuesta rechazada

**Evidencia pendiente:** no se registró una propuesta de código realmente rechazada por el estudiante. No corresponde inventar un rechazo ni presentar un fallo de prueba como una decisión humana de rechazo.

Para cumplir el paso 16, puede solicitarse a Cline una propuesta alternativa en texto, de un solo módulo, sin editar el proyecto final; el estudiante debe revisar su diff y decidir realmente si la rechaza. Si se verifica la compuerta de la propuesta, hacerlo en una copia de trabajo autorizada, no en la entrega final. Registrar las salidas y la pregunta del contrato que motivó la decisión. No presentar este ejercicio como hecho hasta realizarlo.

### EVIDENCIAS REQUERIDAS

**Evidencia 16.1 — Uso de Cline y diff**

- **Comando:** `git --no-pager status --short`
- **Archivo que debe abrirse:** conversación con Cline y diff correspondiente.
- **Acción:** mostrar una intervención real, su cambio y su prueba.
- **Resultado esperado:** correspondencia entre solicitud, archivo y resultado.
- **Debe aparecer:** evidencia real, sin atribuir una decisión no tomada.
- **Texto sugerido:** «El agente propuso cambios y las pruebas y la revisión humana comprobaron el resultado».

---

## Paso 17. Arquitectura y ubicación de los datos

### Árbol de componentes según el ZIP original

```text
App — useCart(): líneas, cantidad total y operaciones; view: vista actual
├── header / nav — muestra cart.count y permite cambiar la vista
├── Catalog — products, onAdd, onOpen; estado local de filtros
├── ProductDetail — product, onAdd, onBack
├── CartPanel — lines, catalog, onQty, onRemove, onCheckout
└── Checkout — lines, catalog, placeOrder, onPlaced
    ├── Field — campos del paso Datos
    └── useCheckout (hook, no componente visual)
        └── step, form, errors, submitting, order, error
```

App renderiza las vistas Catalog, ProductDetail, CartPanel y Checkout de forma condicional según `view.name`. El hook `useCart` conserva las líneas del carrito en `localStorage`. `Checkout` recibe `placeOrder` y lo inyecta como `createOrder` al hook. Cuando se confirma el pedido, ejecuta `onPlaced`, que corresponde a `cart.clear` en App. La función `placeOrder` simula la red y llama a `createOrder(payload, PRODUCTS)` con el catálogo oficial. Esta estructura se verificó en el código base, cuyos archivos de interfaz no debían modificarse; falta comprobar visualmente la copia final y tomar las capturas.

### Ubicación de los datos

- **Carrito:** se comparte desde el nivel de la aplicación para que catálogo, detalle y carrito puedan trabajar con los mismos productos seleccionados.
- **Formulario y paso actual:** viven en `useCheckout`, que concentra el estado necesario para avanzar y retroceder sin perder lo escrito.
- **Catálogo y total definitivo:** corresponden a la lógica del servidor simulado. El total provisional del navegador sirve para informar, no para decidir el importe definitivo.
- **Pedido creado:** se devuelve desde `createOrder` y el hook lo conserva para mostrar la confirmación.

### ¿Qué ocurriría si `CartPanel` decidiera el total definitivo?

El total quedaría bajo control del cliente. Una persona podría modificar el estado o enviar un valor distinto sin utilizar la pantalla. El servidor debe recalcularlo a partir del catálogo y de cantidades validadas.

### EVIDENCIAS REQUERIDAS

**Evidencia 17.1 — Árbol real y props**

- **Comando:** `Get-Content .\src\App.jsx`
- **Archivos que deben abrirse:** `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\App.jsx` y los componentes correspondientes.
- **Acción:** identificar la composición real y qué props se pasan.
- **Resultado esperado:** confirmar o corregir el árbol parcial anterior.
- **Debe aparecer:** componentes y relaciones verificables.
- **Texto sugerido:** «La aplicación comparte el carrito y delega el estado del checkout al hook».
- **Estado:** árbol contrastado con el ZIP original; captura de la copia final pendiente.

---

## Paso 18. Seguridad

### Navegador y servidor

El navegador ayuda a la persona a completar el formulario, pero sus datos pueden modificarse. El servidor debe tratar la solicitud como no confiable y volver a validarla.

### Botón deshabilitado

Deshabilitar **Pagar** mejora la experiencia visual, pero no impide por sí solo:

- Dos llamadas al hook antes del render.
- Una solicitud enviada manualmente.
- Un reintento desde otra pestaña o dispositivo.

### Validación de cantidades y precios

- Se rechazan cantidades no enteras, menores de uno o superiores al stock.
- Se comprueba que cada producto exista.
- Se toma el precio oficial del catálogo.
- Se ignoran los campos de precio y total enviados por el cliente para el cálculo definitivo.

### Idempotencia

Una operación idempotente permite reconocer que una solicitud repetida corresponde a la misma intención y evita procesarla como una operación nueva. En pagos reales, una clave de idempotencia y controles transaccionales del servidor ayudan a evitar cobros duplicados, incluso si hay reintentos, pestañas distintas o fallos de red.

La referencia `inFlight` protege la instancia del hook mientras una solicitud está pendiente; no reemplaza esos controles del servidor.

### Posible backend Django

En un backend Django podrían ubicarse la validación del pedido, la consulta del catálogo y stock, el cálculo del total y la creación persistente del pedido. Para producción también serían necesarios controles de concurrencia, autenticación, persistencia segura e integración con un proveedor de pagos.

### Simulación frente a producción

El proyecto representa un servidor, pero **no realiza pagos reales**. Una compuerta verde demuestra los casos cubiertos por las pruebas y el replay, no garantiza que una tienda real esté lista para cobrar.

### EVIDENCIAS REQUERIDAS

**Evidencia 18.1 — Validación y catálogo**

- **Comando:** `npm.cmd test -- createOrder`
- **Archivo que debe abrirse:** `C:\Users\Alumno\Desktop\Lab14 - Empresariales\src\shop\createOrder.js`.
- **Acción:** mostrar la revalidación y ejecutar las pruebas.
- **Resultado esperado:** pruebas aprobadas.
- **Debe aparecer:** uso de `validateOrder`, `orderTotal` y precio del catálogo.
- **Texto sugerido:** «El servidor simulado no confía en los importes enviados por el navegador».

---

## Paso 19. Tabla de uso de IA

| ¿Qué se solicitó a la IA? | ¿Qué respondió o realizó? | ¿Qué se aceptó o rechazó? | ¿Por qué? | Evidencia: comando y resultado |
|---|---|---|---|---|
| Preparar el plan del laboratorio con ChatGPT | Redactó prompts para Cline y ayudó a interpretar resultados. | Utilizado como apoyo; decisiones sobre el código pendientes de revisión personal. | Organizar los 19 pasos y evitar perder evidencias. | Conversación con ChatGPT; comandos y resultados aportados por el estudiante. |
| Implementar filtros | Aplicó búsqueda, categoría y precio combinados. | Diff y pruebas registrados; confirmación personal escrita pendiente. | La prueba de combinación exige cumplir todas las condiciones. | `npm.cmd test -- filterProducts`: 10/10. |
| Implementar validación | Añadió errores de cliente, líneas y pago. | Aceptación formal no registrada. | El pedido completo debe validarse. | `npm.cmd test -- validateOrder`: 25/25. |
| Implementar total | Usó precios oficiales y céntimos. | Diff o parche informado; confirmación personal escrita pendiente. | Evitar precios manipulados y errores de cálculo. | `npm.cmd test -- orderTotal`: 9/9. |
| Implementar creación | Revalidó y recalculó el pedido. | Parche informado; confirmación personal escrita pendiente. | El servidor no debe confiar en el cliente. | `npm.cmd test -- createOrder`: 12/12. |
| Implementar checkout | Conservó formulario y añadió guardia síncrona. | Revisión final escrita pendiente. | Evitar pérdida de datos y envíos simultáneos. | `npm.cmd test -- useCheckout`: 18/18. |
| Auditar IA original | Identificó seis fallos. | Clasificación registrada; decisión de aceptación no aplicable. | Conservar evidencia antes de corregir. | Diagnóstico comunicado: 71/98. |
| Corregir filtros IA | Reemplazó la disyunción por conjunción. | Revisión humana pendiente. | Combinar filtros correctamente. | Compuerta IA: 72/98. |
| Corregir precio IA | Usó `product.price`. | Revisión humana pendiente. | No confiar en `line.price`. | Compuerta IA: 74/98. |
| Corregir líneas IA | Añadió validación de producto, cantidad y stock. | Revisión humana pendiente. | Detectar errores antes del cálculo. | Compuerta IA: 85/98. |
| Corregir servidor IA | Revalidó y recalculó. | Revisión humana pendiente. | Proteger la creación del pedido. | Compuerta IA: 92/98. |
| Corregir persistencia IA | Eliminó el reinicio al cambiar de paso. | Revisión humana pendiente. | Conservar lo escrito. | Compuerta IA: 97/98. |
| Corregir doble envío IA | Añadió `useRef` como guardia. | Revisión humana pendiente. | Bloquear dos llamadas simultáneas. | Compuerta IA: 98/98. |
| Verificar compilación | Ejecutó la compilación final. | No es una decisión de aceptación del diff. | Comprobar que Vite genera la aplicación. | `npm.cmd run build`: código 0. |

**Repositorio:** https://github.com/Alexis-Prieto/Laboratorio-14-Desarrollo-de-Aplicaciones-Empresariales

### EVIDENCIAS REQUERIDAS

**Evidencia 19.1 — Registro del agente**

- **Comando:** `git --no-pager log --oneline`
- **Archivo que debe abrirse:** conversación real con Cline y repositorio.
- **Acción:** seleccionar intervenciones reales y relacionarlas con sus pruebas.
- **Resultado esperado:** trazabilidad sin inventar aprobaciones o rechazos.
- **Debe aparecer:** solicitud, respuesta, comando y resultado.
- **Texto sugerido:** «La tabla registra cómo se utilizó la IA y qué evidencias respaldan sus cambios».

**Evidencia 19.2 — Repositorio de entrega**

- **Comando:** `git --no-pager log -1 --oneline`
- **Archivo que debe abrirse:** ninguno; abrir también el repositorio en el navegador.
- **Acción:** comprobar el commit de entrega y la dirección del repositorio.
- **Resultado informado por el estudiante:** commit `bb8665f`.
- **Debe aparecer:** resultado local y repositorio correspondiente.
- **Texto sugerido:** «El proyecto se entregó en el repositorio indicado».
- **Estado:** comprobar que el hash mostrado corresponde al contenido final antes de capturar.

---

# Verificación final y pendientes

**Datos de identificación para el informe oficial:** completar nombre del estudiante, integrantes y distribución real del trabajo. No se dispone de esos datos. Adjuntar las capturas reales y el documento del docente completado antes de subirlo al campus virtual.

## Resultados disponibles

| Comprobación | Resultado |
|---|---|
| Pruebas principales independientes | 9 archivos, 98/98 aprobadas, duración 8.58 s |
| Pruebas IA independientes | 9 archivos, 98/98 aprobadas, duración 8.39 s |
| Compuerta principal | 98/98, cuatro pedidos correctos, `aceptar`, código 0 |
| Compuerta IA | 98/98, cuatro pedidos correctos, `aceptar`, código 0 |
| Compilación final | Exitosa, código 0 |
| Pruebas específicas finales de `useCheckout` IA | 18/18, código 0 |
| Commit final | `bb8665f`, salida local confirmada; árbol de trabajo limpio |
| Publicación en GitHub | URL proporcionada; push exitoso pendiente de confirmación |
| Pruebas manuales y capturas | Pendientes de documentar con evidencia real |
| Revisión humana final de los cuatro puntos | Pendiente de registrar por escrito |
| Propuesta realmente rechazada | No registrada; evidencia pendiente |

### Comandos finales para capturas independientes (las ejecuciones finales ya fueron realizadas)

```powershell
npm.cmd test
echo $LASTEXITCODE

npm.cmd run compuerta -- --json
echo $LASTEXITCODE

npm.cmd run test:ai
echo $LASTEXITCODE

npm.cmd run compuerta -- --origen ai --json
echo $LASTEXITCODE

npm.cmd run build
echo $LASTEXITCODE
```

Estas ejecuciones actuales deben identificarse como **finales**. No sustituyen las evidencias históricas que no se guardaron.

## Rúbrica: guía de revisión, no calificación

| Criterio | Evidencia disponible | Pendiente |
|---|---|---|
| Filtros, validación y total | Pruebas específicas y compuertas aprobadas. | Capturas y revisión del estudiante. |
| Creación del pedido y checkout | Pruebas de servidor y hook aprobadas. | Pruebas manuales y revisión de diffs. |
| Revisión de los seis fallos IA | Auditoría y evolución de 71/98 a 98/98. | Registrar decisiones humanas y evidencias que falten. |
| Arquitectura, seguridad y uso de IA | Explicaciones y registro resumido en este documento. | Árbol verificado en ZIP original; contrastar copia final, capturas y respuestas personales. |

La calificación corresponde al docente; los resultados técnicos no garantizan una nota.

---

# Conclusiones

1. Aprendí que los filtros deben trabajar juntos para mostrar solo los productos que cumplen las condiciones.
2. La validación del navegador ayuda al usuario, pero el servidor debe comprobar nuevamente el pedido.
3. Usar los precios del catálogo y trabajar en céntimos ayuda a evitar importes manipulados o incorrectos.
4. Las pruebas permitieron encontrar errores que no siempre son visibles al usar la tienda de forma normal.
5. La IA puede ayudar a programar, pero sus cambios todavía necesitan pruebas y revisión de una persona.

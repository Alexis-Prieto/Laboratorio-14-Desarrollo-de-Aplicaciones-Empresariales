# Laboratorio 14 EXTRA
## El checkout de la tienda revisado por pruebas

**Curso:** Desarrollo de Aplicaciones Empresariales  
**Proyecto:** Tienda con checkout revisado por pruebas  
**Herramientas:** JavaScript, React, Vite, Vitest, Node.js y Cline  
**Repositorio de entrega:** https://github.com/Alexis-Prieto/Laboratorio-14-Desarrollo-de-Aplicaciones-Empresariales  
**Commit local de implementación registrado anteriormente:** `bb8665f`  
**Identificador de la copia ZIP recibida:** `31b0e42b580d8ad43db320481f95b13ebf7a3ad2`  
**Estudiante / integrantes:** Alexis Prieto

> **Alcance:** Se documenta la implementación principal, la revisión de la versión IA y sus resultados. El código y las rutas se contrastaron con el ZIP final facilitado. Los resultados históricos de Vitest, compuertas y compilación provienen del registro previo; se ejecutó nuevamente el validador de los cuatro pedidos en ambos orígenes. Las capturas no adjuntas, los diffs históricos y las decisiones personales sin registro se distinguen de los resultados comprobados. No se realizó ningún pago real.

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

El estudiante indicó que la aplicación funcionaba correctamente. **No se dispone de la salida inicial completa ni de una captura histórica del navegador en los archivos revisados.**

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

### Evidencias para adjuntar

- **Evidencia 1.1 — Versión de Node.js.** Comando: `node -v`. Mostrar: comando y salida en la terminal. [Adjuntar evidencia real si está disponible].
- **Evidencia 1.2 — Proyecto en ejecución.** Comando: `npm.cmd run dev`. Mostrar: terminal con Vite iniciado y, si se desea, una captura separada de la tienda. Estado: captura histórica inicial no disponible; una captura nueva debe identificarse como actual. [Adjuntar evidencia real si está disponible].
- **Evidencia 1.3a — Estructura del proyecto.** [Adjuntar evidencia real si está disponible].
- **Evidencia 1.3 — Contrato de trabajo.** Comando: `Get-Content .\AGENTS.md`. Mostrar: fragmento legible del contrato. [Adjuntar evidencia real si está disponible].


---

## Paso 2. Análisis de la arquitectura

### ¿Qué simula `api.js`?

El proyecto utiliza una simulación del servidor para representar la creación de pedidos. No se trata de una pasarela de pago ni de un servidor de producción.

### ¿Por qué existe una espera de 400 ms?

La espera representa una operación asíncrona de red: permite observar el estado de envío mientras se espera una respuesta. En la copia final, `src/lib/api.js` contiene `await wait(400);` seguido de `return createOrder(payload, PRODUCTS);` (líneas 10–11). `placeOrder` equivale a una llamada simulada al servidor, no a una petición HTTP real.

### ¿Qué almacena cada línea del carrito?

El contrato de las pruebas y del checkout muestra líneas con:

- `productId`: identificador del producto.
- `qty`: cantidad.
- `price`: precio que vio o guardó el cliente.

En la copia final, `useCart.js` confirma esta estructura al añadir una línea nueva: `{ productId: product.id, qty: 1, price: product.price }`. El hook guarda `lines` en `localStorage` con la clave `dae-s14-cart`, mediante un efecto. El precio es el que tenía el producto cuando se agregó.

### ¿Por qué el precio del carrito pertenece al cliente?

El carrito se mantiene en el navegador. Sus datos pueden quedar desactualizados o ser modificados por quien controla el cliente. Por eso el servidor no debe tomar `price` del carrito como precio definitivo: debe buscar el producto y su precio oficial en el catálogo.

### ¿Por qué `useCheckout` recibe `createOrder` como argumento?

La inyección de `createOrder` separa el manejo del formulario del mecanismo que envía el pedido. También permite que las pruebas sustituyan esa función por una implementación controlada y decidan cuándo responde o falla.

### Verificación de la arquitectura

Los tres archivos se contrastaron con la copia final. `Checkout.jsx` llama a `useCheckout({ lines, catalog, createOrder: placeOrder })`: así se inyecta la función que representa al servidor y se facilita sustituirla en las pruebas. Las capturas del editor deben adjuntarse por separado.

### Evidencias para adjuntar

- **Evidencia 2.1 — Simulación de API.** Comando: `Get-Content .\src\lib\api.js`. Mostrar: líneas relevantes del archivo. Estado: pendiente de comprobación visual. [Adjuntar evidencia real si está disponible].
- **Evidencia 2.2 — Datos del carrito e inyección.** Comando: `Get-Content .\src\lib\useCart.js`. Mostrar: fragmentos legibles. [Adjuntar evidencia real si está disponible].


---

## Paso 3. Implementación de `filterProducts`

### Objetivo

La función filtra el catálogo sin modificar el arreglo original. Combina búsqueda, categoría y precio máximo.

### Código final verificado

Archivo: `src/shop/filterProducts.js`

```javascript
// TODO (parte 1): filtrar el catálogo del cliente. Es una función PURA: no muta `products`.
//
//   query     texto que se busca en el nombre; sin distinguir mayúsculas y sin espacios en los bordes ("" no filtra)
//   category  nombre de una categoría; "all" (o "") no filtra
//   maxPrice  precio máximo en CÉNTIMOS, inclusive; null no filtra
//
// Los tres filtros se COMBINAN: un producto aparece solo si cumple todos los que están activos.
// Devuelve un arreglo nuevo con el orden original. Pista: src/test/filterProducts.test.js.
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

### Evidencias para adjuntar

- **Evidencia 3.1 — Implementación de filtros.** Comando: `git --no-pager diff -- src/shop/filterProducts.js`. Mostrar: normalización y tres filtros. [Adjuntar evidencia real si está disponible].
- **Evidencia 3.2 — Pruebas de filtros.** Comando: `npm.cmd test -- filterProducts`. Mostrar: resumen de Vitest. [Adjuntar evidencia real si está disponible].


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

### Evidencias para adjuntar

- **Evidencia 4.1 — Validación histórica inicial.** Mostrar: salida y código de salida originales. [Adjuntar evidencia real si está disponible].


---

## Paso 5. Implementación de `validateOrder`

### Código final verificado

Archivo: `src/shop/validateOrder.js`

```javascript
export const PAYMENT_METHODS = ["card", "yape"];

// TODO (parte 2): validar un pedido COMPLETO y devolver TODOS los errores, cada uno como { field, code }.
// Es la validación del SERVIDOR: el formulario puede repetirla para ayudar, pero esta es la que cuenta.
//
//   order = { customer: { name, email, phone, address }, lines: [{ productId, qty, price }], payment: { method } }
//
//   field "name"        code "nombre"     el nombre, recortado, tiene al menos 3 letras
//   field "email"       code "email"      forma usuario@dominio.ext, sin espacios
//   field "phone"       code "telefono"   9 dígitos y empieza con 9
//   field "address"     code "direccion"  al menos 5 caracteres
//   field "lines"       code "vacio"      el pedido tiene al menos una línea
//   field "lines[i]"    code "producto"   el producto existe en el catálogo
//                       code "cantidad"   qty es un ENTERO mayor o igual que 1
//                       code "stock"      qty no pasa de las existencias del producto
//   field "payment"     code "pago"       el medio es uno de PAYMENT_METHODS
//
// Un pedido sin errores devuelve []. Un dato que no es texto (null, número) cuenta como inválido, no revienta.
// Pista: las pruebas están en src/test/validateOrder.test.js.
export function validateOrder(order, catalog) {
  const errors = [];
  const customer = order?.customer;

  if (typeof customer?.name !== "string" || customer.name.trim().length < 3) {
    errors.push({ field: "name", code: "nombre" });
  }
  if (typeof customer?.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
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

### Evidencias para adjuntar

- **Evidencia 5.1 — Validación y pruebas.** Comando: `npm.cmd test -- validateOrder`. Mostrar: código y resumen de Vitest, en capturas separadas si es necesario. [Adjuntar evidencia real si está disponible].
- **Evidencia 5.2 — Cuatro pedidos.** Mostrar: cada salida con su código. Estado: las capturas individuales actuales están pendientes. [Adjuntar evidencia real si está disponible].


---

## Paso 6. Implementación de `orderTotal`

### Código final verificado

Archivo: `src/shop/orderTotal.js`

```javascript
export const SHIPPING_COST = 1000; // S/ 10.00
export const FREE_SHIPPING_FROM = 20000; // envío gratis desde S/ 200.00, inclusive

// TODO (parte 3): calcular el total de un pedido. Todo en ENTEROS (céntimos).
//
//   lines    [{ productId, qty, price? }]   `price` es lo que vio el navegador: NO se usa
//   catalog  [{ id, price, ... }]           el precio que vale es el del catálogo
//
//   subtotal = suma de (precio del catálogo x qty)
//   shipping = SHIPPING_COST, salvo que el subtotal sea 0 (nada que enviar) o llegue a FREE_SHIPPING_FROM (inclusive)
//   total    = subtotal + shipping
//
// Un productId que no está en el catálogo lanza un Error ("Producto desconocido: 42").
// Devuelve { subtotal, shipping, total }. Pista: src/test/orderTotal.test.js.
export function orderTotal(lines, catalog) {
  const subtotal = lines.reduce((sum, line) => {
    const product = catalog.find((item) => item.id === line.productId);
    if (!product) throw new Error(`Producto desconocido: ${line.productId}`);
    return sum + product.price * line.qty;
  }, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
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

El archivo `pedidos/precio-alterado.json` contiene `productId: 5`, `qty: 1`, `price: 1` y `total: 1` (ambos importes declarados equivalen a S/ 0.01). El catálogo oficial identifica el producto como Monitor 24 pulgadas, con precio de **59 900 céntimos**, equivalente a **S/ 599.00**. Como supera S/ 200.00, el envío es gratuito. La prueba de manipulación comprueba que se ignore el precio recibido. El validador mostró:

```text
OK pedido válido: 1 línea(s), total S/ 599.00 (envío S/ 0.00)
```

### ¿Por qué utilizar céntimos enteros?

Trabajar con enteros evita que representaciones de punto flotante introduzcan pequeñas diferencias al sumar importes monetarios. La conversión a soles se deja para la presentación.

### Evidencias para adjuntar

- **Evidencia 6.1 — Cálculo y límite de envío.** Comando: `npm.cmd test -- orderTotal`. Mostrar: uso de `product.price` y condición `>=`. [Adjuntar evidencia real si está disponible].
- **Evidencia 6.2 — Precio manipulado.** Comando: `npm.cmd run validar -- pedidos/precio-alterado.json`. Mostrar: salida completa. [Adjuntar evidencia real si está disponible].


---

## Paso 7. Implementación de `createOrder`

### Código final verificado

Archivo: `src/shop/createOrder.js`

```javascript
// TODO (parte 4): la lógica del SERVIDOR al recibir un pedido (en el curso sería la vista de Django REST Framework).
//
//   payload  { customer, lines, payment, total? }   `total` es el que calculó el navegador: NO se usa
//   catalog  el catálogo del servidor
//
// 1. Valida el pedido COMPLETO con validateOrder. Si hay errores, lanza un Error("Pedido inválido") con una propiedad
//    `errors` (el arreglo de validateOrder): Object.assign(new Error("Pedido inválido"), { errors }).
// 2. Calcula subtotal, envío y total con orderTotal y el catálogo.
// 3. Devuelve el pedido creado: { id, status: "creado", customer, payment, lines, subtotal, shipping, total }
//    - id con la forma "PED-0001", "PED-0002"... (un contador del módulo)
//    - lines: [{ productId, name, qty, unitPrice }] con el nombre y el precio del CATÁLOGO (el precio de ese momento)
//
// Es una función async: devuelve una promesa. Pista: src/test/createOrder.test.js.
import { validateOrder } from "./validateOrder.js";
import { orderTotal } from "./orderTotal.js";

let nextOrderId = 1;

export async function createOrder(payload, catalog) {
  const errors = validateOrder(payload, catalog);
  if (errors.length) throw Object.assign(new Error("Pedido inválido"), { errors });

  const totals = orderTotal(payload.lines, catalog);
  const lines = payload.lines.map((line) => {
    const product = catalog.find((item) => item.id === line.productId);
    return { productId: product.id, name: product.name, qty: line.qty, unitPrice: product.price };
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

### Evidencias para adjuntar

- **Evidencia 7.1 — Revalidación del servidor.** Comando: `npm.cmd test -- createOrder`. Mostrar: código relevante y salida de Vitest. [Adjuntar evidencia real si está disponible].


---

## Paso 8. Implementación de `useCheckout`

### Código final verificado

Archivo: `src/shop/useCheckout.js`

```javascript
import { useRef, useState } from "react";
import { validateOrder } from "./validateOrder.js";
import { orderTotal } from "./orderTotal.js";

export const STEPS = ["datos", "pago", "resumen"];
export const EMPTY_FORM = { name: "", email: "", phone: "", address: "", method: "card" };

// TODO (parte 5): el hook del checkout por pasos. Los pasos son "datos" -> "pago" -> "resumen" y, al crearse el
// pedido, "confirmado". Recibe { lines, catalog, createOrder }: createOrder es la función que habla con el servidor
// (se inyecta, como fetchPlans en la S11: así la prueba controla cuándo y cómo responde).
//
// Devuelve { step, form, errors, submitting, order, error, setField, next, back, submit, reset }:
//
//   step, form   el paso actual y todo lo escrito (name, email, phone, address, method). Empieza en "datos" con EMPTY_FORM.
//   setField(name, value)  actualiza un campo del formulario sin tocar los demás.
//   next()       valida SOLO los campos del paso actual con validateOrder (datos: name, email, phone, address; pago: payment).
//                Si hay errores: `errors` queda como { campo: código } (por ejemplo { email: "email" }), no avanza y
//                devuelve false. Si no: borra los errores, avanza un paso y devuelve true. Desde "resumen" no hace nada.
//   back()       vuelve un paso (no baja de "datos"), borra errores y CONSERVA todo lo escrito.
//   submit()     solo en "resumen". Llama UNA vez a createOrder({ customer, lines, payment, total }) donde lines son
//                { productId, qty, price } de las líneas del carrito y total es orderTotal(...).total (provisional).
//                Mientras espera, submitting es true. Si responde: guarda `order` y pasa a "confirmado". Si falla:
//                guarda el error en `error`, vuelve a submitting false y se queda en "resumen" para reintentar.
//                Una segunda llamada mientras hay una en vuelo NO envía otro pedido, ni siquiera si ocurre en el mismo
//                instante (antes de que React dibuje de nuevo).
//   reset()      vuelve a empezar.
//
// Importa validateOrder y orderTotal de "./validateOrder.js" y "./orderTotal.js". Pista: src/test/useCheckout.test.jsx.
export function useCheckout({ lines, catalog, createOrder }) {
  const [step, setStep] = useState("datos");
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const inFlight = useRef(false);

  const setField = (name, value) => setForm((current) => ({ ...current, [name]: value }));

  const next = () => {
    const index = STEPS.indexOf(step);
    if (index < 0 || index >= STEPS.length - 1) return false;
    const { name, email, phone, address, method } = form;
    const fields = step === "datos" ? ["name", "email", "phone", "address"] : ["payment"];
    const validation = validateOrder({ customer: { name, email, phone, address }, lines, payment: { method } }, catalog);
    const stepErrors = Object.fromEntries(validation.filter((item) => fields.includes(item.field)).map(({ field, code }) => [field, code]));
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length) return false;
    setStep(STEPS[index + 1]);
    return true;
  };

  const back = () => {
    setErrors({});
    setStep((current) => STEPS[Math.max(0, STEPS.indexOf(current) - 1)]);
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
        lines: lines.map(({ productId, qty, price }) => ({ productId, qty, price })),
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

  return { step, form, errors, submitting, order, error, setField, next, back, submit, reset };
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

### Evidencias para adjuntar

- **Evidencia 8.1 — Hook y doble envío.** Comando: `npm.cmd test -- useCheckout`. Mostrar: guardia antes de la llamada asíncrona. [Adjuntar evidencia real si está disponible].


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
- Resumen/stock: en una compra aparte agregar Parlante portátil (stock 1) y escribir cantidad 2 en el carrito. Completar los datos y pagar de forma simulada: el servidor debe rechazar con `stock`. La interfaz del proyecto permite escribir la cantidad manualmente. Tomar captura del resumen y del mensaje de rechazo.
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

### Evidencias para adjuntar

- **Evidencia 9.1 — Filtros combinados.** Comando: `npm.cmd run dev`. Mostrar: filtros seleccionados y resultados. [Adjuntar evidencia real si está disponible].
- **Evidencia 9.2 — Carrito y validación.** Comando: `npm.cmd run dev`. Mostrar: cantidades, total provisional o errores. [Adjuntar evidencia real si está disponible].
- **Evidencia 9.3 — Persistencia y pedido.** Comando: `npm.cmd run dev`. Mostrar: formulario conservado y confirmación, en capturas separadas. [Adjuntar evidencia real si está disponible].
- **Evidencia 9.4 — Stock insuficiente.** Comando: `npm.cmd run dev`. Mostrar: cantidad intentada y respuesta. [Adjuntar evidencia real si está disponible].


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

Además, el estudiante ejecutó por separado `npm.cmd test` y obtuvo `Test Files 9 passed (9)` y `Tests 98 passed (98)`, duración 8.58 s (14:44:08). También ejecutó `npm.cmd run compuerta` en formato texto: 98 aprobadas, 0 fallidas, 4 de 4 pedidos correctos y ACEPTAR, código 0. Las cifras corresponden a las salidas registradas en el entregable previo; no se han repetido las suites de Vitest en la revisión del ZIP.

### Evidencias para adjuntar

- **Evidencia 10.1 — Compuerta principal.** Mostrar: resumen JSON y código 0. [Adjuntar evidencia real si está disponible].
- **Evidencia 10.2 — Pruebas completas independientes.** Mostrar: resumen de Vitest. Estado: ejecución independiente confirmada; adjuntar captura real. [Adjuntar evidencia real si está disponible].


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

### Evidencias para adjuntar

- **Evidencia 11.1 — Suite original de IA.** Mostrar: resumen y, de ser posible, lista de fallos. [Adjuntar evidencia real si está disponible].
- **Evidencia 11.3 — Precio alterado en la IA original.** [Adjuntar evidencia real si está disponible].
- **Evidencia 11.2 — Pedido con cantidad inválida.** Mostrar: mensaje y código. [Adjuntar evidencia real si está disponible].


---

## Paso 12. Clasificación de los seis errores

Las líneas de esta tabla corresponden al **estado original de IA**, según el registro histórico del entregable previo. El ZIP final no incluye el historial Git necesario para contrastarlas independientemente.

| N.º | Archivo original | Línea | Prueba o evidencia | Mensaje o resultado observado | Causa | Reproducción |
|---:|---|---:|---|---|---|---|
| 1 | `src/ai/filterProducts.js` | 7 | Combina búsqueda y categoría | Esperaba `[]`, recibió cuatro productos | Usaba `||` entre búsqueda y categoría | Buscar `mouse` y elegir `Teclados` |
| 2 | `src/ai/orderTotal.js` | 9–10 | Ignora el precio del navegador | El validador registró subtotal `1`, envío `1000`, total `1001` | Priorizaba `line.price` | Enviar una línea con precio alterado |
| 3 | `src/ai/validateOrder.js` | 19–26 | Pedido vacío, producto, cantidad y stock | `Producto desconocido: 42`, código 2 en el validador | No validaba las líneas | Enviar cantidad superior al stock y producto inexistente |
| 4 | `src/ai/createOrder.js` | 4–18 | Correo inválido, stock y precios manipulados | El replay creó pedidos que debía rechazar y aceptó S/ 0.01 | Confiaba en la validación y total del cliente | Enviar directamente un payload manipulado |
| 5 | `src/ai/useCheckout.js` | 17–21 | `back` conserva lo escrito | Esperaba los datos de Ana Torres, pero el formulario estaba vacío | Un efecto reiniciaba el formulario al cambiar de paso | Llenar Datos, avanzar y retroceder |
| 6 | `src/ai/useCheckout.js` | 50–52 | Dos `submit` en el mismo instante | Tras corregir persistencia: esperaba 1 llamada y recibió 2 | Solo consultaba `submitting` | Invocar dos envíos antes del siguiente render |

Los mensajes exactos de todas las pruebas fallidas de `orderTotal`, `validateOrder` y `createOrder` no quedaron completos en el registro histórico. La tabla usa resultados y pruebas verificables sin inventar mensajes.

### Evidencias para adjuntar

- **Evidencia 12.1 — Código original y prueba.** Comando: `git --no-pager log --oneline`. Mostrar: archivo, línea y prueba asociada. [Adjuntar evidencia real si está disponible].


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

### Matriz de revisión del código corregido

Referencias de línea comprobadas en la copia final de `src/ai/`:

| Módulo | P1: servidor | P2: formulario | P3: precios y total | P4: doble envío |
|---|---|---|---|---|
| `filterProducts.js` | No aplica. | No aplica. | No calcula el total; combina los filtros en L4–7. | No aplica. |
| `validateOrder.js` | Valida cliente, líneas y pago (L6–39); la invocación en el servidor se comprueba en `createOrder`. | No aplica. | No calcula importes. | No aplica. |
| `orderTotal.js` | Proporciona el cálculo; su invocación corresponde a `createOrder`. | No aplica. | Sí: precio oficial L7–10, envío inclusivo L12–13. | No aplica. |
| `createOrder.js` | Sí: vuelve a validar L7–8 y recalcula L9. | No aplica. | Sí: precio del catálogo L12–13, totales calculados L21. | No aplica al hook. |
| `useCheckout.js` | Envía un pedido al servidor L55; `createOrder` se encarga de revalidar. | Sí: estado único L11, efecto L18–20 y cambios de paso L38 y L46 sin reiniciar el formulario. | L55 calcula un total provisional; no es el total autoritativo. | Sí: referencia L16, guardia L50–51 y liberación L63. |

**Resultado de la revisión técnica:** las seis correcciones se encuentran en el código final. La recomendación técnica es conservarlas. La aceptación formal de las propuestas corresponde al estudiante y debe confirmarse con los diffs y las pruebas reales; no se atribuye aquí una decisión humana que no conste en el registro.

### Evidencias para adjuntar

- **Evidencia 13.1 — Revisión de confianza del servidor.** Comando: `git --no-pager show bb8665f -- src/ai/createOrder.js`. Mostrar: llamada de validación, cálculo y precios del catálogo en la versión corregida. [Adjuntar evidencia real si está disponible].
- **Evidencia 13.2 — Formulario y doble envío.** Comando: `git --no-pager show bb8665f -- src/ai/useCheckout.js`. Mostrar: diff o comparación equivalente. [Adjuntar evidencia real si está disponible].


---

## Paso 14. Corrección de los seis errores

### Evolución registrada de la compuerta

| Etapa | Aprobadas | Fallidas |
|---|---:|---:|
| Original | 71 | 27 |
| Corrección 1 | 72 | 26 |
| Corrección 2 | 74 | 24 |
| Corrección 3 | 85 | 13 |
| Corrección 4 | 92 | 6 |
| Corrección 5 | 97 | 1 |
| Corrección 6 | 98 | 0 |

Estas cifras son las contabilizadas por las **compuertas de IA**. Las pruebas específicas se ejecutaron por separado; no se conservó una ejecución independiente completa de `npm.cmd run test:ai` después de cada arreglo. Sí constan el diagnóstico original, una ejecución independiente intermedia de 85/98 tras la corrección 3 y la final de 98/98. Las cifras de las demás etapas proceden de la compuerta. El requisito de ejecutar la suite independiente después de cada arreglo solo puede acreditarse en aquellas etapas con registro conservado.

Los fragmentos de cambios que siguen se reproducen a partir del registro anterior; los cambios finales se verificaron contra `src/ai/`. No sustituyen los diffs históricos de Git.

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

La prueba `dos submit en el mismo instante envían un solo pedido` de `src/test/useCheckout.test.jsx` (L167) detecta la carrera: llama dos veces a `submit()` **en el mismo instante**, antes de un nuevo renderizado. Así comprueba la protección dentro del hook y no solo el estado del botón.

### Evidencias para adjuntar

- **Evidencia 14.1 — Evolución de correcciones.** Comando: `Get-Content "$env:TEMP\lab14-ai-fix06-gate.txt"`. Mostrar: total, aprobadas, fallidas y veredicto. [Adjuntar evidencia real si está disponible].
- **Evidencia 14.2 — Carrera de doble envío.** Comando: `Get-Content "$env:TEMP\lab14-ai-fix05-test.txt"`. Mostrar: nombre de la prueba y mensaje. [Adjuntar evidencia real si está disponible].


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

### Verificación actual de los pedidos (4 de diciembre de 2026)

Se ejecutó directamente el validador incluido en el ZIP final, con Node.js `v22.16.0` en el entorno de revisión. Esta versión de Node corresponde a la revisión, no al entorno original del estudiante (`v22.17.1`). Para cada origen se verificaron los cuatro archivos de `pedidos/`.

```powershell
npm.cmd run validar -- pedidos/ok.json --origen team --json
npm.cmd run validar -- pedidos/email-malo.json --origen team --json
npm.cmd run validar -- pedidos/cantidad-mal.json --origen team --json
npm.cmd run validar -- pedidos/precio-alterado.json --origen team --json
```

Para la versión IA, repetir los comandos con `--origen ai`. En la revisión se usó la ejecución equivalente `node scripts/validar-pedido.mjs pedidos/<archivo>.json --origen <origen> --json`.

| Pedido | Principal (team) | Código | IA corregida | Código |
|---|---|---:|---|---:|
| `ok.json` | S/ 128.00 (envío S/ 10.00) | 0 | S/ 128.00 (envío S/ 10.00) | 0 |
| `email-malo.json` | `email: email` | 1 | `email: email` | 1 |
| `cantidad-mal.json` | `lines[0]: stock`, `lines[1]: producto` | 1 | `lines[0]: stock`, `lines[1]: producto` | 1 |
| `precio-alterado.json` | S/ 599.00 (envío S/ 0.00) | 0 | S/ 599.00 (envío S/ 0.00) | 0 |

Los ocho resultados coinciden con el comportamiento esperado. Los pedidos inválidos no tienen total (`totals: null`); el pedido con precio manipulado se calcula en 59 900 céntimos. Esta verificación directa no sustituye la ejecución de Vitest ni la compuerta completa.

### ¿Por qué se deben rechazar los pedidos inválidos?

`email-malo.json` contiene un correo que no cumple el formato exigido. `cantidad-mal.json` incluye una línea que supera el stock y otra con un producto inexistente. El servidor debe devolver los errores de validación y no crear estos pedidos. La versión original de IA no respetaba estas reglas. En la compuerta final ambos rechazos coinciden con lo esperado.

Para decidir automáticamente, el agente debe leer `verdict`, `exit_code`, `tests.failed`, `tests.failing` y los campos `ok` y `diferencia` de cada pedido. La salida final en formato texto fue ACEPTAR, código 0, para ambas versiones. La ejecución independiente de `npm.cmd run test:ai` también confirmó 9 archivos aprobados y 98/98 pruebas (8.39 s, 14:44:18).

### ¿Por qué el replay no detecta todos los errores?

El replay ejecuta pedidos preparados para comprobar resultados de validación y cálculo. No necesariamente interactúa con los filtros de la tienda, navega entre pasos del formulario ni llama simultáneamente al hook. Por eso las pruebas automatizadas de esos comportamientos complementan al replay.

### Evidencias para adjuntar

- **Evidencia 15.0 — Compuerta original de IA.** [Adjuntar evidencia real si está disponible].
- **Evidencia 15.1 — Compuerta IA corregida.** Mostrar: campos de pruebas, pedidos y veredicto. [Adjuntar evidencia real si está disponible].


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

**Evidencia no disponible:** el registro no contiene una propuesta real rechazada por el estudiante. El fallo de una prueba no equivale por sí solo a una decisión humana de rechazo.

Para cerrar este requisito se necesita recuperar un diff real rechazado o realizar una revisión real de una nueva propuesta de un solo módulo en una copia de trabajo, sin alterar la entrega final. Registrar la propuesta, el veredicto antes y después y la pregunta de AGENTS.md que justifica la decisión.

### Evidencias para adjuntar

- **Evidencia 16.1 — Uso de Cline y diff.** Comando: `git --no-pager status --short`. Mostrar: evidencia real, sin atribuir una decisión no tomada. [Adjuntar evidencia real si está disponible].


---

## Paso 17. Arquitectura y ubicación de los datos

### Árbol de componentes verificado en la copia final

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

App renderiza las vistas Catalog, ProductDetail, CartPanel y Checkout de forma condicional según `view.name`. El hook `useCart` conserva las líneas del carrito en `localStorage`. `Checkout` recibe `placeOrder` y lo inyecta como `createOrder` al hook. Cuando se confirma el pedido, ejecuta `onPlaced`, que corresponde a `cart.clear` en App. La función `placeOrder` simula la red y llama a `createOrder(payload, PRODUCTS)` con el catálogo oficial. Esta estructura se contrastó con los archivos de la copia final. La captura del editor queda por adjuntar.

### Ubicación de los datos

- **Carrito:** se comparte desde el nivel de la aplicación para que catálogo, detalle y carrito puedan trabajar con los mismos productos seleccionados.
- **Formulario y paso actual:** viven en `useCheckout`, que concentra el estado necesario para avanzar y retroceder sin perder lo escrito.
- **Catálogo y total definitivo:** corresponden a la lógica del servidor simulado. El total provisional del navegador sirve para informar, no para decidir el importe definitivo.
- **Pedido creado:** se devuelve desde `createOrder` y el hook lo conserva para mostrar la confirmación.

### ¿Qué ocurriría si `CartPanel` decidiera el total definitivo?

El total quedaría bajo control del cliente. Una persona podría modificar el estado o enviar un valor distinto sin utilizar la pantalla. El servidor debe recalcularlo a partir del catálogo y de cantidades validadas.

### Evidencias para adjuntar

- **Evidencia 17.1 — Árbol real y props.** Comando: `Get-Content .\src\App.jsx`. Mostrar: componentes y relaciones verificables. Estado: árbol contrastado con el ZIP original; captura de la copia final pendiente. [Adjuntar evidencia real si está disponible].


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

### Evidencias para adjuntar

- **Evidencia 18.1 — Validación y catálogo.** Comando: `npm.cmd test -- createOrder`. Mostrar: uso de `validateOrder`, `orderTotal` y precio del catálogo. [Adjuntar evidencia real si está disponible].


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
| Corregir filtros IA | Reemplazó la disyunción por conjunción. | Corrección presente; aceptación personal no registrada. | Combinar filtros correctamente. | Compuerta IA: 72/98. |
| Corregir precio IA | Usó `product.price`. | Corrección presente; aceptación personal no registrada. | No confiar en `line.price`. | Compuerta IA: 74/98. |
| Corregir líneas IA | Añadió validación de producto, cantidad y stock. | Corrección presente; aceptación personal no registrada. | Detectar errores antes del cálculo. | Compuerta IA: 85/98. |
| Corregir servidor IA | Revalidó y recalculó. | Corrección presente; aceptación personal no registrada. | Proteger la creación del pedido. | Compuerta IA: 92/98. |
| Corregir persistencia IA | Eliminó el reinicio al cambiar de paso. | Corrección presente; aceptación personal no registrada. | Conservar lo escrito. | Compuerta IA: 97/98. |
| Corregir doble envío IA | Añadió `useRef` como guardia. | Corrección presente; aceptación personal no registrada. | Bloquear dos llamadas simultáneas. | Compuerta IA: 98/98. |
| Verificar compilación | Ejecutó la compilación final. | No es una decisión de aceptación del diff. | Comprobar que Vite genera la aplicación. | `npm.cmd run build`: código 0. |

**Repositorio:** https://github.com/Alexis-Prieto/Laboratorio-14-Desarrollo-de-Aplicaciones-Empresariales

Registro adicional de la revisión actual: se solicitó a ChatGPT analizar la guía y la copia ZIP, verificar el código final y actualizar el entregable. Se contrastaron los diez módulos, las rutas y las cuatro reglas de revisión, y se reprodujeron los cuatro pedidos por cada origen (8/8 resultados esperados). Se conserva la implementación sin cambios; queda a criterio del estudiante aceptar esta revisión documental.

### Evidencias para adjuntar

- **Evidencia 19.1 — Registro del agente.** Comando: `git --no-pager log --oneline`. Mostrar: solicitud, respuesta, comando y resultado. [Adjuntar evidencia real si está disponible].
- **Evidencia 19.2 — Repositorio de entrega.** Comando: `git --no-pager log -1 --oneline`. Mostrar: resultado local y repositorio correspondiente. Estado: comprobar que el hash mostrado corresponde al contenido final antes de capturar. [Adjuntar evidencia real si está disponible].


---

# Verificación final y pendientes

**Estado de entrega:** la implementación está presente y los ocho resultados del validador se comprobaron. Completar los datos de identificación, adjuntar las capturas disponibles y registrar la decisión humana y el rechazo real del paso 16 antes de considerar cerrada la entrega documental. El ZIP no incluye `node_modules`, historial `.git` ni las capturas; las pruebas y compuertas completas se mantienen como resultados históricos registrados, no como nuevas ejecuciones.

## Resultados disponibles

| Comprobación | Resultado |
|---|---|
| Pruebas principales independientes | 9 archivos, 98/98 aprobadas, duración 8.58 s |
| Pruebas IA independientes | 9 archivos, 98/98 aprobadas, duración 8.39 s |
| Compuerta principal | 98/98, cuatro pedidos correctos, `aceptar`, código 0 |
| Compuerta IA | 98/98, cuatro pedidos correctos, `aceptar`, código 0 |
| Compilación final | Exitosa, código 0 |
| Pruebas específicas finales de `useCheckout` IA | 18/18, código 0 |
| Commit de implementación anterior | `bb8665f`, según el registro local histórico; no comprobable con el ZIP sin historial Git |
| Copia del repositorio | ZIP recibido e inspeccionado; identificador del archivo ZIP: `31b0e42b580d8ad43db320481f95b13ebf7a3ad2`. No se comprobó el repositorio remoto en línea. |
| Validador actual de pedidos | 8/8 resultados esperados, cuatro por cada origen |
| Pruebas manuales y capturas | Pendientes de documentar con evidencia real |
| Revisión humana final de los cuatro puntos | Pendiente de registrar por escrito |
| Propuesta realmente rechazada | No registrada; evidencia pendiente |

### Comandos para obtener evidencias finales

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

Si se repiten estos comandos, las capturas deben identificarse como **verificaciones finales**, no como resultados históricos previos a las correcciones.

## Rúbrica: guía de revisión, no calificación

| Criterio | Evidencia disponible | Pendiente |
|---|---|---|
| Filtros, validación y total | Pruebas específicas y compuertas aprobadas. | Capturas y revisión del estudiante. |
| Creación del pedido y checkout | Pruebas de servidor y hook aprobadas. | Pruebas manuales y revisión de diffs. |
| Revisión de los seis fallos IA | Auditoría y evolución de 71/98 a 98/98. | Registrar decisiones humanas y evidencias que falten. |
| Arquitectura, seguridad y uso de IA | Explicaciones y registro resumido en este documento. | Árbol contrastado con el ZIP final; faltan capturas y decisiones personales. |

La calificación corresponde al docente; los resultados técnicos no garantizan una nota.

---

# Conclusiones

1. Aprendí que los filtros deben trabajar juntos para mostrar solo los productos que cumplen las condiciones.
2. La validación del navegador ayuda al usuario, pero el servidor debe comprobar nuevamente el pedido.
3. Usar los precios del catálogo y trabajar en céntimos ayuda a evitar importes manipulados o incorrectos.
4. Las pruebas permitieron encontrar errores que no siempre son visibles al usar la tienda de forma normal.
5. La IA puede ayudar a programar, pero sus cambios todavía necesitan pruebas y revisión de una persona.

# EVIDENCIAS DE IMPLEMENTACIÓN, FUNCIONAMIENTO Y PRUEBAS DEL SISTEMA (capturas)

Capturas obtenidas con apoyo de ChatGPT Work. Las reconstrucciones históricas y las revisiones realizadas posteriormente se identifican en sus respectivos bloques; no representan necesariamente la ejecución original.

## Bloque 1. Preparación del proyecto

### E01 — Version Node

![E01 — Version Node](evidencias/E01_Version_Node.png)

### E02 — Instalacion de dependencias

![E02 — Instalacion de dependencias](evidencias/E02_Instalacion_de_dependencias.png)

### E03 — Servidor Vite

![E03 — Servidor Vite](evidencias/E03_Servidor_Vite.png)

### E04 — Estructura del proyecto

![E04 — Estructura del proyecto](evidencias/E04_Estructura_del_proyecto.png)

### E05 — Contrato del agente

![E05 — Contrato del agente](evidencias/E05_Contrato_del_agente.png)

### E05B — Preguntas de revision

![E05B — Preguntas de revision](evidencias/E05B_Preguntas_de_revision.png)

## Bloque 2. Comprensión del código

### E06 — Servidor simulado

![E06 — Servidor simulado](evidencias/E06_Servidor_simulado.png)

### E07 — Estado del carrito

![E07 — Estado del carrito](evidencias/E07_Estado_del_carrito.png)

### E08 — Integracion del checkout

![E08 — Integracion del checkout](evidencias/E08_Integracion_del_checkout.png)

## Bloque 3. Pruebas individuales

### E09 — filterProducts

![E09 — filterProducts](evidencias/E09_filterProducts.png)

### E10 — validateOrder

![E10 — validateOrder](evidencias/E10_validateOrder.png)

### E11 — orderTotal

![E11 — orderTotal](evidencias/E11_orderTotal.png)

### E12 — createOrder

![E12 — createOrder](evidencias/E12_createOrder.png)

### E13 — useCheckout

![E13 — useCheckout](evidencias/E13_useCheckout.png)

## Bloque 4. Validador de pedidos

### E14 — Validador ok

![E14 — Validador ok](evidencias/E14_Validador_ok.png)

### E15 — Validador email malo

![E15 — Validador email malo](evidencias/E15_Validador_email_malo.png)

### E16 — Validador cantidad mal

![E16 — Validador cantidad mal](evidencias/E16_Validador_cantidad_mal.png)

### E17 — Validador precio alterado

![E17 — Validador precio alterado](evidencias/E17_Validador_precio_alterado.png)

## Bloque 5. Pruebas en el navegador

### E18 — Catalogo completo

![E18 — Catalogo completo](evidencias/E18_Catalogo_completo.png)

### E19 — Busqueda MOUSE

![E19 — Busqueda MOUSE](evidencias/E19_Busqueda_MOUSE.png)

### E20 — Filtros incompatibles

![E20 — Filtros incompatibles](evidencias/E20_Filtros_incompatibles.png)

### E21 — Tres filtros

![E21 — Tres filtros](evidencias/E21_Tres_filtros.png)

### E22 — Agregar catalogo

![E22 — Agregar catalogo](evidencias/E22_Agregar_catalogo.png)

### E23 — Agregar detalle

![E23 — Agregar detalle](evidencias/E23_Agregar_detalle.png)

### E24 — Total provisional

![E24 — Total provisional](evidencias/E24_Total_provisional.png)

### E25 — Envio gratuito

![E25 — Envio gratuito](evidencias/E25_Envio_gratuito.png)

### E26 — Datos invalidos

![E26 — Datos invalidos](evidencias/E26_Datos_invalidos.png)

### E27 — Datos completados

![E27 — Datos completados](evidencias/E27_Datos_completados.png)

### E28 — Pago Yape

![E28 — Pago Yape](evidencias/E28_Pago_Yape.png)

### E29 — Medio inexistente

![E29 — Medio inexistente](evidencias/E29_Medio_inexistente.png)

### E29B — Rechazo pago controlado

![E29B — Rechazo pago controlado](evidencias/E29B_Rechazo_pago_controlado.png)

### E30 — Persistencia formulario

![E30 — Persistencia formulario](evidencias/E30_Persistencia_formulario.png)

### E31 — Resumen

![E31 — Resumen](evidencias/E31_Resumen.png)

### E32 — Pedido creado

![E32 — Pedido creado](evidencias/E32_Pedido_creado.png)

### E33 — Stock parlante

![E33 — Stock parlante](evidencias/E33_Stock_parlante.png)

### E34 — Cantidad superior

![E34 — Cantidad superior](evidencias/E34_Cantidad_superior.png)

### E35 — Rechazo stock

![E35 — Rechazo stock](evidencias/E35_Rechazo_stock.png)

## Bloque 6. Compuerta principal

### E36 — Pruebas principales

![E36 — Pruebas principales](evidencias/E36_Pruebas_principales.png)

### E37 — Compuerta principal

![E37 — Compuerta principal](evidencias/E37_Compuerta_principal.png)

### E38 — Compuerta principal JSON

![E38 — Compuerta principal JSON](evidencias/E38_Compuerta_principal_JSON.png)

## Bloque 7. Correcciones de IA

### E39 — Combinacion de filtros

![E39 — Combinacion de filtros](evidencias/E39_Combinacion_de_filtros.png)

### E40 — Total con catalogo

![E40 — Total con catalogo](evidencias/E40_Total_con_catalogo.png)

### E41 — Validacion de las lineas

![E41 — Validacion de las lineas](evidencias/E41_Validacion_de_las_lineas.png)

### E42 — Servidor valida y recalcula

![E42 — Servidor valida y recalcula](evidencias/E42_Servidor_valida_y_recalcula.png)

### E43 — Persistencia del formulario

![E43 — Persistencia del formulario](evidencias/E43_Persistencia_del_formulario.png)

### E44 — Guardia de doble envio

![E44 — Guardia de doble envio](evidencias/E44_Guardia_de_doble_envio.png)

### E44B — Referencia sincrona

![E44B — Referencia sincrona](evidencias/E44B_Referencia_sincrona.png)

### E45 — Doble envio simultaneo

![E45 — Doble envio simultaneo](evidencias/E45_Doble_envio_simultaneo.png)

### E46 — Pruebas IA

![E46 — Pruebas IA](evidencias/E46_Pruebas_IA.png)

### E47 — Validador cantidad mal

![E47 — Validador cantidad mal](evidencias/E47_Validador_cantidad_mal.png)

### E48 — Validador precio alterado

![E48 — Validador precio alterado](evidencias/E48_Validador_precio_alterado.png)

### E49 — Compuerta IA

![E49 — Compuerta IA](evidencias/E49_Compuerta_IA.png)

### E50 — Compuerta IA JSON

![E50 — Compuerta IA JSON](evidencias/E50_Compuerta_IA_JSON.png)

## Bloque 8. Evidencias históricas y revisión de IA

Las evidencias históricas corresponden a estados recuperados del repositorio o reconstrucciones aisladas. La propuesta actual se identifica por separado.

### E51 — Historial Git

![E51 — Historial Git](evidencias/E51_Historial_Git.png)

### E52 — Diff filterProducts

![E52 — Diff filterProducts](evidencias/E52_Diff_filterProducts.png)

### E52B — Diff orderTotal

![E52B — Diff orderTotal](evidencias/E52B_Diff_orderTotal.png)

### E52C — Diff validateOrder

![E52C — Diff validateOrder](evidencias/E52C_Diff_validateOrder.png)

### E52D — Diff createOrder

![E52D — Diff createOrder](evidencias/E52D_Diff_createOrder.png)

### E52E — Diff useCheckout

![E52E — Diff useCheckout](evidencias/E52E_Diff_useCheckout.png)

### E53A — Suite principal inicial

![E53A — Suite principal inicial](evidencias/E53A_Suite_principal_inicial.png)

### E53B — Validador inicial ok

![E53B — Validador inicial ok](evidencias/E53B_Validador_inicial_ok.png)

### E53C — Validador inicial email malo

![E53C — Validador inicial email malo](evidencias/E53C_Validador_inicial_email_malo.png)

### E53D — Suite IA original

![E53D — Suite IA original](evidencias/E53D_Suite_IA_original.png)

### E53E — Compuerta IA original

![E53E — Compuerta IA original](evidencias/E53E_Compuerta_IA_original.png)

### E53F — IA original cantidad mal

![E53F — IA original cantidad mal](evidencias/E53F_IA_original_cantidad_mal.png)

### E53G — IA original precio alterado

![E53G — IA original precio alterado](evidencias/E53G_IA_original_precio_alterado.png)

### E53H — Reproduccion arreglo 1 filterProducts

![E53H — Reproduccion arreglo 1 filterProducts](evidencias/E53H_Reproduccion_arreglo_1_filterProducts.png)

### E53I — Reproduccion arreglo 2 orderTotal

![E53I — Reproduccion arreglo 2 orderTotal](evidencias/E53I_Reproduccion_arreglo_2_orderTotal.png)

### E53J — Reproduccion arreglo 3 validateOrder

![E53J — Reproduccion arreglo 3 validateOrder](evidencias/E53J_Reproduccion_arreglo_3_validateOrder.png)

### E53K — Reproduccion arreglo 4 createOrder

![E53K — Reproduccion arreglo 4 createOrder](evidencias/E53K_Reproduccion_arreglo_4_createOrder.png)

### E53L — Reproduccion arreglo 5 useCheckout

![E53L — Reproduccion arreglo 5 useCheckout](evidencias/E53L_Reproduccion_arreglo_5_useCheckout.png)

### E53M — Reproduccion arreglo 6 useCheckout

![E53M — Reproduccion arreglo 6 useCheckout](evidencias/E53M_Reproduccion_arreglo_6_useCheckout.png)

### E53N — Compuerta de la reconstruccion final

![E53N — Compuerta de la reconstruccion final](evidencias/E53N_Compuerta_de_la_reconstruccion_final.png)

### E53O — Filtro en primer commit

![E53O — Filtro en primer commit](evidencias/E53O_Filtro_en_primer_commit.png)

### E53P — Total inicial

![E53P — Total inicial](evidencias/E53P_Total_inicial.png)

### E53Q — Checkout inicial

![E53Q — Checkout inicial](evidencias/E53Q_Checkout_inicial.png)

### E53R — Clasificacion de fallos 1 a 3

![E53R — Clasificacion de fallos 1 a 3](evidencias/E53R_Clasificacion_de_fallos_1_a_3.png)

### E53S — Clasificacion de fallos 4 a 6

![E53S — Clasificacion de fallos 4 a 6](evidencias/E53S_Clasificacion_de_fallos_4_a_6.png)

### E53T — Revision del codigo IA original

![E53T — Revision del codigo IA original](evidencias/E53T_Revision_del_codigo_IA_original.png)

### E53U — Revision del codigo corregido

![E53U — Revision del codigo corregido](evidencias/E53U_Revision_del_codigo_corregido.png)

### E54 — Propuesta actual de indice por ID

![E54 — Propuesta actual de indice por ID](evidencias/E54_Propuesta_actual_de_indice_por_ID.png)

### E54A — Compuerta antes de la propuesta

![E54A — Compuerta antes de la propuesta](evidencias/E54A_Compuerta_antes_de_la_propuesta.png)

### E54B — Medicion previa de busqueda

![E54B — Medicion previa de busqueda](evidencias/E54B_Medicion_previa_de_busqueda.png)

### E54C — Prueba del modulo con indice

![E54C — Prueba del modulo con indice](evidencias/E54C_Prueba_del_modulo_con_indice.png)

### E54D — Compuerta con el indice

![E54D — Compuerta con el indice](evidencias/E54D_Compuerta_con_el_indice.png)

### E54E — Medicion del indice propuesto

![E54E — Medicion del indice propuesto](evidencias/E54E_Medicion_del_indice_propuesto.png)

### E54F — Decision sobre la propuesta actual

![E54F — Decision sobre la propuesta actual](evidencias/E54F_Decision_sobre_la_propuesta_actual.png)

### E54G — Registro de uso historico del agente

![E54G — Registro de uso historico del agente](evidencias/E54G_Registro_de_uso_historico_del_agente.png)

### E54H — Tabla de uso de IA publicada

![E54H — Tabla de uso de IA publicada](evidencias/E54H_Tabla_de_uso_de_IA_publicada.png)

## Bloque 9. Verificación final

### E55 — Estado de App

![E55 — Estado de App](evidencias/E55_Estado_de_App.png)

### E55B — Arbol de vistas

![E55B — Arbol de vistas](evidencias/E55B_Arbol_de_vistas.png)

### E55C — Arquitectura

![E55C — Arquitectura](evidencias/E55C_Arquitectura.png)

### E55D — Validacion e idempotencia

![E55D — Validacion e idempotencia](evidencias/E55D_Validacion_e_idempotencia.png)

### E56 — Compilacion

![E56 — Compilacion](evidencias/E56_Compilacion.png)

### E57 — Estado final y remoto

![E57 — Estado final y remoto](evidencias/E57_Estado_final_y_remoto.png)

### E58 — GitHub

![E58 — GitHub](evidencias/E58_GitHub.png)

### E58B — GitHub

![E58B — GitHub](evidencias/E58B_GitHub.png)


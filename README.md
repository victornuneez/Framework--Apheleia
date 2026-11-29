# Apheleia

Apheleia es un mini-framework de UI declarativa construido desde cero con JavaScript.

El framework implementa un conjunto reducido de herramientas para construir interfaces web:

- Virtual DOM.
- Reconciliación entre Virtual DOM y DOM real.
- Componentes mediante funciones.
- JSX mediante Babel.
- Actualización reactiva mediante un store global de estado.
- Sistema de acciones y reducer inspirado en Redux.

El objetivo de Apheleia es demostrar cómo funcionan internamente algunas de las ideas utilizadas por frameworks y librerías modernas de UI, implementándolas desde cero y sin depender de un framework externo.

---

## Características

### Virtual DOM

Apheleia representa la interfaz mediante objetos JavaScript que funcionan como nodos de Virtual DOM.

Cuando el estado de la aplicación cambia, el framework genera una nueva representación de la interfaz y la compara con la anterior.

La reconciliación determina qué elementos cambiaron y actualiza únicamente las partes necesarias del DOM real.

### JSX

Apheleia permite escribir componentes utilizando JSX.

JSX no es ejecutado directamente por el navegador. Babel transforma el JSX en llamadas a `createElement()`.

Por ejemplo:

```jsx
const App = () => (
  <div>
    <h1>Hola Apheleia</h1>
  </div>
);
```

Babel lo transforma conceptualmente en:

```js
const App = () =>
  createElement(
    'div',
    null,
    createElement('h1', null, 'Hola Apheleia')
  );
```

Apheleia utiliza `createElement()` como pragma de JSX.

### Gestión de estado

El framework incluye un store global inspirado en Redux.

Permite:

- almacenar el estado de la aplicación;
- consultar el estado actual;
- enviar acciones;
- actualizar el estado mediante un reducer;
- suscribirse a cambios del estado.

Las principales funciones son:

- `createStore()`
- `createAction()`
- `dispatch()`
- `subscribe()`

---

## Requisitos

Para utilizar Apheleia necesitás:

- Node.js
- npm
- Un navegador web moderno

---

## Instalación

Cloná el repositorio:

```bash
git clone https://github.com/victornuneez/Framework--Apheleia.git
```

Entrá al proyecto:

```bash
cd Framework--Apheleia
```

Instalá las dependencias:

```bash
npm install
```

---

## Construcción del proyecto

Apheleia utiliza Babel para transformar el código JSX de `src/` a JavaScript ejecutable por el navegador.

El proyecto incluye un script de build que realiza todo el proceso:

```bash
npm run build
```

Este comando ejecuta:

```bash
babel src --out-dir dist --extensions .js,.jsx
```

y, si la transformación termina correctamente, ejecuta:

```bash
node build.js
```

Por lo tanto, `npm run build` realiza dos tareas:

1. transforma los archivos `.jsx` de `src/` a `.js` dentro de `dist/`;
2. corrige automáticamente las importaciones `.jsx` generadas dentro de los archivos de `dist/`.

No es necesario modificar manualmente los archivos generados. Se recomienda Node.js 24 para el proceso de build.

---

## Ejecución

Este repositorio contiene el núcleo del framework, no una aplicación con `index.html`. El build genera `dist/framework.js`, que puede importarse desde una aplicación servida por HTTP. Para un ejemplo ejecutable, consultar [Dev-Ticket](https://github.com/victornuneez/Dev-Ticket), que incluye una copia local del núcleo y su propia configuración de build.

---

## Estructura del proyecto

```
Framework--Apheleia/
│
├── src/
│   ├── framework.js
│
├── babel.config.json
├── build.js
├── package.json
└── README.md
```

### `src/`

Contiene el código fuente de la aplicación.

Los componentes pueden escribirse utilizando JSX.

### `src/framework.js`

Contiene el núcleo de Apheleia.

Entre otras responsabilidades, implementa:

- creación de nodos de Virtual DOM;
- creación de nodos DOM;
- montaje inicial;
- actualización de la interfaz;
- reconciliación;
- actualización de propiedades;
- gestión del estado.

### `dist/`

Contiene el código generado por Babel.

Esta carpeta es un resultado del proceso de build y no contiene el código fuente original.

### `babel.config.json`

Contiene la configuración utilizada por Babel para transformar JSX.

### `build.js`

Ejecuta una tarea posterior al proceso de Babel para corregir las extensiones `.jsx` de las importaciones generadas en `dist/`.

---

## Uso básico

Un componente de Apheleia puede definirse como una función:

```jsx
import { createElement } from './framework.js';

export const App = () => {
  return (
    <div>
      <h1>Hola Apheleia</h1>
    </div>
  );
};
```

El componente puede utilizarse desde otro componente:

```jsx
<App />
```

JSX será transformado por Babel para utilizar `createElement()`.

---

## Renderizado

Para renderizar una aplicación, primero obtenemos el elemento donde queremos montar la interfaz:

```js
const root = document.getElementById('root');
```

Después utilizamos `update()`:

```js
update(root, <App />);
```

Una estructura básica puede ser:

```jsx
import { createElement, update } from './framework.js';
import { App } from './App.jsx';

const root = document.getElementById('root');

const render = () => {
  update(root, <App />);
};

render();
```

---

## Virtual DOM

`createElement()` transforma los elementos de la interfaz en objetos JavaScript.

Por ejemplo:

```jsx
<div>
  <h1>Hola</h1>
</div>
```

se representa mediante una estructura de Virtual DOM equivalente a:

```js
{
  type: 'div',
  props: {},
  children: [
    {
      type: 'h1',
      props: {},
      children: [
        {
          type: 'TEXT_ELEMENT',
          props: {
            nodeValue: 'Hola'
          },
          children: []
        }
      ]
    }
  ]
}
```

Los elementos de texto también son representados como nodos del Virtual DOM.

Esto permite que Apheleia trabaje con una representación JavaScript de la interfaz antes de modificar el DOM real.

---

## Reconciliación

Cuando la interfaz debe actualizarse, Apheleia compara el Virtual DOM anterior con el nuevo.

El árbol anterior se conserva por contenedor. Los hijos booleanos, nulos e indefinidos se descartan y las eliminaciones de hijos sobrantes se realizan desde el último índice hacia el primero.

El proceso determina si debe:

- crear un elemento;
- eliminar un elemento;
- reemplazar un elemento;
- actualizar propiedades;
- actualizar los hijos de un elemento.

La función `update()` coordina este proceso.

De esta forma, el framework evita reconstruir toda la interfaz del navegador cada vez que ocurre un cambio.

---

## Estado global

Apheleia incluye un sistema de estado basado en un store.

Primero creamos un reducer:

```js
const reducer = (state = { count: 0 }, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return {
        count: state.count + 1
      };

    default:
      return state;
  }
};
```

Creamos el store:

```js
const store = createStore(reducer, {
  count: 0
});
```

Podemos consultar el estado:

```js
store.getState();
```

Y enviar acciones:

```js
store.dispatch({
  type: 'INCREMENT'
});
```

### Actions

Para crear acciones reutilizables se puede utilizar `createAction()`:

```js
const increment = createAction('INCREMENT');
```

Esto permite crear una acción:

```js
increment();
```

y enviarla al store:

```js
store.dispatch(increment());
```

### Suscripción al estado

Los componentes pueden volver a renderizarse cuando cambia el estado:

```jsx
const render = () => {
  update(
    root,
    <Counter count={store.getState().count} />
  );
};

store.subscribe(render);

render();
```

El flujo es:

```
Usuario
   ↓
dispatch(action)
   ↓
reducer
   ↓
nuevo estado
   ↓
notify subscribers
   ↓
render()
   ↓
Virtual DOM nuevo
   ↓
reconciliación
   ↓
DOM actualizado
```

---

## Ejemplo completo

```jsx
import {
  createElement,
  update,
  createStore,
  createAction
} from './framework.js';

const increment = createAction('INCREMENT');

const reducer = (state = { count: 0 }, action) => {
  switch (action.type) {
    case increment.type:
      return {
        count: state.count + 1
      };

    default:
      return state;
  }
};

const store = createStore(reducer, {
  count: 0
});

const Counter = ({ count }) => (
  <div>
    <h1>Contador: {count}</h1>

    <button
      onClick={() => {
        store.dispatch(increment());
      }}
    >
      Sumar
    </button>
  </div>
);

const root = document.getElementById('root');

const render = () => {
  update(
    root,
    <Counter count={store.getState().count} />
  );
};

store.subscribe(render);

render();
```

---

## API

### `createElement(type, props, ...children)`

Crea un nodo del Virtual DOM.

```js
createElement(
  'button',
  { onClick: handleClick },
  'Sumar'
);
```

También es la función utilizada por Babel como destino de la transformación JSX.

### `update(container, vNode)`

Renderiza o actualiza un Virtual DOM dentro de un elemento del DOM.

```js
update(root, <App />);
```

Se encarga de iniciar el proceso de reconciliación entre la representación anterior y la nueva.

### `mount(vNode, container)`

Realiza el montaje inicial de un nodo de Virtual DOM en el DOM.

Es utilizada internamente por el proceso de renderizado.

### `createStore(reducer, initialState)`

Crea un store para administrar el estado global.

```js
const store = createStore(reducer, initialState);
```

El store proporciona operaciones como:

```js
store.getState();
store.dispatch(action);
store.subscribe(listener);
```

### `createAction(type)`

Crea un action creator asociado a un tipo de acción.

```js
const increment = createAction('INCREMENT');
```

Después:

```js
store.dispatch(increment());
```

---

## Flujo general de Apheleia

El funcionamiento completo puede resumirse así:

```
                Código fuente
                     │
                     ▼
                   JSX
                     │
                     ▼
                  Babel
                     │
                     ▼
            JavaScript en dist/
                     │
                     ▼
                Navegador
                     │
                     ▼
             createElement()
                     │
                     ▼
               Virtual DOM
                     │
                     ▼
                 update()
                     │
                     ▼
             Reconciliación
                     │
                     ▼
                  DOM real
```

Cuando existe estado:

```
      Acción
         │
         ▼
      dispatch()
         │
         ▼
       reducer
         │
         ▼
     nuevo estado
         │
         ▼
      render()
         │
         ▼
    nuevo Virtual DOM
         │
         ▼
   reconciliación
         │
         ▼
      DOM real
```

---

## Limitaciones

Apheleia es un proyecto educativo y deliberadamente pequeño.

No busca reemplazar frameworks o librerías de producción.

Entre sus principales limitaciones se encuentran:

- API mucho más pequeña que frameworks modernos.
- No implementa un sistema completo de hooks.
- No implementa routing.
- No incluye herramientas de desarrollo propias.
- El sistema de estado es una implementación simplificada.
- La reconciliación es posicional: no implementa identidad de nodos mediante `key`.
- El algoritmo de reconciliación está diseñado para demostrar el concepto y no para competir con implementaciones de producción.
- Babel forma parte del proceso de construcción, no del runtime del navegador.

---

## Objetivo del proyecto

Apheleia fue construido para comprender desde cero conceptos fundamentales utilizados en el desarrollo moderno de interfaces:

- Virtual DOM.
- Reconciliación.
- Componentes.
- JSX.
- Transpilación.
- Renderizado.
- Estado global.
- Actions.
- Reducers.
- Actualización reactiva de la interfaz.

El proyecto prioriza la comprensión de cómo funcionan estas piezas internamente sobre ofrecer una API completa.

## Autor

Victor Nunez


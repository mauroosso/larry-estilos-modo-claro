# Implementación de Light Mode en `@tecdata/native-ui-kit`

Este branch contiene una serie de cambios internos en `@tecdata/native-ui-kit` para que la librería responda correctamente al **modo claro** dentro de la app de Femebal / LarrySport.

## Contexto

La librería ya tenía una infraestructura de temas bastante avanzada:

- `NativeUIKitThemeProvider`
- `useSemanticColors()`
- `darkSemanticColors`
- `lightSemanticColors`

Sin embargo, varios componentes base no estaban usando realmente el contexto de tema activo. En su lugar, algunos componentes seguían utilizando colores hardcodeados, objetos estáticos o hooks deprecados.

El resultado era que, aunque la app se intentara renderizar en `light mode`, muchos fondos, textos, íconos y cards seguían viéndose como si estuvieran en `dark mode`.

## Problema detectado

Los principales problemas encontrados fueron:

- Algunos componentes usaban `useThemeColor()`, que no estaba leyendo correctamente el `ThemeContext`.
- Algunos colores venían desde objetos estáticos como `semanticColors`, que siempre apuntaban a valores de dark mode.
- Componentes como `Card` y `Button` tenían colores hardcodeados, por ejemplo `accentColors.blue._500`.
- `ThemedView` recibía `onPress`, pero renderizaba un `<View>`, que no dispara eventos de press en React Native.
- Algunas props custom se estaban filtrando hacia componentes nativos.

## Cambios realizados

### `package/src/styles/colors.ts`

Se agregó el token semántico `backgroundPrimary` a ambas paletas:

```ts
// Dark
backgroundPrimary: brandColors._900  // #1d2731 — azul navy oscuro

// Light
backgroundPrimary: brandColors._50   // #ecf4fc — azul muy claro
```

Este token es necesario para que `Card` y `Button` puedan referenciar un color que cambia según el tema, en lugar de un valor hardcodeado.

---

### `package/src/components/base/ThemedView.tsx`

Se reemplazó el uso de `useThemeColor()` por `useSemanticColors()`.

Además, se corrigieron dos problemas:

- Si el componente recibe `onPress`, ahora renderiza un `<Pressable>` en lugar de un `<View>`.
- Se evita que props custom como `scrollable`, `scrollProps`, `horizontal` u `onPress` se filtren incorrectamente al DOM nativo.

---

### `package/src/components/base/ThemedText.tsx`

El color base del texto ahora se toma desde:

```ts
colors.text.primary  // resuelto dinámicamente según el tema activo
```

Antes usaba `useThemeColor(colorName)`, que leía de un objeto estático y no respetaba el `ThemeContext`.

---

### `package/src/icons/Icon.tsx`

El color por defecto de los íconos ahora se resuelve dinámicamente:

```ts
const colors = useSemanticColors();
const resolvedColor = iconColor ?? colors.icons.active;
```

Antes usaba `semanticColors.icons.active` como valor por defecto, que es un objeto estático siempre en dark.

---

### `package/src/components/Card.tsx`

La variante `primary` reemplazó el color hardcodeado por el nuevo token semántico:

```ts
// Antes
{ backgroundColor: accentColors.blue._500 }

// Después
{ backgroundColor: colors.backgroundPrimary }
```

---

### `package/src/components/base/Button.tsx`

La variante `subtle` tuvo la misma corrección que `Card`:

```ts
// Antes
{ backgroundColor: accentColors.blue._500 }

// Después
{ backgroundColor: colors.backgroundPrimary }
```

---

### `preview/components/ComponentGallery.tsx`

Se reemplazó el uso de `semanticColors` (estático) por `useSemanticColors()` para el color de íconos en el preview.

---

### `preview/app.json`

Se cambió `userInterfaceStyle` de `"light"` a `"automatic"` para que el preview respete el tema del sistema y el toggle sol/luna funcione correctamente.

---

## Lo que no se tocó

Los siguientes archivos y componentes no fueron modificados para mantener la compatibilidad de la API pública del paquete:

`Chip`, `Divider`, `IconButton`, `Tag`, `TextButton`, `ThemeProvider`, `useSemanticColors`, `useThemeColor`, `dimensions.ts`, exports de `index.ts`.

## Validación

```bash
cd native-ui-kit-main/package
npx tsc --noEmit   # 0 errores
npx eslint src     # 0 warnings
```

## Cómo correr el preview

```bash
git clone https://github.com/mauroosso/larry-estilos-modo-claro.git
cd larry-estilos-modo-claro
npm install
cd preview
npx expo start --clear
```

Abrís la app con **Expo Go** en el celular escaneando el QR, o presionás `a` para abrirla en un emulador Android.

En la esquina superior derecha hay un botón **sol/luna** que alterna entre dark y light usando `Appearance.setColorScheme()`. Todos los componentes de la `ComponentGallery` deberían responder al cambio de tema en tiempo real.

---

## Instalación original

La lib se publica en [GitHub Packages](https://github.com/orgs/tecdata/packages).

1. Apuntar el scope de la org en `.npmrc`:

   ```bash
   echo "@tecdata:registry=https://npm.pkg.github.com" >> .npmrc
   ```

2. Autenticarse en GitHub Packages. Ver [documentación](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-to-github-packages).

3. Instalar la lib:

   ```bash
   npm install @tecdata/native-ui-kit
   ```

# Native UI Kit

Una lib de componentes de diseño de Larry Sport para React Native/Expo.

## Instalación

La lib se publica en [GitHub Packages](https://github.com/orgs/tecdata/packages).

1. Apuntar el scope de la org en `.npmrc`:

   ```bash
   echo "@tecdata:registry=https://npm.pkg.github.com" >> .npmrc
   ```

2. Autenticarse en GitHub Packages. Ver [documentación](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-to-github-packages).

3. Instalar la lib:

   ```bash
   npm install @tecdata/native-ui-kit
   ```

## Desarrollo

Para levantar el servidor de desarrollo:

```bash
npm run dev
```

### Publicar nueva versión

La publicación de una nueva versión del paquete se realiza autómaticamente al hacer un release en GitHub.
Para más información, ver el workflow [`release.yml`](.github/workflows/release.yml).

> [!NOTE]
> Es importante recordar actualizar la versión en `package/package.json` antes de hacer el release.

1. ```bash
   npm run version:patch
   ```

2. Generar un nuevo release en GitHub:

   ```bash
   npm run release -w package
   ```

   O usar la interfaz web de GitHub para crear el release.

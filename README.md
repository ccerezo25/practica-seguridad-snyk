# Práctica de Seguridad con Snyk y GitHub Actions

Repositorio creado para la práctica de análisis automatizado de vulnerabilidades de software libre utilizando **Snyk** y **GitHub Actions**.

## Estructura del proyecto

- `src/index.js`: API mínima con **Express** (`^5.3.0`, sin vulnerabilidades directas conocidas en Snyk).
- `tests/app.test.js`: pruebas automáticas con el *test runner* nativo de Node.js.
- `.github/workflows/snyk.yml`: flujo de trabajo de GitHub Actions que ejecuta los distintos comandos de Snyk CLI mediante el parámetro `command`:
  - `command: test` — Escaneo de vulnerabilidades en dependencias npm (SCA) con umbral `--severity-threshold=high` y salida SARIF.
  - `command: code test` — Análisis estático del código fuente propio (SAST).
  - `command: monitor` — Registro de instantánea en `snyk.io` para monitorización continua al hacer `push` a `main`.

## Configuración del secreto `SNYK_TOKEN` en GitHub

Para que la GitHub Action pueda autenticarse contra Snyk:

1. Inicia sesión en [app.snyk.io](https://app.snyk.io) y copia tu **API Token** en *Account Settings → General → Auth Token*.
2. En tu repositorio de GitHub, entra en **Settings → Secrets and variables → Actions → New repository secret**.
3. Crea un secreto llamado `SNYK_TOKEN` y pega el token copiado.
4. Ejecuta el flujo desde la pestaña **Actions → Snyk Security Scan → Run workflow** (o haciendo un `push` a `main`).

## Ejecución local

```bash
npm install
npm test
npm start
```

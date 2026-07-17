# Configuración del Repositorio GitHub

## Estructura inicial

### Rama `master`

La rama `master` contendrá únicamente el código fuente del dashboard.

```text
master

dashboard/
README.md
```

No deben almacenarse imágenes dentro de esta rama.

---

### Rama `storage`

La rama `storage` contendrá únicamente las imágenes organizadas por empresa.

Ejemplo:

```text
storage/

company1/
    .gitkeep

company2/
    .gitkeep

company3/
    .gitkeep
```

Cada carpeta representa una empresa.

Todas las imágenes de una empresa deberán almacenarse dentro de su respectiva carpeta.

No deberá existir código fuente dentro de esta rama.

Únicamente carpetas e imágenes.

---

# Configuración de GitHub Pages

Ir a:

```
Settings
→ Pages
```

Configurar:

```
Source:
Deploy from a branch
```

Seleccionar:

```
Branch:
storage
```

Y como carpeta:

```
/
```

La URL pública tendrá el formato:

```
https://{usuario}.github.io/{repositorio}/
```

Ejemplo:

```
https://jsdnlb.github.io/content-library/
```

Las imágenes estarán disponibles automáticamente mediante:

```
https://jsdnlb.github.io/content-library/company1/logo.webp
```

No será necesario ejecutar GitHub Actions para publicar imágenes.

Cada commit realizado sobre la rama `storage` será detectado automáticamente por GitHub Pages y publicado.

---

# Protección de ramas (Branch Protection)

## Rama `master`

La rama `master` deberá estar protegida.

Configurar las siguientes reglas:

* Require Pull Request before merging.
* Require approvals.
* Prevent force push.
* Prevent branch deletion.

El objetivo es garantizar que únicamente el propietario del proyecto pueda modificar el código fuente.

---

## Rama `storage`

La rama `storage` **no deberá requerir Pull Requests**, ya que la aplicación realizará commits automáticamente mediante la GitHub REST API.

Se recomienda mantener una protección mínima que permita:

* Commits automáticos desde la aplicación.
* Eliminación y creación de archivos.
* Creación de nuevas carpetas.

No deben configurarse reglas que bloqueen los commits automáticos.

---

# GitHub OAuth

Crear una nueva aplicación OAuth desde:

```
GitHub Settings
→ Developer Settings
→ OAuth Apps
→ New OAuth App
```

Configurar los siguientes valores:

### Application Name

```
Content Library
```

### Homepage URL

```
https://content-library.vercel.app
```

### Authorization callback URL

```
https://content-library.vercel.app/auth/callback
```

GitHub generará automáticamente:

* Client ID
* Client Secret

La aplicación utilizará autenticación mediante GitHub OAuth.

No se deberán utilizar Personal Access Tokens (PAT) embebidos dentro del frontend.

Los usuarios iniciarán sesión con su propia cuenta de GitHub.

Los permisos disponibles dependerán de los permisos que cada usuario tenga sobre el repositorio.

---

# Permisos OAuth

Solicitar únicamente los permisos necesarios.

Permisos recomendados:

```
repo
read:user
```

No solicitar permisos adicionales que no sean estrictamente necesarios.

---

# GitHub Actions

GitHub Actions **no se utilizará para publicar imágenes**.

GitHub Pages detectará automáticamente los commits realizados sobre la rama `storage`.

GitHub Actions podrá utilizarse únicamente para el dashboard, por ejemplo para:

* Ejecutar pruebas.
* Ejecutar lint.
* Construir la aplicación.
* Desplegar automáticamente a Vercel (opcional).

El flujo de publicación de imágenes no dependerá de GitHub Actions.

---

# Releases

No utilizar GitHub Releases.

El proyecto no requiere versionado mediante Releases, ya que Git será el encargado del historial y control de versiones mediante commits.

Las imágenes estarán disponibles inmediatamente después de que GitHub Pages publique el último commit realizado sobre la rama `storage`.
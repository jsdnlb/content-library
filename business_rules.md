# Content Library

## Objetivo

Construir una aplicación web para administrar imágenes utilizando únicamente GitHub como sistema de almacenamiento.

El objetivo es eliminar la necesidad de una base de datos o un servidor propio.

Todas las imágenes estarán almacenadas dentro de un repositorio público de GitHub y serán administradas desde una interfaz web amigable.

El usuario nunca deberá interactuar directamente con GitHub.

---

# Objetivos del proyecto

- Subir imágenes.
- Eliminar imágenes.
- Visualizar imágenes.
- Copiar la URL pública.
- Crear carpetas para empresas.
- Administrar todo desde una interfaz web.
- Sin base de datos.
- Sin almacenamiento externo.
- Sin servidor propio.

---

# Arquitectura

Se utilizará un único repositorio.

## Rama master

Contendrá únicamente el código fuente de la aplicación.

Ejemplo:

```
master

dashboard/
README.md
```

---

## Rama storage

Contendrá únicamente las imágenes.

Ejemplo:

```
storage/

company1/
    firma.webp
    logo.webp
    banner.webp

company2/
    logo.webp

company3/
```

No debe existir código dentro de esta rama.

Únicamente carpetas e imágenes.

---

# Hosting

## Dashboard

El dashboard será desplegado automáticamente desde la rama **master**.

Se utilizará **Vercel** como plataforma de despliegue.

No utilizar GitHub Pages para el dashboard.

---

## Imágenes

Las imágenes serán publicadas mediante **GitHub Pages**.

GitHub Pages deberá estar configurado para publicar la rama:

```
storage
```

Desde la carpeta raíz:

```
/
```

No será necesario ejecutar ningún GitHub Action para publicar imágenes.

Cada commit realizado sobre la rama `storage` actualizará automáticamente GitHub Pages.

---

# Flujo completo

```
Usuario inicia sesión

↓

Dashboard React

↓

GitHub OAuth

↓

GitHub REST API

↓

Commit automático en rama storage

↓

GitHub Pages detecta el commit

↓

Imagen disponible públicamente
```

No utilizar git local.

No utilizar comandos git.

Toda la comunicación deberá realizarse mediante la GitHub REST API.

---

# URL pública

Las URLs deberán generarse dinámicamente.

Formato esperado:

```
https://{usuario}.github.io/{repositorio}/{company}/{filename}
```

Ejemplo:

```
https://jsdnlb.github.io/content-library/company1/firma.webp
```

La URL nunca debe almacenarse en ningún sitio.

Siempre deberá calcularse dinámicamente.

---

# Autenticación

La aplicación utilizará GitHub OAuth.

No utilizar Personal Access Tokens embebidos.

Cada usuario iniciará sesión con su propia cuenta de GitHub.

Después del login se utilizará el Access Token devuelto por GitHub.

Los permisos dependerán de los permisos que tenga el usuario sobre el repositorio.

---

# Usuarios

El sistema está pensado para colaboradores autorizados.

No es un sistema público de subida de imágenes.

Todos los usuarios deberán tener acceso al repositorio de GitHub.

No administrar permisos desde la aplicación.

GitHub será el responsable del control de acceso.

---

# Dashboard

La pantalla principal mostrará todas las carpetas existentes.

Ejemplo:

```
Company 1
12 imágenes

Company 2
5 imágenes

Company 3
17 imágenes
```

Cada tarjeta tendrá:

- Abrir
- Número de imágenes

En la parte superior:

```
Nueva carpeta
```

---

# Vista de empresa

Al abrir una empresa se mostrará una tabla.

Columnas:

- Vista previa
- Nombre
- Tamaño
- Fecha último commit (opcional)
- URL pública
- Copiar URL
- Eliminar

Botón inferior:

```
Subir imagen
```

---

# Crear empresa

Crear una nueva carpeta dentro de la rama storage.

Validaciones:

- No permitir nombres repetidos.
- No permitir espacios.
- Convertir automáticamente espacios a "-".
- Convertir el nombre a minúsculas.

Ejemplo:

```
Mi Empresa

↓

mi-empresa
```

---

# Subir imágenes

Proceso:

1. Seleccionar archivo.
2. Validar formato.
3. Convertir automáticamente a WebP.
4. Mantener exactamente el mismo ancho y alto.
5. Mantener la calidad visual.
6. Subir mediante GitHub REST API.
7. Crear commit automáticamente.
8. Actualizar la tabla.

No redimensionar imágenes.

No modificar dimensiones.

Únicamente convertir el formato.

---

# Conversión a WebP

Convertir automáticamente:

```
jpg
jpeg
png
```

a

```
webp
```

Mantener:

- ancho
- alto
- calidad

El objetivo es únicamente reducir el peso del archivo.

---

# Formatos permitidos

- jpg
- jpeg
- png
- webp

---

# Tamaño máximo

10 MB

---

# Eliminar imagen

Antes de eliminar:

Mostrar diálogo de confirmación.

Después:

Eliminar mediante GitHub REST API.

La operación deberá generar automáticamente un commit.

Actualizar la tabla.

---

# Copiar URL

Cada fila tendrá un botón:

```
Copiar URL
```

El botón copiará automáticamente la URL pública al portapapeles.

Mostrar un toast indicando:

```
URL copiada correctamente.
```

---

# Vista previa

Mostrar miniaturas.

No descargar la imagen completa al hacer hover.

---

# Búsqueda

Agregar buscador para empresas.

La búsqueda deberá filtrar en tiempo real.

---

# Estados de carga

Mostrar indicadores durante:

- Login
- Carga de empresas
- Subida
- Eliminación
- Creación de carpeta

No bloquear completamente la interfaz.

---

# Mensajes

Utilizar toast notifications.

Ejemplos:

```
Imagen subida correctamente.
```

```
Imagen eliminada.
```

```
Carpeta creada.
```

```
Error al subir la imagen.
```

---

# Stack tecnológico

Frontend

- React
- TypeScript
- Vite

UI

- TailwindCSS
- shadcn/ui

Estado

- TanStack Query

Autenticación

- GitHub OAuth

API

- GitHub REST API

---

# Organización del proyecto

```
dashboard/

src/

    components/

    features/

        auth/

        companies/

        images/

    hooks/

    services/

        github/

    types/

    utils/

    pages/

    layouts/

    routes/

public/
```

Organizar el código por funcionalidades.

Evitar lógica duplicada.

Utilizar componentes reutilizables.

---

# Calidad del código

- TypeScript estricto.
- ESLint.
- Prettier.
- Hooks personalizados.
- Componentes reutilizables.
- Separación entre UI y lógica.
- Evitar código duplicado.
- Mantener arquitectura escalable.

---

# Funcionalidades futuras

- Renombrar imágenes.
- Renombrar carpetas.
- Drag & Drop.
- Subida múltiple.
- Eliminación múltiple.
- Copiar múltiples URLs.
- Vista tipo galería.
- Historial de commits.
- Restaurar imágenes eliminadas utilizando Git.
- Etiquetas para imágenes.
- Favoritos.
- Ordenar por fecha.
- Ordenar por nombre.
- Ordenar por tamaño.

---

# Consideraciones importantes

- Nunca utilizar una base de datos.
- Nunca almacenar metadatos fuera de GitHub.
- Nunca utilizar almacenamiento externo (S3, Cloudinary, Firebase Storage, etc.).
- GitHub será la única fuente de verdad.
- Cada operación de escritura deberá generar un commit automáticamente.
- La aplicación nunca utilizará comandos Git locales.
- Toda interacción con el repositorio deberá realizarse mediante la GitHub REST API.

---

# Objetivo final

Construir una plataforma sencilla para administrar imágenes como si fuera un pequeño CMS.

El usuario únicamente verá una interfaz web intuitiva.

Toda la complejidad de GitHub (commits, ramas, almacenamiento y versionado) deberá quedar completamente abstraída.

La aplicación deberá ser rápida, mantenible, escalable y completamente gratuita utilizando únicamente los servicios gratuitos de GitHub y Vercel.
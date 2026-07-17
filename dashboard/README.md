# Content Library Dashboard

Dashboard web para administrar imágenes almacenadas en GitHub. Este proyecto permite gestionar imágenes sin necesidad de base de datos ni servidor propio, utilizando únicamente GitHub como sistema de almacenamiento.

## Características

- Subir imágenes con conversión automática a WebP
- Eliminar imágenes
- Visualizar imágenes
- Copiar URLs públicas
- Crear carpetas para empresas
- Búsqueda de carpetas
- Autenticación con GitHub OAuth
- Sin base de datos
- Sin servidor propio

## Stack Tecnológico

- **Frontend**: React, TypeScript, Vite
- **UI**: TailwindCSS
- **Estado**: TanStack Query
- **Autenticación**: GitHub OAuth
- **API**: GitHub REST API
- **Despliegue**: Vercel

## Estructura del Proyecto

```
dashboard/
├── src/
│   ├── components/       # Componentes reutilizables
│   ├── features/         # Funcionalidades principales
│   ├── hooks/            # Custom hooks
│   ├── services/         # Servicios externos
│   ├── types/            # Tipos TypeScript
│   ├── utils/            # Utilidades
│   └── pages/            # Páginas de la aplicación
├── public/               # Archivos estáticos
└── package.json          # Dependencias
```

## Configuración Local

### Prerrequisitos

- Node.js 18+
- npm o yarn
- Cuenta de GitHub

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales de GitHub OAuth:

```env
VITE_GITHUB_CLIENT_ID=tu_github_client_id
VITE_GITHUB_CLIENT_SECRET=tu_github_client_secret
```

### 3. Crear GitHub OAuth App

1. Ve a [GitHub Developer Settings](https://github.com/settings/developers)
2. Crea una nueva OAuth App
3. Configura:
   - **Application name**: Content Library Dashboard
   - **Homepage URL**: `http://localhost:5173` (desarrollo) o tu URL de Vercel (producción)
   - **Authorization callback URL**: `http://localhost:5173/auth/callback` (desarrollo) o `https://tu-app.vercel.app/auth/callback` (producción)
4. Copia el Client ID y Client Secret generado

### 4. Ejecutar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### 5. Build para Producción

```bash
npm run build
```

## Configuración del Repositorio de GitHub

### Ramas

- **master**: Contiene el código del dashboard
- **storage**: Contiene únicamente las imágenes

### GitHub Pages

Configura GitHub Pages para publicar la rama `storage`:

1. Ve a Settings > Pages
2. Source: Deploy from a branch
3. Branch: `storage` > `/ (root)`
4. Save

Las imágenes estarán disponibles en: `https://tu-usuario.github.io/content-library/`

## Despliegue en Vercel

### 1. Crear Proyecto en Vercel

1. Importa el repositorio desde GitHub
2. Configura:
   - **Root Directory**: `dashboard`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 2. Configurar Variables de Entorno en Vercel

Agrega las siguientes variables en Vercel:

- `VITE_GITHUB_CLIENT_ID`
- `VITE_GITHUB_CLIENT_SECRET`

### 3. Configurar GitHub Actions

Agrega los siguientes secrets en tu repositorio de GitHub:

- `VERCEL_TOKEN`: Token de Vercel (obtenido desde https://vercel.com/account/tokens)
- `VERCEL_ORG_ID`: ID de tu organización en Vercel
- `VERCEL_PROJECT_ID`: ID del proyecto en Vercel

### 4. GitHub Action para Despliegue Automático

El workflow `.github/workflows/deploy-dashboard.yml` se ejecutará automáticamente en cada push a la rama `master`.

## Uso de la Aplicación

### Autenticación

1. Haz clic en "Iniciar sesión con GitHub"
2. Autoriza la aplicación
3. Serás redirigido al dashboard

### Crear Carpeta

1. Haz clic en "Nueva carpeta"
2. Ingresa el nombre de la empresa
3. El nombre se convertirá automáticamente a minúsculas con guiones

### Subir Imagen

1. Navega a una carpeta
2. Haz clic en "Subir imagen"
3. Selecciona el archivo (JPG, PNG, WebP)
4. La imagen se convertirá automáticamente a WebP
5. La URL pública se generará dinámicamente

### Copiar URL

1. En la tabla de imágenes, haz clic en el icono de copiar
2. La URL se copiará al portapapeles

### Eliminar Imagen

1. Haz clic en el icono de eliminar
2. Confirma la eliminación

## Formatos Soportados

- JPG/JPEG
- PNG
- WebP

## Límites

- Tamaño máximo: 10 MB por imagen
- Conversión automática a WebP para optimización

## URLs Públicas

Las URLs se generan dinámicamente con el formato:

```
https://usuario.github.io/repositorio/carpeta/archivo.webp
```

Ejemplo:
```
https://jsdnlb.github.io/content-library/mi-empresa/logo.webp
```

## Solución de Problemas

### Error de Autenticación

- Verifica que las credenciales de GitHub OAuth sean correctas
- Asegúrate de que la URL de callback coincida con la configurada en GitHub

### Error al Subir Imagen

- Verifica que el formato sea compatible
- Asegúrate de que el tamaño sea menor a 10 MB
- Verifica que tengas permisos de escritura en el repositorio

### GitHub Pages No Actualiza

- GitHub Pages puede tardar unos minutos en actualizar después de un commit
- Verifica que la rama `storage` esté configurada correctamente

## Contribuciones

Este proyecto está diseñado para uso interno. Para colaboradores autorizados, asegúrate de tener acceso al repositorio de GitHub.

## Licencia

Ver archivo LICENSE en el directorio raíz del repositorio.

# 🎨 TravelBrain Frontend

Aplicación web moderna para planificación de viajes desarrollada con React y Material-UI.

## 🚀 Stack Tecnológico

- **React** 18.2.0
- **Vite** 5.0.12 (build tool)
- **Material-UI** 5.15.6
- **React Router** 6.21.3
- **Axios** para API calls
- **Mapbox GL** para mapas

## 📦 Instalación

```bash
npm install
```

## ⚙️ Configuración

Crea un archivo `.env` en la raíz:

```env
VITE_API_URL=http://localhost:3004/api
VITE_MAPBOX_TOKEN=tu_mapbox_token
VITE_GOOGLE_CLIENT_ID=tu_google_client_id
```

## 🎯 Iniciar Aplicación

```bash
# Modo desarrollo con hot reload
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

La aplicación estará disponible en: `http://localhost:5173`

## 🎨 Características

### Diseño Moderno
- ✨ Gradientes púrpura y azul
- 📱 Completamente responsive
- 🎭 Animaciones suaves
- 🎨 Material-UI components

### Páginas Disponibles
- 🏠 **Home**: Landing page atractiva
- 🔐 **Login/Register**: Autenticación con validación
- 📊 **Dashboard**: Panel interactivo con estadísticas
- ✈️ **Mis Viajes**: Lista y gestión de viajes
- ➕ **Crear Viaje**: Wizard de 3 pasos
- 🗺️ **Destinos**: Exploración de lugares
- ☁️ **Clima**: Pronóstico del tiempo
- 👤 **Perfil**: Gestión de usuario

## 📁 Estructura del Proyecto

```
frontend/
├── public/              # Archivos estáticos
├── src/
│   ├── components/      # Componentes reutilizables
│   │   ├── Layout/
│   │   ├── Navbar/
│   │   └── PrivateRoute.jsx
│   ├── pages/           # Páginas de la aplicación
│   │   ├── Home/
│   │   ├── Auth/
│   │   ├── Dashboard/
│   │   ├── Trips/
│   │   ├── Destinations/
│   │   ├── Weather/
│   │   └── Profile/
│   ├── context/         # Context API
│   │   └── AuthContext.jsx
│   ├── services/        # API services
│   │   └── api.js
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Entry point
│   ├── theme.js         # Tema de Material-UI
│   └── index.css        # Estilos globales
├── index.html           # HTML principal
├── vite.config.js       # Configuración de Vite
├── package.json
├── .env                 # Variables de entorno (no commit)
└── .env.example         # Ejemplo de variables
```

## 🔌 Conexión con Backend

El frontend se conecta al backend a través de Axios. La URL base se configura en `.env`:

```env
VITE_API_URL=http://localhost:3004/api
```

### Interceptor de Autenticación

El servicio API (`src/services/api.js`) incluye:
- Interceptor de request para agregar JWT token
- Interceptor de response para manejar errores 401
- Redirección automática al login si el token expira

## 🎨 Personalización del Tema

Edita `src/theme.js` para cambiar colores:

```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',  // Cambia este color
    },
    secondary: {
      main: '#764ba2',  // Cambia este color
    },
  },
});
```

## 🛣️ Rutas de la Aplicación

### Públicas
- `/` - Home
- `/login` - Iniciar sesión
- `/register` - Registrarse

### Protegidas (requieren autenticación)
- `/dashboard` - Panel principal
- `/trips` - Lista de viajes
- `/trips/create` - Crear nuevo viaje
- `/destinations` - Explorar destinos
- `/weather` - Consultar clima
- `/profile` - Perfil de usuario

## 🚀 Deployment en Render

### Configuración Estática (Recomendado)

1. Crea un nuevo Static Site en Render
2. Conecta este repositorio
3. Configura:
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Agrega variables de entorno:
   ```
   VITE_API_URL=https://tu-backend.onrender.com/api
   ```
5. Deploy!

### Configuración Web Service (Alternativa)

1. Crea un Web Service en Render
2. Conecta el repositorio
3. Configura:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run preview`
4. Variables de entorno en Settings

## 🌐 Variables de Entorno

| Variable | Descripción | Requerido |
|----------|-------------|-----------|
| `VITE_API_URL` | URL del backend API | **Sí** |
| `VITE_MAPBOX_TOKEN` | Token de Mapbox | No |
| `VITE_GOOGLE_CLIENT_ID` | Client ID de Google OAuth | No |

⚠️ **Importante**: En Vite, las variables deben tener el prefijo `VITE_`

## 📱 Responsive Breakpoints

```javascript
{
  xs: 0,      // Móvil pequeño
  sm: 600,    // Móvil grande
  md: 900,    // Tablet
  lg: 1200,   // Desktop
  xl: 1536    // Desktop grande
}
```

## 🎭 Componentes Principales

### AuthContext
Maneja el estado de autenticación:
```javascript
const { user, login, register, logout, isAuthenticated } = useAuth();
```

### PrivateRoute
Protege rutas que requieren autenticación:
```jsx
<Route path="/dashboard" element={
  <PrivateRoute>
    <Dashboard />
  </PrivateRoute>
} />
```

### Navbar
Barra de navegación responsive con:
- Logo y branding
- Menú de navegación
- Perfil de usuario
- Menú hamburguesa en móvil

## 🧪 Testing (Futuro)

```bash
# Instalar dependencias
npm install --save-dev vitest @testing-library/react

# Ejecutar tests
npm test
```

## 🎨 Paleta de Colores

```css
Primary: #667eea    /* Azul púrpura */
Secondary: #764ba2  /* Púrpura */
Background: #f5f7fa /* Gris claro */
Success: #4caf50    /* Verde */
Error: #f44336      /* Rojo */
Warning: #ff9800    /* Naranja */
Info: #2196f3       /* Azul */
```

## 🐛 Troubleshooting

### Vite no inicia
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Error de CORS
- Verifica que el backend tenga CORS configurado
- Asegúrate de que `VITE_API_URL` sea correcto
- Revisa que el backend esté corriendo

### Build falla
```bash
# Limpiar caché
npm run build -- --force
```

## 🔧 Scripts Disponibles

```bash
npm run dev      # Desarrollo con hot reload
npm run build    # Build para producción
npm run preview  # Preview del build
```

## 📝 Licencia

ISC

## 👥 Contribuir

Pull requests son bienvenidos. Para cambios mayores, abre un issue primero.

---

**Frontend desarrollado con ❤️ para TravelBrain**

# Grupo Global Agronext Ventures & Estudio Hexagonal

Plataforma unificada y automatizada de cotización, compra de miel pura, frascos de vidrio y diseño normado de etiquetas (NOM-051) para productores apícolas y artesanales.

---

## 📁 Estructura del Proyecto y Carpetas de Imágenes

```text
├── public/
│   └── images/               # Imágenes estáticas servidas en la raíz (/images/...)
│       ├── apiary-harvest.jpg
│       ├── artisan-products.jpg
│       ├── before-after-honey.jpg
│       ├── hero-honey.jpg
│       ├── jar-hexagonal.jpg
│       ├── jar-mielero.jpg
│       ├── jar-osito.jpg
│       ├── label-materials.jpg
│       └── label-mockup.jpg
├── src/
│   ├── assets/
│   │   └── images/           # Mismas imágenes procesadas por Vite con hash de caché
│   ├── components/           # Componentes modulares y etapas 1 a 8
│   │   ├── stages/           # Etapa 1 a 8 del flujo de cliente
│   │   ├── Header.tsx        # Cabecera institucional
│   │   └── HelpModal.tsx     # Modal interactivo de ayuda visual
│   ├── data/
│   │   └── mockData.ts       # Datos de productos, cotizaciones e import de imágenes
│   ├── services/
│   │   └── geminiService.ts  # Servicio cliente de IA Gemini con fallback automático
│   ├── types/
│   │   └── workflow.ts       # Tipos TypeScript del flujo
│   ├── App.tsx               # Componente principal
│   └── main.tsx              # Entrada React
├── render.yaml               # Configuración automática (Blueprint) para Render Static Site
└── package.json              # Dependencias y scripts Vite SPA
```

---

## 🚀 Cómo desplegar en Render (Render.com)

Esta aplicación es una **Single Page Application (SPA) pura con Vite y React**. En Render se despliega como un **Static Site** (Sitio Estático), lo cual ofrece:
- ⚡ **Velocidad máxima** con red CDN global.
- 🆓 **Plan 100% gratuito** en Render (sin tiempo de espera por suspensión de servidor).
- 🔄 **Despliegues automáticos** cada vez que hagas `git push` a tu repositorio de GitHub.

### Paso a Paso para subirlo a Render (como en el video tutorial):

#### 1. Sube tu código a GitHub:
1. Crea un nuevo repositorio en [GitHub.com](https://github.com).
2. En la carpeta de tu proyecto en tu computadora, abre la terminal y corre:
   ```bash
   git init
   git add .
   git commit -m "Versión lista para Render Static Site"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

#### 2. Conéctalo en Render:
1. Entra a [dashboard.render.com](https://dashboard.render.com) e inicia sesión con tu cuenta de GitHub.
2. Haz clic en el botón azul **"New +"** en la esquina superior derecha y selecciona **"Static Site"** (Sitio Estático).
3. Selecciona tu repositorio de GitHub recién creado.
4. Completa estos 3 campos:
   - **Name**: `grupo-global-agronext-ventures` (o el nombre que prefieras).
   - **Build Command**:
     ```bash
     npm install --legacy-peer-deps && npm run build
     ```
   - **Publish Directory**:
     ```text
     dist
     ```
5. *(Opcional)* En la sección **Environment Variables**, puedes agregar:
   - `VITE_GEMINI_import.meta.env.VITE_GEMINI_API_KEY`: Tu clave de Google Gemini API (si deseas que genere propuestas personalizadas con IA en vivo; si no la agregas, el sistema cuenta con respuestas heurísticas automáticas de respaldo).
6. Haz clic en **"Create Static Site"**.
7. ¡Listo! Render compilará tu aplicación en menos de 1 minuto y te dará una URL pública tipo `https://tu-proyecto.onrender.com`.

---

## 💻 Desarrollo y Compilación Local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo en http://localhost:3000
npm run dev

# 3. Compilar para producción (genera la carpeta dist)
npm run build

# 4. Previsualizar la compilación de producción localmente
npm run preview
```

# 🚀 Deploy con GitHub Actions y Pages usando Token Personal

Proyecto para demostrar el despliegue automatizado de un sitio web en GitHub Pages utilizando un Personal Access Token almacenado como secreto en el repositorio.

## 📋 Objetivo

Publicar un sitio web en GitHub Pages usando un token personalizado (no el GITHUB_TOKEN por defecto) guardado como secreto en el repositorio, implementando CI/CD con GitHub Actions.

## 🛠️ Instrucciones de Configuración

### 1️⃣ Crear el Repositorio

```bash
# Inicializar repositorio Git
git init

# Agregar archivos
git add .

# Primer commit
git commit -m "Initial commit: Proyecto GitHub Actions Deploy"

# Agregar repositorio remoto (reemplaza con tu URL)
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git

# Push inicial
git branch -M main
git push -u origin main
```

### 2️⃣ Crear Personal Access Token

1. Ve a GitHub → **Settings** (Configuración de tu cuenta)
2. Navega a **Developer settings** → **Personal access tokens** → **Tokens (classic)**
3. Click en **Generate new token** → **Generate new token (classic)**
4. Configura el token:
   - **Note:** "Deploy Token para GitHub Pages"
   - **Expiration:** 90 days (o el tiempo que necesites)
   - **Scopes:** Selecciona estos permisos:
     - ✅ `repo` (todos los sub-permisos)
     - ✅ `workflow`
     - ✅ `write:packages`
5. Click en **Generate token**
6. **⚠️ IMPORTANTE:** Copia el token inmediatamente (solo se muestra una vez)

### 3️⃣ Guardar Token como Secret

1. Ve a tu repositorio en GitHub
2. Click en **Settings** → **Secrets and variables** → **Actions**
3. Click en **New repository secret**
4. Configura el secret:
   - **Name:** `PERSONAL_ACCESS_TOKEN`
   - **Value:** Pega el token que copiaste
5. Click en **Add secret**

### 4️⃣ Configurar GitHub Pages

1. En el repositorio, ve a **Settings** → **Pages**
2. En **Source**, selecciona:
   - **Branch:** `gh-pages`
   - **Folder:** `/ (root)`
3. Click en **Save**
4. Espera unos minutos y tu sitio estará disponible en:
   ```
   https://TU-USUARIO.github.io/TU-REPOSITORIO/
   ```

### 5️⃣ Desplegar

Cada vez que hagas push a la rama `main`, el sitio se desplegará automáticamente:

```bash
# Hacer cambios en el código
git add .
git commit -m "Actualización del sitio"
git push origin main
```

### 6️⃣ Verificar el Deploy

1. Ve a tu repositorio en GitHub
2. Click en la pestaña **Actions**
3. Verás el workflow ejecutándose
4. Cuando termine (✅), tu sitio estará actualizado

## 📁 Estructura del Proyecto

```
examen3analisis/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Workflow de GitHub Actions
├── index.html                  # Página principal
├── styles.css                  # Estilos del sitio
├── script.js                   # JavaScript interactivo
├── README.md                   # Este archivo
└── RESPUESTAS.md              # Respuestas a las preguntas del examen
```

## 🔧 Tecnologías Utilizadas

- **HTML5, CSS3, JavaScript** - Frontend
- **GitHub Actions** - CI/CD
- **GitHub Pages** - Hosting
- **Personal Access Token** - Autenticación personalizada

## ✨ Características del Sitio

- 🎨 Diseño moderno y responsive
- 🌓 Modo claro/oscuro
- 📊 Contador de visitas
- 🎯 Interactividad con JavaScript
- 💾 LocalStorage para persistencia
- 🎉 Efectos visuales y animaciones

## 📝 Respuestas a Preguntas del Examen

Las respuestas detalladas a las preguntas teóricas se encuentran en el archivo [RESPUESTAS.md](RESPUESTAS.md)

## 🔐 Seguridad

- ✅ Token almacenado en GitHub Secrets (encriptado)
- ✅ Token nunca expuesto en código
- ✅ Token con permisos mínimos necesarios
- ✅ Token con fecha de expiración

## 📸 Evidencias para el PDF

Para tu documento PDF, incluye capturas de:

1. ✅ Token creado en GitHub Settings
2. ✅ Secret configurado en el repositorio
3. ✅ Workflow exitoso en Actions
4. ✅ Sitio web desplegado y funcionando
5. ✅ Configuración de GitHub Pages
6. ✅ Logs del deploy en Actions

## 🆘 Troubleshooting

### El workflow falla con error de autenticación
- Verifica que el secret `PERSONAL_ACCESS_TOKEN` esté configurado correctamente
- Asegúrate de que el token tenga los permisos necesarios

### El sitio no se actualiza
- Espera 2-3 minutos después del deploy
- Verifica que GitHub Pages esté configurado en la rama `gh-pages`
- Limpia la caché del navegador (Ctrl+F5)

### Error 404 en el sitio
- Verifica que el archivo `index.html` exista en la raíz
- Asegúrate de que GitHub Pages esté habilitado

## 📚 Referencias

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Personal Access Tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token)

## 👨‍💻 Autor

Proyecto para Examen 3 - Análisis de Sistemas
Fecha: Febrero 2026

---

⭐ **Nota:** Este proyecto demuestra el uso de tokens personalizados para deploy automatizado, una práctica común en entornos de producción profesionales.

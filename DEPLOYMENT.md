# 🚀 Guía de Deployment en Vercel

**Alacena Mayor - De tu Computadora al Mundo en 3 Minutos**

---

## Paso 1: Preparar Git (Si No Está Configurado)

Si nunca has usado Git antes, abre la terminal en VS Code y ejecuta:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@gmail.com"
```

---

## Paso 2: Inicializar Repositorio Git

En la carpeta `alacena-mayor`, ejecuta:

```bash
git init
git add .
git commit -m "Initial commit: Alacena Mayor landing page"
```

---

## Paso 3: Crear Repositorio en GitHub

1. **Ve a [github.com](https://github.com)** y asegúrate de estar logueado
2. Haz clic en el **"+"** en la esquina superior derecha
3. Selecciona **"New repository"**
4. **Nombre del repositorio**: `alacena-mayor`
5. **Descripción**: `Landing page para Alacena Mayor - Suscripción de productos orgánicos para adultos mayores`
6. **Privacidad**: Selecciona **"Public"** (Vercel necesita acceso)
7. Haz clic en **"Create repository"**

---

## Paso 4: Conectar tu Repositorio Local a GitHub

GitHub te dará instrucciones. Cópialas y pégalas en tu terminal. Debería verse así:

```bash
git branch -M main
git remote add origin https://github.com/TU_USUARIO/alacena-mayor.git
git push -u origin main
```

**Nota**: Reemplaza `TU_USUARIO` con tu usuario de GitHub.

---

## Paso 5: Conectar a Vercel

### **Opción A: Método Automático (RECOMENDADO)**

1. **Ve a [vercel.com](https://vercel.com)**
2. Haz clic en **"Sign Up"** (si no tienes cuenta) o **"Login"**
3. **Elige "Continue with GitHub"** para conectar tu cuenta GitHub
4. Una vez logueado, verás tu dashboard
5. Haz clic en **"New Project"**
6. Vercel mostrará tus repositorios de GitHub
7. **Busca y selecciona "alacena-mayor"**
8. En la página de configuración:
   - **Project Name**: `alacena-mayor` (o similar)
   - **Framework**: Debería detectar **"Next.js"** automáticamente
   - Haz clic en **"Deploy"**

---

## Paso 6: Esperar a que Vercel Compile

Vercel empezará a compilar tu proyecto. Verás una pantalla con:

```
Building...
```

Esto toma 1-3 minutos. Cuando vea un "✓", tu sitio está listo.

---

## Paso 7: ¡Tu Sitio Está Vivo!

Una vez completado, Vercel te dará una URL similar a:

```
https://alacena-mayor.vercel.app
```

**Cópiaesta URL y guárdala en un documento** - ¡La necesitarás para tu pitch!

---

## Cómo Actualizar tu Sitio en Vivo

Cada vez que hagas cambios en tu código local:

```bash
git add .
git commit -m "Descripción de cambios"
git push
```

Vercel **automáticamente** volverá a compilar y actualizar tu sitio. Verás el progreso en tu dashboard de Vercel.

---

## Troubleshooting: Si algo Sale Mal

### **Error: "Build failed"**
- Ve a Vercel → Tu proyecto → "Deployments" → Haz clic en el deployment fallido
- Lee el mensaje de error
- Corrige el problema en VS Code
- Haz `git push` nuevamente

### **Error: "Repository not found"**
- Verifica que tu repositorio GitHub esté público (Settings → Visibility)
- Re-conecta tu cuenta GitHub a Vercel

### **El sitio se ve diferente en Vercel que en localhost**
- Ejecuta `npm run build` en tu terminal local para verificar
- Si hay error, corrígelo y haz push

---

## ¡Listo para el Pitch!

Ahora puedes:

1. ✅ **Mostrar tu sitio en vivo** (sin que nadie vea tu computadora)
2. ✅ **Compartir la URL** con inversionistas y socios
3. ✅ **Hacer cambios** y verlos en vivo en segundos
4. ✅ **Trackear visitantes** (opcional: añade Google Analytics)

---

## Próximos Pasos (Adicionales)

### **Cambiar Dominio Personalizado**
Si quieres tu propio dominio (`www.alacenamayor.com`):

1. Compra un dominio en [Namecheap](https://namecheap.com) o [Google Domains](https://domains.google.com)
2. En Vercel: Tu proyecto → Settings → Domains
3. Sigue las instrucciones para conectar tu dominio

### **Añadir Google Analytics**
Para rastrear visitantes:

1. Ve a [google.com/analytics](https://google.com/analytics)
2. Crea una propiedad para tu sitio
3. Copia el código de seguimiento
4. Pega en el archivo `app/layout.tsx`

### **Recolectar Formularios en Google Sheets**
Para que los datos del formulario se guarden automáticamente:

1. Crea un Google Form
2. Integra el formulario de la web con Zapier
3. Conecta Zapier a Google Sheets

---

## Comandos Útiles

```bash
# Ver estado de git
git status

# Ver historial de commits
git log --oneline

# Deshacer último commit (si metiste la pata)
git reset --soft HEAD~1

# Ver todos los archivos que será pusheados
git add . && git status
```

---

## Soporte

- **Vercel Docs**: https://vercel.com/docs
- **GitHub Help**: https://docs.github.com
- **Next.js Docs**: https://nextjs.org/docs

---

**¡Felicidades! Tu startup está en Internet! 🎉**

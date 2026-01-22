# CV/Portfolio (ES/EN) + ATS Export (Static)

Proyecto estático listo para GitHub + Netlify:
- Web portfolio bilingüe (ES/EN)
- 3 versiones: Photo / Avatar / Corporate
- Portafolio con filtro + modal
- Planes / CTA
- Export ATS (resume-ats.txt / resume-ats.md)

## 1) Ejecutar en local
Opción A (simple): abre `index.html` en tu navegador.

Opción B (recomendado con servidor local):
- VS Code → instala extensión “Live Server”
- Click derecho en `index.html` → “Open with Live Server”

## 2) Desplegar en GitHub Pages
1. Crea un repositorio en GitHub (ej: `mi-portafolio`).
2. Sube todos los archivos (incluyendo `.nojekyll`).
3. Ve a **Settings** -> **Pages**.
4. En "Build and deployment", selecciona la rama `main` y la carpeta `/ (root)`.
5. Tu sitio estará en `https://tuusuario.github.io/mi-portafolio/`.

## 3) Desplegar en Netlify
- **Opción A (Arrastrar)**: Arrastra la carpeta completa a la consola de Netlify.
- **Opción B (Git)**: Conecta tu repositorio. Netlify detectará automáticamente el archivo `netlify.toml`.
- **Configuración**: El "Publish directory" debe ser `.` (punto) o dejarlo vacío.

## 4) Desplegar en Vercel
1. Instala la CLI de Vercel (`npm i -g vercel`) o usa el panel web.
2. Conecta tu repositorio de GitHub.
3. Vercel detectará el archivo `vercel.json`.
4. Selecciona "Other" o "Plain HTML" como framework.

## 4) Personalización rápida (EDIT ME)
En `index.html` cambia:
- Nombre, ubicación, experiencia
- Links (LinkedIn, Behance, etc.)

En `main.js`:
- Edita `portfolioItems` (textos, herramientas, métricas)
- Edita `atsText` con tu información real

En la carpeta principal:
- Reemplaza `profile.jpg` y `avatar.png`
- Reemplaza `project-01.jpg` ... `project-09.jpg`

## 5) ATS Tip (importante)
Para postular en LinkedIn/Indeed/ATS:
- Usa `resume-ats.txt` o `resume-ats.md`
- Pásalo a PDF simple (1 columna), sin tablas ni columnas dobles, funcional que funcione en github y otros repositorios, que este acorde con los ATS de las plataformas de Linkedin,Indeed y otras que utlizan filtros de ATS y que me contraten y llamen la atencion de clientes y reclutadores de forma inmediata

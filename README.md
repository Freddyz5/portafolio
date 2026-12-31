<div align="center">
  <img src="./public/logo_blanco.png" alt="Logo" width="120"/>
  
  # 💼 Portafolio Profesional - Freddy Tacuri
  
  ### Desarrollador Full Stack | Especializado en React, TypeScript & Node.js
  
  [![LinkedIn](https://img.shields.io/badge/LinkedIn-Freddy_Tacuri-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/freddy-tacuri/)
  [![Portfolio](https://img.shields.io/badge/Portfolio-Live_Demo-00C7B7?style=for-the-badge&logo=astro&logoColor=white)](https://freddyz5.github.io/portafolio/)
  [![GitHub](https://img.shields.io/badge/GitHub-Freddyz5-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Freddyz5)
  
</div>

---

## 🎯 Acerca de Este Proyecto

Este es mi portafolio profesional personal, una aplicación web moderna y altamente interactiva que muestra mi experiencia, habilidades y proyectos destacados. Diseñado con un enfoque en la experiencia de usuario y el rendimiento, este sitio refleja mi capacidad para crear aplicaciones web profesionales de alta calidad.

### ✨ Características Destacadas

- 🌐 **Multiidioma**: Soporte completo para español e inglés
- 📱 **Diseño Responsivo**: Experiencia óptima en todos los dispositivos
- ⚡ **Alto Rendimiento**: Construido con Astro para máxima velocidad
- 🎨 **Animaciones Fluidas**: Interfaz interactiva con Anime.js
- 📄 **CV Interactivo**: Currículum vitae navegable y descargable
- 🎮 **Atajos de Teclado**: Navegación avanzada con hotkeys
- 🚀 **CI/CD Automatizado**: Despliegue continuo con GitHub Actions

---

## 🛠️ Stack Tecnológico

### Frontend
<div align="center">

![Astro](https://img.shields.io/badge/Astro-FF5D01?style=for-the-badge&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

</div>

### Librerías y Herramientas
<div align="center">

![Anime.js](https://img.shields.io/badge/Anime.js-FF0000?style=for-the-badge&logo=javascript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)

</div>

### DevOps & CI/CD
<div align="center">

![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)
![Semantic Release](https://img.shields.io/badge/Semantic_Release-494949?style=for-the-badge&logo=semantic-release&logoColor=white)

</div>

---

## 🏗️ Arquitectura del Proyecto

```
src/
├── pages/                 # Solo rutas: componen los módulos
│   └── [lang]/            # en | es
├── modules/               # Uno por concepto; se importan desde su index.ts
│   ├── portfolio/         # Inicio técnico y proyectos
│   ├── terminal/          # Terminal FR-3D con archivos virtuales
│   ├── resume/            # Currículum imprimible
│   ├── resume-lab/        # Previsualiza variantes del currículum
│   ├── services/          # Landing para negocios
│   └── design-system/     # Documentación visual
├── shared/                # Componentes, iconos y utilidades compartidos
└── content/               # Textos y datos, en español e inglés
```

La estructura sigue el blueprint registrado en `.blueprint.json`.

### Rutas

Todas existen en `/en/` y `/es/`. La raíz abre `/en/portfolio`.

| Ruta | Contenido |
|---|---|
| `/en/portfolio` | Portafolio |
| `/en/portfolio/projects` | Proyectos |
| `/en/portfolio/resume` | Currículum |
| `/en/portfolio/resume/lab` | Laboratorio de currículum (sin indexar) |
| `/en/services` | Servicios para negocios |
| `/en/design-system` | Sistema de diseño |

---

## 🧰 Comandos

`dev` y `build` necesitan en `.env` las variables `PUBLIC_ACCESS_KEY_EMAIL`, `PUBLIC_ACCESS_KEY` y `PUBLIC_JSON_ENDPOINT`.

```bash
# Desarrollo
npm run dev            # servidor local en http://localhost:4321 (también npm start)
npm run build          # compila el sitio en dist/
npm run preview        # sirve dist/ para revisar la versión final
npm run astro check    # comprueba los tipos

# Publicación
npm run release:test   # simula el próximo release sin publicarlo
npm run release        # publica el release; normalmente lo ejecuta CI en prod
npm run deploy         # sube dist/ a la rama gh-pages
```

---

## 🚀 Características Técnicas

### Optimización de Rendimiento
- ⚡ Carga ultrarrápida gracias a Astro
- 📦 Optimización automática de assets
- 🎯 Lazy loading de componentes
- 🔄 Hidratación selectiva de JavaScript

### Experiencia de Usuario
- 🎮 Sistema de navegación con hotkeys (hotkeypad)
- 🌊 Animaciones fluidas con Anime.js
- 📱 Diseño mobile-first responsive
- ♿ Consideraciones de accesibilidad

### Gestión de Contenido
- 📝 Contenido centralizado en JSON
- 🌍 Sistema de internacionalización (i18n)

### Integración Continua
- 🤖 Despliegue automatizado con GitHub Actions
- 📦 Versionado semántico con Semantic Release
- 🔍 Validación de tipos con TypeScript
- ✅ Checks de calidad pre-deployment

---

## 💡 Conceptos Aplicados

Este proyecto demuestra mi dominio en:

- ✅ **Arquitectura Modular**: Organización escalable del código
- ✅ **Principios SOLID**: Código mantenible y extensible
- ✅ **Clean Code**: Legibilidad y mejores prácticas
- ✅ **Performance Optimization**: Técnicas de optimización web
- ✅ **CI/CD**: Automatización de procesos de desarrollo
- ✅ **Git Flow**: Gestión profesional de versiones
- ✅ **Responsive Design**: Diseño adaptativo avanzado
- ✅ **UX/UI Design**: Interfaz intuitiva y atractiva

---


## 🎓 Filosofía de Desarrollo

> "El código no solo debe funcionar, debe contar una historia clara y mantenible"

Mi enfoque se basa en:

1. **Calidad sobre velocidad**: Código limpio y bien estructurado
2. **Aprendizaje continuo**: Siempre actualizado con las últimas tecnologías
3. **UX primero**: La experiencia del usuario es fundamental
4. **Código autodocumentado**: Claridad en cada línea
5. **Testing y CI/CD**: Garantía de calidad en cada release

---

## 📧 Contacto Profesional

¿Interesado en trabajar juntos? ¡Hablemos!

<div align="center">

📧 **Email**: freddyltacuri@gmail.com  
📱 **Teléfono**: +593 99 578 1302  
📍 **Ubicación**: Quito, Ecuador  
🌐 **Portfolio**: [freddyz5.github.io/es/portafolio](https://freddyz5.github.io/es/portafolio/)

</div>

---

<div align="center">
  
### 💼 Disponible para Oportunidades Profesionales

**Desarrollador Full Stack | React • TypeScript • Node.js**

*Transformando ideas en experiencias digitales excepcionales*

---

**© 2025 Freddy Tacuri** | Construido con 💙 usando Astro

</div>

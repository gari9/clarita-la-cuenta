# 🧙‍♂️ Clarita la cuenta - Master Plan de Ingeniería

Este documento establece la arquitectura y el roadmap de ejecución para la aplicación "Clarita la cuenta", bajo estándares de Senior Engineering.

## 🎯 Visión del Producto
Una utilidad web/móvil híbrida (Capacitor) para dividir gastos de forma rápida, clara y con un toque social (envío por WhatsApp).

## 🛠️ Stack Tecnológico Proyectado
- **Framework:** React + Vite (TypeScript para robustez de tipos).
- **Estilos:** Tailwind CSS (Arquitectura de utilidades para UI limpia y Dark Mode nativo).
- **Mobile Bridge:** Capacitor (Para acceso a nativo y despliegue en Android/iOS).
- **Persistencia:** LocalStorage / IndexedDB (Persistencia local rápida sin necesidad de backend inicial).
- **Despliegue:** Vercel (Web) + GitHub Actions.

## 🏗️ Arquitectura de Software
Seguiremos los principios de **Separación de Preocupaciones**:
1.  **Domain Logic:** Funciones puras para cálculos de propinas y división.
2.  **UI Components:** Componentes atómicos y funcionales.
3.  **Hooks/State:** Gestión de estado centralizada para categorías y temas.
4.  **Adapters:** Lógica para compartir por WhatsApp y persistencia.

## 📅 Roadmap de Implementación

### Fase 1: Cimientos (Completada ✅)
- [x] Inicialización del proyecto con Vite + Tailwind.
- [x] Configuración de Git, `.gitignore` y documentación inicial.
- [x] Estructura de carpetas bajo estándar `src/`.

### Fase 2: Core Logic & UI (En Proceso 🚧)
- [x] Implementación de calculadora de división y 6 botones de propina.
- [x] UI base con soporte para Dark Mode ("Claro a Oscuro").
- [x] Generación de string dinámico para compartir por WhatsApp.
- [ ] **Rediseño Estético Total (UX/UI Premium).**

### Fase 3: Persistencia & Categorías (Completada ✅)
- [x] Guardado de cuentas en historial local.
- [x] Clasificación por categorías.

### Fase 4: Mobile & Deploy (En Proceso 🚧)
- [x] Integración de Capacitor (Android).
- [x] Configuración de Repositorio remoto en GitHub.
- [ ] Despliegue en Vercel.

## 🎨 Estrategia de Rediseño (Standard Senior)
1. **Glassmorphism:** Uso de transparencias y fondos desenfocados (`backdrop-blur`) para un look moderno.
2. **Micro-interacciones:** Animaciones suaves con Framer Motion en botones y cambios de estado.
3. **Typography:** Implementación de fuentes más limpias (Inter/Geist) y jerarquía visual clara.
4. **Input Pro:** Mejorar la experiencia del teclado numérico en móviles.


---
*Documento mantenido por el Magister Senior en Programación.*

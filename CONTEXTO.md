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

### Fase 1: Cimientos (Actual)
- [ ] Inicialización del proyecto con Vite + Tailwind.
- [ ] Configuración de Git, `.gitignore` y documentación inicial.
- [ ] Estructura de carpetas bajo estándar `src/`.

### Fase 2: Core Logic & UI
- [ ] Implementación de calculadora de división y 6 botones de propina.
- [ ] UI base con soporte para Dark Mode ("Claro a Oscuro").
- [ ] Generación de string dinámico para compartir por WhatsApp.

### Fase 3: Persistencia & Categorías
- [ ] Guardado de cuentas en historial local.
- [ ] Clasificación por categorías.

### Fase 4: Mobile & Deploy
- [ ] Integración de Capacitor.
- [ ] Configuración de Repositorio remoto en GitHub.
- [ ] Despliegue en Vercel.

---
*Documento mantenido por el Magister Senior en Programación.*

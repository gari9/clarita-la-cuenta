# 🧾 Clarita la cuenta

¡Clarita la cuenta! es una aplicación web y móvil diseñada para dividir gastos de forma rápida y sencilla. Ideal para cenas, salidas con amigos o compras compartidas.

## ✨ Características
- 💰 **División Exacta:** Calculá cuánto debe pagar cada uno en segundos.
- 🍹 **Propinas Personalizadas:** 6 opciones de porcentaje (0%, 5%, 10%, 15%, 20%, 25%).
- 📱 **Compartir por WhatsApp:** Generá un mensaje automático para avisar a tus amigos.
- 💾 **Historial Local:** Guardá tus cuentas con categorías (Cena, Almuerzo, etc.).
- 🌙 **Modo Oscuro:** Interfaz moderna que se adapta a tu preferencia.
- 🚀 **Multiplataforma:** Web (Vite) y Móvil (Capacitor).

## 🛠️ Stack Tecnológico
- React + TypeScript + Vite
- Tailwind CSS
- Capacitor (Android/iOS)
- LocalStorage para persistencia

## 🚀 Inicio Rápido

### Requisitos
- Node.js (v18+)
- npm

### Instalación
1. Clonar el repositorio.
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Correr en modo desarrollo:
   ```bash
   npm run dev
   ```

### Generar App Android
1. Build del proyecto:
   ```bash
   npm run build
   ```
2. Sincronizar con Capacitor:
   ```bash
   npx cap sync
   ```
3. Abrir en Android Studio:
   ```bash
   npx cap open android
   ```

## 🧙‍♂️ Ingeniería
Desarrollado bajo estándares de **Senior Engineering** con Clean Architecture y gestión de versiones semántica.

---
*Hecho con ❤️ para que las cuentas siempre estén claritas.*

<div align="center">

# Clarita la cuenta

### Dividí la cuenta y compartila por WhatsApp en segundos

**Una app de [DOT](https://instagram.com/dot.sfco) · `dot•`**

![status](https://img.shields.io/badge/estado-MVP_funcional-0087D4)
![platform](https://img.shields.io/badge/plataforma-Web_%2B_Android-25262B)
![stack](https://img.shields.io/badge/stack-React_+_TypeScript_+_Vite-0087D4)
![license](https://img.shields.io/badge/licencia-propietaria-303F52)

</div>

---

## 📖 Qué es

**Clarita la cuenta** es una utilidad mobile-first para dividir gastos entre varias personas de forma rápida y clara, y compartir el resultado por WhatsApp con un toque. Sin registro, sin vueltas: ingresás el monto, elegís la propina y la cantidad de personas, y al instante ves cuánto paga cada uno.

Está pensada para el momento real: estás en la mesa con amigos, llega la cuenta, y en 10 segundos resolvés quién pone qué y lo mandás al grupo.

## 🎯 El problema que resuelve

Dividir una cuenta en grupo es una fricción cotidiana: hacer la cuenta mental con propina incluida es engorroso, y las apps existentes suelen pedir registro, están llenas de publicidad o son demasiado complejas para algo que debería tomar segundos. Clarita elimina toda esa fricción.

## ✨ Funcionalidades

- **Cálculo instantáneo** del total con propina y del monto por persona.
- **Propinas rápidas** con botones predefinidos (0, 5, 10, 15, 20, 25 %).
- **Selector de personas** con botones +/− pensados para usar con el pulgar.
- **Categorías** (Cena, Almuerzo, Salida, Súper, Otros) para organizar.
- **Compartir por WhatsApp** con el detalle ya formateado.
- **Historial local** de las últimas cuentas, con opción de borrar.
- **Formato de moneda argentino** ($1.234,56).
- **Funciona sin internet** (local-first): todos los datos viven en tu dispositivo.

## 🖥️ Capturas

> _(Próximamente: GIF de demo y capturas de pantalla.)_

La interfaz sigue la identidad visual **Tech-Noir** de DOT: fondo oscuro profundo, acento azul cian (`#0087D4`), tipografía limpia y microinteracciones suaves.

## 🛠️ Stack técnico

| Capa | Tecnología | Por qué |
|------|------------|---------|
| Framework | [React 19](https://react.dev) + TypeScript | Estándar de la industria, tipado seguro |
| Build | [Vite](https://vitejs.dev) | Arranque y recarga instantáneos |
| Estilos | Sistema de diseño CSS propio (tokens DOT) | Control total de la marca, sin dependencias pesadas |
| Persistencia | LocalStorage (navegador) | Local-first, cero backend, privacidad total |
| Mobile | [Capacitor](https://capacitorjs.com) | Empaqueta la web como app nativa Android/iOS |

## 🏗️ Arquitectura

Aplicación de página única (SPA) **100 % cliente**, sin servidor:

```
Usuario → React (UI + lógica de cálculo) → LocalStorage (datos en el dispositivo)
                         │
                         └─→ Capacitor → APK Android (misma base de código)
```

La lógica de negocio (cálculo de propina y división) son funciones puras y deterministas, fáciles de testear. El estado de la UI se maneja con React Hooks. No hay datos sensibles saliendo del dispositivo.

## 📈 Escalabilidad

Aunque hoy es local-first, la arquitectura permite crecer sin reescribir:

- **Más plataformas:** la misma base corre como web (Vercel) y como app Android/iOS (Capacitor) sin duplicar código.
- **Sincronización en la nube (futuro):** se puede sumar un backend ligero (ej. Supabase) para sincronizar el historial entre dispositivos, manteniendo el modo offline como default.
- **Cuentas y grupos (futuro):** la estructura de datos ya separa cada cuenta como entidad, lo que facilita agregar grupos recurrentes o compartir cuentas en vivo por link.
- **Internacionalización:** el formato de moneda y los textos están centralizados, listos para soportar otras regiones.

## 🚀 Instalación y uso

### Requisitos
- [Node.js](https://nodejs.org) 20 o superior

### Desarrollo local
```bash
# 1. Clonar el repositorio
git clone https://github.com/gari9/clarita-la-cuenta.git
cd clarita-la-cuenta

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo
npm run dev
```
Abrí el link que aparece en consola (por defecto `http://localhost:5173`).

### Build de producción
```bash
npm run build      # genera la carpeta dist/
npm run preview    # previsualiza el build localmente
```

### Compilar la app Android (Capacitor)
```bash
npm run build
npx cap sync android
npx cap open android   # abre Android Studio para generar el APK
```

## 🗺️ Roadmap

- [x] MVP: cálculo, propina, personas, categorías, historial, compartir
- [x] Rediseño con identidad de marca DOT
- [ ] Deploy web en Vercel
- [ ] Publicación del APK en Google Play
- [ ] División desigual (montos distintos por persona)
- [ ] Sincronización opcional en la nube

## 🏢 Sobre DOT

Clarita la cuenta es parte del ecosistema de aplicaciones de **DOT**, un estudio de software que construye productos con una identidad de marca unificada. Todas las apps DOT comparten estética, calidad y filosofía: herramientas simples, bien diseñadas y útiles de verdad.

📷 Instagram: [@dot.sfco](https://instagram.com/dot.sfco)

## 📄 Licencia

Software propietario de DOT. Todos los derechos reservados.

---

<div align="center">
Hecho con cariño por <b>dot•</b>
</div>

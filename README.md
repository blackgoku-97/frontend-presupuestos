# Frontend - Gestor de Presupuestos
Este proyecto es un frontend desarrollado en React + TypeScript + Vite que funciona de manera independiente, sin necesidad de backend. Permite gestionar clientes y presupuestos con una interfaz moderna y profesional, almacenando los datos directamente en el navegador mediante IndexedDB.

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![IndexedDB](https://img.shields.io/badge/IndexedDB-3C3C3C?style=for-the-badge&logo=googlechrome&logoColor=white)

👉 **[Ver demo en Vercel](https://frontend-presupuestos-delta.vercel.app/)**

---

🚀 Características
- 	Interfaz limpia y responsiva con Tailwind CSS.
- 	CRUD completo de Clientes y Presupuestos con persistencia local en IndexedDB.
- 	Validaciones visuales en formularios.
- 	Navegación fluida con React Router.
- 	Componentes reutilizables y tipados estrictos con TypeScript.
- 	Dashboard inicial con métricas simples (conteo de clientes y presupuestos).

---

## 📦 Instalación

### 1. Clonar el repositorio:
```bash
git clone https://github.com/blackgoku-97/frontend-presupuestos.git
cd frontend-presupuestos
```

### 2. Instalar dependencias:
```bash
npm install
```

## ▶️ Uso

### 1. 	Iniciar el servidor de desarrollo:
```bash
npm run dev
```

### 2. 	El frontend quedará disponible en:
```
http://localhost:5173
```

## 📚 Funcionalidades principales

### Clientes
- 	Crear, listar, editar y eliminar clientes.
- 	Validaciones visuales en formularios.

### Presupuestos
- 	Crear, listar, editar y eliminar presupuestos.
- 	Cálculo automático de totales.

### Dashboard
- 	Vista inicial con métricas simples.

## 🛠️ Tecnologías
- 	React
- 	TypeScript
- 	Vite
- 	Tailwind CSS
- 	React Router
- 	IndexedDB (librería idb)

## 📂 Estructura del Proyecto
```
frontend-presupuestos/
├── public/
│── src/
│   ├── assets/
│   ├── components/       # Componentes reutilizables
│   ├── pages/            # Vistas principales (Clientes, Presupuestos, Dashboard)
│   ├── services/         # Persistencia local con IndexedDB
│   ├── App.tsx           # Componente raíz
│   └── main.tsx          # Punto de entrada
│   ├── index.css         # Estilos Globales
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
└── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
```

## 📌 Notas
- 	Este frontend ahora funciona sin backend, gracias a la persistencia local en IndexedDB.
-   Modo oscuro completo y consistente en toda la interfaz.
- 	Puede desplegarse fácilmente en Vercel, Netlify o GitHub Pages.

## 📄 Licencia
Este proyecto está bajo la licencia MIT.
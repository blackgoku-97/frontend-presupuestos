# Frontend - Gestor de Presupuestos

Este proyecto es un frontend desarrollado en React + TypeScript + Vite que se conecta al backend de presupuestos. Permite gestionar clientes y presupuestos con una interfaz moderna y profesional.

---

🚀 Características
- 	Interfaz limpia y responsiva con Tailwind CSS.
- 	CRUD completo de Clientes y Presupuestos conectado al backend.
- 	Validaciones visuales en formularios.
- 	Navegación fluida con React Router.
- 	Componentes reutilizables y tipados estrictos con TypeScript.
- 	Dashboard inicial con métricas simples.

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
- 	Axios

## 📂 Estructura del Proyecto
```
frontend-presupuestos/
├── public/
│── src/
│   ├── assets/
│   ├── components/       # Componentes reutilizables
│   ├── pages/            # Vistas principales (Clientes, Presupuestos, Dashboard)
│   ├── services/         # Conexión con backend (Axios)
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
- 	Este frontend está pensado para integrarse con el backend en Node.js/Express.

## 📄 Licencia
Este proyecto está bajo la licencia MIT.
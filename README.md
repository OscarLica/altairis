# 🚀 Altairis Backoffice

Sistema backoffice compuesto por:

- 🧠 Backend API en **.NET 8** con arquitectura limpia básica
- 🌐 Frontend en **Next.js**
- 🐳 Contenerización completa con **Docker**
- 🗄️ Base de datos **PostgreSQL**

---

## 📁 Estructura del proyecto

```
altairis-backoffice/
│
├── backend/              # API .NET 8 (Clean Architecture básica)
│   ├── Dockerfile
│   └── ...
│
├── frontend/             # Aplicación Next.js
│   ├── Dockerfile
│   └── ...
│
├── docker-compose.yml    # Orquestación de servicios
└── README.md
```

---

## 🧱 Tecnologías utilizadas

### Backend

- .NET 8
- Arquitectura limpia (básica)
- API REST
- Sin autenticación (por ahora)

### Frontend

- Next.js

### Infraestructura

- Docker
- Docker Compose
- PostgreSQL

---

## ⚙️ Requisitos

- Docker
- Docker Compose

---

## 🚀 Cómo levantar el proyecto

Desde la raíz del proyecto ejecutar:

```bash
docker-compose up --build
```

---

## 🌐 Servicios disponibles

| Servicio   | URL                   |
| ---------- | --------------------- |
| Frontend   | http://localhost:3000 |
| Backend    | http://localhost:5000 |
| PostgreSQL | localhost:5432        |

---

## 🐳 Servicios definidos

### 📦 Backend (.NET 8)

- API REST
- Ejecutándose en el puerto `5000`
- Contenerizado con Docker

### 🌐 Frontend (Next.js)

- Aplicación web
- Ejecutándose en el puerto `3000`
- Consume la API del backend

### 🗄️ Base de datos (PostgreSQL)

- Puerto: `5432`
- Configurada en `docker-compose.yml`
- Persistencia mediante volumen Docker

---

## 🔧 Variables de entorno

Se recomienda crear un archivo `.env` basado en:

```
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=altairis
```

---

## 🧪 Desarrollo

Para reconstruir los contenedores:

```bash
docker-compose up --build
```

Para detenerlos:

```bash
docker-compose down
```

---

## 📌 Notas

- El proyecto utiliza una arquitectura limpia básica en el backend.
- Actualmente no cuenta con autenticación.
- Ideal como base para sistemas administrativos o internos.

---

## 📈 Próximas mejoras

- 🔐 Implementación de autenticación (JWT)
- 📊 Logs y monitoreo
- ⚙️ Variables de entorno centralizadas
- 🚀 Deploy en la nube

---

## 👨‍💻 Autor

Desarrollado como parte del sistema **Altairis Backoffice** - Oscar Jimenez - NET DEVELOPER.

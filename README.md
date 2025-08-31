# Películas API

Este proyecto es una API REST para la gestión de películas, incluyendo diversas entidades relacionadas, como géneros, directores, productores, tipos y medios. Proporciona una forma estructurada de realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) en estas entidades.

## Características

- Administrar Generos
- Administrar Directores
- Administrar Productoras
- Administrar Tipos
- Administrar Media

## Tecnologías utilizadas

- Node.js
- Express.js
- Mongoose

## Estructura del proyecto

```
pelicula-api
├── src
│   ├── app.js                # Punto de entrada de la aplicación
│   ├── controllers           # Contiene controladores para gestionar solicitudes.
│   ├── models                # Contiene modelos de datos para la aplicación.
│   ├── routes                # Contiene definiciones de rutas para la API
│   └── utils                 # Contiene funciones de utilidad (por ejemplo, conexión a base de datos)
├── package.json              # Configuración del paquete NPM
└── README.md                 # Documentación del proyecto
```

## Instalación

1. Clonar el repositorio:
   ```
   git clone <repository-url>
   ```
2. Navegar al directorio del proyecto:
   ```
   cd pelicula-api
   ```
3. Instalar las dependencias:
   ```
   npm install
   ```

## Uso

1. Iniciar el servidor:
   ```
   node src/app.js
   ```
2. La API se ejecutará en `http://localhost:3000` (o cualquier otro puerto especificado en `app.js`).

## API Endpoints

- **Generos**
  - `POST /generos` - Crea un nuevo género
  - `GET /generos/:id` - Obtener un género por ID
  - `PUT /generos/:id` - Actualizar un género por ID
  - `DELETE /generos/:id` - Eliminar un género por ID

- **Directores**
  - `POST /directores` - Crea un nuevo director
  - `GET /directores/:id` - Obtener un director por ID
  - `PUT /directores/:id` - Actualizar un director por ID
  - `DELETE /directores/:id` - Eliminar un director por ID

- **Productoras**
  - `POST /productoras` - Crea una nueva productora
  - `GET /productoras/:id` - Obtener una productora por ID
  - `PUT /productoras/:id` - Actualizar una productora por ID
  - `DELETE /productoras/:id` - Eliminar una productora por ID

- **Tipos**
  - `POST /tipos` - Crea un nuevo tipo
  - `GET /tipos/:id` - Obtener un tipo por ID
  - `PUT /tipos/:id` - Actualizar un tipo por ID
  - `DELETE /tipos/:id` - Eliminar un tipo por ID

- **Media**
  - `POST /media` - Crea un nuevo media
  - `GET /media/:id` - Obtener un media por ID
  - `PUT /media/:id` - Actualizar un media por ID
  - `DELETE /media/:id` - Eliminar un media por ID

## Contribuyendo

¡Agradecemos sus contribuciones! Abra un problema o envíe una solicitud de incorporación de cambios para cualquier mejora o corrección de errores.

## Licencia

Este proyecto está licenciado bajo la licencia MIT.
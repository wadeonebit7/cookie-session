## Instalación


1. Clona el repositorio e instala las dependencias:

```bash
git clone https://github.com/wadeonebit7/cookie-session.git
cd cookie-session
npm install
```

2. Crea la base de datos en MySQL:

```sql
CREATE DATABASE IF NOT EXISTS plataforma;
USE plataforma;

CREATE TABLE IF NOT EXISTS mensajes (
    id                  int             NOT NULL        AUTO_INCREMENT,
    username            varchar(100)    NOT NULL,
    correo              varchar(150)    NOT NULL,
    titulo              varchar(255)    DEFAULT NULL,
    contenido           text            NOT NULL,
    fecha_creacion      timestamp       NULL            DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `solicitudes` (
    id                  int             NOT NULL    AUTO_INCREMENT,
    nombre              varchar(100)    NOT NULL,
    correo              varchar(150)    NOT NULL,
    titulo              varchar(200)    NOT NULL,
    descripcion         text            NOT NULL,
    fecha_creacion      timestamp       NULL        DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `usuarios` (
    id                      int             NOT NULL AUTO_INCREMENT,
    username                varchar(100)    DEFAULT NULL,
    password                varchar(255)    DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `username` (`username`)
);
```

3. Configura la conexión en `db.js` si tu MySQL usa usuario o contraseña distintos:

```javascript
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",      // tu usuario
    password: "",      // tu contraseña
    database: "plataforma"
});
```

4. Inicia el servidor:

```bash
node app.js
```

5. Abre el navegador en `http://localhost:3000`







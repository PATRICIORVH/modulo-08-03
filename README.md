# Ejercicio Práctico - Subida de imágenes con Express + Multer

En este trabajo hice una aplicación con **Node.js** y **Express** para practicar la subida de imágenes usando **Multer**.

Lo principal fue poder subir imágenes desde un formulario, validando que fueran archivos permitidos y que no superaran el tamaño máximo.

Además, como en la referencia también salía una parte visual, hice un frontend simple con **Bootstrap**, donde se puede seleccionar una imagen, ver mensajes de éxito o error, y también ver una galería con las imágenes subidas.



## Paso 1: crear estructura del proyecto

Primero preparé la carpeta del proyecto en **Node.js** e instalé las dependencias necesarias para trabajar.

También creé la estructura base del trabajo:

- carpeta `public`
- carpeta `uploads`
- archivo `server.js`
- archivo `README.md`

![Estructura del proyecto](img/01.estructura-proyecto.png)



## Paso 2: configurar servidor y levantar la aplicación

Después configuré el servidor con **Express** en el archivo `server.js`.

Instalé **nodemon** para ejecutar el proyecto más fácil en modo desarrollo.

Al ejecutar el proyecto, el servidor quedó funcionando en:

`http://localhost:3000`

![Servidor corriendo](img/02.servidor-corriendo.png)



## Paso 3: crear portada de subida de imágenes

Luego hice una página principal en `index.html` usando **Bootstrap**.

En esta portada aparece:

- el formulario para seleccionar imagen
- el espacio de vista previa
- la galería simple de imágenes subidas

![Portada subida de imágenes](img/03.portada-subida-imagenes.png)



## Paso 4: subir una imagen correctamente

Después probé subir una imagen válida desde el formulario.

La aplicación mostró un mensaje de éxito y la imagen quedó visible en la galería.

![Imagen subida correctamente](img/04.imagen-subida-correctamente.png)



## Paso 5: verificar imagen guardada en uploads

Luego revisé la carpeta `uploads` en VS Code para comprobar que la imagen sí se hubiera guardado en el servidor.

Ahí se pudo ver el archivo con un nombre único generado automáticamente.

![Imagen guardada en uploads](img/05.imagen-guardada-en-uploads.png)



## Paso 6: manejar error por tipo de archivo no permitido

También probé subir un archivo que no fuera imagen, para validar el tipo de archivo.

En ese caso la aplicación mostró un mensaje de error indicando que el archivo no estaba permitido.

![Error tipo de archivo](img/06.error-tipo-archivo.png)



## Paso 7: manejar error por tamaño de archivo

Después probé subir una imagen que superara el tamaño máximo permitido de **5 MB**.

En ese caso la aplicación mostró un mensaje de error por el límite de tamaño.

![Error tamaño de archivo](img/07.error-tamano-archivo.png)



## Paso 8: probar imagen servida desde uploads

Por último también probé abrir directamente una imagen subida usando su ruta desde el navegador.

Con eso pude comprobar que el servidor estaba sirviendo correctamente los archivos guardados en la carpeta `uploads`.

![Imagen servida desde uploads](img/08.imagen-servida-desde-uploads.png)



## Archivos

- `server.js`: contiene el servidor, la configuración de Multer y las rutas principales.
- `public/index.html`: página principal con el formulario, vista previa y galería.
- `uploads/`: carpeta donde se guardan las imágenes subidas.
- `img/`: carpeta con las capturas de evidencia.
- `.gitignore`: archivo para ignorar `node_modules`.



## Autor

Patricio Valenzuela



## Repositorio GitHub

https://github.com/PATRICIORVH/modulo-08-03
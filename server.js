const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');

const app = express();
const PORT = 3000;

// asegurar carpeta uploads
const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// almacenamiento con nombre único
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}${ext}`);
  }
});

// filtro de tipos permitidos
const fileFilter = (_req, file, cb) => {
  const permitido = /image\/(jpeg|png|gif)/.test(file.mimetype);

  if (permitido) {
    cb(null, true);
  } else {
    cb(new Error('Tipo de archivo no permitido. Solo jpg, jpeg, png, gif.'));
  }
};

// configuración de subida
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter
});

// servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(UPLOAD_DIR));

app.get('/imagenes', (req, res) => {
  fs.readdir(UPLOAD_DIR, (error, archivos) => {
    if (error) {
      return res.status(500).json({
        ok: false,
        mensaje: 'No se pudieron leer las imágenes'
      });
    }

    const imagenes = archivos.map(nombre => ({
      nombre,
      ruta: `/uploads/${nombre}`
    }));

    res.status(200).json({
      ok: true,
      data: imagenes
    });
  });
});

// ruta de inicio
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/upload', upload.single('foto'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      ok: false,
      mensaje: 'No se recibió una imagen válida'
    });
  }

  res.status(201).json({
    ok: true,
    mensaje: 'Imagen subida correctamente',
    archivo: req.file.filename,
    ruta: `/uploads/${req.file.filename}`
  });
});

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      ok: false,
      mensaje: err.message
    });
  }

  if (err) {
    return res.status(415).json({
      ok: false,
      mensaje: err.message
    });
  }

  res.status(500).json({
    ok: false,
    mensaje: 'Error interno del servidor'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
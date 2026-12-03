const fs = require('fs');
const path = require('path');
const multer = require('multer');

const galleryUploadDir = path.join(__dirname, '..', 'uploads', 'gallery');
const eventUploadDir = path.join(__dirname, '..', 'uploads', 'events');

fs.mkdirSync(galleryUploadDir, { recursive: true });
fs.mkdirSync(eventUploadDir, { recursive: true });

function createStorage(targetDir) {
  return multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, targetDir);
    },
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const base = path
        .basename(file.originalname, ext)
        .replace(/[^a-zA-Z0-9_-]/g, '-')
        .slice(0, 48);
      cb(null, `${Date.now()}-${base || 'media'}${ext}`);
    },
  });
}

const GALLERY_MIME_REGEX = /^(image\/(jpeg|jpg|png|webp|gif)|video\/(mp4|webm|quicktime|x-msvideo|x-matroska|ogg))$/i;
const IMAGE_MIME_REGEX = /^image\/(jpeg|jpg|png|webp|gif)$/i;

const uploadGalleryMedia = multer({
  storage: createStorage(galleryUploadDir),
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB max for photos/videos
  fileFilter: (_req, file, cb) => {
    if (GALLERY_MIME_REGEX.test(file.mimetype)) {
      return cb(null, true);
    }
    return cb(new Error('Only image (JPG, PNG, WEBP, GIF) and video (MP4, WEBM, MOV, AVI) files are allowed.'));
  },
});

const uploadEventMedia = multer({
  storage: createStorage(eventUploadDir),
  limits: { fileSize: 15 * 1024 * 1024 }, // 15MB max for event poster photos
  fileFilter: (_req, file, cb) => {
    if (IMAGE_MIME_REGEX.test(file.mimetype)) {
      return cb(null, true);
    }
    return cb(new Error('Only image files (JPG, PNG, WEBP, GIF) are allowed for event posters.'));
  },
});

function removeUploadedFile(folderName, filename) {
  if (!filename) return;
  const safeName = path.basename(filename);
  const fullPath = path.join(__dirname, '..', 'uploads', folderName, safeName);
  fs.promises.unlink(fullPath).catch(() => {
    // Ignore missing file errors during cleanup
  });
}

module.exports = {
  uploadGalleryMedia,
  uploadEventMedia,
  removeUploadedFile,
};

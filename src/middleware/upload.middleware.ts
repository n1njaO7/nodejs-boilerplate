import multer from 'multer';
import AppError from '@utils/app-error.js';

// Configure file storage.
const storage = multer.memoryStorage();

// Validate uploaded file type.
const fileFilter: multer.Options['fileFilter'] = (_req, file, callback) => {
  const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];

  if (!allowedMimeTypes.includes(file.mimetype)) {
    return callback(
      new AppError(400, 'Only JPEG, PNG, and WebP images are allowed'),
    );
  }

  callback(null, true);
};

// Configure Multer upload middleware.
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
});

export default upload;

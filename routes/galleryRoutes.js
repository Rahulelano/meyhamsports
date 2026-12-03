const express = require('express');
const mongoose = require('mongoose');
const GalleryItem = require('../models/GalleryItem');
const { requireAdmin } = require('../middleware/authMiddleware');
const { uploadGalleryMedia, removeUploadedFile } = require('../middleware/uploadMiddleware');

const router = express.Router();

/**
 * GET /api/gallery
 * Public endpoint returning all gallery photos & videos.
 */
router.get('/', async (_req, res) => {
  try {
    const items = await GalleryItem.find().sort({ createdAt: -1 });
    return res.json(items);
  } catch (err) {
    console.error('Error fetching gallery items:', err);
    return res.status(500).json({ message: 'Failed to load gallery items.' });
  }
});

/**
 * POST /api/gallery
 * Admin only: upload a new photo or video from the local file manager.
 */
router.post('/', requireAdmin, uploadGalleryMedia.single('media'), async (req, res) => {
  try {
    const heading = typeof req.body.heading === 'string' ? req.body.heading.trim() : '';

    if (!req.file) {
      return res.status(400).json({ message: 'Please choose a photo or video file to upload.' });
    }

    if (!heading) {
      removeUploadedFile('gallery', req.file.filename);
      return res.status(400).json({ message: 'Gallery heading/title is required.' });
    }

    const mediaType = req.file.mimetype.startsWith('video/') ? 'video' : 'image';
    const mediaUrl = `/uploads/gallery/${req.file.filename}`;

    const created = await GalleryItem.create({
      heading,
      mediaType,
      mediaUrl,
      filename: req.file.filename,
      alt: `${heading} - Meyham Sports Academy`,
    });

    return res.status(201).json(created);
  } catch (err) {
    if (req.file) {
      removeUploadedFile('gallery', req.file.filename);
    }
    console.error('Error creating gallery item:', err);
    return res.status(500).json({ message: 'Failed to save gallery media.' });
  }
});

/**
 * PUT /api/gallery/:id
 * Admin only: edit heading and optionally replace uploaded photo/video.
 */
router.put('/:id', requireAdmin, uploadGalleryMedia.single('media'), async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      if (req.file) removeUploadedFile('gallery', req.file.filename);
      return res.status(400).json({ message: 'Invalid gallery item ID.' });
    }

    const existing = await GalleryItem.findById(id);
    if (!existing) {
      if (req.file) removeUploadedFile('gallery', req.file.filename);
      return res.status(404).json({ message: 'Gallery item not found.' });
    }

    const heading = typeof req.body.heading === 'string' ? req.body.heading.trim() : '';
    if (!heading) {
      if (req.file) removeUploadedFile('gallery', req.file.filename);
      return res.status(400).json({ message: 'Gallery heading/title is required.' });
    }

    existing.heading = heading;
    existing.alt = `${heading} - Meyham Sports Academy`;

    if (req.file) {
      removeUploadedFile('gallery', existing.filename);
      existing.mediaType = req.file.mimetype.startsWith('video/') ? 'video' : 'image';
      existing.mediaUrl = `/uploads/gallery/${req.file.filename}`;
      existing.filename = req.file.filename;
    }

    const updated = await existing.save();
    return res.json(updated);
  } catch (err) {
    if (req.file) {
      removeUploadedFile('gallery', req.file.filename);
    }
    console.error('Error updating gallery item:', err);
    return res.status(500).json({ message: 'Failed to update gallery item.' });
  }
});

/**
 * DELETE /api/gallery/:id
 * Admin only: delete a gallery item and remove its uploaded file if present.
 */
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid gallery item ID.' });
    }

    const deleted = await GalleryItem.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Gallery item not found.' });
    }

    removeUploadedFile('gallery', deleted.filename);
    return res.json({ message: 'Gallery item deleted successfully.', id });
  } catch (err) {
    console.error('Error deleting gallery item:', err);
    return res.status(500).json({ message: 'Failed to delete gallery item.' });
  }
});

module.exports = router;

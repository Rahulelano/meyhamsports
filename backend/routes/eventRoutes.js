const express = require('express');
const mongoose = require('mongoose');
const EventItem = require('../models/EventItem');
const { requireAdmin } = require('../middleware/authMiddleware');
const { uploadEventMedia, removeUploadedFile } = require('../middleware/uploadMiddleware');

const router = express.Router();

/**
 * GET /api/events
 * Public endpoint returning all academy events sorted newest first.
 */
router.get('/', async (_req, res) => {
  try {
    const events = await EventItem.find().sort({ createdAt: -1 });
    return res.json(events);
  } catch (err) {
    console.error('Error fetching events:', err);
    return res.status(500).json({ message: 'Failed to load events.' });
  }
});

/**
 * POST /api/events
 * Admin only: create a new event with a poster image uploaded from file manager.
 */
router.post('/', requireAdmin, uploadEventMedia.single('image'), async (req, res) => {
  try {
    const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
    const category = typeof req.body.category === 'string' ? req.body.category.trim() : 'Multi-Sport';
    const eventDate = typeof req.body.eventDate === 'string' ? req.body.eventDate.trim() : '';
    const eventTime = typeof req.body.eventTime === 'string' ? req.body.eventTime.trim() : '';
    const location = typeof req.body.location === 'string' ? req.body.location.trim() : '';
    const description = typeof req.body.description === 'string' ? req.body.description.trim() : '';
    const status = typeof req.body.status === 'string' ? req.body.status.trim() : 'Upcoming';

    if (!req.file) {
      return res.status(400).json({ message: 'Please upload an event poster image from your file manager.' });
    }

    if (!title || !eventDate || !location || !description) {
      removeUploadedFile('events', req.file.filename);
      return res.status(400).json({
        message: 'Title, event date, location, and description are required.',
      });
    }

    const created = await EventItem.create({
      title,
      category: category || 'Multi-Sport',
      eventDate,
      eventTime,
      location,
      description,
      status: ['Upcoming', 'Open for Registration', 'Completed'].includes(status) ? status : 'Upcoming',
      imageUrl: `/uploads/events/${req.file.filename}`,
      filename: req.file.filename,
    });

    return res.status(201).json(created);
  } catch (err) {
    if (req.file) {
      removeUploadedFile('events', req.file.filename);
    }
    console.error('Error creating event:', err);
    return res.status(500).json({ message: 'Failed to create event.' });
  }
});

/**
 * PUT /api/events/:id
 * Admin only: update event details and optionally replace the event poster image.
 */
router.put('/:id', requireAdmin, uploadEventMedia.single('image'), async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      if (req.file) removeUploadedFile('events', req.file.filename);
      return res.status(400).json({ message: 'Invalid event ID.' });
    }

    const existing = await EventItem.findById(id);
    if (!existing) {
      if (req.file) removeUploadedFile('events', req.file.filename);
      return res.status(404).json({ message: 'Event not found.' });
    }

    const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
    const category = typeof req.body.category === 'string' ? req.body.category.trim() : existing.category;
    const eventDate = typeof req.body.eventDate === 'string' ? req.body.eventDate.trim() : '';
    const eventTime = typeof req.body.eventTime === 'string' ? req.body.eventTime.trim() : '';
    const location = typeof req.body.location === 'string' ? req.body.location.trim() : '';
    const description = typeof req.body.description === 'string' ? req.body.description.trim() : '';
    const status = typeof req.body.status === 'string' ? req.body.status.trim() : existing.status;

    if (!title || !eventDate || !location || !description) {
      if (req.file) removeUploadedFile('events', req.file.filename);
      return res.status(400).json({
        message: 'Title, event date, location, and description are required.',
      });
    }

    existing.title = title;
    existing.category = category || 'Multi-Sport';
    existing.eventDate = eventDate;
    existing.eventTime = eventTime;
    existing.location = location;
    existing.description = description;
    existing.status = ['Upcoming', 'Open for Registration', 'Completed'].includes(status)
      ? status
      : existing.status;

    if (req.file) {
      removeUploadedFile('events', existing.filename);
      existing.imageUrl = `/uploads/events/${req.file.filename}`;
      existing.filename = req.file.filename;
    }

    const updated = await existing.save();
    return res.json(updated);
  } catch (err) {
    if (req.file) {
      removeUploadedFile('events', req.file.filename);
    }
    console.error('Error updating event:', err);
    return res.status(500).json({ message: 'Failed to update event.' });
  }
});

/**
 * DELETE /api/events/:id
 * Admin only: delete an event and its uploaded poster image.
 */
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid event ID.' });
    }

    const deleted = await EventItem.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Event not found.' });
    }

    removeUploadedFile('events', deleted.filename);
    return res.json({ message: 'Event deleted successfully.', id });
  } catch (err) {
    console.error('Error deleting event:', err);
    return res.status(500).json({ message: 'Failed to delete event.' });
  }
});

module.exports = router;

import { validationResult } from 'express-validator';
import Event from '../models/Event.js';

// @desc    Get all events
// @route   GET /api/events
// @access  Public
export const getEvents = async (req, res, next) => {
  try {
    const { 
      status, // upcoming, past, ongoing
      category,
      featured,
      page = 1, 
      limit = 20,
      active = 'true'
    } = req.query;
    
    const query = {};
    const now = new Date();
    
    // Filter by status
    if (status === 'upcoming') {
      query.date = { $gt: now };
    } else if (status === 'past') {
      query.$or = [
        { date: { $lt: now }, endDate: null },
        { endDate: { $lt: now } }
      ];
    } else if (status === 'ongoing') {
      query.date = { $lte: now };
      query.endDate = { $gte: now };
    }
    
    if (category) {
      query.category = category;
    }
    
    if (featured === 'true') {
      query.isFeatured = true;
    }

    if (active === 'true') {
      query.isActive = true;
    }

    const total = await Event.countDocuments(query);
    const events = await Event.find(query)
      .populate('createdBy', 'name')
      .sort({ date: status === 'past' ? -1 : 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    // Separate upcoming and past for convenience
    const upcoming = events.filter(e => e.status === 'upcoming' || e.status === 'ongoing');
    const past = events.filter(e => e.status === 'past');

    res.json({
      success: true,
      data: events,
      upcoming,
      past,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
export const getEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('createdBy', 'name');

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.json({
      success: true,
      data: event
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create event
// @route   POST /api/events
// @access  Private/Admin,Member
export const createEvent = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg,
        errors: errors.array()
      });
    }

    req.body.createdBy = req.user._id;
    const event = await Event.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: event
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private/Admin,Member
export const updateEvent = async (req, res, next) => {
  try {
    let event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Members can only edit their own events, admins can edit all
    if (req.user.role !== 'admin' && 
        event.createdBy && 
        event.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this event'
      });
    }

    event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Event updated successfully',
      data: event
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private/Admin
export const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    await Event.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Event deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle event featured status
// @route   PUT /api/events/:id/featured
// @access  Private/Admin
export const toggleFeatured = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    event.isFeatured = !event.isFeatured;
    await event.save();

    res.json({
      success: true,
      message: `Event ${event.isFeatured ? 'marked as featured' : 'unmarked as featured'}`,
      data: event
    });
  } catch (error) {
    next(error);
  }
};

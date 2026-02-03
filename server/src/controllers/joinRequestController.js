import { validationResult } from 'express-validator';
import JoinRequest from '../models/JoinRequest.js';

// @desc    Submit join request
// @route   POST /api/join
// @access  Public
export const submitJoinRequest = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg,
        errors: errors.array()
      });
    }

    // Check for existing pending request with same email
    const existingRequest = await JoinRequest.findOne({
      email: req.body.email,
      status: 'pending'
    });

    if (existingRequest) {
      return res.status(400).json({
        success: false,
        message: 'You already have a pending application. Please wait for our response.'
      });
    }

    const joinRequest = await JoinRequest.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Your application has been submitted successfully! We will review it and get back to you.',
      data: {
        _id: joinRequest._id
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all join requests (admin only)
// @route   GET /api/join
// @access  Private/Admin
export const getJoinRequests = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    
    const query = {};
    
    if (status) {
      query.status = status;
    }

    const total = await JoinRequest.countDocuments(query);
    const joinRequests = await JoinRequest.find(query)
      .populate('reviewedBy', 'name')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    // Count by status
    const counts = {
      total: await JoinRequest.countDocuments(),
      pending: await JoinRequest.countDocuments({ status: 'pending' }),
      approved: await JoinRequest.countDocuments({ status: 'approved' }),
      rejected: await JoinRequest.countDocuments({ status: 'rejected' }),
      interviewed: await JoinRequest.countDocuments({ status: 'interviewed' })
    };

    res.json({
      success: true,
      data: joinRequests,
      counts,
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

// @desc    Get single join request
// @route   GET /api/join/:id
// @access  Private/Admin
export const getJoinRequest = async (req, res, next) => {
  try {
    const joinRequest = await JoinRequest.findById(req.params.id)
      .populate('reviewedBy', 'name');

    if (!joinRequest) {
      return res.status(404).json({
        success: false,
        message: 'Join request not found'
      });
    }

    res.json({
      success: true,
      data: joinRequest
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update join request status
// @route   PUT /api/join/:id/status
// @access  Private/Admin
export const updateJoinRequestStatus = async (req, res, next) => {
  try {
    const { status, adminNotes } = req.body;

    if (!['pending', 'approved', 'rejected', 'interviewed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const joinRequest = await JoinRequest.findById(req.params.id);

    if (!joinRequest) {
      return res.status(404).json({
        success: false,
        message: 'Join request not found'
      });
    }

    joinRequest.status = status;
    joinRequest.adminNotes = adminNotes || joinRequest.adminNotes;
    joinRequest.reviewedBy = req.user._id;
    joinRequest.reviewedAt = Date.now();
    await joinRequest.save();

    // Here you could add email notification logic

    res.json({
      success: true,
      message: `Application ${status} successfully`,
      data: joinRequest
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete join request
// @route   DELETE /api/join/:id
// @access  Private/Admin
export const deleteJoinRequest = async (req, res, next) => {
  try {
    const joinRequest = await JoinRequest.findById(req.params.id);

    if (!joinRequest) {
      return res.status(404).json({
        success: false,
        message: 'Join request not found'
      });
    }

    await JoinRequest.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Join request deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

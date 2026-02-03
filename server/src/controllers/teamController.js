import { validationResult } from 'express-validator';
import TeamMember from '../models/TeamMember.js';

// @desc    Get all team members
// @route   GET /api/team
// @access  Public
export const getTeamMembers = async (req, res, next) => {
  try {
    const { category, active = 'true' } = req.query;
    
    const query = {};
    
    if (category) {
      query.category = category;
    }
    
    // For public, only show active members
    if (active === 'true') {
      query.isActive = true;
    }

    const teamMembers = await TeamMember.find(query)
      .sort({ category: 1, order: 1, name: 1 });

    // Group by category
    const grouped = {
      faculty: teamMembers.filter(m => m.category === 'faculty'),
      core: teamMembers.filter(m => m.category === 'core'),
      member: teamMembers.filter(m => m.category === 'member')
    };

    res.json({
      success: true,
      data: teamMembers,
      grouped
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single team member
// @route   GET /api/team/:id
// @access  Public
export const getTeamMember = async (req, res, next) => {
  try {
    const teamMember = await TeamMember.findById(req.params.id);

    if (!teamMember) {
      return res.status(404).json({
        success: false,
        message: 'Team member not found'
      });
    }

    res.json({
      success: true,
      data: teamMember
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create team member
// @route   POST /api/team
// @access  Private/Admin
export const createTeamMember = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg,
        errors: errors.array()
      });
    }

    const teamMember = await TeamMember.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Team member added successfully',
      data: teamMember
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update team member
// @route   PUT /api/team/:id
// @access  Private/Admin
export const updateTeamMember = async (req, res, next) => {
  try {
    let teamMember = await TeamMember.findById(req.params.id);

    if (!teamMember) {
      return res.status(404).json({
        success: false,
        message: 'Team member not found'
      });
    }

    teamMember = await TeamMember.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Team member updated successfully',
      data: teamMember
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete team member
// @route   DELETE /api/team/:id
// @access  Private/Admin
export const deleteTeamMember = async (req, res, next) => {
  try {
    const teamMember = await TeamMember.findById(req.params.id);

    if (!teamMember) {
      return res.status(404).json({
        success: false,
        message: 'Team member not found'
      });
    }

    await TeamMember.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Team member deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Reorder team members
// @route   PUT /api/team/reorder
// @access  Private/Admin
export const reorderTeamMembers = async (req, res, next) => {
  try {
    const { members } = req.body; // Array of { id, order }

    if (!members || !Array.isArray(members)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide members array with id and order'
      });
    }

    const updatePromises = members.map(({ id, order }) =>
      TeamMember.findByIdAndUpdate(id, { order })
    );

    await Promise.all(updatePromises);

    res.json({
      success: true,
      message: 'Team members reordered successfully'
    });
  } catch (error) {
    next(error);
  }
};

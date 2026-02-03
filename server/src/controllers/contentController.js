import Content from '../models/Content.js';
import Stats from '../models/Stats.js';
import Event from '../models/Event.js';
import Project from '../models/Project.js';
import TeamMember from '../models/TeamMember.js';
import JoinRequest from '../models/JoinRequest.js';

// @desc    Get all content
// @route   GET /api/content
// @access  Private/Admin
export const getAllContent = async (req, res, next) => {
  try {
    const content = await Content.find().sort({ section: 1, createdAt: -1 });
    res.json({
      success: true,
      data: content
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single content by ID
// @route   GET /api/content/item/:id
// @access  Private/Admin
export const getContentById = async (req, res, next) => {
  try {
    const content = await Content.findById(req.params.id);
    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found'
      });
    }
    res.json({
      success: true,
      data: content
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new content
// @route   POST /api/content
// @access  Private/Admin
export const createContent = async (req, res, next) => {
  try {
    const { section, content, type = 'page', isActive = true } = req.body;

    if (!section || !content) {
      return res.status(400).json({
        success: false,
        message: 'Section and content are required'
      });
    }

    const newContent = await Content.create({
      section,
      content,
      type,
      isActive,
      updatedBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: 'Content created successfully',
      data: newContent
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update content by ID
// @route   PUT /api/content/:id
// @access  Private/Admin
export const updateContentById = async (req, res, next) => {
  try {
    const { section, content, type, isActive } = req.body;

    const existingContent = await Content.findById(req.params.id);
    if (!existingContent) {
      return res.status(404).json({
        success: false,
        message: 'Content not found'
      });
    }

    const updated = await Content.findByIdAndUpdate(
      req.params.id,
      {
        section: section || existingContent.section,
        content: content || existingContent.content,
        type: type || existingContent.type,
        isActive: isActive !== undefined ? isActive : existingContent.isActive,
        updatedBy: req.user._id
      },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Content updated successfully',
      data: updated
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get content for a page
// @route   GET /api/content/page/:page
// @access  Public
export const getPageContent = async (req, res, next) => {
  try {
    const { page } = req.params;
    const { section } = req.query;

    const query = { page, isActive: true };
    if (section) {
      query.section = section;
    }

    const content = await Content.find(query);

    // Transform to key-value object
    const contentMap = {};
    content.forEach(item => {
      if (!contentMap[item.section]) {
        contentMap[item.section] = {};
      }
      contentMap[item.section][item.key] = item.value;
    });

    res.json({
      success: true,
      data: contentMap,
      raw: content
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update or create content
// @route   PUT /api/content
// @access  Private/Admin
export const updateContent = async (req, res, next) => {
  try {
    const { page, section, key, value, type = 'text' } = req.body;

    if (!page || !section || !key || value === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Page, section, key, and value are required'
      });
    }

    const content = await Content.findOneAndUpdate(
      { page, section, key },
      { 
        value, 
        type,
        updatedBy: req.user._id,
        isActive: true
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Content updated successfully',
      data: content
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Bulk update content
// @route   PUT /api/content/bulk
// @access  Private/Admin
export const bulkUpdateContent = async (req, res, next) => {
  try {
    const { items } = req.body; // Array of { page, section, key, value, type }

    if (!items || !Array.isArray(items)) {
      return res.status(400).json({
        success: false,
        message: 'Items array is required'
      });
    }

    const updatePromises = items.map(item =>
      Content.findOneAndUpdate(
        { page: item.page, section: item.section, key: item.key },
        { 
          value: item.value, 
          type: item.type || 'text',
          updatedBy: req.user._id,
          isActive: true
        },
        { new: true, upsert: true }
      )
    );

    await Promise.all(updatePromises);

    res.json({
      success: true,
      message: 'Content updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete content
// @route   DELETE /api/content/:id
// @access  Private/Admin
export const deleteContent = async (req, res, next) => {
  try {
    const content = await Content.findById(req.params.id);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found'
      });
    }

    await Content.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Content deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all stats
// @route   GET /api/stats
// @access  Public
export const getStats = async (req, res, next) => {
  try {
    let stats = await Stats.find({ isActive: true }).sort({ order: 1 });

    // If no custom stats, calculate from database
    if (stats.length === 0) {
      const [membersCount, eventsCount, projectsCount] = await Promise.all([
        TeamMember.countDocuments({ isActive: true }),
        Event.countDocuments({ isActive: true }),
        Project.countDocuments({ isActive: true })
      ]);

      stats = [
        { key: 'members', value: membersCount, label: 'Team Members', icon: 'users' },
        { key: 'events', value: eventsCount, label: 'Events', icon: 'calendar' },
        { key: 'projects', value: projectsCount, label: 'Projects', icon: 'code' }
      ];
    }

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update stat
// @route   PUT /api/stats/:key
// @access  Private/Admin
export const updateStat = async (req, res, next) => {
  try {
    const { key } = req.params;
    const { value, label, icon, order } = req.body;

    const stat = await Stats.findOneAndUpdate(
      { key },
      { 
        value: value !== undefined ? value : 0,
        label: label || key,
        icon: icon || '',
        order: order || 0,
        isActive: true
      },
      { new: true, upsert: true }
    );

    res.json({
      success: true,
      message: 'Stat updated successfully',
      data: stat
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Refresh stats from database
// @route   POST /api/stats/refresh
// @access  Private/Admin
export const refreshStats = async (req, res, next) => {
  try {
    const [membersCount, eventsCount, projectsCount, applicantsCount] = await Promise.all([
      TeamMember.countDocuments({ isActive: true }),
      Event.countDocuments({ isActive: true }),
      Project.countDocuments({ isActive: true }),
      JoinRequest.countDocuments()
    ]);

    const statsData = [
      { key: 'members', value: membersCount, label: 'Team Members', icon: 'users', order: 1 },
      { key: 'events', value: eventsCount, label: 'Events', icon: 'calendar', order: 2 },
      { key: 'projects', value: projectsCount, label: 'Projects', icon: 'code', order: 3 },
      { key: 'applicants', value: applicantsCount, label: 'Applicants', icon: 'user-plus', order: 4 }
    ];

    const updatePromises = statsData.map(stat =>
      Stats.findOneAndUpdate(
        { key: stat.key },
        stat,
        { upsert: true, new: true }
      )
    );

    await Promise.all(updatePromises);

    const stats = await Stats.find({ isActive: true }).sort({ order: 1 });

    res.json({
      success: true,
      message: 'Stats refreshed from database',
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard summary (admin)
// @route   GET /api/content/dashboard
// @access  Private/Admin
export const getDashboardSummary = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalMembers,
      totalEvents,
      upcomingEvents,
      totalProjects,
      pendingJoinRequests,
      unreadContacts
    ] = await Promise.all([
      (await import('../models/User.js')).default.countDocuments(),
      TeamMember.countDocuments({ isActive: true }),
      Event.countDocuments({ isActive: true }),
      Event.countDocuments({ isActive: true, date: { $gt: new Date() } }),
      Project.countDocuments({ isActive: true }),
      JoinRequest.countDocuments({ status: 'pending' }),
      (await import('../models/Contact.js')).default.countDocuments({ status: 'unread' })
    ]);

    res.json({
      success: true,
      data: {
        users: totalUsers,
        teamMembers: totalMembers,
        events: {
          total: totalEvents,
          upcoming: upcomingEvents
        },
        projects: totalProjects,
        joinRequests: {
          pending: pendingJoinRequests
        },
        contacts: {
          unread: unreadContacts
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

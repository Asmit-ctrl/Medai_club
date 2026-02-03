import { body, param, query } from 'express-validator';

// Auth validators
export const registerValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 50 }).withMessage('Name cannot exceed 50 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

export const loginValidator = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email'),
  body('password')
    .notEmpty().withMessage('Password is required')
];

// Contact validators
export const contactValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email'),
  body('subject')
    .trim()
    .notEmpty().withMessage('Subject is required'),
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
];

// Join request validators
export const joinRequestValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email'),
  body('college')
    .trim()
    .notEmpty().withMessage('College name is required'),
  body('course')
    .trim()
    .notEmpty().withMessage('Course is required'),
  body('year')
    .trim()
    .notEmpty().withMessage('Year is required'),
  body('motivation')
    .trim()
    .notEmpty().withMessage('Please tell us why you want to join')
];

// Event validators
export const eventValidator = [
  body('title')
    .trim()
    .notEmpty().withMessage('Event title is required'),
  body('description')
    .trim()
    .notEmpty().withMessage('Event description is required'),
  body('date')
    .notEmpty().withMessage('Event date is required')
    .isISO8601().withMessage('Please provide a valid date')
];

// Project validators
export const projectValidator = [
  body('title')
    .trim()
    .notEmpty().withMessage('Project title is required'),
  body('description')
    .trim()
    .notEmpty().withMessage('Project description is required')
];

// Team member validators
export const teamMemberValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Team member name is required'),
  body('role')
    .trim()
    .notEmpty().withMessage('Role is required')
];

// MongoDB ID validator
export const mongoIdValidator = [
  param('id')
    .isMongoId().withMessage('Invalid ID format')
];

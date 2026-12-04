import { Request, Response } from 'express';
import Report, { IReport } from '../models/Report';
import { ReportType, ReportStatus } from '../types/enums';
import { logger } from '../utils/logger';
import { serializeReport } from '../utils/serializers';

// @desc    Get all reports
// @route   GET /api/reports
// @access  Private
export const getReports = async (req: Request, res: Response) => {
  try {
    const reports = await Report.find({}).populate('submittedBy', 'name');
    res.json(reports.map(serializeReport));
  } catch (error) {
    logger.error('Get reports error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get report by ID
// @route   GET /api/reports/:id
// @access  Private
export const getReportById = async (req: Request, res: Response) => {
  try {
    const report = await Report.findById(req.params.id).populate('submittedBy', 'name');
    if (report) {
      res.json(serializeReport(report));
    } else {
      res.status(404).json({ message: 'Report not found' });
    }
  } catch (error) {
    logger.error('Get report by ID error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Create a new report
// @route   POST /api/reports
// @access  Private
export const createReport = async (req: Request, res: Response) => {
  try {
    const { title, description, reportType, location, status, assignedTo, attachments } = req.body;

    if (!title || !description || !reportType || !location) {
      return res.status(400).json({ message: 'Title, description, report type, and location are required' });
    }

    if (!Object.values(ReportType).includes(reportType as ReportType)) {
      return res.status(400).json({
        message: `Invalid report type. Must be one of: ${Object.values(ReportType).join(', ')}`,
      });
    }

    const report = await Report.create({
      title,
      description,
      reportType,
      location,
      status: status || ReportStatus.SUBMITTED,
      submittedBy: req.user?._id,
      assignedTo,
      attachments,
    });

    if (report) {
      res.status(201).json(serializeReport(report));
    } else {
      res.status(400).json({ message: 'Invalid report data' });
    }
  } catch (error) {
    logger.error('Create report error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Update report
// @route   PUT /api/reports/:id
// @access  Private/Command Center/Admin
export const updateReport = async (req: Request, res: Response) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    const { title, description, reportType, location, status, assignedTo, attachments } = req.body;

    report.title = title || report.title;
    report.description = description || report.description;
    report.reportType = reportType || report.reportType;
    report.location = location || report.location;
    report.status = status || report.status;
    report.assignedTo = assignedTo !== undefined ? assignedTo : report.assignedTo;
    report.attachments = attachments !== undefined ? attachments : report.attachments;
    report.updatedBy = req.user?._id;

    const updatedReport = await report.save();
    res.json(serializeReport(updatedReport));
  } catch (error) {
    logger.error('Update report error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Delete report
// @route   DELETE /api/reports/:id
// @access  Private/Admin
export const deleteReport = async (req: Request, res: Response) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }
    await report.deleteOne();
    res.json({ message: 'Report removed' });
  } catch (error) {
    logger.error('Delete report error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get reports by type
// @route   GET /api/reports/type/:type
// @access  Private
export const getReportsByType = async (req: Request, res: Response) => {
  try {
    const reports = await Report.find({ reportType: req.params.type }).populate('submittedBy', 'name');
    res.json(reports.map(serializeReport));
  } catch (error) {
    logger.error('Get reports by type error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get reports by status
// @route   GET /api/reports/status/:status
// @access  Private
export const getReportsByStatus = async (req: Request, res: Response) => {
  try {
    const reports = await Report.find({ status: req.params.status }).populate('submittedBy', 'name');
    res.json(reports.map(serializeReport));
  } catch (error) {
    logger.error('Get reports by status error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Update report status
// @route   PUT /api/reports/:id/status
// @access  Private/Command Center/Admin
export const updateReportStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const report = await Report.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    if (!Object.values(ReportStatus).includes(status as ReportStatus)) {
      return res.status(400).json({
        message: `Invalid report status. Must be one of: ${Object.values(ReportStatus).join(', ')}`,
      });
    }

    report.status = status as ReportStatus;
    report.updatedBy = req.user?._id;
    const updatedReport = await report.save();
    res.json(serializeReport(updatedReport));
  } catch (error) {
    logger.error('Update report status error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

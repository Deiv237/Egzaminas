const tourService = require('../services/tour.service');

const getAllTours = async (req, res, next) => {
  try {
    const result = await tourService.getAllTours(req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const getTour = async (req, res, next) => {
  try {
    const result = await tourService.getTourById(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const createTour = async (req, res, next) => {
  try {
    const result = await tourService.createTour(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

const updateTour = async (req, res, next) => {
  try {
    const result = await tourService.updateTour(req.params.id, req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const deleteTour = async (req, res, next) => {
  try {
    await tourService.deleteTour(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllTours,
  getTour,
  createTour,
  updateTour,
  deleteTour,
};

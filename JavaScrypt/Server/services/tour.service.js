const { Op } = require('sequelize');
const { tour, category, difficulty } = require('../config/db').models;

const getAllTours = async (query) => {
  const {
    name,
    category_id,
    difficulty_id,
    min_price,
    max_price,
    min_duration,
    max_duration,
    page = 1,
    limit = 10,
  } = query;

  const where = {};

  if (name) {
    where.name = { [Op.iLike]: `%${name}%` };
  }
  if (category_id) {
    where.category_id = category_id;  
  }
  if (difficulty_id) {
    where.difficulty_id = difficulty_id;
  }
  if (min_price || max_price) {
    where.price = {};
    if (min_price) where.price[Op.gte] = min_price;
    if (max_price) where.price[Op.lte] = max_price;
  }
  if (min_duration || max_duration) {
    where.duration = {};
    if (min_duration) where.duration[Op.gte] = min_duration;
    if (max_duration) where.duration[Op.lte] = max_duration;
  }

  const offset = (page - 1) * limit;

  const { count, rows } = await tour.findAndCountAll({
    where,
    include: [
      { model: category },
      { model: difficulty },
    ],
    offset,
    limit: parseInt(limit),
  });

  return {
    total: count,
    page: parseInt(page),
    pages: Math.ceil(count / limit),
    tours: rows,
  };
};

const getTourById = async (id) => {
  const singleTour = await tour.findByPk(id, {
    include: [{ model: category }, { model: difficulty }],
  });
  if (!singleTour) throw new Error('Tour not found');
  return singleTour;
};

const createTour = async (data) => {
  return await tour.create(data);
};

const updateTour = async (id, data) => {
  const existing = await tour.findByPk(id);
  if (!existing) throw new Error('Tour not found');
  await existing.update(data);
  return existing;
};

const deleteTour = async (id) => {
  const deleted = await tour.destroy({ where: { id } });
  if (!deleted) throw new Error('Tour not found');
  return true;
};

module.exports = {
  getAllTours,
  getTourById,
  createTour,
  updateTour,
  deleteTour,
};

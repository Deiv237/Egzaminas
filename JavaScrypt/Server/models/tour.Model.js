const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  // --- Tour model ---
  sequelize.models.tour = sequelize.define('tour', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      allowNull: false,
      defaultValue: 'inactive',
    },
  });

  // --- Category model ---
  sequelize.models.category = sequelize.define('category', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  // --- Difficulty model ---
  sequelize.models.difficulty = sequelize.define('difficulty', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
};

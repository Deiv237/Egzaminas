  // --- User relations ---
function modelRelations(sequelize) {
  const { user, user_secret, tour, category, difficulty } = sequelize.models;

  user.hasOne(user_secret, {
    foreignKey: 'user_id',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    as: 'user_secret', // alias needed
  });

  user_secret.belongsTo(user, { foreignKey: 'user_id' });

// --- Tour relations ---
  category.hasMany(tour, {
    foreignKey: 'category_id',
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  });
  tour.belongsTo(category, {
    foreignKey: 'category_id',
  });

  difficulty.hasMany(tour, {
    foreignKey: 'difficulty_id',
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  });
  tour.belongsTo(difficulty, {
    foreignKey: 'difficulty_id',
  });
}

module.exports = { modelRelations };



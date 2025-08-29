require('dotenv').config();
const port = process.env.PORT || 3200;
const sequelize = require('./config/db');
const app = require('./app');

const startServer = async () => {
  try {
    // Connect to database
    await sequelize.authenticate();

    // Sync database
    await sequelize.sync({ alter: true });

    // Seed categories and difficulties
    const { category, difficulty, tour } = sequelize.models;

    await Promise.all([
      category.findOrCreate({ where: { id: 1 }, defaults: { name: "Adventure" } }),
      category.findOrCreate({ where: { id: 2 }, defaults: { name: "Culture" } }),
      difficulty.findOrCreate({ where: { id: 1 }, defaults: { name: "Easy" } }),
      difficulty.findOrCreate({ where: { id: 2 }, defaults: { name: "Medium" } }),
      difficulty.findOrCreate({ where: { id: 3 }, defaults: { name: "Hard" } }),
    ]);

    // Seed 2 default active tours
    await Promise.all([
      tour.findOrCreate({
        where: { name: "Jungle Adventure" },
        defaults: {
          description: "Explore the wild jungle with expert guides.",
          price: 299.99,
          duration: 3,
          status: "active",
        },
      }),
      tour.findOrCreate({
        where: { name: "City Cultural Walk" },
        defaults: {
          description: "Discover the city's rich culture and history.",
          price: 149.99,
          duration: 2,
          status: "active",
        },
      }),
    ]);

    // Start server
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Server failed to start:", error);
  }
};

startServer();

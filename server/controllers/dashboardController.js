const Collection = require('../models/Collection');
const News = require('../models/News');
const Contact = require('../models/Contact');

const getDashboardStats = async (req, res, next) => {
  try {
    const [collections, news, messages, unread] = await Promise.all([
      Collection.countDocuments(),
      News.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'new' }),
    ]);

    res.json({ collections, news, messages, unread });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats };

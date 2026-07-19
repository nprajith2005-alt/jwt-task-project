const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/userController');
const { validateProfileUpdate } = require('../middleware/validationMiddleware');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); 

router.route('/profile')
  .get(getProfile)
  .put(validateProfileUpdate, updateProfile);

module.exports = router;

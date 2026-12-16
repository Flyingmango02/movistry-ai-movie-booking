const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');

const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

router.get('/', authenticate, authorize("customer:view"), customerController.getCustomersPage);
router.get('/:id', authenticate, authorize("customer:view"), customerController.getCustomerDetailsPage);
router.post('/', authenticate, authorize("customer:view"), customerController.createCustomer);
router.delete('/:id', authenticate, authorize("customer:view"), customerController.deleteCustomer);
router.put('/:id', authenticate, authorize("customer:view"), customerController.editCustomer);

module.exports = router;
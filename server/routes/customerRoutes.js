const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');

router.get('/', customerController.getCustomersPage);
router.get('/:id', customerController.getCustomerDetailsPage);
router.post('/', customerController.createCustomer);
router.delete('/:id', customerController.deleteCustomer);
router.put('/:id', customerController.editCustomer);

module.exports = router;
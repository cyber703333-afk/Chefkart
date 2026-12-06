// const { getallInvestorContact, createInvestContact } = require('../controller/InvestorContact.Controller');

// const router = require('express').Router();

// router.post('/create', createInvestContact)
// router.get('/getinvestorContact', getallInvestorContact);


// module.exports = router;



const { getallInvestorContact, createInvestorContact } = require('../controller/InvestorContact.Controller');

const router = require('express').Router();

router.post('/create', createInvestorContact);
router.get('/getinvestorContact', getallInvestorContact);

module.exports = router;
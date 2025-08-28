let express = require('express');
const { enquiryInsert, enquiryList, enquiryDelete, enquiryUpdate, enquirySingleRow } = require('../../Controller/web/enquiryController');
let enquiryRoute = express.Router();

enquiryRoute.post('/insert', enquiryInsert);
enquiryRoute.get('/list', enquiryList);
enquiryRoute.delete('/delete/:id', enquiryDelete);
enquiryRoute.get('/single/:id', enquirySingleRow);
enquiryRoute.put('/update/:id', enquiryUpdate);

module.exports = enquiryRoute;

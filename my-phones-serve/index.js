const express = require('express');
const cors = require('cors');
const phones = require('./phones.json');

const app = express();
app.use(cors());

const port = 4000;

app.get('/phones', (req, res) => {
  res.send(phones);

});
app.get('/phones/:id',(req,res)=>{
    const id = req.params.id;
    const phone = phones.find(phone=>phone.id==id);
    res.send(phone);
})

app.listen(port, () => {
  console.log(`The port is connected at ${port}`);
});

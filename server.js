
const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post('/save',(req,res)=>{
  const file='responses.json';
  let data=[];
  if(fs.existsSync(file)) data=JSON.parse(fs.readFileSync(file));
  data.push({...req.body,timestamp:new Date()});
  fs.writeFileSync(file,JSON.stringify(data,null,2));
  res.sendStatus(200);
});

app.listen(3000,()=>console.log('Server running on http://localhost:3000'));

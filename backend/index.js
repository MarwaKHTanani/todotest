const app = require('./app.js')

app.listen(app.get('port'),()=>{
    console.log(`server run on http://localhost:${app.get('port')}`);
    
})
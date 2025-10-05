const express = require('express');
const app = express();
const path = require('path');
const userModel = require('./models/user')

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', function(req, res){
    res.render('index');
});

app.post('/create', async (req,res)=>{
  let createdUser =  await userModel.create({
        name: req.body.name,
        email: req.body.email,
        image: req.body.image
    })
    res.redirect('/read');
    // res.send(createdUser)
})

app.get('/read', async function(req,res){
    let allusers = await userModel.find()
    // console.log(allusers)
    res.render('read', {users: allusers});
});

app.get('/edit/:id', async (req, res)=>{
    let specuser = await userModel.findOne({_id : req.params.id})
    // console.log(specuser)
    res.render('edit', {specuser} );
})

app.post('/update/:id', async (req, res)=>{
    let updUser = await userModel.findOneAndUpdate({_id : req.params.id}, {
        name : req.body.name,
        email : req.body.email,
        image : req.body.image
    }, {new : true});

    res.redirect('/read')
})

app.get('/delete/:id', async (req, res)=>{
    let deleteduser = await userModel.findOneAndDelete({_id : req.params.id});
    res.redirect('/read');
})

app.listen(3000, ()=>{
    console.log('server cholche....');
});
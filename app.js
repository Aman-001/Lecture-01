const express = require('express');
const app = express();
const path = require('path');
const userModel = require("./models/user");

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
  res.render('index');
});

app.post('/create',async (req, res) => {
    let = {name, email , image} = req.body;

    let UserCreated = await userModel.create({
        name,
        email,
        image
    })
    res.redirect('/read'); // after creating a user, we redirect to the read page to see all users
})


app.get('/edit/:id', async (req, res) => {
   let user = await userModel.findOne({_id: req.params.id});
    res.render("edit", { user }); // we send the data from users to the edit.ejs file
});


app.post('/update/:id', async (req, res) => {
    let { name, email, image } = req.body;
    let user = await userModel.findOneAndUpdate({ _id: req.params.id }, { name,email,image }, { new: true });
    res.redirect("/read"); 
});


app.get('/delete/:id',async (req, res) => {
   let users = await userModel.findOneAndDelete({_id: req.params.id})
    res.redirect("/read"); // after deleting a user, we redirect to the read page to see all users
});

app.get('/read',async (req, res) => {
   let allUsers = await userModel.find()
  res.render('read' , { users: allUsers }); // we send the data from allUsers to the read.ejs file
});

app.listen(3000)
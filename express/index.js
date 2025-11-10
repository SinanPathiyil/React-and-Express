const express = require('express')
const app = express()
const authhelper = require('./dbhlper/authhelper')
const loginhelper = require('./dbhlper/loginhelper');
const authValidator = require("./validaotr/auth")
const taskhelper = require('./task/taskassign');
const {pool, checkConnection} = require('./db');
const cors = require('cors');


app.use(cors());
app.use(express.json());
// app.use(cors({ origin: 'http://localhost:3000', credentials: true }))


app.use(express.urlencoded({ extended: true })) // <-- Add this line

app.get('/', (req, res) => {
  res.json({message:'Hello World!'})
})

app.get('/sinan', (req, res) => {
  res.send('Hello sinan!!')
})

checkConnection()

app.post('/signup', async(req, res) => {
    console.log(req.body)

    const {name, password, confirmpass} = req.body;

    authResult = authValidator.authvalidator(
        name,
        password,
        confirmpass
    )
    
    if (authResult.success) {
        try {
            const result = await authhelper.signup(name, password, confirmpass);
            if (result.success) {
                res.send("Signup successful!");
            } else {
                res.send(result.message);
            }
        } catch (err) {
            console.log(err);
            
            res.status(500).send("Database error during signup.");
        }
    } else {
        res.send(authResult.message);
    }
    
}) 


app.post('/login', async (req, res) => {
    const { name, password } = req.body;
    try {
        const result = await loginhelper.login(name, password);
        if (result.success) {
            res.send(result.message);
        } else {
            res.status(401).send(result.message);
        }
    } catch (err) {
        res.status(500).send("Database error during login.");
    }
})



app.post('/add-task', async (req, res) => {
  const { username, title, description, due_date } = req.body;

  if (!username || !title) {
    return res.status(400).send("Username and title are required");
  }

  const result = await taskhelper.addTask(username, title, description, due_date);
  if (result.success) {
    res.send(result.data);
  } else {
    res.status(500).send(result.message);
  }
})

app.get('/tasks/:username', async (req, res) => {
  const { username } = req.params;
  const result = await taskhelper.getTasks(username);
  if (result.success) {
    res.send(result.data);
  } else {
    res.status(500).send(result.message);
  }
})


app.put('/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const { is_completed } = req.body;

  const result = await taskhelper.updateTaskStatus(id, is_completed);
  if (result.success) {
    res.send(result.data);
  } else {
    res.status(500).send(result.message);
  }
});




app.delete('/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const result = await taskhelper.deleteTask(id);
  if (result.success) {
    res.send(result.message);
  } else {
    res.status(500).send(result.message);
  }
});



const PORT = 4000
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})


const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to Class 2');
});

app.get('/about', (req, res) => {
  res.send('About Class 2');
});

app.get('/contact', (req, res) => {
  res.send('Contact Class 2');
});

const courses = [
    { id: 1, title: 'Introduction to Node.js' },
    { id: 2, title: 'Express.js Basics' },
    { id: 3, title: 'Building REST APIs' }
];

app.get('/courses', (req, res) => {
  res.send(courses);
});

app.get('/courses/:id', (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).send('Course not found');
  res.send(course);
});

//create a resource
app.post("/courses", (req, res)=>{
    const course = {
        id: req.body.id,
        title: req.body.title
    };
    courses.push(course);
    res.status(201).send(course);
});

//update a resource
app.put('/courses/:id', (req, res)=>{
    let course = courses.find(c => c.id === parseInt(req.params.id));
    if (!course) return res.status(404).send('Course not found');
    course.title = req.body.title;
    res.send(course);
});

app.listen(8001, () => {
  console.log('Server running at http://localhost:8001/');
});
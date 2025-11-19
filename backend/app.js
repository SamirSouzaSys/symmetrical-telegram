const express = require('express')
const app = express()
const port = 3001

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  
    let tasks = [
        {title: 'title 1', completed: false},
        {title: 'title 2', completed: true},
        {title: 'title 3', completed: false},
        {title: 'title 4', completed: true},
        {title: 'title 5', completed: false},
    ]

    app.get('/tasks', (req, res) => {
        res.send(tasks)
    })

    app.post('/tasks', (req, res) => {
        // if exists this tasks title
        // if(req...){
            // change the tasks array
            // tasks.()
        // } else {
            // return error code
            // res.send()
        // }
    })
  

})

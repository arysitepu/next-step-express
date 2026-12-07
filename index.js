const path = require('path');
const {v4: uuidv4} = require('uuid');
const express = require('express')
const methodOverride = require('method-override')
const app = express()
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(methodOverride('_method'))
app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

let comments = [
    {
        id : uuidv4(),
        username: 'Andy',
        text: 'ini adalah komentar'
    },
    {
        id : uuidv4(),
        username: 'Budi',
        text: 'Setuju banget sama pendapat di atas!'
    },
    {
        id : uuidv4(),
        username: 'Citra',
        text: 'Wah, informasinya sangat membantu. Terima kasih!'
    },
    {
        id : uuidv4(),
        username: 'Dimas',
        text: 'Izin share ya, kebetulan lagi butuh referensi ini.'
    },
    {
        id : uuidv4(),
        username: 'Eka',
        text: 'Mantap, ditunggu update selanjutnya!'
    }
];
app.get('/comments', (req, res) => {
    res.render(`comments/index`, {comments})
})
app.get('/order', (req, res)=>{
    res.send(`GET order response`)
})
app.get('/comments/create', (req, res)=>{
    res.render('comments/create')
})
app.patch('/comments/:id', (req, res)=>{
    const {id} = req.params
    const newComment = req.body.text
    const foundComment = comments.find(c=>c.id === id)
    foundComment.text = newComment
    res.redirect(`/comments`)
})
app.delete('/comments/:id', (req, res)=>{
    const {id} = req.params
    comments = comments.filter(c => c.id !== id)
    res.redirect('/comments')
})
app.post('/comments', (req, res)=>{
    const {username, text} = req.body;
    comments.push(({username, text, id: uuidv4()}))
    res.redirect('/comments')
})
app.get('/comments/:id', (req, res)=>{
    const {id} = req.params
    const comment = comments.find(c => c.id === id)
    res.render('comments/show', {comment})
})
app.get('/comments/:id/edit', (req, res)=>{
    const {id} = req.params
    const comment = comments.find(c => c.id === id)
    res.render('comments/edit', {comment})
})
app.post('/order', (req, res)=>{
    const {item, qty} = req.body;
    console.log(req.body);
    res.send(`Item: ${item} - Qty: ${qty}`)
})

app.listen(8080, ()=>{
    console.log(`Server is running on: http://localhost:8080`)
})
import express from 'express'

const app = express()

app.get('/message', (req, res) => {
  res.send('Hello World')
})

app.listen(3000, "127.0.0.1" /*local host*/, (error) => {
  try {
    console.log("server up and running");
    console.log(error);
  } catch (err) {
    console.log(err);
  }
});

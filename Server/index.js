require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const employee = require('./model/employee');
const employeeRoutes =require('./routes/employeeRoutes');
const authRouter=require('./routes/authRouter');
const authMiddleware=require('./middleware/auth');
const cors = require('cors');

const app = express();
app.use(cors({ origin: process.env.UI_URL }));


app.use(express.json());

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.use('/api/auth', authRouter);
app.use('/api/employees',authMiddleware, employeeRoutes);

//Global Error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({message: 'Internal Server Error'});

});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
};

startServer();
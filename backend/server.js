import express from 'express'
import products from './data/products.js';
import cors from 'cors'
import { dbConnection } from './config/db.js';
import ProductRouter from './routes/productRoutes.js'
import UserRouter from './routes/userRoutes.js'
import OrderRouter from './routes/orderRoutes.js'
import CartRouter from './routes/cartRoutes.js'
import { errorhandler, notFound } from './middleware/ErrorMiddleware.js';
import cookieParser from "cookie-parser";

const app = express();
app.use(cors({origin:"http://localhost:5173",credentials:true}))
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

dbConnection()
const port = 5000;

app.get('/', (req, res) => {
    res.send("Home page");
});
app.get('/users', (req, res) => {
    res.send("user page");
});



app.use('/api/products', ProductRouter );
app.use('/api/users', UserRouter );
app.use('/api/cart',  CartRouter);
app.use("/api/orders", OrderRouter)

app.use(notFound);
app.use(errorhandler);

app.listen(port, () => {
    console.log(`Serevr running on ${port}`)
}) 

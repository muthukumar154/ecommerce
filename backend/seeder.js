import products from "./data/products.js";
import Product from "./models/productModel.js";
import User from "./models/userModel.js";
import users from "./data/user.js"
import { dbConnection } from './config/db.js'

dbConnection()

const importData = async () => {
    try {
        await User.deleteMany();
        await Product.deleteMany();
        const createUser = await User.insertMany(users);
        const admin = createUser[0]._id

        const sampleProduct = products.map((product) => {
            return { ...product, user: admin }
        })

        await Product.insertMany(sampleProduct);
        console.log("sample product");
        process.exit();


    } catch (error) {
        console.log(error);
        process.exit(1);

    }z
}

const destroyData = async () => {
    try {
        await User.deleteMany();
        await Product.deleteMany();
    } catch (err) {
        console.log(err);
        process.exist(1);
    }
}

if(process.argv[2] ==="-d"){
    destroyData();
}else{
    importData();
}




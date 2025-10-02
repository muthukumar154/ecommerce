import bcrypt from 'bcrypt'
const users = [
    {
        name: "muthukumar",
        email: "muthukumarkcse8@gmail.com",
        password: bcrypt.hashSync("Admin1234", 10),
        isAdmin: true
    },
    {
        name: "debugdaemonk",
        email: "debugdaemonk@gmail.com",
        password: bcrypt.hashSync("Admin1234", 10),
        isAdmin: false
    }

]

export default users
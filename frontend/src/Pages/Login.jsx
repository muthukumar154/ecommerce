import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLogninMutation, useRegisterMutation } from '../slices/userApiSlice';
import { toast } from 'react-toastify';
import { setCredentials } from '../slices/authSlice';
const Login = () => {

  const [login, setLogin] = useState(true);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({ name: "", email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [lognin, { isLoading }] = useLogninMutation()
  const [register] = useRegisterMutation()
  const handleChange = (e) => {
    { login ? setLoginData({ ...loginData, [e.target.name]: e.target.value }) : setRegisterData({ ...registerData, [e.target.name]: e.target.value }) }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (login) {
      if (loginData.email === "" || loginData.password === "") {
        toast.warning("Please fill all the fields");
        return;
      }
    } else {
      if (registerData.name === "" || registerData.email === "" || registerData.password === "") {
        toast.warning("Please fill all the fields");
        return;
      }
    }

    try {
      if (login) {
        const res = await lognin(loginData).unwrap();
        dispatch(setCredentials({ ...res }));
        navigate('/')
      } else {        
        const registerUser = await register(registerData).unwrap();
        dispatch(setCredentials({ ...registerUser }));
        navigate('/')
      }
    } catch (err) {
      toast.error(err?.data?.message)
    }
  }
  return (
    <form className='min-h-lvh flex items-center justify-center' onSubmit={handleSubmit}>
      <div className='bg-white max-w-2xl mx-auto p-4 w-full'>
        <h1 className='text-3xl text-blue-500 text-center font-semibold mb-4'>{login ? "Lognin to Ecom" : "Register to Ecom"}</h1>
        {!login && (
          <input
            name="name"
            type="name"
            placeholder='name'
            value={registerData.name}
            className='w-full border-1 border-solid py-1.5 px-3 outline-gray-400 mb-3 rounded'
            onChange={handleChange}
          />
        )}
        <input
          name="email"
          type="email"
          placeholder='Email'
          value={login ? loginData.email : registerData.email}
          className='w-full border-1 border-solid py-1.5 px-3 outline-gray-400 mb-3 rounded'
          onChange={handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder='password'
          value={login ? loginData.password : registerData.password}
          className='w-full border-1 border-solid py-1.5 px-3 outline-gray-400 mb-5 rounded'
          onChange={handleChange}
        />
        <button className='bg-blue-500 font-semibold text-lg text-white w-full rounded py-2 mb-4 cursor-pointer'>{login ? "Login" : "Register"}</button>
        <div className='flex justify-center items-center gap-1'>
          <p>{login ? "New here?" : "Already have an account?"}</p>
          <button
            type='button'
            className='text-blue-500 cursor-pointer'
            onClick={() => {
              { !login ? setLoginData({ email: "", password: "" }) : setRegisterData({ name: "", email: "", password: "" }) };
              setLogin(!login)
            }}
          >
            {login ? "register" : "login"}
          </button>
        </div>
      </div>
    </form>
  )
}

export default Login
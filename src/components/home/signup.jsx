import { useState } from "react"
import { http } from "../lib/http_request"
import {message} from 'antd'
import {useNavigate} from 'react-router-dom'

const Signup = () => {

    const emptyUser = {
        fullname: '',
        mobile: '',
        email : '',
        password: ''
    }

    const [user, setUser] = useState(emptyUser)
    const [type, setType] = useState(false)
    const navigate = useNavigate()

    const handleInput = (e) => {
        const input = e.target
        setUser({
            ...user,
            [input.name]: input.value
        })
    }

    const signup = async (e) => {
        try{
            e.preventDefault()
            const {data} = await http.post('/auth/signup', user)
            e.target.reset()
            message.success(data.message)

            setTimeout(()=> {
                navigate('/login')
            }, 2000)
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }


    return(
        <div className="py-8 animate__animated animate__pulse">
            <center>
                <img src="/images/logo.png" alt="logo" width={200} />
            </center>
            <h1 className="text-center font-semibold text-3xl">Register now !</h1>
            <form className="bg-white shadow-lg w-6/12 mx-auto rounded-lg flex flex-col space-y-4 py-6 px-8" onSubmit={signup}>
                <div className="flex flex-col space-y-1">
                    <label>Fullname <b className="text-rose-600">*</b></label>
                    <input required type="text" name="fullname" placeholder="Enter your name" className="p-2 rounded-lg border border-violet-400 focus:outline-violet-600" onChange={handleInput} />
                </div>

                <div className="flex flex-col space-y-1">
                    <label>Email <b className="text-rose-600">*</b></label>
                    <input required type="email" name="email" placeholder="example@gmail.com" className="p-2 rounded-lg border border-violet-400 focus:outline-violet-600" onChange={handleInput} />
                </div>

                <div className="flex flex-col space-y-1">
                    <label>Mobile <b className="text-rose-600">*</b></label>
                    <input required type="number" name="mobile" placeholder="+91 7890766789" className="p-2 rounded-lg border border-violet-400 focus:outline-violet-600" onChange={handleInput} />
                </div>

                <div className="flex flex-col space-y-1 relative">
                    <label>Password <b className="text-rose-600">*</b></label>
                    <input required type={type ? "text" : "password"} name="password" placeholder="example@1234" className="p-2 rounded-lg border border-violet-400 focus:outline-violet-600" onChange={handleInput} />

                    <button type="button" className="absolute right-3 top-8.5 text-lg cursor-pointer" onClick={()=> setType(!type)}>
                        {
                            type ? <i className="ri-eye-line"></i> : <i className="ri-eye-off-line"></i>
                        }
                    </button>
                </div>

                <button type="submit" className="w-full text-center font-medium cursor-pointer py-2 bg-violet-600 rounded-lg text-white mt-2">Signup</button>

                <label className="text-right">I have an account? <a href="/login" className="text-indigo-600 font-medium hover:underline">Login</a></label>
            </form>
        </div>
    )
}

export default Signup
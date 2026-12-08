import { useState, useContext } from "react"
import { http } from "../lib/http_request"
import {message} from 'antd'
import { useNavigate } from "react-router-dom"
import Context from "../lib/context"

const Login = () => {

    const emptyUser = {
        email: '',
        password: ''
    }

    const {sessionLoading, setSessionLoading, setUserErr} = useContext(Context)
    const [form, setForm] = useState(emptyUser)
    const [type, setType] = useState(false)
    const navigate = useNavigate()

    const handleInput = (e) => {
        const input = e.target

        setForm({
            ...form,
            [input.name]: input.value
        })
    }

    const login = async (e) => {
        try{
            e.preventDefault()
            const {data} = await http.post('/auth/login', form)

            e.target.reset()
            setSessionLoading(true)
            setUserErr(false)
            message.success(data.message)

            setTimeout(()=> {
                if(data.role === 'user'){
                    navigate('/user')
                    return
                }

                navigate('/admin')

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

            <h1 className="text-center font-semibold text-3xl">Welcome back !</h1>
            <form className="bg-white shadow-lg w-6/12 mx-auto rounded-lg flex flex-col space-y-4 py-6 px-8" onSubmit={login}>
                <div className="flex flex-col space-y-1">
                    <label>Email <b className="text-rose-600">*</b></label>
                    <input required type="email" name="email" placeholder="example@gmail.com" className="p-2 rounded-lg border border-violet-400 focus:outline-violet-600"
                    onChange={handleInput} />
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

                <button type="submit" className="w-full text-center font-medium cursor-pointer py-2 bg-violet-600 rounded-lg text-white mt-2">Login</button>

                <label className="text-right">Don't have an account? <a href="/signup" className="text-indigo-600 font-medium hover:underline">Signup</a></label>
            </form>
        </div>
    )
}

export default Login
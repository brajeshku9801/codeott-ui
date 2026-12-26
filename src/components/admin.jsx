import { useState } from "react"
import {Link, Outlet, useLocation, Navigate, useNavigate} from 'react-router-dom'
import { useContext } from "react"
import Context from "./lib/context"
import useSWR from 'swr'
import { fetcher, http } from "./lib/http_request"
import { message } from "antd"

const Admin = () => {
    const [open, setOpen] = useState(false)
    const location = useLocation()
    const navigate = useNavigate()
    const {user, userErr, setUserErr} = useContext(Context)

    useSWR('/auth/refresh-token', fetcher, {refreshInterval: 13*60*1000})

    const menu_btn = [
        {
            label: 'Dashboard',
            icon: 'ri-dashboard-line',
            url: '/admin/dashboard'
        },
        {
            label: 'Courses',
            icon: 'ri-book-open-line',
            url : '/admin/courses'
        },
        {
            label: 'Category',
            icon: 'ri-building-2-line',
            url : '/admin/category'
        },
        {
            label: 'Settings',
            icon: 'ri-settings-3-line',
            url : '/admin/settings'
        }
    ]

    const logout = async () => {
        try{
            const {data} = await http.get('/auth/logout')
            message.success(data.message)

            setTimeout(()=> {
                navigate('/login')
            }, 2000)
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }

    if(location.pathname === '/admin')
        return <Navigate to='/admin/dashboard' />

    if(userErr)
        return <Navigate to="/login" replace />

    if(user.role !== 'admin')
        return <Navigate to="/" replace />

    return(
        <div className="">
            <nav className="bg-gradient-to-t from-[#FF9A9E] to-[#FAD0C4] w-full px-6 py-3 shadow-lg flex justify-between items-center">
                <div>
                    <img src="/images/logo.png" alt="logo" width={110} />
                </div>

                <div className="flex space-x-6 btn-menu">
                    <button className="w-[40px] h-[40px] rounded-full border cursor-pointer" onClick={logout}>
                        <i className="ri-logout-circle-r-line"></i>
                    </button>

                    <button className="w-[40px] h-[40px] rounded-full border cursor-pointer" onClick={()=> setOpen(!open)}>
                        <i className="ri-menu-3-line"></i>
                    </button>
                </div>
            </nav>

            {
                open && <div className="w-full h-full bg-black/60 absolute top-0 left-0 z-1 animate__animated animate__fadeIn">

                <aside className="w-[280px] bg-white h-full absolute top-0 left-0 animate__animated animate__slideInLeft z-100">
                    <div className="bg-gradient-to-t from-[#FF9A9E] to-[#FAD0C4] border-b border-gray-300 px-4 py-3 flex justify-between">
                        <img src="/images/logo.png" alt="logo" width="100" />

                        <button onClick={()=> setOpen(false)}>
                            <i className="ri-close-circle-line text-lg font-semibold text-rose-600 cursor-pointer"></i>
                        </button>
                    </div>
                    
                    <center>
                        <div className="flex flex-col">
                            <button className="w-[100px] h-[100px] rounded-full border mx-auto mt-6 mb-3">
                                <i className="ri-user-line text-6xl"></i>
                            </button>
                            <label className="text-lg text-gray-600">Admin</label>
                            <p className="text-lg text-gray-600">admin@gmail.com</p>
                        </div>
                    </center>

                    <div className="flex flex-col mt-6 px-4 space-y-4">
                        {
                            menu_btn.map((item, index) => (
                                <Link key={index} to={item.url} className={`text-left px-4 py-2 bg-gray-300 text-black rounded-lg cursor-pointer w-full font-medium hover:bg-gradient-to-t from-[#FF9A9E] to-[#FAD0C4] ${location.pathname === item.url ? 'bg-gradient-to-t from-[#FF9A9E] to-[#FAD0C4]' : 'bg-gray-300' }`} onClick={()=> setOpen(false)}>
                                    <i className={item.icon}></i> {item.label}
                                </Link>
                            ))
                        }
                    </div>
                </aside>
            </div>
            }

            <div className="bg-white shadow-lg w-10/12 rounded-lg p-8 mx-auto my-8">
                <Outlet />
            </div>
        </div>
    )
}

export default Admin
import { Button } from "antd"
import { useEffect, useState } from "react"
import {useNavigate} from 'react-router-dom'
import {http} from '../lib/http_request'

const Courses = () => {

    const [payment, setPayment] = useState([])
    const navigate = useNavigate()

    useEffect(()=> {
        const fetchCourses = async () => {
            try{
                const {data} = await http.get('/payment')
                setPayment(data)
            }
            catch(err){
                console.log(err.response ? err.response.data.message : err.message)
            }
        }

        fetchCourses()
    }, [])

    const browse_now = (item) => {
        navigate(`/user/class-room?data=${btoa(JSON.stringify(item))}`)
    }

    return(
        <div className="animate__animated animate__fadeIn">
            <h1 className="text-gray-600 text-sm mb-8">/user/courses</h1>

            <div className="grid grid-cols-3 gap-6">
                {
                    payment.map((item, index) => (
                        <div key={index} className="my-6 border border-gray-400 rounded-lg overflow-hidden">
                            <img src={item.course.thumbnail} alt={item.course.title} className="w-full h-[200px] object-cover" />

                            <div className="px-6">

                            <h1 className="text-xl font-medium text-left my-4">{item.course.title}</h1>

                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>

                            <div className="w-full py-4">
                                <button className="px-6 py-2 rounded-lg cursor-pointer bg-indigo-600 text-white w-full" onClick={()=>browse_now(item)}>
                                    Browse now
                                </button>
                            </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Courses
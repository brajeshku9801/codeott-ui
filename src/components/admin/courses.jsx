import { Button } from "antd"
import { useState } from "react"
import {http, fetcher} from '../lib/http_request'
import { message } from "antd"
import useSWR, { mutate } from 'swr'
import { ClipLoader } from "react-spinners";

const Courses = () => {

    const {data:product, error:productErr, isLoading:productLoading} = useSWR('/course/fetch', fetcher)

    const {data:category, error:categoryErr, isLoading:categoryLoading} = useSWR('/category/fetch', fetcher)

    const emptyCourse = {
        title: '',
        category: '',
        price: '',
        discount: '',
        duration: '',
        description: ''
    }

    const [course, setCourse] = useState(emptyCourse)
    const [id, setId] = useState(null)
    const [openModel, setOpenModel] = useState(false)
    const [courseLoading, setCourseLoading] = useState(false)
    const [num, setNum] = useState(null)

    const handleCourseInput = (e) => {
        const input = e.target
        setCourse({
            ...course,
            [input.name]: input.value
        })
    }

    const create_course = async (e) => {
        try{
            e.preventDefault()

            if(course.category === ""){
                message.warning('please select category !')
                return
            }

            setCourseLoading(true)
            const {data} = await http.post('/course/create', course)
            message.success(data.message)
            e.target.reset()

            mutate('/course/fetch')

            setTimeout(()=> {
                setOpenModel(false)
            }, 2000)
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
        finally{
            setCourseLoading(false)
        }
    }

    const deleteCourse =  async (id) => {
        try{
            const {data} = await http.delete(`/course/delete/${id}`)
            message.success(data.message)
            mutate('/course/fetch')
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }

    const editCourse = (item) => {
        setId(item._id)
        delete item._id
        setCourse(item)
        setOpenModel(true)
    }

    const save_changes = async (e) => {
        try{
            e.preventDefault()

            const { data } = await http.put(`/course/update/${id}`, course)
            message.success(data.message)
            e.target.reset()
            mutate('/course/fetch')
            closeModel()
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }

    const uploadThumbnail = (id) => {
        try{
            const input = document.createElement('input')
            input.type = 'file'
            input.accept = "image/*"
            input.click()

            input.onchange = async (e) => {
                const file = e.target.files[0]
                
                const formdata = new FormData()
                formdata.append('thumb', file)
                
                const {data} = await http.put(`/course/upload-thumbnail/${id}`, formdata)
                mutate('/course/fetch')
                message.success(data.message)
            }
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }

    const uploadVideo = (id) => {
        try{
            const input = document.createElement('input')
            input.type = 'file'
            input.accept = 'video/*'
            input.click()

            input.onchange = async (e) => {
                const file = e.target.files[0]
                
                const formdata = new FormData()
                formdata.append('file', file)

                setNum(id)
                const {data} = await http.post(`/storage/upload/${id}`, formdata)
                message.success(data.message)
                setNum(null)

            }
        }
        catch(err){
            setNum(null)
            message.error(err.response ? err.response.data.message : err.message)
        }
    }

    const closeModel = () => {
        setId(null)
        setCourse(emptyCourse)
        setOpenModel(false)
    }

    if(productLoading)
        return(
            <div>Loading..</div>
        )

    if(productErr)
        return (
            <div>somethins is undefined !</div>
        )

    return(
        <div className="animate__animated animate__fadeIn">
            <h1 className="text-gray-600 text-sm mb-8">/admin/courses</h1>

            <Button size="large" className="px-6 py-3 font-medium" onClick={()=> setOpenModel(true)}>
                <i className="ri-add-line"></i> Add course
            </Button>

            {
                openModel && 
                <div className="w-full h-full overflow-y-scroll p-6 absolute bottom-0 left-0 animate__animated animate__fadeIn">

                    <div className="w-6/12 h-[500px] bg-black absolute overflow-y-scroll rounded-lg" style={{
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)'
                    }}>
                        <div className="flex justify-between border-b border-gray-400 py-3 px-6">
                            <h1 className="text-gray-200 text-lg font-medium">Create course</h1>
                            <button onClick={closeModel}>
                                <i className="ri-close-circle-line text-rose-600 font-medium text-2xl"></i>
                            </button>
                        </div>

                        <form className="px-6 my-6 space-y-5" onSubmit={!id ? create_course : save_changes}>
                            <div className="flex flex-col text-white space-y-1">
                                <label>Course title <b className="text-rose-600">*</b></label>
                                <input value={course.title} required type="text" name="title" placeholder="Enter your title" className="p-2 border border-indigo-400 rounded-lg focus:outline-indigo-600" onChange={handleCourseInput} />
                            </div>

                            <div className="flex flex-col space-y-1">
                                <label className="text-white">Select category <b className="text-rose-600">*</b></label>

                                <select value={course.category} name="category" className="text-white bg-black rounded-lg p-2 border border-indigo-400 focus:outline-indigo-600" onChange={handleCourseInput}>
                                    <option value="">Choose category</option>
                                    
                                    {
                                        category && category.map((item, index) => (
                                            <option key={index} value={item.title} className="capitalize">{item.title}</option>
                                        ))
                                    }
                                </select>
                            </div>

                            <div className="flex flex-col text-white space-y-1">
                                <label>Price <b className="text-rose-600">*</b></label>
                                <input value={course.price} required type="number" name="price" placeholder="₹ 0.00" className="p-2 border border-indigo-400 rounded-lg focus:outline-indigo-600" onChange={handleCourseInput} />
                            </div>

                            <div className="flex flex-col text-white space-y-1">
                                <label>Discount <b className="text-rose-600">*</b></label>
                                <input value={course.discount} required type="number" name="discount" placeholder="10%" className="p-2 border border-indigo-400 rounded-lg focus:outline-indigo-600" onChange={handleCourseInput} />
                            </div>

                            <div className="flex flex-col text-white space-y-1">
                                <label>Duration <b className="text-rose-600">*</b></label>
                                <input value={course.duration} required type="number" name="duration" placeholder="Enter course duration" className="p-2 border border-indigo-400 rounded-lg focus:outline-indigo-600" onChange={handleCourseInput} />
                            </div>

                            <div className="flex flex-col text-white space-y-1">
                                <label>Descripton <b className="text-rose-600">*</b></label>
                                <textarea value={course.description} rows='4' required type="text" name="description" placeholder="Explain about course" className="p-2 border border-indigo-400 rounded-lg focus:outline-indigo-600" onChange={handleCourseInput}></textarea>
                            </div>

                            {
                                !id ? <button disabled={courseLoading} className="mt-4 w-full py-2.5 text-center cursor-pointer bg-indigo-600 rounded-lg font-medium text-white">
                                    {
                                        courseLoading ? 'loading..' : 'Create course'
                                    }
                                </button> : <button className="mt-4 w-full py-2.5 text-center cursor-pointer bg-rose-600 rounded-lg font-medium text-white">Save changes</button>
                            }
                        </form>
                    </div>
                </div>
            }

            <div className="grid grid-cols-3 gap-6">
                {
                    product && product.map((item, index) => (
                        <div key={index} className="my-6 border border-gray-400 rounded-lg overflow-hidden">
                            <img src={!item.thumbnail ? '/images/demo.jpg' : item.thumbnail} alt="html" className="w-full h-[200px] object-cover" />

                            <div className="px-4 space-x-3 my-4 font-medium">
                                <h1 className="text-gray-800 text-lg mb-4">{item.title}</h1>
                                <label>₹ {(item.price - (item.price*item.discount)/100).toFixed(2)}</label>
                                <del className="text-gray-500">₹ {item.price}</del>
                                <span className="text-green-600">{item.discount}%</span>
                            </div>

                            <div className="px-4 mb-4 space-x-3">
                                <button className="w-10 h-10 rounded-full border border-rose-400 cursor-pointer" onClick={()=> deleteCourse(item._id)}>
                                    <i className="ri-delete-bin-line font-medium text-rose-600 text-lg"></i>
                                </button>

                                <button className="w-10 h-10 rounded-full border border-green-400 cursor-pointer" onClick={()=> editCourse(item)}>
                                    <i className="ri-edit-circle-line font-medium text-green-600 text-lg"></i>
                                </button>

                                <button className="w-10 h-10 rounded-full border border-indigo-400 cursor-pointer" onClick={()=> uploadThumbnail(item._id)}>
                                    <i className="ri-upload-2-line font-medium text-indigo-600 text-lg"></i>
                                </button>

                                {
                                    num === item._id ? <ClipLoader /> : <button className="w-10 h-10 rounded-full border border-cyan-400 cursor-pointer" onClick={() => uploadVideo(item._id)}>
                                        <i className="ri-add-line font-medium text-cyan-600 text-lg"></i>
                                    </button>
                                }
                                
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Courses
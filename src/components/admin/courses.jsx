import { Button } from "antd"
import { useState } from "react"

const Courses = () => {

    const [openModel, setOpenModel] = useState(false)

    return(
        <div className="animate__animated animate__fadeIn">
            <h1 className="text-gray-600 text-sm mb-8">/admin/courses</h1>

            <Button size="large" className="px-6 py-3 font-medium" onClick={()=> setOpenModel(true)}>
                <i className="ri-add-line"></i> Add course
            </Button>

            {
                openModel && 
                <div className="w-full h-full overflow-y-scroll bg-black/70 p-6 absolute top-0 left-0 animate__animated animate__pulse">

                    <div className="w-6/12 h-[500px] bg-black absolute overflow-y-scroll rounded-lg" style={{
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)'
                    }}>
                        <div className="flex justify-between border-b border-gray-400 py-3 px-6">
                            <h1 className="text-gray-200 text-lg font-medium">Create course</h1>
                            <button onClick={() => setOpenModel(false)}>
                                <i className="ri-close-circle-line text-rose-600 font-medium text-2xl"></i>
                            </button>
                        </div>

                        <form className="px-6 my-6 space-y-5">
                            <div className="flex flex-col text-white space-y-1">
                                <label>Course title <b className="text-rose-600">*</b></label>
                                <input required type="text" name="title" placeholder="Enter your title" className="p-2 border border-indigo-400 rounded-lg focus:outline-indigo-600" />
                            </div>

                            <div className="flex flex-col space-y-1">
                                <label className="text-white">Select category <b className="text-rose-600">*</b></label>

                                <select name="category" className="text-white bg-black rounded-lg p-2 border border-indigo-400 focus:outline-indigo-600">
                                    <option>Choose category</option>
                                    <option>Home</option>
                                    <option>Programing</option>
                                </select>
                            </div>

                            <div className="flex flex-col text-white space-y-1">
                                <label>Price <b className="text-rose-600">*</b></label>
                                <input required type="number" name="price" placeholder="₹ 0.00" className="p-2 border border-indigo-400 rounded-lg focus:outline-indigo-600" />
                            </div>

                            <div className="flex flex-col text-white space-y-1">
                                <label>Discount <b className="text-rose-600">*</b></label>
                                <input required type="number" name="discount" placeholder="10%" className="p-2 border border-indigo-400 rounded-lg focus:outline-indigo-600" />
                            </div>

                            <div className="flex flex-col text-white space-y-1">
                                <label>Descripton <b className="text-rose-600">*</b></label>
                                <textarea rows='4' required type="text" name="description" placeholder="Explain about course" className="p-2 border border-indigo-400 rounded-lg focus:outline-indigo-600"></textarea>
                            </div>

                            <button className="mt-4 w-full py-2.5 text-center cursor-pointer bg-indigo-600 rounded-lg font-medium text-white">Create course</button>
                        </form>
                    </div>
                </div>
            }

            <div className="grid grid-cols-3 gap-6">
                        <div className="my-6 border border-gray-400 rounded-lg overflow-hidden">
                            <img src="/images/html.png" alt="html" className="w-full h-[200px] object-cover" />

                            <div className="px-4 space-x-3 my-4 font-medium">
                                <h1 className="text-gray-800 text-lg mb-4">HTML tutorial</h1>
                                <label>₹ 8000</label>
                                <del className="text-gray-500">₹ 10000</del>
                                <span className="text-green-600">20%</span>
                            </div>

                            <div className="px-4 mb-4 space-x-3">
                                <button className="w-10 h-10 rounded-full border border-rose-400 cursor-pointer">
                                    <i class="ri-delete-bin-line font-medium text-rose-600 text-lg"></i>
                                </button>

                                <button className="w-10 h-10 rounded-full border border-green-400 cursor-pointer">
                                    <i class="ri-edit-circle-line font-medium text-green-600 text-lg"></i>
                                </button>

                                <button className="w-10 h-10 rounded-full border border-indigo-400 cursor-pointer">
                                    <i class="ri-upload-2-line font-medium text-indigo-600 text-lg"></i>
                                </button>

                                <button className="w-10 h-10 rounded-full border border-cyan-400 cursor-pointer">
                                    <i class="ri-add-line font-medium text-cyan-600 text-lg"></i>
                                </button>
                            </div>
                        </div>

            </div>
        </div>
    )
}

export default Courses
import { Button } from "antd"
import { useState } from "react"

const Courses = () => {

    return(
        <div className="animate__animated animate__fadeIn">
            <h1 className="text-gray-600 text-sm mb-8">/user/courses</h1>

            <div className="grid grid-cols-3 gap-6">
                        <div className="my-6 border border-gray-400 rounded-lg overflow-hidden">
                            <img src="/images/html.png" alt="html" className="w-full h-[200px] object-cover" />

                            <div className="px-4 space-x-3 my-4 font-medium">
                                <h1 className="text-gray-800 text-lg mb-4">HTML tutorial</h1>
                                <label>₹ 8000</label>
                                <del className="text-gray-500">₹ 10000</del>
                                <span className="text-green-600">20%</span>
                            </div>

                            <div className="w-full px-6 py-4">
                                <button className="px-6 py-2 rounded-lg cursor-pointer bg-indigo-600 text-white w-full">
                                    Browse now
                                </button>
                            </div>
                        </div>

            </div>
        </div>
    )
}

export default Courses
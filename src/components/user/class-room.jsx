import { useEffect, useState } from "react";
import {useSearchParams} from 'react-router-dom'
import {http} from '../lib/http_request'
import {message} from 'antd'

const ClassRoom = () => {

    const [src, setSRC] = useState('')
    const [params] = useSearchParams()
    const [videoList, setVideoList] = useState([])

    const {course} = JSON.parse(atob(params.get("data")))

    useEffect(()=> {
        const getVideo = async () => {
            try{
                const {data} = await http.get(`/storage/fetch/${course._id}`)
                setVideoList(data)
            }
            catch(err){
                message.error(err.response ? err.response.data.message : err.message)
            }
        } 

        getVideo()
    })

    const videoStreaming = async (path) => {
        try{
            const {data} = await http.post('/storage/download', {path}, {responseType: 'blob'})
            
            const url = await URL.createObjectURL(data)
            setSRC(url)
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }

    return(
        <div>
            <div className="border-b py-2 mb-6">
                <h1 className="text-2xl capitalize">{course.title}</h1>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <div className="aspect-video overflow-hidden rounded-xl border border-slate-800 bg-black shadow-xl">
                        <video
                            className="h-full w-full"
                            controls
                            controlsList="nodownload"
                            src={src}
                            type="video/mp4"
                            onContextMenu={(e) => e.preventDefault()}
                            poster="/images/thumbnail.jpg"
                        >

                        </video>
                    </div>

                    <p className="text-gray-700 text-justify py-4">
                        {course.description}
                    </p>
                </div>

                <div className="flex flex-col space-y-1 h-[500px] overflow-y-scroll">
                    {
                        videoList.map((item, index) => (
                            <button key={index} className="bg-gray-200 text-black cursor-pointer rounded-lg py-2 text-left px-6 capitalize" onClick={()=> videoStreaming(item.Key)}>
                                <i className="ri-video-on-line"></i> {
                                    item.Key.split('/').pop().split('-').pop()
                                }
                                <p>{(item.Size/1024/1024).toFixed(2)} mb</p>
                            </button>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default ClassRoom
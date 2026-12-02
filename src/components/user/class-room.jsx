import { useState } from "react";

const ClassRoom = () => {

    const [src, setSRC] = useState('')

    const videoList = [
        {
            label: 'what is html',
            size: '12.04 mb',
            icon: 'ri-live-line',
            url: 'https://www.pexels.com/download/video/35199742/'
        },
        {
            label: 'html part 2',
            size: '15.04 mb',
            icon: 'ri-live-line',
            url: 'https://www.pexels.com/download/video/18138479/'
        },
        {
            label: 'introduction to css',
            size: '18.25 mb',
            icon: 'ri-live-line',
            url: 'https://www.pexels.com/download/video/856857/'
        },
        {
            label: 'css selectors',
            size: '10.50 mb',
            icon: 'ri-live-line',
            url: 'https://www.pexels.com/download/video/3129671/'
        },
        {
            label: 'introduction to javascript',
            size: '22.10 mb',
            icon: 'ri-live-line',
            url: 'https://www.pexels.com/download/video/3129595/'
        },
        {
            label: 'javascript variables',
            size: '14.80 mb',
            icon: 'ri-live-line',
            url: 'https://www.pexels.com/download/video/854401/'
        },
        {
            label: 'javascript functions',
            size: '19.35 mb',
            icon: 'ri-live-line',
            url: 'https://www.pexels.com/download/video/3129957/'
        },
        {
            label: 'introduction to react js',
            size: '25.60 mb',
            icon: 'ri-live-line',
            url: 'https://www.pexels.com/download/video/6804109/'
        },
        {
            label: 'react components',
            size: '16.45 mb',
            icon: 'ri-live-line',
            url: 'https://www.pexels.com/download/video/6804122/'
        },
        {
            label: 'introduction to node js',
            size: '20.75 mb',
            icon: 'ri-live-line',
            url: 'https://www.pexels.com/download/video/6804078/'
        },
        {
            label: 'node js modules',
            size: '13.20 mb',
            icon: 'ri-live-line',
            url: 'https://www.pexels.com/download/video/3195394/'
        },
        {
            label: 'mongodb introduction',
            size: '17.90 mb',
            icon: 'ri-live-line',
            url: 'https://www.pexels.com/download/video/6804091/'
        }
    ];

    return(
        <div>
            <div className="border-b py-2 mb-6">
                <h1 className="text-2xl">HTML Full Course</h1>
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
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolor suscipit magnam voluptatem cum reprehenderit, nesciunt eos voluptatum. Blanditiis voluptatem iste, fuga vitae sapiente repudiandae optio nisi impedit ipsa, voluptatibus dolores.
                    </p>
                </div>

                <div className="flex flex-col space-y-1 h-[500px] overflow-y-scroll">
                    {
                        videoList.map((item, index) => (
                            <button key={index} className="bg-gray-200 text-black cursor-pointer rounded-lg py-2 text-left px-6 capitalize" onClick={()=> setSRC(item.url)}>
                                <i className={item.icon}></i> {item.label}
                                <p>{item.size}</p>
                            </button>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default ClassRoom
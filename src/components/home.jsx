import { Carousel } from "antd";
import { Link, useNavigate } from "react-router-dom"
import {http} from './lib/http_request'
import { useEffect, useState, useContext } from "react";
import { message } from "antd";
import Context from './lib/context'

const Home = () => {

    const emptyContacts = {
        fullname: '',
        email: '',
        mobile: '',
        subject: '',
        message: ''
    }

    const [contact, setContact] = useState(emptyContacts)
    const [loading, setLoading] = useState(false)

    const handleInputContact = (e) => {
        const input = e.target
        setContact({
            ...contact,
            [input.name]: input.value
        })
    }

    const handleFormContact = async (e) => {
        try{
            e.preventDefault()
            setLoading(true)
            const {data} = await http.post('/auth/recieve-mail', contact)
            e.target.reset()
            message.success(data.message)
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
        finally{
            setLoading(false)
        }
    }

    const [open, setOpen] = useState(false)
    const {user, setUser, setProduct} = useContext(Context)
    const navigate = useNavigate()

    const logout = async () => {
        try{
            const {data} = await http.get('/auth/logout')
            console.log(data)
            setUser(null)
        }   
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }

    const learn_more = (product) => {
        setProduct(product)
        console.log(product)
        navigate(`/product/${product.title.split(" ").join("-").toLowerCase()}`)
    }

    const arr = [
        {
            title: 'HTML tutrial',
            url: '/images/html.png',
            price: 200,
            discount: 10
        },
        {
            title: 'CSS',
            url: '/images/css.png',
            price: 400,
            discount: 10
        },
        {
            title: 'Javascript full course',
            url: '/images/javascript.png',
            price: 499,
            discount: 0
        },
        {
            title: 'react',
            url: '/images/react.png',
            price: 300,
            discount: 0
        }
    ]

    const contentStyle = {
        margin: 0,
        height: 'auto',
        color: '#fff',
        lineHeight: '160px',
        textAlign: 'center',
        background: '#364d79',
    };

    return(
        <div>
            <nav className="bg-white w-full px-6 py-2 shadow-lg flex justify-between items-center">
                <div>
                    <img src="/images/logo.png" alt="logo" width={110} />
                </div>

                <div className="flex space-x-6 btn-menu">
                    <a href="/">Home</a>
                    <a href="#contact-us">Contact Us</a>

                    <div>
                        {
                            !user ? <div className="space-x-6">
                                <a href="/login">Login</a>
                                <a href="/signup">Signup</a>
                            </div> : <div className="relative">
                                <button className="text-lg cursor-pointer capitalize" onClick={()=> setOpen(!open)}>
                                    <i className="ri-user-line"></i> {user.fullname}
                                </button>

                                {
                                    open && <div className="animate__animated animate__fadeIn animate__faster min-w-[180px] bg-white absolute right-0 top-12 z-1 shadow-lg rounded-lg pb-4">

                                        <div className="text-center text-gray-600 border-b py-2">{user.email}</div>

                                        <button className="mt-4 py-2 px-4 hover:bg-gray-300 w-full text-left">
                                            <i className="ri-dashboard-line"></i> Dashboard
                                        </button>

                                        <button className="py-2 px-4 hover:bg-gray-300 w-full text-left" onClick={logout}>
                                            <i className="ri-logout-circle-r-line"></i> Logout
                                        </button>
                                    </div>
                                }
                            </div>
                        }
                    </div>
                </div>
            </nav>

            <Carousel autoplay={{ dotDuration: true }} autoplaySpeed={2000}>
                <div>
                    <div style={contentStyle}>
                        <img src="/images/one.png" alt="one" className="w-full" />
                    </div>
                </div>
                <div>
                    <div style={contentStyle}>
                        <img src="/images/two.png" alt="two" className="w-full" />
                    </div>
                </div>
                <div>
                    <div style={contentStyle}>
                        <img src="/images/three.png" alt="three" className="w-full" />
                    </div>
                </div>
                <div>
                    <div style={contentStyle}>
                        <img src="/images/four.png" alt="four" className="w-full" />
                    </div>
                </div>
            </Carousel>

            <div className="w-full py-16 px-8">
                <h1 className="text-2xl font-semibold text-center text-violet-600 mb-6">Courses</h1>
                <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-6">
                    {
                        arr.map((item, index)=> (
                            <div key={index} className="bg-white shadow-lg border border-gray-300 rounded-lg overflow-hidden">
                                <img src={item.url} alt={item.title} className="h-[180px] w-full" />

                                <div className="px-6 py-4 space-y-3">
                                    <h1 className="text-lg font-medium">{item.title}</h1>

                                    <div className="flex space-x-3">
                                        <label>₹ {item.price - (item.price*item.discount)/100}</label>
                                        <del>₹ {item.price}</del>
                                        <b className="text-indigo-600">{item.discount}%</b>
                                    </div>

                                    <button className="w-full px-6 py-2.5 rounded-lg bg-indigo-600 text-white cursor-pointer" onClick={()=>learn_more(item)}>Learn more</button>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>

            <div className='w-full' id='contact-us'>
                <div className='space-y-3 my-6'>
                    <h1 className='text-lg text-center text-[#AF41FE] monospace'>GET IN TOUCH</h1>
                    <h1 className='text-6xl text-indigo-600 text-center font-semibold'>We'd love to hear from you.</h1>
                    <p className='text-center text-lg text-gray-600'>Have a question, suggestion or feedback? Send us a message and we'll get back to you as soon as possible.</p>
                </div>
                <div className='grid grid-cols-12 p-8 gap-4'>

                    <div className='flex flex-col lg:col-span-6 col-span-12 p-4 items-center bg-gradient-to-r from-[#080b38] via-[#11105a] to-[#24105f] rounded-lg shadow'>
                        <div className='p-6 space-y-4'>
                            <h1 className="text-white font-semibold text-4xl">Let's talk</h1>
                            <p className='text-gray-200'>Whether you need help finding a book or want to share your feedback, our team is always happy to help.</p>
                        </div>

                        <div className='w-full'>
                            <div className='flex items-center space-x-4 p-4'>
                                <div className='border flex justify-center items-center w-[40px] h-[40px] rounded-full border-white'>
                                    <i className="ri-mail-line text-white"></i>
                                </div>
                                <div>
                                    <h1 className='font-medium monospace text-lg text-white'>Email: </h1>
                                    <p className='text-indigo-600'>support@codeott.com</p>
                                </div>
                            </div>

                            <div className='flex items-center space-x-4 p-4'>
                                <div className='border flex justify-center items-center w-[40px] h-[40px] rounded-full border-white'>
                                    <i className="ri-phone-line text-white"></i>
                                </div>
                                <div>
                                    <h1 className='font-medium monospace text-lg text-white'>Mobile: </h1>
                                    <p className='text-indigo-600'>+91 9876736334</p>
                                </div>
                            </div>

                            <div className='flex items-center space-x-4 p-4'>
                                <div className='border flex justify-center items-center w-[40px] h-[40px] rounded-full border-white'>
                                    <i className="ri-map-pin-line text-white"></i>
                                </div>
                                <div>
                                    <h1 className='font-medium monospace text-lg text-white'>Location: </h1>
                                    <p className='text-indigo-600'>Agra, UP, 282005</p>
                                </div>
                            </div>
                        </div>

                        <div className='w-full p-4 space-y-4'>
                            <h1 className='text-white monospace text-lg mt-4'>Follow us</h1>
                            <div className='flex space-x-4'>
                                <div className='border flex justify-center items-center w-[40px] h-[40px] rounded-full border-indigo-600'>
                                    <i className="ri-instagram-line text-indigo-600"></i>
                                </div>

                                <div className='border flex justify-center items-center w-[40px] h-[40px] rounded-full border-indigo-600'>
                                    <i className="ri-facebook-line text-indigo-600"></i>
                                </div>

                                <div className='border flex justify-center items-center w-[40px] h-[40px] rounded-full border-indigo-600'>
                                    <i className="ri-youtube-line text-indigo-600"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='lg:col-span-6 col-span-12 p-4'>
                        
                        <form className='space-y-5' onSubmit={handleFormContact}>
                            <div className='flex flex-col gap-1'>
                                <label className='text-gray-700 monospace text-lg'>Fullname <b className='text-rose-600 font-bold'>*</b></label>
                                <input required type='text' placeholder='Enter your name' name='fullname' className='p-2 border border-[#c480f5] focus:outline-[#AF41FE] rounded-lg' onChange={handleInputContact} />
                            </div>

                            <div className='flex flex-col gap-1'>
                                <label className='text-gray-700 monospace text-lg'>Email <b className='text-rose-600 font-bold'>*</b></label>
                                <input required type='email' placeholder='example@gmail.com' name='email' className='p-2 border border-[#c480f5] focus:outline-[#AF41FE] rounded-lg' onChange={handleInputContact} />
                            </div>

                            <div className='flex flex-col gap-1'>
                                <label className='text-gray-700 monospace text-lg'>Mobile <b className='text-rose-600 font-bold'>*</b></label>
                                <input required type='number' placeholder='+91' name='mobile' className='p-2 border border-[#c480f5] focus:outline-[#AF41FE] rounded-lg' onChange={handleInputContact} />
                            </div>

                            <div className='flex flex-col gap-1'>
                                <label className='text-gray-700 monospace text-lg'>Subject <b className='text-rose-600 font-bold'>*</b></label>
                                <input required type='text' placeholder='Regarding your query' name='subject' className='p-2 border border-[#c480f5] focus:outline-[#AF41FE] rounded-lg' onChange={handleInputContact} />
                            </div>

                            <div className='flex flex-col gap-1'>
                                <label className='text-gray-700 monospace text-lg'>Message <b className='text-rose-600 font-bold'>*</b></label>
                                <textarea rows="4" required type='text' placeholder='hii' name='message' className='p-2 border border-[#c480f5] focus:outline-[#AF41FE] rounded-lg' onChange={handleInputContact}></textarea>
                            </div>

                            {
                                loading ? <button disabled type='submit' className='bg-gray-300 text-black cursor-pointer rounded-lg py-2.5 w-full'>Loading..</button> : <button type='submit' className='bg-[#AF41FE] text-white cursor-pointer rounded-lg py-2.5 w-full'>Send message</button>
                            }
                        </form>
                    </div>
                </div>
            </div>

            <section className="my-16 w-10/12 mx-auto relative overflow-hidden bg-gradient-to-r from-[#080b38] via-[#11105a] to-[#24105f] px-6 py-20 rounded-xl">

                {/* Glow */}
                <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />
                <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

                <div className="relative mx-auto max-w-5xl text-center">

                    <span className="mb-4 inline-block rounded-full border border-purple-400/30 bg-purple-500/10 px-5 py-2 text-sm font-medium text-purple-300">
                        🚀 Start Your Learning Journey
                    </span>

                    <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
                        Start Learning.
                        <span className="text-purple-500"> Build Your Future.</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-300">
                        Learn in-demand skills through practical courses, real-world projects,
                        and expert-guided learning designed for your career growth.
                    </p>

                    <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

                        <button className="rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 px-8 py-4 font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:scale-105">
                            Explore Courses →
                        </button>

                        <button className="rounded-xl border border-white/20 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/10">
                            Start Learning
                        </button>

                    </div>

                    <p className="mt-6 text-sm text-gray-400">
                        Learn at your own pace • Practical projects • Career-focused courses
                    </p>

                </div>
            </section>

            <footer className="bg-[#080b38] text-white">
                <div className="mx-auto max-w-[1400px] px-8 py-12">

                    {/* Main Footer */}
                    <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">

                        {/* Brand */}
                        <div className="col-span-4">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-purple-500 to-violet-700 text-xl font-bold">
                                    C
                                </div>

                                <h2 className="text-3xl font-bold">
                                    Code
                                    <span className="text-purple-500">Ott</span>
                                </h2>
                            </div>

                            <p className="max-w-[340px] text-[16px] leading-7 text-gray-300">
                                Empowering the next generation of developers with high quality,
                                affordable and practical programming education.
                            </p>

                            {/* Social */}
                            <div className="mt-7 flex gap-4">
                                <a
                                    href="#"
                                    className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500 transition hover:scale-110"
                                >
                                    <i className='ri-youtube-line text-lg'></i>
                                </a>

                                <a
                                    href="#"
                                    className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-500 transition hover:scale-110"
                                >
                                    <i className='ri-instagram-line text-lg'></i>
                                </a>

                                <a
                                    href="#"
                                    className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 transition hover:scale-110"
                                >
                                    <i className='ri-linkedin-line text-lg'></i>
                                </a>
                            </div>
                        </div>

                        {/* Popular Courses */}
                        <div className='col-span-2'>
                            <h3 className="mb-7 text-xl font-bold">
                                Popular Courses
                            </h3>

                            <ul className="space-y-5 text-gray-300">
                                <li>
                                    <a href="#" className="transition hover:text-purple-400">
                                        Courses
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="transition hover:text-purple-400">
                                        Aws cloud
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="transition hover:text-purple-400">
                                        React.js
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="transition hover:text-purple-400">
                                        Node.js
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Support */}
                        <div className='col-span-2'>
                            <h3 className="mb-7 text-xl font-bold">
                                Support
                            </h3>

                            <ul className="space-y-5 text-gray-300">
                                <li>
                                    <a href="#" className="transition hover:text-purple-400">
                                        Contact Us
                                    </a>
                                </li>
                                <li>
                                    <a href="/refund-policy" className="transition hover:text-purple-400">
                                        Refund Policy
                                    </a>
                                </li>
                                <li>
                                    <a href="/term&conditions" className="transition hover:text-purple-400">
                                        Terms & Conditions
                                    </a>
                                </li>
                                <li>
                                    <a href="/privacy-policy" className="transition hover:text-purple-400">
                                        Privacy Policy
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Newsletter */}
                        <div className='col-span-4'>
                            <h3 className="mb-7 text-xl font-bold">
                                Newsletter
                            </h3>

                            <p className="mb-7 text-[16px] leading-7 text-gray-300">
                                Subscribe to get updates on new courses and offers.
                            </p>

                            <div className="flex gap-3">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="min-w-0 flex-1 rounded-xl border border-blue-500/50 bg-transparent px-5 py-4 text-white outline-none placeholder:text-gray-400 focus:border-purple-500"
                                />

                                <button className="rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 px-6 py-4 font-semibold transition hover:from-purple-700 hover:to-violet-700">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="my-10 h-px bg-white/10" />

                    {/* Bottom */}
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-400">
                            © 2026 CodingOtt. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Home
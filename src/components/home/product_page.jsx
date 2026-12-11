import { useParams, Navigate, useNavigate } from "react-router-dom"
import Context from "../lib/context"
import { useContext } from "react"
import {useRazorpay} from 'react-razorpay'
import {http} from '../lib/http_request'
import { message } from "antd"

const ProductPage = () => {

    const navigate = useNavigate()
    const {slug} = useParams()
    const {product, user} = useContext(Context)
    const {Razorpay} = useRazorpay()

    const buy_now = async ()=> {

        const {data} = await http.post(`/payment/create-order/${product._id}`)
        console.log(data)

        const option = {
            key: data.notes.rzp_key_id,
            amount: data.amount, // Amount in paise
            currency: data.currency,
            name: "CodeOtt",
            image: 'https://plain-apac-prod-public.komododecks.com/202612/10/5CjuA9UlSjj36k08cpqf/image.png',
            description: product.title,
            order_id: data.id, // Generate order_id on server
            handler: (response) => {
                message.success("Payment Successful!");
                
                setTimeout(()=> {navigate('/user/courses')}, 2200)
            },
            prefill: {
                name: user.fullname,
                email: user.email,
                contact: user.mobile
            },
            notes: {
                userId: user.id
            },
            theme: {
                color: "#F37254",
            },
        }

        const rzp = new Razorpay(option)
        rzp.open()

        rzp.on('payment.failed', ()=> {
            alert('payment failed')
        })
    }

    if(!product){
        return <Navigate to="/" replace />
    }

    return(
        <div className="w-full bg-gray-300 py-16">
            <div className="w-6/12 min-h-screen mx-auto rounded-lg bg-white shadow-lg p-8">
                <h1 className="capitalize text-2xl">{slug.split("-").join(" ")}</h1>

                <div>
                    <img src={product.thumbnail} alt="title" width="100%" className="my-6 rounded-lg" />

                    <div className="flex space-x-3">
                        <label>₹ {product.price - (product.price * product.discount) / 100}</label>
                        <del>₹ {product.price}</del>
                        <b className="text-indigo-600">{product.discount}%</b>
                    </div>

                    <p className="my-4">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Esse temporibus consequuntur eaque. Magnam, necessitatibus eveniet nam dolores iure vitae, ab dolore, sequi sint perspiciatis at error cupiditate id deleniti eligendi</p>

                    <button className="w-full px-6 py-2.5 rounded-lg bg-rose-600 text-white cursor-pointer" onClick={buy_now}>Buy now</button>
                </div>
            </div>
        </div>
    )
}

export default ProductPage
import { useParams, Navigate } from "react-router-dom"
import Context from "../lib/context"
import { useContext } from "react"

const ProductPage = () => {
    const {slug} = useParams()
    const {product} = useContext(Context)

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

                    <button className="w-full px-6 py-2.5 rounded-lg bg-rose-600 text-white cursor-pointer">Buy now</button>
                </div>
            </div>
        </div>
    )
}

export default ProductPage
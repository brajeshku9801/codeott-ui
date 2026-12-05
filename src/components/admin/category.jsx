import { Button, message } from "antd"
import {fetcher, http} from '../lib/http_request'
import useSWR, { mutate } from 'swr'

const Category = () => {

    const {data:category, error:categoryErr, isLoading:categoryLoading} = useSWR('/category/fetch', fetcher)

    const create_category = async (e) => {
        try{
            e.preventDefault()

            const obj = {
                title: e.target[0].value
            }

            const {data} = await http.post('/category/create', obj)
            message.success(data.message)
            mutate('/category/fetch')
            e.target.reset()
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }

    const deleteCategory = async (item) => {
        try{
            const check = confirm('Sure! you want delete category ?')

            if(!check){
                return
            }
            
            const id = item._id
            const {data} = await http.delete(`/category/delete/${id}`)
            message.success(`${item.title} ${data.message}`)
            mutate('/category/fetch')
        }
        catch(err){
            message.error(err.response ? err.response.data.message : err.message)
        }
    }

    if(categoryLoading){
        return (
            <div>loading..</div>
        )
    }

    // if(categoryErr){
    //     return (
    //         <div className="text-rose-600">cateogry not found !</div>
    //     )
    // }

    return(
        <div className="animate__animated animate__fadeIn">
            <h1 className="text-gray-600 text-sm mb-8">/admin/category</h1>

            <div>
                <form className="space-x-2" onSubmit={create_category}>
                    <input required type="text" name="title" placeholder="Enter category" className="w-[320px] p-2 rounded-lg border border-gray-400 focus:outline-gray-400" />

                    <button type="submit" className="bg-indigo-600 text-white rounded-lg cursor-pointer px-6 py-2">Create category</button>
                </form>

                <div className="my-4 w-full p-6 space-x-6">
                    {
                        category && category.map((item, index) => (
                            <Button key={index} size="large">{item.title} <i className="ri-delete-bin-line text-rose-600 font-medium text-lg" onClick={()=> deleteCategory(item)}></i></Button>
                        ))

                    }
                </div>
            </div>
        </div>
    )
}

export default Category
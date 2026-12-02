import { Button } from "antd"

const Category = () => {
    return(
        <div className="animate__animated animate__fadeIn">
            <h1 className="text-gray-600 text-sm mb-8">/admin/category</h1>

            <div>
                <form className="space-x-2">
                    <input required type="text" name="title" placeholder="Enter category" className="w-[320px] p-2 rounded-lg border border-gray-400 focus:outline-gray-400" />

                    <button type="submit" className="bg-indigo-600 text-white rounded-lg cursor-pointer px-6 py-2">Create category</button>
                </form>

                <div className="my-4 w-full p-6 space-x-6">
                    <Button size="large">Home <i className="ri-delete-bin-line text-rose-600 font-medium text-lg"></i></Button>
                    <Button size="large">Mobile <i className="ri-delete-bin-line text-rose-600 font-medium text-lg"></i></Button>
                    <Button size="large">Faishon <i className="ri-delete-bin-line text-rose-600 font-medium text-lg"></i></Button>
                    <Button size="large">TV <i className="ri-delete-bin-line text-rose-600 font-medium text-lg"></i></Button>
                </div>
            </div>
        </div>
    )
}

export default Category
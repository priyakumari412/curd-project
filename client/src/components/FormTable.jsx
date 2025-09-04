import axios from "axios"



const FormTable = ({ setformData, data,getalldata}) => {


    let handledelete = async (user) => {
        let deluserid = user._id
        await axios.delete(`${import.meta.env.VITE_URL}/user/deldata/${deluserid}`)
        getalldata()
    }

    let handleupdate = async (user) => {
        let edituserid = user._id
        await axios.get(`${import.meta.env.VITE_URL}/user/findrow/${edituserid}`).then((res) => {
            let { Name, Email, _id } = res.data.resps
            setformData({
                name: Name,
                email: Email,
                _id: _id
            })
        })
    }

    // console.log(import.meta.env.VITE_URL)
   


    return (
        <div className="table bg-blue-100 m-10 p-4 rounded-xl">
            <h1 className='text-center font-bold text-2xl mb-7'> User Data</h1>
            <div className="relative  overflow-x-auto ">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Sr.No.
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Email
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Edit
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Delete
                            </th>
                        </tr>
                    </thead >
                    <tbody>
                        {

                            data.map((user, i) => {
                                return <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200" key={i}>

                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                        {i + 1}
                                    </th>
                                    <td className="px-6 py-4">
                                        {user.Name}
                                    </td>
                                    <td className="px-6 py-4">
                                        {user.Email}
                                    </td>
                                    <td className="px-6 py-4 cursor-pointer">
                                        <i className="fa-solid fa-pen-to-square " onClick={() => handleupdate(user)}></i>
                                    </td>
                                    <td className="px-6 py-4 cursor-pointer">
                                        <i className="fa-solid fa-trash " onClick={() => handledelete(user)}></i>
                                    </td>

                                </tr >
                            })
                        }

                    </tbody >
                </table >
            </div>

        </div >
    )
}

export default FormTable
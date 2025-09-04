import axios from 'axios'
import {  useMemo, useState } from "react"
import FormTable from './FormTable'

const Form = () => {
  const [data, setData] = useState([])
  const [formdata, setformData] = useState({
    name: '',
    email: '',
    _id: ''
  })

  let handlechange = (e) => {
    let { name, value } = e.target
    setformData(prev => ({ ...prev, [name]: value }))
  }

  // console.log(formdata)
  let handlesubmit = (e) => {
    e.preventDefault()
    if (formdata._id) {
        axios.put(`${import.meta.env.VITE_URL}/user/updata/${formdata._id}`,formdata).then((res) => {
        // console.log(res.data)
        getalldata()
      })
         setformData(
        {
          name: '',
          email: '',
          _id: ''
        }
      )
    }

    else {
      axios.post(`${import.meta.env.VITE_URL}/user/insertdata`, formdata).then((res) => {
        // console.log(res.data)
        getalldata()
      }
    )
      setformData(
        {
          name: '',
          email: '',
          _id: ''
        }
      )
    }
  }
  // console.log(formdata)
  let getalldata = () => {
    axios.get(`${import.meta.env.VITE_URL}/user/getdata`).then((res) => setData(res.data.formlist))
  }
  useMemo(() => {
    getalldata()
  }, [])

  return (
    <>
      <div className='grid grid-cols-[30%_auto] w-full'>
        <div className=""  >
          <form action="" className='flex flex-col bg-blue-100 p-3 rounded-xl gap-4 m-10'>
            <h1 className='text-center font-bold text-2xl'> User Form</h1>
            <label  >Name</label>
            <input type="text" value={formdata.name} name='name' onChange={handlechange} placeholder='Enter Your Name' className='bg-gray-100 p-2 rounded-xs' />
            <label >Email</label>
            <input type="email" value={formdata.email} name='email' onChange={handlechange} placeholder='Enter Your Email' className='bg-gray-100 p-2 rounded-xs' />
            <button type='submit' className='bg-blue-950 text-white font-bold p-3 rounded-xl' onClick={handlesubmit} >
              {
                formdata._id ? "Update" : "Save"
              }
            </button>
          </form >
        </div >
        <FormTable setformData={setformData} data={data} getalldata={getalldata}/>
      </div >
    </>


  )
}

export default Form
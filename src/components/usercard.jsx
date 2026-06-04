import { useState } from 'react'
import { useEffect } from 'react'
import axsios from 'axios'
import 'tailwindcss'
import {Link} from 'react-router-dom'


function Usercard() {
  const [element, setElement] = useState('')
useEffect(() => {
axsios.get('https://jsonplaceholder.typicode.com/users')
.then(res => {
  setElement(res.data)
})
.catch(error => {
  console.log(error)
})

},[])
  return (
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-5">
{element && element.map((item)=><div key={item.id} className="bg-gray-200 p-5  items-center text-center " >
<h1 className="font-bold">{item.name}</h1>
<p>{item.email}</p>
<p>{item.phone}</p>
<p>{item.website}</p>
<p>{item.company.name}</p>
<Link to={`/user/${item.id}`}>
  <button className="bg-blue-950 text-white px-4 py-2 rounded-md mt-2 hover:bg-blue-600">View Details</button>
</Link>

</div>
)}


    </div>
  )
}

export default Usercard


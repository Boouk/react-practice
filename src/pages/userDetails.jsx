import { useState } from 'react'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axsios from 'axios'
import 'tailwindcss'


function Userdetails() {
  const { id } = useParams()
  const [element, setElement] = useState('')
useEffect(() => {
axsios.get('https://jsonplaceholder.typicode.com/users/${id}')
.then(res => {
  setElement(res.data)
})
.catch(error => {
  console.log(error)
})

},[id])
    return (        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 p-5">
{element && element.map((item)=><div key={item.id} className="bg-gray-200 p-5  items-center text-center " >
<h1 className="font-bold">{item.name}</h1>
<p>{item.username}</p>
<p>{item.email}</p>
<p>{item.phone}</p>
<p>{item.website}</p>
<p>{item.company.name}</p>
<p>{item.address.street}, {item.address.suite}, {item.address.city}, {item.address.zipcode}</p>
<p>{item.company.catchPhrase}</p>
<p>{item.company.bs}</p>
</div>)}
</div>
)
}

export default Userdetails
import React from 'react'
import { useEffect, useRef } from 'react'

export const ProductLanding = () => {
        const nameRef=useRef(null)
        const emailRef=useRef(null)
        const productRef=useRef(null)

    useEffect(() => {
        nameRef.current.focus()

    }, [])

    const handleCapture = (e) => {
        e.preventDefault()
        const name = nameRef.current.value
        const email = emailRef.current.value
        const product = productRef.current.value
        alert(`Name: ${name}\nEmail: ${email}\nProduct: ${product}`)
    }

    return (
   <>
     <form onSubmit={handleCapture} className="flex flex-col items-center justify-center gap-4 mt-10, m-4">
       <input ref={nameRef} type="text" placeholder="Full Name" className="border border-gray-300 rounded-md px-4 py-2 w-full max-w-sm" />
       <input ref={emailRef} type="email" placeholder="Email Address" className="border border-gray-300 rounded-md px-4 py-2 w-full max-w-sm" />
       <select ref={productRef} data-dropdown={true} className="border border-gray-300 rounded-md px-4 py-2 w-full max-w-sm">
        <option className= "text-gray-700" value="">Select an option</option>
        <option className='text-gray-700' value="Standard">Standard </option>
        <option className='text-gray-700' value="Pro">"Pro"</option>
        <option className='text-gray-700' value="Ultra">"Ultra"</option>
      </select>
       <button type="submit" className="bg-blue-500 text-white rounded-md px-4 py-2 w-full max-w-sm hover:bg-blue-600 transition-colors duration-300">Submit</button>
      </form>
   </>
 )  
}


import React from 'react'

export default function Contact() {
  return <>

    <div className="container text-center py-3">
      <h2>conatct section</h2>
      <hr className='w-25 mx-auto mb-5 border border-4 border-dark ' />


     <form action="" className='w-75 mx-auto'>
       <input type="text" placeholder='userName' className='w-100 py-2  my-3 border-top-0 border-start-0 border-end-0' />
      <input type="number" placeholder='userAge' className='w-100 py-2 my-3 border-top-0 border-start-0 border-end-0' />
      <input type="email" placeholder='userEmail' className='w-100 py-2 my-3 border-top-0 border-start-0 border-end-0' />
      <input type="password" placeholder='userPassword' className='w-100 py-2 my-3 border-top-0 border-start-0 border-end-0' />
      <br /><button type="button" class="btn btn-success">send Massage</button>
     </form>
    </div>


  </>
}

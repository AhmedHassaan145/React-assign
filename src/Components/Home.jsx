import React from 'react'
import logo from '../assets/avataaars.svg'

export default function Home() {
    return <>

        <div className='container-fluid bg-1abc9c p-5 justify-content-center align-content-center'>

            <div className='text-center text-white'>
                <img src={logo} width={300} className='rounded-circle' alt="" />
                <h1>start Framework</h1>
                <hr  className='w-25 mx-auto border border-4 border-white ' />
                <p>Graphic Artist - Web Designer - Illustrator</p>
            </div>

        </div>

    </>
}

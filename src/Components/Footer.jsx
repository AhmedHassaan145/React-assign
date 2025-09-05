import React from 'react'

export default function Footer() {
  return <>

    <div className="container-fluid p-5 bg-footer text-white">
      <div className="row p-5  mx-auto">
        <div className="col-lg-3  mx-auto">
          <div className="inner">
            <h4>LOCATION</h4>
            <p>2215 John Daniel Drive</p>
            <span>Clark, MO 65243</span>
          </div>
        </div>
        <div className="col-lg-3  mx-auto">
          <div className="inner">
            <h4>AROUND THE WEB</h4>
            
             <div className='d-flex px-5 ps-0 py-3 justify-content-between'>
              <i class="fa-brands fs-4 fa-facebook"></i>
             <i class="fa-brands fs-4 fa-twitter"></i>
             <i class="fa-brands fs-4 fa-linkedin-in"></i>
             <i class="fa-solid fs-4 fa-globe"></i>
             </div>
            
          </div>
        </div>
        <div className="col-lg-3">
          <div className="inner">
            <h4>ABOUT FREELANCER</h4>
            <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
          </div>
        </div>
      </div>
    </div>
      <div className="py-2 bg-dark text-white">
        <p className='text-center pt-2'>Copyright © Your Website 2021</p>
      </div>

  </>
}

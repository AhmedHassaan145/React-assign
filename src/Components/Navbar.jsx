import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return <>
    {/* <nav className="navbar navbar-expand bg-body-tertiary">
      <div className="container-fluid">
        <Link className="navbar-brand" href="#">Navbar</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link active" to={'about'} >About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link active" to={'protfolio'} >Protfolio</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link active" to={'contact'} >Contact</NavLink>
            </li>

          </ul>

        </div>
      </div>
    </nav> */}
    <nav className="navbar navbar-expand-lg navbar-custom py-4">
      <div className="container">
        <Link className="navbar-brand" to={'/'}>Go Home</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon bg-light" />
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item gap-6">
              <NavLink className="nav-link active" to={'about'} >About</NavLink>
            </li>
            <li className="nav-item gap-6">
              <NavLink className="nav-link active" to={'protfolio'} >Protfolio</NavLink>
            </li>
            <li className="nav-item gap-6">
              <NavLink className="nav-link active" to={'contact'} >Contact</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>



  </>
}

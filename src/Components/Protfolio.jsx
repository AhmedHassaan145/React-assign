import React, { useState } from 'react';
import image1 from '../assets/poert1.png';
import image2 from '../assets/port2.png';
import image3 from '../assets/port3.png';

export default function Protfolio() {
  const [selectedImage, setSelectedImage] = useState(null);

  const handleClick = (imgSrc) => {
    setSelectedImage(imgSrc);
  };

  const handleClose = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <div className="container text-center py-5">
        <h2 className="py-3">portfolio component</h2>
        <hr className="w-25 mx-auto border border-4 border-dark" />
        <div className="row">
          {[image1, image2, image3, image1, image2, image3].map((img, index) => (
            <div className="col-lg-4 gy-3" key={index}>
              <div className="inner" onClick={() => handleClick(img)} style={{ cursor: 'pointer' }}>
                <img src={img} className="w-100" alt={`portfolio-${index}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-flex justify-content-center align-items-center"
          style={{ zIndex: 1050 }}
        >
          <div className="position-relative">
            <button
              onClick={handleClose}
              className="btn btn-light position-absolute top-0 end-0 m-2"
              style={{ zIndex: 1060 }}
            >
              &times;
            </button>
            <img src={selectedImage} alt="Selected" className="img-fluid rounded" />
          </div>
        </div>
      )}
    </>
  );
}

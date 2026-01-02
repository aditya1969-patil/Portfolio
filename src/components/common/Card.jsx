import React from 'react'

const Card = ({imageSrc,title,text}) => {
  return (
    <div className='card h-100 justify-content-center align-items-center border-0' style={{width: '20rem'}}>
      <img src={imageSrc} className='card-img-top' alt={title} />
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{text}</p>
      </div>
    </div>
  )
}

export default Card

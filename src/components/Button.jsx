import React from 'react'

const Button = ({
    title="Button",
    className="btn-primary"
}) => {
  return (
    <button className={`cursor-pointer px-4 py-2 rounded-lg font-medium transition-colors ${className}`}>
      {title}
    </button>
  )
}

export default Button
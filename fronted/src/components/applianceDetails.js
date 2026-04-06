import React from 'react'

export const ApplianceDetails = ({ appliance }) => {

  return (
    <div className='appliance-details'>
      <h4>{appliance.title}</h4>

      <p><strong>Voltage:</strong> {appliance.voltage}</p>
      <p><strong>Current:</strong> {appliance.current}</p>
      <p><strong>Power:</strong> {appliance.power}</p>

      <p> 
        <span className={appliance.status === 'ON' ? 'status-on' : 'status-off'}>
          {appliance.status}
        </span>
      </p>

    </div>
  )
}

export default ApplianceDetails
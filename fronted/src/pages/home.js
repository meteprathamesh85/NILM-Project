//import React, { useEffect, useState } from 'react'
import React, { useEffect } from 'react'


//components
import ApplianceDetails from '../components/applianceDetails';
import { ApplianceForm } from '../components/applianceForm';
import { useApplianceContext } from '../hooks/useApplainceContext';


const Home = () => {
    //usestate
    //const[workouts, setWorkouts] = useState(null);  
    const { appliances, dispatch } = useApplianceContext();

useEffect(() => {
    const fetchappliances = async () => {
        const response = await fetch('http://localhost:4000/api/appliances');
        const data = await response.json();
        // Handle the fetched data
        if (response.ok) {
            //useState
            //setWorkouts(data);

            dispatch({ type: 'SET_APPLIANCES', payload: data });
        }
      }
    fetchappliances();
  }, [dispatch]);


  return (
    <div className='home'>

  {/* LEFT SIDE */}
  <div>
    <h2>Appliances status</h2>

    <div className='appliances'>
      {appliances && appliances.map((appliance) => (
        <ApplianceDetails key={appliance._id} appliance={appliance} />
      ))}
    </div>
  </div>

  {/* RIGHT SIDE */}
  <div>
    <ApplianceForm />
  </div>

</div>
  )
}

export default Home
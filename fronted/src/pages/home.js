//import React, { useEffect, useState } from 'react'
import React, { useEffect, useState } from 'react'
import { io } from "socket.io-client";
import PowerGraph from '../components/PowerGraph';

//components
import ApplianceDetails from '../components/applianceDetails';
import { ApplianceForm } from '../components/applianceForm';
import { useApplianceContext } from '../hooks/useApplainceContext';


const Home = () => {
    //usestate
    //const[workouts, setWorkouts] = useState(null);  
    const { appliances, dispatch } = useApplianceContext();

    const [graphData, setGraphData] = useState([]);
    console.log(graphData);



useEffect(() => {
  // ✅ Fetch existing data
  const fetchAppliances = async () => {
    const response = await fetch("http://localhost:4000/api/appliances");
    const json = await response.json();

    if (response.ok) {
      dispatch({ type: "SET_APPLIANCES", payload: json });
    }
  };

  fetchAppliances();

  // ✅ Socket connection

  const socket = io("http://localhost:4000");

  socket.on("new_data", (data) => {

    // update graph
    setGraphData((prev) => [
      ...prev.slice(-20),
     {
    power: Number(data.power),   // 🔥 FIX HERE
    time: new Date().toLocaleTimeString()
  }
]);
    // update list
    dispatch({ type: "CREATE_APPLIANCE", payload: data });
  });

  return () => socket.disconnect();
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

    <div className="graph-container">
  <h2>Power Consumption</h2>

  <div className="graph-box">
    <PowerGraph data={graphData} />
  </div>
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
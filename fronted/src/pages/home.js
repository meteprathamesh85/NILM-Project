import React, { useEffect, useState } from 'react';
import { io } from "socket.io-client";
import PowerGraph from '../components/PowerGraph';
import ApplianceDetails from '../components/applianceDetails';
import { ApplianceForm } from '../components/applianceForm';
import { useApplianceContext } from '../hooks/useApplainceContext';

const Home = () => {

  const { appliances, dispatch } = useApplianceContext();

  const [graphData, setGraphData] = useState([]);

  const [detected, setDetected] = useState("");

  useEffect(() => {
    const socket = io("http://localhost:4000");

    socket.on("new_data", (data) => {

  console.log("🔥 RECEIVED:", data);

  // ✅ set detected appliance
  setDetected(data.title);

  // existing graph logic
  setGraphData(prev => [
    ...prev.slice(-20),
    {
      power: data.power,
      time: new Date().toLocaleTimeString()
    }
  ]);

  dispatch({
    type: "UPDATE_APPLIANCE",
    payload: data
  });

});


    return () => socket.disconnect();
  }, [dispatch]);

  return (
    <div className='dashboard'>

      <h1>⚡ Smart Energy Monitoring using NILM</h1>

      <div className='main-grid'>

        {/* LEFT SIDE */}
        <div className='left'>

          <h2>Appliances Status</h2>

<h3 style={{ marginBottom: "15px" }}>
  Detected Appliance: <span style={{ color: "green" }}>{detected}</span>
</h3>

          <div className='card-grid'>
            {appliances && appliances.map((appliance) => (
              <ApplianceDetails key={appliance._id} appliance={appliance} />
            ))}
          </div>

          <div className="graph-container">
            <h2>Power Consumption</h2>
            <PowerGraph data={graphData} />
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className='right'>

        </div>

      </div>

    </div>
  );
}

export default Home;
const ApplianceDetails = ({ appliance }) => {

  return (
    <div className="card">

      <div className="card-header">
        <h3>{appliance.title}</h3>

        <span className={
          appliance.status === "ON" ? "status on" : "status off"
        }>
          {appliance.status}
        </span>
      </div>

      <p>Voltage: {appliance.voltage} V</p>
      <p>Current: {appliance.current} A</p>
      <p>Power: {appliance.power} W</p>

    </div>
  );
};

export default ApplianceDetails;
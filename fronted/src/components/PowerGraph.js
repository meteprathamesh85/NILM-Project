import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const PowerGraph = ({ data }) => {

  const chartData = data.map((item) => ({
    time: new Date(item.createdAt).toLocaleTimeString(),
    power: item.power
  }));

  return (
    <LineChart width={600} height={300} data={chartData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="time" />
      <YAxis />
      <Tooltip />
      <Line 
        type="monotone" 
        dataKey="power" 
        stroke="#4CAF50" 
        dot={false}
      />
    </LineChart>
  );
};

export default PowerGraph;
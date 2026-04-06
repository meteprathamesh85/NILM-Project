import React, { useContext, useState } from 'react'
import { ApplianceContext } from '../context/ApplainceContext';

export const ApplianceForm = () => {

    const { dispatch } = useContext(ApplianceContext); // you can keep it (optional)

    const [title, setTitle] = useState('');
    const [voltage, setVoltage] = useState('');
    const [current, setCurrent] = useState('');
    const [power, setPower] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const appliance = { title, voltage, current, power };

        const response = await fetch('http://localhost:4000/api/appliances', {
            method: 'POST',
            body: JSON.stringify(appliance),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const json = await response.json();

        if (!response.ok) {
            setError(json.error);
        } else {
            setError(null);

            // ❌ REMOVE THIS LINE (IMPORTANT)
            // dispatch({ type: 'CREATE_APPLIANCE', payload: json });

            // ✅ reset form
            setTitle('');
            setVoltage('');
            setCurrent('');
            setPower('');
        }
    }

    return (
        <form className='applianceForm' onSubmit={handleSubmit}>
            <h3>Add a New Appliance</h3>

            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                name="title"
            />

            <input
                type="number"
                placeholder="Voltage"
                value={voltage}
                onChange={(e) => setVoltage(e.target.value)}
                name="voltage"
            />

            <input
                type="number"
                placeholder="Current"
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
                name="current"
            />

            <input
                type="number"
                placeholder="Power"
                value={power}
                onChange={(e) => setPower(e.target.value)}
                name="power"
            />

            <button>Add Appliance</button>

            {error && <div className='error'>{error}</div>}
        </form>
    )
}
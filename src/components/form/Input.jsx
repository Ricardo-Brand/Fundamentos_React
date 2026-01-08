import "./Input.css"
import {useState} from 'react';

export default props => {

    const [value, setValue] = useState('Inicial');
    
    return (
        <div className="Input">
            <h2>{value}</h2>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}>
                <input value={value} onChange={e => setValue(e.target.value)} />
                <input value={value} readOnly={true} />
                <input value={undefined} />
            </div>
        </div>
    )
}
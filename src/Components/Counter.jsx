import {useState} from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount, reset } from '../Redux/Actions/CounterAction';


const Counter = () => {
    const [amount, setAmount] = useState(0)

    // useSelector - reads data from redux store
    // state.counter because we named it 'counter' in combineReducer
    const { count, lastAction } = useSelector((state)=> state.counter)

    //useDispatch - return dispatch function to send actions
    const dispatch = useDispatch()

  return (
     <div style={styles.container}>
            <h1>Redux Counter</h1>
            
            <div style={styles.countDisplay}>
                <span style={styles.count}>{count}</span>
            </div>
            
            {lastAction && (
                <p style={styles.lastAction}>Last Action: {lastAction}</p>
            )}
            
            <div style={styles.buttonGroup}>
                <button 
                    style={styles.button}
                    onClick={() => dispatch(decrement())}
                >
                    - Decrease
                </button>
                
                <button 
                    style={styles.button}
                    onClick={() => dispatch(increment())}
                >
                    + Increase
                </button>
            </div>
            
            <div style={styles.amountSection}>
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    style={styles.input}
                />
                <button 
                    style={styles.button}
                    onClick={() => dispatch(incrementByAmount(amount))}
                >
                    Add Amount
                </button>
            </div>
            
            <button 
                style={{...styles.button, ...styles.resetButton}}
                onClick={() => dispatch(reset())}
            >
                Reset
            </button>
        </div>
    );
};

const styles = {
    container: {
        textAlign: 'center',
        padding: '40px',
        fontFamily: 'Arial, sans-serif'
    },
    countDisplay: {
        margin: '30px 0'
    },
    count: {
        fontSize: '72px',
        fontWeight: 'bold',
        color: '#333'
    },
    lastAction: {
        color: '#666',
        fontSize: '14px'
    },
    buttonGroup: {
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        margin: '20px 0'
    },
    button: {
        padding: '12px 24px',
        fontSize: '16px',
        cursor: 'pointer',
        border: 'none',
        borderRadius: '5px',
        backgroundColor: '#4CAF50',
        color: 'white'
    },
    amountSection: {
        margin: '20px 0',
        display: 'flex',
        justifyContent: 'center',
        gap: '10px'
    },
    input: {
        padding: '12px',
        fontSize: '16px',
        width: '80px',
        textAlign: 'center'
    },
    resetButton: {
        backgroundColor: '#f44336'
    }
};

export default Counter

import {useState, useEffect} from 'react'

export const AdvancedCounter = () => {
    const [count, setCount] = useState(0)

    const increment = () => {
        setCount(prev => prev + 1)
    }

    const decrement = () => {
        setCount(prev => prev - 1)
    }

    useEffect(() => {
        console.log(`Count changed: ${count}`)
    }, [count])

    const stepvalue = 5

    const incrementByStep = () => {
        setCount(prev => prev + stepvalue)
    }
    const reset = () => {
        setCount(0)
    }

    return (
        <div>
            <h2>Advanced Counter</h2>

            <p>Count: {count}</p>
            <button onClick={decrement}>-</button>
            <button onClick={increment}>+</button>
            <button onClick={incrementByStep}>+{stepvalue}</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}
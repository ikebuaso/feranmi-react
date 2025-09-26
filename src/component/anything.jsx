
import {useState} from "react"

const handleClick = () => {
    alert("its clicked")
};

function Anything () {
    const [count, setCount] = useState(0)
    return(
        <div>
            <p>You clicked {count} times</p>
            <button onClick={() => setCount (count+ 1)}>click me</button> <br />

            <button onClick={handleClick}>Check</button>
            {/* Access Event data*/}
            <input onChange={(e) => console.log(e.target.value)}/>
            {/* passing argument*/}
            <button onClick={() => deleteItem(item.id)}>Delete</button>
        </div>
    )
}

export default Anything


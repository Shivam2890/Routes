import React from 'react'

const Child = React.memo(({ count, updateCount }) => {
    console.log("Child rerender")
    return (
        <div>
            <h2>Child</h2>
            <button onClick={() => updateCount("sub")}>Substract</button>
            <h2>Count : {count}</h2>
            <button onClick={() => updateCount("add")}>Addition</button>
        </div>
    )
})




export default Child
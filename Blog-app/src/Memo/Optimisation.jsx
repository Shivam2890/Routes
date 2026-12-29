import React, { use, useCallback, useMemo, useState } from 'react'
import Child from './Child'

const Optimisation = () => {
    const [input, setInput] = useState("")
    const [count, setCount] = useState(0)
    const [employeDetails, setEmployeDetails] = useState([
        { name: "Eren", salary: 400000 },
        { name: "Goku", salary: 800000 },
        { name: "luffy", salary: 300000 }
    ])

    const updateCount = useCallback((action) => {
        if (action == "add") {
            setCount(count + 1)
        } else {
            setCount(count - 1)
        }
    }, [count])

    const getSalaries = useMemo(() => {
        console.log("heavy Calculation")

        let totalSalary = 0;
        employeDetails.forEach((emp) => {
            totalSalary += emp.salary
        })

        return totalSalary
    }, [employeDetails])

    console.log(employeDetails)

    function addEmployeDetails() {
        const allDetail = [...employeDetails]
        const shivamData = { name: "Shivam", salary: 100 }
        allDetail.push(shivamData)
        setEmployeDetails(allDetail)
    }

    console.log("Parent rerender")
    return (
        <div>
            Optimisation
            <input className='bg-amber-300' type="text" value={input} onChange={(e) => setInput(e.target.value)} />
            <button onClick={addEmployeDetails}>Add Empolyee</button>
            <Child count={count} updateCount={updateCount} />
        </div >
    )
}

export default Optimisation
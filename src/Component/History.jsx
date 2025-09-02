import React from "react";
import ExpenseItem from "./ExpenseItem.jsx"

function History(props){
    return(
    <div className="history">
        <h1>History</h1>
       { props.expense.map((item)=>(

        <ExpenseItem key={item.id} expense={item}/>

       ))
       }
    </div>

    )
}

export default History
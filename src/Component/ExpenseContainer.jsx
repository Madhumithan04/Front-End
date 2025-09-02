import React, { use, useState } from "react";
import Form from "./Form";
import {v4 as uid} from 'uuid'
import History from "./History.jsx"
import BalanceContainer from "./BalanceContainer.jsx"
import Open from "./Open.jsx";


function ExpenseContainer(){


    const EXPENSE=[{
        id:uid(),
        title:"Food",
        amount:50
    },{
        id:uid(),
        title:"Transport",
        amount:20
    }]



    const [expense,setExpense]=useState(EXPENSE)

    function addExpense(title, amount){
        setExpense([...expense, {id:uid(), title,amount}])
        console.log(expense);

    }
    function deleteExpense(id){
   setExpense(expense.filter((item)=>item.id != id))

    
  }

    return(
        <div className="expense-container">
        <h1>Expense Tracker</h1>
        <BalanceContainer expense={expense}/>
        <Form addExpense={addExpense}/>
        
        <History expense={expense} deleteExpense={deleteExpense}/>
       
        
        </div>
    )
}
export default ExpenseContainer
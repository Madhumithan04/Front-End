import React from "react";
import ExpenseContainer from "./ExpenseContainer";
import {Link } from 'react-router-dom';


function Open(){
   return(
    <>
    <h1>Hello Welcome...!</h1>
    <Link to= {"/button"} > <button>Follow me</button></Link> 
   </>
    
        )
    }
    export default Open
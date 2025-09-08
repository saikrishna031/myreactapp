import { useState, useEffect } from "react";
import React from "react";

function MyNav() {

    console.log("App component Rendered!!")
    let [resourseType, setResourceType]=useState('Home')
    useEffect(()=>{
    console.log(resourseType);},
    [resourseType]
)
    return <div>

        <button onClick={()=>{setResourceType("Home")}}>Home</button>
        <button onClick={()=>{setResourceType("About")}}>About</button>
        <button onClick={()=>{setResourceType("Contact")}}>Contact</button>
    
        <h2>{resourseType}</h2>
    </div>
    
}

export default MyNav
import { useState } from 'react'
import LikeButtons from './LikeButton'
import MyNav from './Navigation'
import './App.css'


function ConCheck({condition}) {
  return <div>
    {condition? <h2>This is True Condition</h2> :<h3>This is False Condition!!</h3>}
  </div>

  
}
function Name(props){
  return <>
  <h1>My name is {props.name} and age is {props.age}</h1>
  
  </>

}
function Title(){
  return <h1>My Title</h1>
}

function Description(){
  return <h2>This is my description</h2>
}

function AgeCheck(props){

return <div>
    {props.age1>=18 ? <h2>You are eligible</h2> :<h3>You are not eligible!</h3>}
  </div>

}
function App() {
  const [count, setCount] = useState(0)

  
  return<>
 
 {/* <Name name="Pratyush" age={24+1}/>
 <Name name="Krishna"/>
 <Name name="Yashwant"/>
 <Name age={24+1}/>

    <ConCheck condition={true}/>
    <ConCheck condition={false}/>

    <AgeCheck age1={18}/> */}
    <LikeButtons/>
    {/* <Title/>
    <Description/>
    <Product/> */}
    <MyNav/>
  </>
    
  

    }

export default App

export {Title,Description}


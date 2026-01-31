import Card from './components/Card'
import { useState,useEffect } from 'react';
import './App.css'

function App() {
    const[img,setImg]=useState([]);
   async function gall(){
    const res= await fetch("https://picsum.photos/v2/list")
    const data= await res.json()
    setImg(data)
   }
   useEffect(()=>{
   gall();
   })
   
 
  return (
    <>
    <div>
     <h1 className='text-white text-center text-3xl uppercase bg-black'>Gallery</h1>
     <div className="main  flex flex-wrap justify-between bg-black shadow-white items-center ">
       {
          img.map((item)=>{
            return <Card url={item.download_url} name={item.author}/>
          })
       } 
     </div>
     </div>
    </>
  )
}

export default App

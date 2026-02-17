import React from 'react'
import { useState } from 'react';
import CreateUser from './CreateUser';
import AllUsers from './AllUsers'; 
import { Toaster } from 'react-hot-toast';
import { Outlet  } from 'react-router-dom'; //used for displaying children routes  
import {NavLink } from 'react-router-dom';
const Dashboard = () => {
  const[currentTab,setCurrentTab]=useState("createEmp");

  return (
   <>
<main className='h-screen w-full flex'>
   <Toaster/>
   <aside className="h-full w-3/12 bg-violet-600 text-white" > 
   <h2 className="text-white font-extrabold text-center p-2">Dashboard</h2>
   <div>

<NavLink  to="/" className={({isActive})=>{
      return `${isActive?"bg-white text-black ":"text-white"}  px-3 py-1 m-1 gap-2 hover:bg-violet-200 hover:text-black rounded transition delay-75 duration-300 ease-in-out cursor pointer font-semibold flex items-center`

   }}>


   
   {/* <div  onClick={()=>{setCurrentTab("createEmp")}}className={`${currentTab=="createEmpl" && "bg-white text-black"} text-[13px] px-3 py-1 m-1 hover:bg-violet-200 hover:text-black  rounded transition delay-75 duration-300 ease-in-out cursor pointer font-semibold`}>Create Employee
  
</div> */}

   Create Employee
  

</NavLink>


   </div>
   
<div>

<NavLink to="all-emp" className={({isActive})=>{
   return `${isActive?"bg-white text-black ":"text-white"} text-[13px] px-3 py-1 m-1 hover:bg-violet-200 hover:text-black rounded transition delay-75 duration-300 ease-in-out cursor pointer font-semibold flex items-center gap-2`
   
}}>
{/* 
<div onClick={()=>{setCurrentTab("allEmp")}}className={`${currentTab=="allEmp" && "bg-white text-black"} text-[13px] px-3 py-1 m-1 hover:bg-violet-200 hover:text-black rounded transition delay-75 duration-300 ease-in-out cursor pointer font-semibold`}>All Employees</div> */}


All Employees

</NavLink>

</div>

   </aside>
   <section className="h-full w-3/4 bg-white">


{/* {currentTab=="createEmp" && <CreateUser/>}
{currentTab=="allEmp" && <AllUsers/>} */}
     <Outlet/>
   </section>
   </main>



   </>
  )
}

export default Dashboard

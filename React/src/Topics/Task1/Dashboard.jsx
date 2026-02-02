import React from 'react'
import { useState } from 'react';
import CreateUser from './CreateUser';
import AllUsers from './AllUsers';
const Dashboard = () => {
  const[currentTab,setCurrentTab]=useState("createEmp");

  return (
   <>
<main className='h-screen w-full flex'>
   <aside className="h-full w-3/12 bg-violet-600 text-white" > 
   <h2 className="text-white font-extrabold text-center p-2">Dashboard</h2>
   <div  onClick={()=>{setCurrentTab("createEmp")}}className={`${currentTab=="createEmpl" && "bg-white text-black"}text-[13px] px-3 py-1 m-1 hover:bg-violet-200 hover:text-black  rounded transition delay-75 duration-300 ease-in-out cursor pointer font-semibold`}>Create Employee
  
</div>
<div onClick={()=>{setCurrentTab("allEmp")}}className={`${currentTab=="allEmp" && "bg-white text-black"}text-[13px] px-3 py-1 m-1 hover:bg-violet-200 hover:text-black rounded transition delay-75 duration-300 ease-in-out cursor pointer font-semibold`}>All Employees</div>
   </aside>
   <section className="h-full w-3/4 bg-white">
{currentTab=="createEmp" && <CreateUser/>}
{currentTab=="allEmp" && <AllUsers/>}
     
   </section>
   </main>



   </>
  )
}

export default Dashboard

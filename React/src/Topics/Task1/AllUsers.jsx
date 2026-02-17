import React, { useEffect,useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
const AllUsers = () => {
  const  [employees,setEmployees] =useState([]);

   async function getEmployees(){
  const response=await axios.get("http://localhost:8001/employees");
  setEmployees(response.data);

    }
    useEffect(()=>{
getEmployees();
    },[]);


async function handleDeleteEmployee(id){
try{
let resp=await axios.delete(`http://localhost:8001/employees/${id}`);
console.log(resp);
if(resp.status===200)
{toast.success("employee deleted successfully");
  getEmployees();

}



}
catch(error)
{
  toast.error("unable to delete ")
}
}





  return (


   
    <div>
      <h1>All Employees</h1>
     <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
  {employees.map((emp) => {
     let { firstname, middlename, lastname, email, mobilenumber, id } =
                emp;
    return (
        
      <div 
        key={id} 
        className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
      >
        
        <div className="bg-blue-50 p-4 border-b border-gray-100">
          <h2 className="text-xl font-bold text-blue-600 capitalize">
            {emp.firstname} {emp.middlename} {emp.lastname}
          </h2>
          <p className="text-sm text-gray-500">{emp.email}</p>
        </div>

    
        <div className="p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400 font-medium">Status:</span>
            <span className="text-gray-700">{emp.martialstatus}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400 font-medium">Birthday:</span>
            <span className="text-gray-700">{emp.dob}</span>
          </div>
          
          <hr className="my-2 border-gray-100" />
          
    
          <div className="text-sm text-gray-600 italic">
            <p className="font-semibold not-italic text-gray-400 mb-1">Address:</p>
            <p>{emp.street}</p>
            <p>{emp.city}, {emp.state} {emp.zipcode}</p>
            <p className="uppercase tracking-wider text-xs font-bold">{emp.country}</p>

<Link to={`/edit-emp/${id}`}>
<button className="py=-0.5  px-4 border cursor-pointer  font-semibold border-gray-300 hover:border-amber-300 hover:text-amber-300 rounded ">Edit </button>
</Link>
            
              <button  onClick={()=>{
                handleDeleteEmployee(id)
              }}className="py=-0.5  px-4 border cursor-pointer  font-semibold border-gray-300 hover:border-red-300 hover:text-red-300 rounded ms-2">Delete </button>



          </div>
        </div>
      </div>
    );
  })}
</main>
 
    </div>
  )
}

export default AllUsers

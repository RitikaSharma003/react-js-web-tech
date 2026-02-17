import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams , useNavigate} from "react-router-dom";

const EditUser = () => {

    const [ formData,setFormData]=useState({
       firstname:"",
       middlename:"",
       lastname:"",
       maritalstatus:"",
       dob:"",
       email:"",
       mobilenumber:"",
       city:"",
       street:"",
       state:"",
       country:"",
       zipcode:"",
   
   
     });
   const params=useParams();
   console.log(params);
   const navigate=useNavigate();

   
     const handleChange=(e)=>{
   let {name,value}=e.target ;
   setFormData({...formData,[name]:value});
   
     };

     async function getUpdateEmp(){
        try{
            let resp=await axios.get(`http://localhost:8001/employees/${params.id}`);
console.log(resp.data);
setFormData(resp.data);

        }catch(error)
        {
console.log(error);

        }
     }


     useEffect(()=>{
      getUpdateEmp();


     },[]);

 const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);

  try {
       let resp = await axios.put(`http://localhost:8001/employees/${params.id}` , formData)
       console.log(resp);
       if (resp.status === 200) {
         toast.success("Employee Updated")
         navigate("/all-emp")
       }
    } catch (error) {
        console.log(error);
    }
  };


      
  return (
   
  
    <section className="p-2">
      <div className="border border-gray-200">
  <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl p-6 border-t-8 border-blue-600">
    
    <div className="flex items-center gap-4 mb-6">
      <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white text-[10px] font-bold text-center leading-tight">
        YOUR LOGO HERE
      </div>
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Employee Registration Form</h1>
        <p className="text-xs text-gray-500">Please fill out the form for the HR department.</p>
      </div>
    </div>

    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-3 sm:col-span-1">
          <label className="block text-xs font-semibold text-gray-700 mb-1">First Name</label>
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="First Name" name="firstname" value={formData.firstname} onChange={handleChange}/>
        </div>
        <div className="col-span-3 sm:col-span-1">
          <label className="block text-xs font-semibold text-gray-700 mb-1">Middle Name</label>
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Middle Name"  name="middlename" value={formData.middlename} onChange={handleChange}/>
        </div>
        <div className="col-span-3 sm:col-span-1">
          <label className="block text-xs font-semibold text-gray-700 mb-1">Last Name</label>
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Last Name"  name="lastname" value={formData.lasttname} onChange={handleChange}/>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Marital Status</label>
          <select className="w-full p-2 text-sm border border-gray-300 rounded bg-white"  name="maritalstatus" value={formData.maritalstatus} onChange={handleChange}>
            <option>Select status</option>
            <option>Single</option>
            <option>Married</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1"   >Date of Birth</label>
          <input type="date" className="w-full p-2 text-sm border border-gray-300 rounded" name="dob" value={formData.dob} onChange={handleChange}/>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1"  >E-mail</label>
          <input type="email" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="email@example.com"  name="email" value={formData.email} onChange={handleChange}/>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1"  >Mobile Number <span className="text-red-500">*</span></label>
          <input type="tel" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="+1 (555) 000-0000"  name="mobilenumber" value={formData.mobilenumber} onChange={handleChange}/>
        </div>
      </div>

      <div className="space-y-3 pt-2 border-t border-gray-100">
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider"      >Home Address</label>
        <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="Street Address"  name="street" value={formData.street} onChange={handleChange}/>
        
        <div className="grid grid-cols-2 gap-3">
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="City" name="city" value={formData.city} onChange={handleChange}/>
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="State / Province" name="state" value={formData.state} onChange={handleChange}/>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="Country" name="country" value={formData.country} onChange={handleChange}/>
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="ZIP Code" name="zipcode" value={formData.zipcode} onChange={handleChange}/>
        </div>
      </div>

      <button  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded transition duration-200 mt-4 uppercase tracking-widest text-sm">
      Update
      </button>
    </form>
  </div>
</div>
    </section>

  )
}

export default EditUser;

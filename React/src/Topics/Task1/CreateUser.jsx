import React from 'react'

const CreateUser = () => {
  return (
    <>
  
    <section classNameName="p-2">
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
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

    <form className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-3 sm:col-span-1">
          <label className="block text-xs font-semibold text-gray-700 mb-1">First Name</label>
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="First Name"/>
        </div>
        <div className="col-span-3 sm:col-span-1">
          <label className="block text-xs font-semibold text-gray-700 mb-1">Middle Name</label>
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Middle Name"/>
        </div>
        <div className="col-span-3 sm:col-span-1">
          <label className="block text-xs font-semibold text-gray-700 mb-1">Last Name</label>
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Last Name"/>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Marital Status</label>
          <select className="w-full p-2 text-sm border border-gray-300 rounded bg-white">
            <option>Select status</option>
            <option>Single</option>
            <option>Married</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Date of Birth</label>
          <input type="date" className="w-full p-2 text-sm border border-gray-300 rounded"/>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">E-mail</label>
          <input type="email" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="email@example.com"/>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile Number <span className="text-red-500">*</span></label>
          <input type="tel" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="+1 (555) 000-0000"/>
        </div>
      </div>

      <div className="space-y-3 pt-2 border-t border-gray-100">
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Home Address</label>
        <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="Street Address"/>
        
        <div className="grid grid-cols-2 gap-3">
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="City"/>
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="State / Province"/>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="Country"/>
          <input type="text" className="w-full p-2 text-sm border border-gray-300 rounded" placeholder="ZIP Code"/>
        </div>
      </div>

      <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded transition duration-200 mt-4 uppercase tracking-widest text-sm">
        Register Me
      </button>
    </form>
  </div>
</div>
    </section>

      </>
  )
}

export default CreateUser

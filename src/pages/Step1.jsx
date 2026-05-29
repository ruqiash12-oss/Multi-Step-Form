import { useState } from "react";
import Container from "../components/Container"
import FormNavigation from "../components/Navigation/FormNavigation";
import { useNavigate } from "react-router-dom";
export default function Step1({ personalInfo, setPersonalInfo  }) {
  const navigate = useNavigate();
  const [errors,setErrors] = useState({name: "", email: "", phone: ""});
  const handleChange = (e) => {
    const {id ,value} =e.target;
    setPersonalInfo({ ...personalInfo, [id] : value });
    if(errors[id]){
      setErrors({...errors, [id]: ""});
    }
  }
  const errorsHanlde = () => {
    let localErrors = {name: "", email: "", phone: ""};
    let isValid = true;
    if(!personalInfo.name){
      localErrors.name = "Name is required";
      isValid = false;
    }
    if(!personalInfo.email){
      localErrors.email = "Email is required";
      isValid = false;
    } else if(!/\S+@\S+\.\S+/.test(personalInfo.email)){
      localErrors.email = "Email is invalid";
      isValid = false;
    }
    if(!personalInfo.phone){
      localErrors.phone = "Phone number is required";
      isValid = false;
    }else if (personalInfo.phone.length < 10){
      localErrors.phone = "Phone number must be at least 10 digits";
      isValid = false;
    }
    setErrors(localErrors);
    return isValid;
  };
  const nextStep = () => {
    const isVaild = errorsHanlde();
    if(isVaild){
      navigate("/step2");
    }
  }
  return (
    <Container>
        <div>
          <h1 className="text-2xl font-bold text-blue-950">Personal info</h1>
          <p className="text-gray-500 mb-6">Please provide your name, email address, and phone number.</p>
          
          <form className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex justify-between">
                <label htmlFor="name" className="text-blue-950 font-medium text-sm">Name</label>
              {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name}</span>}
              </div>
              <input 
                type="text" 
                id="name" 
                className={`border rounded-md p-2 focus:outline-blue-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`} 
                placeholder="e.g. Stephen King" 
                value={personalInfo.name || ""} 
                onChange={handleChange} 
              />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between">
                <label htmlFor="email" className="text-blue-950 font-medium text-sm">Email Address</label>
                {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email}</span>}
              </div>     
              <input 
                type="email" 
                id="email" 
                className={`border rounded-md p-2 focus:outline-blue-500 ${errors.email ? 'border-red-500' : 'border-gray-300'}`} 
                placeholder="e.g. stephenking@lorem.com" 
                value={personalInfo.email || ""} 
                onChange={handleChange} 
              />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between">
                <label htmlFor="phone" className="text-blue-950 font-medium text-sm">Phone Number</label>
                {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone}</span>}
              </div>
              <input 
                type="tel" 
                id="phone" 
                className={`border rounded-md p-2 focus:outline-blue-500 ${errors.phone ? 'border-red-500' : 'border-gray-300'}`} 
                placeholder="e.g. 123-456-7890" 
                value={personalInfo.phone || ""} 
                onChange={handleChange} 
              /> 
            </div>
          </form>
        </div>
        <div className="fixed bottom-0 left-0 w-full p-4 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] md:shadow-none md:static md:p-0 z-50">
          <FormNavigation onClick={nextStep} />
        </div>
    </Container>
  );
}

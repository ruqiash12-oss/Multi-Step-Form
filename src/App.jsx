import { useState } from "react";
import ArcadeIcon from '/images/icon-arcade.svg';
import AdvancedIcon from '/images/icon-advanced.svg';
import ProIcon from '/images/icon-pro.svg';
import Step1 from './pages/Step1'
import Step2 from './pages/Step2'
import Step3 from './pages/Step3'
import Step4 from './pages/Step4'
import ThanksPage from './pages/ThanksPage'
import { BrowserRouter ,Routes, Route } from 'react-router-dom'
function App() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [personalInfo, setPersonalInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const plansData = {
    yearly:[
    {img: {src: ArcadeIcon}, value: "arcade", label: "Arcade ", price: 90 ,offer: "2 months free"},
    {img: {src: AdvancedIcon}, value: "advanced", label: "Advanced ", price: 120 ,offer: "2 months free"},
    {img: {src: ProIcon}, value: "pro", label: "Pro ", price: 150 ,offer: "2 months free"},
  ],
    monthly:[
    {img: {src: ArcadeIcon}, value: "arcade", label: "Arcade ", price: 9},
    {img: {src: AdvancedIcon}, value: "advanced", label: "Advanced ", price: 12},
    {img: {src: ProIcon}, value: "pro", label: "Pro ", price: 15},
  ]
  };
  const addOns = [
      { id: 1, name: "Online service", description: "Access to multiplayer games", price: 1 },
      { id: 2, name: "Larger storage", description: "Extra 1TB of cloud save", price: 2 },
      { id: 3, name: "Customizable profile", description: "Custom theme on your profile", price: 2 },
    ];
  return(
     <div className=" flex flex-col md:items-center md:justify-center min-h-screen bg-gray-100 md:p-4">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Step1 personalInfo={personalInfo} setPersonalInfo={setPersonalInfo} />} />
          <Route path="/step2" element={<Step2 isAnnual={isAnnual} setIsAnnual={setIsAnnual} selectedPlan ={selectedPlan} setSelectedPlan={setSelectedPlan} plansData={plansData} />} />
          <Route path="/step3" element={<Step3 isAnnual={isAnnual} addOns={addOns} selectedAddOns={selectedAddOns} setSelectedAddOns={setSelectedAddOns} />} />
          <Route path="/step4" element={<Step4 isAnnual={isAnnual} plansData={plansData} selectedPlan={selectedPlan} addOns={addOns} selectedAddOns={selectedAddOns} />} />
          <Route path="/thanksPage" element={<ThanksPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App
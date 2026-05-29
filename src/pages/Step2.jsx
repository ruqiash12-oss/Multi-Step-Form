import Container from "../components/Container"
import FormNavigation from "../components/Navigation/FormNavigation";
export default function Step2({ isAnnual , setIsAnnual,selectedPlan ,setSelectedPlan,plansData }) {
  const currentOptions = isAnnual ? plansData.yearly : plansData.monthly;
  return (
    <Container>
          <div>
            <h1 className="text-2xl font-bold text-blue-950">Select Your Plan</h1>
            <p className="text-gray-500 mb-6">You have the option of monthly or yearly billing.</p>
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              {currentOptions.map((option) => {
                const isSelected = selectedPlan === option.value;
                return (
                  <div 
                    key={option.value} 
                    onClick={() => setSelectedPlan(option.value)}
                    className={` flex-1 border rounded-md p-4 cursor-pointer transition-colors ${
                      isSelected ? 'border-purplish-blue bg-blue-100' : 'border-gray-300 hover:border-purplish-blue'
                    }`}
                  >
                    <div className="flex md:flex-col   h-full gap-3 md:gap-10">
                      <img src={option.img.src} alt={`${option.label} icon`} className="w-10 h-10 self-center" />
                      <input 
                        type="radio" 
                        name="plan" 
                        id={option.value} 
                        className="sr-only" 
                        checked={isSelected}
                        onChange={() => {}} 
                      />   
                      <div>
                        <label htmlFor={option.value} className="text-gray-800 font-bold block cursor-pointer">{option.label}</label>
                        <p className="text-gray-400 text-sm">${option.price}/{isAnnual ? 'yr' : 'mo'}</p>
                        {isAnnual && option.offer && (
                          <p className="text-blue-900 text-xs font-medium mt-1">{option.offer}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-center mb-8 bg-alabaster p-3 rounded-md bg-gray-100">
              <span className={`mr-3 text-sm font-bold ${!isAnnual ? 'text-blue-900' : 'text-gray-400'}`}>Monthly</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={isAnnual}
                  onChange={() => setIsAnnual(!isAnnual)}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-900"></div>
              </label>
              <span className={`ml-3 text-sm font-bold ${isAnnual ? 'text-blue-900' : 'text-gray-400'}`}>Yearly</span>
            </div>
          </div>
          <div className="fixed bottom-0 left-0 w-full p-4 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] md:shadow-none md:static md:p-0 z-50">
          <FormNavigation backLink="/" nextLink="/step3" />
          </div>
    </Container>
  );
}
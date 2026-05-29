import Container from "../components/Container"
import FormNavigation from "../components/Navigation/FormNavigation";
export default function Step3({ isAnnual, addOns, selectedAddOns, setSelectedAddOns }) {
  return (
    <Container>
          <div>
            <h1 className="text-2xl font-bold text-blue-950">Pick add-ons</h1>
            <p className="text-gray-500 mb-6">Add-ons help enhance your gaming experience.</p>
          </div>
          <div className="space-y-4">
            {addOns.map((addOn) => {
              const isSelected = selectedAddOns.includes(addOn.id);
              return (
              <div key={addOn.id} 
                    onClick={() => {
                      if (isSelected) {
                        setSelectedAddOns(selectedAddOns.filter(id => id !== addOn.id));
                      } else {
                        setSelectedAddOns([...selectedAddOns, addOn.id]);
                      }
                    }} 
                    className={`flex items-center justify-between  flex-1 border rounded-md p-4 cursor-pointer transition-colors ${
                      isSelected ? 'border-purplish-blue bg-magnolia bg-opacity-30 bg-blue-100' : 'border-gray-300  hover:border-purplish-blue'}`}>
                <input 
                        type="checkbox" 
                        name="addOns" 
                        id={addOn.id} 
                        className="appearance-none w-5 h-5 border border-gray-300 rounded bg-white 
                        checked:bg-blue-700 checked:border-blue-700 
                        checked:bg-[url('/images/icon-checkmark.svg')] bg-no-repeat bg-center bg-[size:12px_12px]
                        transition-all cursor-pointer" 
                        checked={isSelected}
                        onChange={() => {}} 
                      />
                <div>
                  <h3 className="font-bold text-gray-800">{addOn.name}</h3>
                  <p className="text-gray-500 text-sm">{addOn.description}</p>
                </div>
                {isAnnual ? (
                  <span className="text-blue-800 font-medium">+${addOn.price * 10}/yr</span>
                ) : (
                  <span className="text-purple-500 font-medium">+${addOn.price}/mo</span>
                )}
              </div>
              );
            })} 
          </div>   
           <div className="fixed bottom-0 left-0 w-full p-4 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] md:shadow-none md:static md:p-0 z-50">
            <FormNavigation backLink="/step2" nextLink="/step4" />
          </div>
      </Container>
  );
}
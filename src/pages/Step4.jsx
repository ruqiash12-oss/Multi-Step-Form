import Container from "../components/Container"
import FormNavigation from "../components/Navigation/FormNavigation";
import { Link } from "react-router-dom";
export default function Step4({ isAnnual, plansData, selectedPlan, addOns, selectedAddOns }) {
  const currentPlan = isAnnual ? plansData.yearly : plansData.monthly;
  const selectedPlanData = currentPlan.find(plan => plan.value === selectedPlan);
  const planPrice = selectedPlanData ? selectedPlanData.price : 0;
  const addOnsTotal = addOns.reduce((total, addon) => {
    if (selectedAddOns.includes(addon.id)) {
      const addOnPrice = isAnnual ? addon.price * 10 : addon.price;
      return total + addOnPrice;
    }
    return total;
  }, 0);
  const totalPrice = planPrice + addOnsTotal;
  return (
    <Container>
          <div>
            <h1 className="text-2xl font-bold text-blue-950">Finishing up</h1>
            <p className="text-gray-500 mb-6">Double-check everything looks OK before confirming.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-gray-800">
                {selectedPlanData?.label} ({isAnnual ? "Yearly" : "Monthly"})
              </span>
              <span className="font-bold text-gray-800">
                ${planPrice}/{isAnnual ? "yr" : "mo"}
              </span>
            </div>
            <Link to="/step2" className="text-blue-500 text-sm hover:underline">Change</Link>
            <hr className="my-4 text-gray-300" />
            {addOns.map(addon => {
              if (selectedAddOns.includes(addon.id)) {
                const price = isAnnual ? addon.price * 10 : addon.price;
                return (
                  <div key={addon.id} className="flex justify-between items-center text-gray-500 text-sm my-2">
                    <span>{addon.name}</span>
                    <span className="text-gray-800 font-medium">+${price}/{isAnnual ? "yr" : "mo"}</span>
                  </div>
                );
              }
              return null;
            })}
          </div>
          <div className="flex justify-between items-center px-6 mb-6">
            <span className="text-gray-500">Total (per {isAnnual ? "year" : "month"})</span>
            <span className="text-xl font-bold text-blue-800">
              +${totalPrice}/{isAnnual ? "yr" : "mo"}
            </span>
          </div>
          <div className="fixed bottom-0 left-0 w-full p-4 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] md:shadow-none md:static md:p-0 z-50">
          <FormNavigation backLink="/step3" nextLink="/thanksPage" lastStep={true} />
          </div>
      </Container>
  );
}
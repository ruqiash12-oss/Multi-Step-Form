import { useLocation } from "react-router-dom";
export default function StepsSection() {
  const location = useLocation();
  const getCurrentStep = () => {
    switch (location.pathname) {
      case "/": return 1;
      case "/step2": return 2;
      case "/step3": return 3;
      case "/step4": return 4;
      case "/thanksPage": return 4;
      default: return 1;
    }
  };
  const currentStep = getCurrentStep();
  const steps = [
    { number: 1, title: "YOUR INFO" },
    { number: 2, title: "SELECT PLAN" },
    { number: 3, title: "ADD-ONS" },
    { number: 4, title: "SUMMARY" },
  ];
  return (
    <div className="bg-[url('/images/bg-sidebar-mobile.svg')] md:bg-[url('/images/bg-sidebar-desktop.svg')] md:rounded-lg bg-cover bg-center h-full w-full p-6 relative">
      <div className="flex md:flex-col gap-6 justify-center md:justify-start px-2 py-4 h-full">
        {steps.map((step) => (
        <div key={step.number} className="flex items-center gap-4">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border transition-colors duration-300 ${
              currentStep === step.number
                ? "bg-blue-100 text-blue-900 border-blue-100"
                : "bg-transparent text-white border-white"
            }`}
          >
            {step.number}
          </div>
          <div className="hidden md:block">
            <p className="text-xs text-gray-300 font-light">STEP {step.number}</p>
            <p className="text-blue-50 text-sm font-bold tracking-wider">{step.title}</p>
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}
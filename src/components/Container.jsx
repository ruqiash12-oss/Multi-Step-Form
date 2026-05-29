import StepsSection from "./StepsSection";
export default function Container({ children ,currentStep }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 items-start md:items-stretch justify-center mx-auto md:rounded-lg md:shadow-lg bg-transparent md:bg-white max-w-4xl w-full md:h-[550px] min-h-screen md:min-h-[550px] overflow-visible md:overflow-hidden">
      <div className="md:col-span-4 h-[172px] md:h-full md:p-4 w-full">
        <StepsSection currentStep={currentStep} />
      </div>
      <div className="md:col-span-8 p-6 md:p-10 flex flex-col justify-between bg-white rounded-xl shadow-lg md:shadow-none mx-4 md:mx-0 relative z-10 top-[-65px] md:top-0 min-h-[360px] md:h-full mb-10 mt-5">
        <div className="h-full flex flex-col justify-between">
          {children}
        </div>
      </div>
    </div>
  );
}

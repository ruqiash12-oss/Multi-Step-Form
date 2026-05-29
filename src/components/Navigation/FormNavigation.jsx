import { Link } from "react-router-dom";
export default function FormNavigation({ nextLink, backLink ,lastStep,onClick}) {
  return (
    <div className="flex justify-between items-center md:mt-8 w-full">
      {backLink ? (
        <Link to={backLink} className="text-gray-400 hover:text-blue-900 font-medium transition-colors">
          Go Back
        </Link>
      ) : (
        <div /> 
      )}
      {onClick ? (
        <button
          onClick={onClick}
          
          type="button"
          className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-2 rounded-md transition-colors ml-auto"
        >
          {lastStep ? "Confirm" : "Next Step"}
        </button>
      ) : (
        <Link 
          to={nextLink} 
          className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-2 rounded-md transition-colors ml-auto"
        >
          {lastStep ? "Confirm" : "Next Step"}
        </Link>
      )}
    </div>
  );
}
import Container from "../components/Container";
import thankIcon from "/images/icon-thank-you.svg";
export default function ThanksPage() {
  return(
    <Container>
      <div className="flex flex-col items-center justify-center text-center md:p-8 mx-6 my-17 md:mx-3 md:my-auto">
        <img src={thankIcon} alt="Thank You" className="mb-6 w-15 h-15 " />
        <h1 className="text-2xl font-bold text-blue-950">Thank you!</h1>
        <p className="text-gray-500 mt-4 ">
          Thanks for confirming your subscription! We hope you have fun 
          using our platform. If you ever need support, please feel free 
          to email us at support@loremgaming.com.
        </p>
      </div>
    </Container>
  );
}
import ContactForm from "./ContactForm";
export default function Contact() {
  return (
    <>
      <div
        className="p-2 md:p-8 flex items-center justify-end min-h-svh 
      md:bg-[url('/assets/home/contact.png')] bg-end bg-left bg-no-repeat h-[50svh] w-full"
      >
        <ContactForm />
      </div>
    </>
  );
}

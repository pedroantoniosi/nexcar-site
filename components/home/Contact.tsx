import Container from "../ui/Container";
import ContactForm from "./ContactForm";
export default function Contact() {
  return (
    <>
      <section
        className=" 
      md:bg-[url('/assets/home/contact.png')] bg-end bg-left bg-no-repeat "
      >
        <Container className="md:p-8 flex items-center justify-end min-h-svh h-[50svh] w-full">
          <ContactForm />
        </Container>
      </section>
    </>
  );
}

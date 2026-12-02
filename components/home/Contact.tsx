import Container from "../ui/Container";
import ContactForm from "./ContactForm";
export default function Contact() {
  return (
    <>
      <section
        className="flex items-center bg-(--primary)
      md:bg-[url('/assets/home/contact.png')] bg-end bg-left bg-no-repeat h-[50svh] w-full"
      >
        <Container className="flex items-center justify-end ">
          <ContactForm />
        </Container>
      </section>
    </>
  );
}

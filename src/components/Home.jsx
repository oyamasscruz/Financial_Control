import Git from "../../public/git.png";
import JS from "../../public/js.png";
import ReactImg from "../../public/science.png";
import Vercel from "../../public/vercel-icon-svgrepo-com.svg";

export default function Home() {
  return (
    <section className="h-dvw bg-[#a9a67a] p-12">
      <div className="flex flex-col">
        <h2 className="text-4xl mb-6">About the App</h2>
        <p>
          I decided to create this application because I didn’t want to build
          just another pre-made project from a programming course. My goal was
          to develop something real — a practical solution for people who
          struggle with financial control. <br />
          <br />
          As I continue studying and learning new technologies, I’m gradually
          implementing new features, improving the interface, and making the
          experience easier for the user. This project is a reflection of my
          programming journey: every improvement comes from something new I’ve
          learned.
          <br />
          <br /> My objective is not only to practice building applications, but
          also to create something that can truly make a difference in someone’s
          life. Let’s solve your financial problems together!
        </p>
        <h3 className="mt-6 mb-6 text-2xl">Stacks</h3>
        <div className="flex justify-between">
          <div className="flex flex-col mr-8 items-center">
            <h4 className="text-xl mb-5">JavaScript</h4>
            <img alt="" src={JS} className="w-25" />
          </div>
          <div className="flex flex-col mr-8 items-center">
            <h4 className="text-xl mb-5">React</h4>
            <img alt="" src={ReactImg} className="w-30" />
          </div>
          <div className="flex flex-col mr-8 items-center">
            <h4 className="text-xl mb-5">Git</h4>
            <img alt="" src={Git} className="w-30" />
          </div>
          <div className="flex flex-col mr-8 items-center">
            <h4 className="text-xl mb-4">Vercel</h4>
            <img alt="" src={Vercel} className="w-30" />
          </div>
        </div>
        <p>
          For this application, I used the following technologies:
          <ul className="list-disc ml-20 mt-10">
            <li>React as the main framework;</li>
            <li>JavaScript as the core programming language;</li>
            <li>Git for version control and workflow management;</li>
            <li>Vercel for seamless and fast application deployment.</li>
          </ul>{" "}
        </p>
      </div>
    </section>
  );
}

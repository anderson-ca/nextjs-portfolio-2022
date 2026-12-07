import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-ink py-[0.5vh]">
      <ul className="my-[1.2rem] flex justify-center gap-8">
        <li>
          <a href="https://www.linkedin.com/in/anderson-du-cardoso/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Image src="/linkedin-footer.svg" alt="" width={35} height={35} />
          </a>
        </li>
        <li>
          <a href="https://github.com/anderson-ca" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Image src="/github-footer.svg" alt="" width={35} height={35} />
          </a>
        </li>
      </ul>
    </footer>
  );
}

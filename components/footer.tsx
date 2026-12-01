import Link from "next/link"
export function Footer(){return <footer className="pf-footer"><span>© {new Date().getFullYear()} Xanmoy · Built with curiosity.</span><nav aria-label="Footer links"><Link href="/projects">Projects</Link><Link href="/terminal">Terminal</Link><a href="https://github.com/xanmoy">GitHub</a><a href="https://linkedin.com/in/xanmoy">LinkedIn</a></nav></footer>}

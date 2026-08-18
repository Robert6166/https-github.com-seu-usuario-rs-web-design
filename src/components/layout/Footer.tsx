import { Instagram, Mail, MapPin } from "lucide-react";
import { CONTACT, SOLUTIONS } from "../../lib/constants";

export function Footer() {
  return (
    <footer id="contato" className="border-t border-white/5 bg-surface/40">
      <div className="section-shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2 font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-sm text-white">
              RS
            </span>
            Web Design
          </div>
          <p className="text-sm text-text-muted">
            Criação de sites e landing pages que unem design, performance e
            persuasão pra sua marca vender mais.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold">Links Rápidos</h3>
          <ul className="space-y-2 text-sm text-text-muted">
            <li><a href="#sobre" className="hover:text-text">Quem somos</a></li>
            <li><a href="#servicos" className="hover:text-text">O que criamos</a></li>
            <li><a href="#mecanismo" className="hover:text-text">Como funciona</a></li>
            <li><a href="#projetos" className="hover:text-text">Projetos</a></li>
            <li><a href="#duvidas" className="hover:text-text">Dúvidas</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold">Soluções</h3>
          <ul className="space-y-2 text-sm text-text-muted">
            {SOLUTIONS.map((s) => (
              <li key={s.title}>{s.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold">Contato</h3>
          <ul className="space-y-2 text-sm text-text-muted">
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-primary-glow" />
              {CONTACT.email}
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-primary-glow" />
              {CONTACT.location}
            </li>
            <li>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-text"
              >
                <Instagram size={16} className="text-primary-glow" />
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-5 text-center text-xs text-text-muted">
        © {new Date().getFullYear()} RS Web Design. Todos os direitos reservados.
      </div>
    </footer>
  );
}

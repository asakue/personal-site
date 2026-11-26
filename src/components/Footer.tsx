import { PROFILE, type ContactItem } from '../data/profile';
import { FadeInBlock, MaskedLineReveal, SpringArrow } from './MotionPrimitives';

interface FooterProps {
  onCopy: (value: string, label: string) => void;
  onScrollTop: () => void;
}

export function Footer({ onCopy, onScrollTop }: FooterProps) {
  const handleContactAction = (contact: ContactItem) => {
    if (contact.copyable) {
      onCopy(contact.value, contact.label);
    }
  };

  return (
    <footer
      id="contacts"
      className="border-t border-black/20 bg-[#0A0A0A] pt-20 pb-10 text-[#F4F3EF] sm:pt-28 lg:pt-32 dark:border-white/15 dark:bg-[#121215]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Inverted Studio Final Accord */}
        <div className="border-b border-white/15 pb-14 sm:pb-20">
          <div className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.09em] text-[#9A9A9F]">
            <span className="text-[#E63329] tabular-nums">04</span> / Связь
          </div>
          <h2 className="studio-headline max-w-[1200px] text-[clamp(3rem,7.6vw,7.2rem)] font-extrabold text-[#F4F3EF] [text-wrap:balance]">
            <MaskedLineReveal>Есть задача?</MaskedLineReveal>
            <MaskedLineReveal delay={0.08}>
              <span className="text-[#8E8E93]">Давайте </span>
              <em className="font-editorial font-semibold italic tracking-[-0.02em] text-[#E63329] underline decoration-[#E63329]/45 decoration-[2px] underline-offset-[5px]">
                обсудим.
              </em>
            </MaskedLineReveal>
          </h2>
        </div>

        {/* Clickable Contact Rows with Copy-on-Click & Stark Crimson Invert Hover */}
        <FadeInBlock className="divide-y divide-white/15 border-b border-white/15">
          {PROFILE.contacts.map((contact) => (
            <div
              key={contact.id}
              className="group grid grid-cols-1 items-center gap-3 py-6 transition-colors duration-150 hover:bg-[#E63329] sm:grid-cols-12 sm:gap-6 sm:px-4 sm:py-7"
            >
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#9A9A9F] transition-colors group-hover:text-white/85 sm:col-span-3">
                {contact.label}
              </div>

              <div className="sm:col-span-6">
                {contact.copyable ? (
                  <button
                    type="button"
                    onClick={() => handleContactAction(contact)}
                    className="text-left text-xl font-extrabold tracking-[-0.03em] text-[#F4F3EF] transition-colors duration-150 group-hover:text-white sm:text-2xl lg:text-[30px]"
                    title={`Скопировать ${contact.displayValue}`}
                  >
                    {contact.displayValue}
                  </button>
                ) : (
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xl font-extrabold tracking-[-0.03em] text-[#F4F3EF] transition-colors duration-150 group-hover:text-white sm:text-2xl lg:text-[30px]"
                  >
                    {contact.displayValue}
                  </a>
                )}
              </div>

              <div className="flex items-center gap-5 sm:col-span-3 sm:justify-end">
                {contact.copyable && (
                  <button
                    type="button"
                    onClick={() => handleContactAction(contact)}
                    className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#9A9A9F] transition-colors group-hover:text-white/90 hover:underline whitespace-nowrap"
                  >
                    Копировать
                  </button>
                )}

                <a
                  href={contact.href}
                  target={contact.external ? '_blank' : undefined}
                  rel={contact.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-[#F4F3EF] transition-colors group-hover:text-white whitespace-nowrap"
                >
                  <span>Открыть</span>
                  <SpringArrow />
                </a>
              </div>
            </div>
          ))}
        </FadeInBlock>

        {/* Studio Colophon Bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 font-mono text-xs uppercase tracking-[0.07em] text-[#9A9A9F] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="tabular-nums text-[#F4F3EF]">
              © {PROFILE.identity.copyrightYear} {PROFILE.identity.name} ({PROFILE.identity.handle})
            </span>
            <span aria-hidden="true" className="opacity-35">
              /
            </span>
            <span>{PROFILE.identity.city}</span>
            <span aria-hidden="true" className="opacity-35">
              /
            </span>
            <a
              href={PROFILE.identity.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#E63329]"
            >
              github.com/{PROFILE.identity.handle}
            </a>
          </div>

          <button
            type="button"
            onClick={onScrollTop}
            className="group inline-flex items-center gap-2 border border-white/20 bg-transparent px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F4F3EF] transition-colors duration-150 hover:border-[#E63329] hover:bg-[#E63329] hover:text-white whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-150 group-hover:-translate-y-0.5"
            >
              ↑
            </span>
            <span>Наверх</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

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
    <footer id="contacts" className="pt-20 pb-10 sm:pt-28 lg:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Final Accord Massive Headline */}
        <div className="border-b border-black/8 pb-14 sm:pb-20 dark:border-white/8">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#8E8E93]">
            <span className="text-[#FF4D00] tabular-nums">04</span> / Контакты
          </div>
          <h2 className="max-w-[1100px] text-[clamp(2.5rem,6.4vw,5.75rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[#111111] [text-wrap:balance] dark:text-[#F5F5F3]">
            <MaskedLineReveal>Есть задача?</MaskedLineReveal>
            <MaskedLineReveal
              delay={0.08}
              className="text-[#6E6E73] dark:text-[#8E8E93]"
            >
              Давайте обсудим.
            </MaskedLineReveal>
          </h2>
        </div>

        {/* Clickable Contact Rows with Copy-on-Click */}
        <FadeInBlock className="divide-y divide-black/8 border-b border-black/8 dark:divide-white/8 dark:border-white/8">
          {PROFILE.contacts.map((contact) => (
            <div
              key={contact.id}
              className="group grid grid-cols-1 items-center gap-3 py-6 transition-colors duration-150 hover:bg-white/70 sm:grid-cols-12 sm:gap-6 sm:px-3 sm:py-7 dark:hover:bg-[#161618]/80"
            >
              <div className="font-mono text-xs uppercase tracking-[0.08em] text-[#6E6E73] sm:col-span-3 dark:text-[#8E8E93]">
                {contact.label}
              </div>

              <div className="sm:col-span-6">
                {contact.copyable ? (
                  <button
                    type="button"
                    onClick={() => handleContactAction(contact)}
                    className="text-left text-xl font-bold tracking-[-0.03em] text-[#111111] transition-colors duration-150 hover:text-[#FF4D00] sm:text-2xl lg:text-[28px] dark:text-[#F5F5F3] dark:hover:text-[#FF4D00]"
                    title={`Скопировать ${contact.displayValue}`}
                  >
                    {contact.displayValue}
                  </button>
                ) : (
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xl font-bold tracking-[-0.03em] text-[#111111] transition-colors duration-150 hover:text-[#FF4D00] sm:text-2xl lg:text-[28px] dark:text-[#F5F5F3] dark:hover:text-[#FF4D00]"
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
                    className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#6E6E73] transition-colors hover:text-[#FF4D00] whitespace-nowrap dark:text-[#8E8E93] dark:hover:text-[#FF4D00]"
                  >
                    Копировать
                  </button>
                )}

                <a
                  href={contact.href}
                  target={contact.external ? '_blank' : undefined}
                  rel={contact.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.07em] text-[#111111] transition-colors hover:text-[#FF4D00] whitespace-nowrap dark:text-[#F5F5F3] dark:hover:text-[#FF4D00]"
                >
                  <span>Открыть</span>
                  <SpringArrow />
                </a>
              </div>
            </div>
          ))}
        </FadeInBlock>

        {/* Strict Bottom Bar: Copyright + Top Return */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 font-mono text-xs uppercase tracking-[0.07em] text-[#6E6E73] sm:flex-row sm:items-center dark:text-[#8E8E93]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="tabular-nums text-[#111111] dark:text-[#F5F5F3]">
              © {PROFILE.identity.copyrightYear} {PROFILE.identity.name}
            </span>
            <span aria-hidden="true" className="opacity-40">
              /
            </span>
            <a
              href={PROFILE.identity.repoSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FF4D00]"
            >
              github.com/{PROFILE.identity.handle}
            </a>
          </div>

          <button
            type="button"
            onClick={onScrollTop}
            className="group inline-flex items-center gap-2 border border-black/12 bg-white px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#111111] transition-colors duration-150 hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-white whitespace-nowrap dark:border-white/12 dark:bg-[#161618] dark:text-[#F5F5F3] dark:hover:border-[#FF4D00] dark:hover:bg-[#FF4D00] dark:hover:text-white"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-150 group-hover:-translate-y-0.5"
            >
              ↑
            </span>
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

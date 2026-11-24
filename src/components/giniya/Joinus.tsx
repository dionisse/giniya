import { motion } from 'framer-motion';
import { useLanguage } from '../../i18n/LanguageContext';

/**
 * Self-contained resources (Fonts, Colors, Free Image Links, SVGs, and Data)
 * All resources are kept inside the file so it works standalone on any platform.
 */
const RESOURCES = {
  googleFontsUrl:
    'https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,400;0,700;1,400;1,700&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap',
  // Humanitarian volunteers and community members portraits
  portraits: [
    'https://cdn.jiro.build/Jahid/vip+main+website+images/join+us/join+us+image+1.jpg',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/join+us/join+us+image+2.jpg',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/join+us/join+us+image+3.jpg',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/join+us/join+us+image+4.jpg',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/join+us/join+us+image+5.jpg',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/join+us/join+us+image+6.jpg',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/join+us/join+us+image+7.jpg',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/join+us/join+us+image+8.jpg',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/join+us/join+us+image+9.jpg',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/join+us/join+us+image+10.jpg',
  ],
};

interface PortraitItem {
  id: string;
  image: string;
  name: string;
  title: string;
}

const PORTRAIT_ITEMS: PortraitItem[] = [
  { id: 'portrait-1', image: RESOURCES.portraits[0], name: 'Mariam', title: 'Bénévole' },
  { id: 'portrait-2', image: RESOURCES.portraits[1], name: 'Ibrahim', title: 'Coordinateur' },
  { id: 'portrait-3', image: RESOURCES.portraits[2], name: 'Nadia', title: 'Bénévole' },
  { id: 'portrait-4', image: RESOURCES.portraits[3], name: 'Samuel', title: 'Médecin volontaire' },
  { id: 'portrait-5', image: RESOURCES.portraits[4], name: 'Aïcha', title: 'Bénévole' },
  { id: 'portrait-6', image: RESOURCES.portraits[5], name: 'Daouda', title: 'Bénévole' },
  { id: 'portrait-7', image: RESOURCES.portraits[6], name: 'Elena', title: 'Bénévole' },
  { id: 'portrait-8', image: RESOURCES.portraits[7], name: 'Kwame', title: 'Coordinateur' },
  { id: 'portrait-9', image: RESOURCES.portraits[8], name: 'Sophie', title: 'Bénévole' },
  { id: 'portrait-10', image: RESOURCES.portraits[9], name: 'Yves', title: 'Bénévole' },
];

interface PersonPosition {
  top: string;
  left: string;
  rotation: number;
  reverseDirection: boolean;
}

// Desktop standing wave chart coordinates (percentages relative to the gallery container)
const DESKTOP_POSITIONS: PersonPosition[] = [
  { top: '8%', left: '2%', rotation: 1, reverseDirection: false },
  { top: '23%', left: '20%', rotation: 1, reverseDirection: true },
  { top: '2%', left: '42%', rotation: -1, reverseDirection: true },
  { top: '20%', left: '63%', rotation: -1, reverseDirection: false },
  { top: '8%', left: '84%', rotation: 1, reverseDirection: false },
  { top: '62%', left: '8%', rotation: -1, reverseDirection: false },
  { top: '72%', left: '30%', rotation: 1, reverseDirection: true },
  { top: '68%', left: '55%', rotation: -1, reverseDirection: true },
  { top: '82%', left: '78%', rotation: 1, reverseDirection: false },
  { top: '45%', left: '95%', rotation: -1, reverseDirection: false },
];

export default function JoinUs() {
  const { t } = useLanguage();

  return (
    <>
      {/* Self-contained Google Fonts link so this section never loses typography on any platform */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link href={RESOURCES.googleFontsUrl} rel="stylesheet" />

      <section
        id="join-us"
        className="relative w-full bg-[#105235] flex flex-col items-stretch py-12 lg:py-16 xl:py-[clamp(70px,7vw,112px)] select-none"
        style={{ fontFamily: "'Instrument Sans', sans-serif" }}
      >
        {/* Top section: Label + Headline + Subtitle */}
        <div className="relative z-20 flex flex-col items-start gap-8 px-4 sm:px-6 lg:px-10 xl:px-[clamp(40px,8vw,128px)]">
          <div className="flex flex-col items-start gap-[16px] lg:gap-[20px] max-w-[930px]">
            {/* Campaign Label */}
            <div className="box-border flex flex-row items-center py-[4px] pr-[14px] pl-[10px] gap-[10px] h-[31px] bg-[#F8F5EC]/[0.04] border border-[#F8F5EC]/[0.04] rounded-[6px]">
              <div className="relative w-[20px] h-[20px] flex items-center justify-center shrink-0">
                <svg
                  width="18"
                  height="20"
                  viewBox="0 0 28 31"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[17.29px] h-[19.02px]"
                >
                  <path
                    d="M14.1 1.2C12.3 1.2 10.9 2.6 10.9 4.4C10.9 5.1 11.1 5.7 11.5 6.2C9.8 5.4 7.7 5.9 6.8 7.5C5.9 9.1 6.5 11.1 8.2 12.0C8.8 12.3 9.5 12.4 10.2 12.3C9.1 13.7 9.4 15.7 10.8 16.8C11.8 17.6 13.1 17.7 14.1 17.2C15.1 17.7 16.4 17.6 17.4 16.8C18.8 15.7 19.1 13.7 18.0 12.3C18.7 12.4 19.4 12.3 20.0 12.0C21.7 11.1 22.3 9.1 21.4 7.5C20.5 5.9 18.4 5.4 16.7 6.2C17.1 5.7 17.3 5.1 17.3 4.4C17.3 2.6 15.9 1.2 14.1 1.2ZM14.1 8.2C15.3 8.2 16.3 9.2 16.3 10.4C16.3 11.6 15.3 12.6 14.1 12.6C12.9 12.6 11.9 11.6 11.9 10.4C11.9 9.2 12.9 8.2 14.1 8.2Z"
                    fill="#F8F5EC"
                  />
                  <path
                    d="M2.6 11.0C2.2 13.8 3.1 17.3 5.4 20.1C7.1 22.1 9.4 23.7 11.9 25.2L12.7 23.1C10.7 21.7 8.9 20.2 7.6 18.4C6.5 16.9 6.0 15.2 6.1 13.5C7.1 14.6 8.5 15.5 10.1 16.1L10.8 14.2C8.6 13.3 6.8 11.8 5.4 10.1C4.4 8.9 2.9 9.3 2.6 11.0Z"
                    fill="#F8F5EC"
                  />
                  <path
                    d="M25.6 11.0C26.0 13.8 25.1 17.3 22.8 20.1C21.1 22.1 18.8 23.7 16.3 25.2L15.5 23.1C17.5 21.7 19.3 20.2 20.6 18.4C21.7 16.9 22.2 15.2 22.1 13.5C21.1 14.6 19.7 15.5 18.1 16.1L17.4 14.2C19.6 13.3 21.4 11.8 22.8 10.1C23.8 8.9 25.3 9.3 25.6 11.0Z"
                    fill="#F8F5EC"
                  />
                  <rect
                    x="4.5"
                    y="27.4"
                    width="7.3"
                    height="2.2"
                    rx="1.1"
                    transform="rotate(-8 4.5 27.4)"
                    fill="#F8F5EC"
                  />
                  <rect
                    x="16.5"
                    y="26.4"
                    width="7.3"
                    height="2.2"
                    rx="1.1"
                    transform="rotate(8 16.5 26.4)"
                    fill="#F8F5EC"
                  />
                </svg>
              </div>
              <span
                className="text-[16px] leading-[1.3] font-medium text-center text-[#F8F5EC] whitespace-nowrap"
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              >
                {t('joinus.label')}
              </span>
            </div>

            {/* Headline */}
            <h2
              className="w-full text-[38px] sm:text-[46px] md:text-[54px] lg:text-[clamp(44px,4.5vw,72px)] leading-[1] font-bold text-[#F8F5EC] flex items-start"
              style={{ fontFamily: "'Averia Serif Libre', serif" }}
            >
              {t('joinus.headline.1')} {t('joinus.headline.2')}
            </h2>

            {/* Subtitle */}
            <p
              className="w-full text-[16px] lg:text-[clamp(15px,1.125vw,18px)] leading-[1.4] tracking-[-0.03em] font-normal text-[#F8F5EC]/80"
              style={{ fontFamily: "'Instrument Sans', sans-serif" }}
            >
              {t('joinus.subtitle')}
            </p>
          </div>
        </div>

        {/* ==================== Mobile Gallery (single column, < md) ==================== */}
        <div className="relative z-10 flex md:hidden flex-col items-center gap-4 mt-10 px-4">
          {PORTRAIT_ITEMS.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="w-[200px] h-[290px] rounded-[18px] overflow-hidden bg-[#F8F5EC] shadow-[0px_14px_35px_rgba(1,13,8,0.28)] flex flex-col items-center"
            >
              <img
                src={item.image}
                alt={t('joinus.alt.portrait')}
                referrerPolicy="no-referrer"
                className="w-full h-[230px] object-cover"
              />
              <div className="flex flex-col items-center text-center gap-[2px] py-3">
                <span
                  className="text-[13px] font-semibold text-[#F8F5EC] leading-[1.3]"
                  style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                >
                  {item.name}
                </span>
                <span
                  className="text-[11px] leading-[1.3] text-[#F8F5EC]/80"
                  style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                >
                  {item.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ==================== Desktop Gallery (wave layout, md+) ==================== */}
        <div className="hidden md:block md:w-full md:h-[760px] md:mt-8 md:mx-10 xl:mx-[clamp(40px,8vw,128px)] md:bg-[#F8F5EC]/[0.04] md:rounded-[28px] overflow-hidden">
          {/* Desktop Wave Container */}
          <div className="relative w-full h-full">
            {PORTRAIT_ITEMS.map((item, idx) => {
              const pos = DESKTOP_POSITIONS[idx];
              return (
                <div
                  key={item.id}
                  className="absolute flex flex-col items-center gap-[12px] w-[clamp(110px,8vw,150px)]"
                  style={{
                    top: pos.top,
                    left: pos.left,
                    transform: `rotate(${pos.rotation}deg)`,
                  }}
                >
                  <motion.div
                    animate={{
                      x: [
                        pos.reverseDirection ? -18 : -18,
                        pos.reverseDirection ? 18 : 18,
                        pos.reverseDirection ? -18 : -18,
                      ],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-[clamp(90px,7vw,130px)] h-[clamp(130px,11vw,180px)] rounded-[18px] overflow-hidden bg-[#F8F5EC] shadow-[0px_14px_35px_rgba(1,13,8,0.28)] flex items-center justify-center"
                  >
                    <img
                      src={item.image}
                      alt={t('joinus.alt.portrait')}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <div className="flex flex-col items-center text-center gap-[2px]">
                    <span
                      className="text-[13px] font-semibold text-[#F8F5EC] leading-[1.3]"
                      style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                    >
                      {item.name}
                    </span>
                    <span
                      className="text-[11px] leading-[1.3] text-[#F8F5EC]/80"
                      style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                    >
                      {item.title}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

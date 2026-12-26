import { STORY_IMAGES } from '../config/themes';
import type { InvitationData } from '../types/invitation';
import { HairlineDivider } from './RoyalOrnament';

interface StorySectionProps {
  data: InvitationData;
}

interface StoryChapter {
  chapter: string;
  title: string;
  text: string;
  image: string;
}

export function StorySection({ data }: StorySectionProps) {
  const defaultChapters: StoryChapter[] = [
    {
      chapter: 'અધ્યાય 01',
      title: `એક હતો ${data.a}`,
      text: 'ઉત્તરાયણની અગાસી પર પતંગ ચગાવતો અને હંમેશા હસતો-રમતો છોકરો. પતંગ કપાતી રહી, પણ એનો ઉત્સાહ ક્યારેય ઓછો ન થયો.',
      image: STORY_IMAGES.kite,
    },
    {
      chapter: 'અધ્યાય 02',
      title: `એક હતી ${data.b}`,
      text: 'નવરાત્રિમાં ઘુંઘરું અને ચણિયાચોળી સાથે આખા આંગણાને ગુંજાવતી છોકરી. સંગીત રાસની તૈયારી પણ એણે જ શરૂ કરી છે!',
      image: STORY_IMAGES.garba,
    },
    {
      chapter: 'અધ્યાય 03',
      title: 'સાંજની ચા & વાતો',
      text: 'પછી દરેક સાંજે જૂના કિલ્લાની પાળી, બે કુલ્હડ ગરમાગરમ મસાલા ચા અને ક્યારેય પૂરી ન થતી મીઠી વાતો.',
      image: STORY_IMAGES.chai,
    },
    {
      chapter: 'અધ્યાય 04',
      title: 'હવે ગઠબંધન',
      text: 'બંને પરિવારના આશીર્વાદ સાથે હવે આ બે ધાગા એક અતૂટ ગાંઠ બનવા જઈ રહ્યા છે. બસ હવે આપના આગમનની જ રાહ છે.',
      image: STORY_IMAGES.gathbandhan,
    },
  ];

  // If custom story lines were passed in URL hash `st`, display them with matching artwork
  const imageCycle = [
    STORY_IMAGES.kite,
    STORY_IMAGES.garba,
    STORY_IMAGES.chai,
    STORY_IMAGES.gathbandhan,
  ];

  const chapters: StoryChapter[] =
    data.st && data.st.length > 0
      ? data.st.map((item, idx) => {
          const num = String(idx + 1).padStart(2, '0');
          if (typeof item === 'string') {
            return {
              chapter: `અધ્યાય ${num}`,
              title: defaultChapters[idx]?.title || `યાદગાર પળ ${num}`,
              text: item,
              image: imageCycle[idx % imageCycle.length],
            };
          }
          return {
            chapter: item.year || `અધ્યાય ${num}`,
            title: defaultChapters[idx]?.title || `યાદગાર પળ ${num}`,
            text: item.text,
            image: imageCycle[idx % imageCycle.length],
          };
        })
      : defaultChapters;

  return (
    <section
      id="our-story"
      aria-labelledby="story-heading"
      className="px-6 sm:px-9 py-12 text-center"
    >
      <p
        className="text-xs font-medium tracking-[0.16em]"
        style={{ color: 'var(--theme-gold-deep)' }}
      >
        અમારી કહાની
      </p>
      <h2
        id="story-heading"
        className="font-display mt-1.5 text-[28px] sm:text-[32px] font-semibold text-balance"
        style={{ color: 'var(--theme-primary-deep)' }}
      >
        બે ધાગા, એક ગાંઠ
      </h2>
      <HairlineDivider className="mt-3 mb-8" />

      <div className="space-y-6 text-left">
        {chapters.map((ch, idx) => (
          <article
            key={`${ch.chapter}-${idx}`}
            className="overflow-hidden rounded-2xl border shadow-[0_12px_30px_rgba(46,21,32,0.07)]"
            style={{
              backgroundColor: 'var(--theme-ivory)',
              borderColor: 'var(--theme-hairline)',
            }}
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#f2eadb]">
              <img
                src={ch.image}
                alt={ch.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <div className="p-5 sm:p-6">
              <p
                className="text-xs font-medium tracking-[0.14em]"
                style={{ color: 'var(--theme-gold-deep)' }}
              >
                {ch.chapter}
              </p>
              <h3
                className="font-display mt-1 text-xl sm:text-[22px] font-semibold"
                style={{ color: 'var(--theme-primary-deep)' }}
              >
                {ch.title}
              </h3>
              <p
                className="mt-2 text-sm sm:text-[15px] leading-[1.75]"
                style={{ color: 'var(--theme-ink-muted)' }}
              >
                {ch.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

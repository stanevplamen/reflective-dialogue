import { Link } from 'react-router-dom'
import { ArticleDate, BookingCTA, GlossaryTerm } from './components'

function CardFigure({ alt, caption, className = '', src }: { alt: string; caption: string; className?: string; src: string }) {
  return (
    <figure className={`article-image three-swords-artwork ${className}`}>
      <img alt={alt} loading="lazy" src={src} />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export default function ThreeOfSwordsArticle({ language = 'EN' }: { language?: 'EN' | 'BG' }) {
  const isBulgarian = language === 'BG'

  return (
    <>
      <header className="three-swords-hero">
        <img
          alt={isBulgarian
            ? 'Ботанично сърце, пронизано от три меча, сред червени листа и светъл цвят на топъл текстуриран фон.'
            : 'A botanical heart pierced by three swords, with red leaves and a pale blossom against a warm textured background.'}
          className="three-swords-hero-image"
          fetchPriority="high"
          src="/images/three-of-swords-botanical-heart-and-swords.png"
        />
        <div className="three-swords-hero-shade" />
        <div className="wrap three-swords-hero-content">
          <p className="three-swords-category">{isBulgarian ? 'ТАРО И ЮНГИАНСКА ПСИХОЛОГИЯ' : 'TAROT / JUNGIAN PERSPECTIVES'}</p>
          <h1>{isBulgarian ? 'Тройка мечове: когато истината излезе наяве' : 'The Three of Swords: When the Truth Breaks Through'}</h1>
          <p className="three-swords-subtitle">
            {isBulgarian
              ? 'Юнгианска перспектива към болезненото осъзнаване, психологическото напрежение и появата на нова гледна точка.'
              : 'A Jungian perspective on painful realisation, psychological tension and the emergence of a new perspective.'}
          </p>
        </div>
      </header>

      <article className="article-body wrap three-swords-article">
        <ArticleDate date="2026-12-15" language={language} />
        {isBulgarian ? (
          <>
            <p>Тройка мечове често се тълкува като карта на разбитото сърце, предателството и емоционалната болка. Познатият образ на сърце, пронизано от три меча, почти неизбежно ни насочва към въпросите на сърцето. Но това тълкуване може да бъде ограничено. Понякога забравяме, че в таро боята мечове представя преди всичко умствената сфера: нашите мисли, убеждения, възприятия, допускания и историите, чрез които осмисляме себе си и света.</p>
            <p>Погледната от тази перспектива, Тройка мечове не е просто карта на емоционалното страдание. Тя може да представя болезнен момент на осъзнаване: миг, в който нещо, което сме избягвали, отричали или не сме успявали да видим, внезапно става невъзможно за пренебрегване.</p>

            <h2>От двойката към тройката: раждането на трети елемент</h2>
            <p>Интересна следа към динамиката на Тройка мечове откриваме в Двойка мечове, особено в Марсилското таро.</p>
            <CardFigure
              alt="Двойка мечове от марсилското таро: два извити меча оформят пространство около цвете."
              caption="Двойка мечове, колода Squid Cake Marseille Tarot."
              className="three-swords-float-card"
              src="/images/two-of-swords-marseille.jpg"
            />
            <p>В тази карта двата меча са извити един към друг и сякаш създават защитено пространство. Между тях разцъфва цвете. За мен това е красив образ на напрежение, удържано в равновесие: две противоположни сили, гледни точки или части от нас, поместени в деликатна структура, която позволява на нещо ново да се зароди.</p>
            <p>Този образ ми напомня за централна идея в юнгианската психология: способността да удържаме напрежението между противоположностите, без да бързаме да го разрешим. Юнг изследва тази идея чрез <em><GlossaryTerm language="BG" term="transcendentFunction">трансцендентната функция</GlossaryTerm></em> — възможността от продължителната среща между противоположни тенденции да възникне нова психологическа позиция. Третото не е просто компромис между двете; то може да бъде нова перспектива, която никоя от тях не би могла да създаде сама.</p>
            <p>Тройка мечове сякаш показва какво се случва, когато това затворено пространство вече не може да удържи напрежението. Двата меча вече не са достатъчни. В картината навлиза трети, който пронизва структурата, поддържала равновесието.</p>
            <p>Преходът от две към три следователно подсказва разширяване, развитие и появата на нещо, което не може да остане затворено в предишната си форма. Скритото под повърхността внезапно се разкрива.</p>

            <h2>Болезненото осъзнаване</h2>
            <div className="three-swords-card-stack three-swords-card-stack-float" aria-label="Тройка мечове в две таро традиции">
              <CardFigure
                alt="Тройка мечове от колодата Squid Cake Marseille Tarot, с един изправен меч и растителни орнаменти."
                caption="Тройка мечове, колода Squid Cake Marseille Tarot."
                src="/images/three-of-swords-marseille.jpg"
              />
              <CardFigure
                alt="Тройка мечове от традицията Райдър–Уейт–Смит: червено сърце, пронизано от три меча под дъждовни облаци."
                caption="Тройка мечове, традиция Райдър–Уейт–Смит."
                src="/images/three-of-swords-rider-waite-smith.jpg"
              />
            </div>
            <p>Тройка мечове може да отбележи момент на болезнено осъзнаване — не непременно момента, в който за първи път срещаме истината, а момента, в който най-сетне я <em>разбираме</em>.</p>
            <p>Има разлика между това да знаем нещо интелектуално и да си позволим да го осмислим напълно. Може да сме забелязали знаците, да сме допуснали тази възможност или дори мимоходом да сме признали истината пред себе си. И все пак нещо в нас може да не е било готово да приеме последствията.</p>
            <p>А после изведнъж виждаме нещата различно. Истината достига до нас не само като идея, а с пълното си емоционално и телесно въздействие. Не можем да се върнем към удобната несигурност отпреди.</p>
            <p>Това може да бъде особено болезнено, когато съзнателно сме се предпазвали от онова, което бихме могли да открием. Може да сме поддържали идеализиран образ на друг човек, връзка, ситуация или дори на самите себе си. Понякога егото все още не е достатъчно подготвено да се срещне с действителността такава, каквато е, вместо такава, каквато ни се иска или от която имаме нужда. Отричането, рационализацията и избирателното внимание могат да съхранят усещането за стабилност, но същевременно ни задържат в представа за реалността, която може вече да не е устойчива.</p>
            <p>Когато тази защитна структура се разпадне, преживяването може да се усеща като рана. Болката може да идва не само от истината, а и от срутването на всичко, което сме изградили, за да не я виждаме.</p>

            <h2>Отвъд болката: възможността за развитие</h2>
            <p>Тройка мечове не обещава, че всяко болезнено осъзнаване веднага ще доведе до развитие. Осъзнаването е само начало. Трябва да осмислим онова, което сме открили, да скърбим за онова, което вече не може да бъде, и да решим как да продължим.</p>
            <p>Но яснотата има своя собствена стойност. Тя ни освобождава от усилието да поддържаме илюзия. Дава ни възможност да преразгледаме допусканията си, да признаем противоречията и да изградим по-честно отношение към себе си и другите.</p>
            <p className="three-swords-closing">Може би това е по-дълбоката покана на картата: да разпознаем, че психологическото развитие невинаги започва с утешително прозрение. Понякога то започва, когато истината пробие защитите, които някога са ни помагали да функционираме.</p>
            <p className="three-swords-closing">Тройка мечове ни кани да се запитаме какво най-сетне сме готови да видим — и какво ново разбиране може да се появи, когато спрем да отвръщаме поглед.</p>

            <nav aria-label="Свързани статии" className="three-swords-related">
              <p className="three-swords-category">СВЪРЗАНИ СТАТИИ</p>
              <Link to="/insights/eight-of-cups-psychic-investment">Осмица чаши: оттеглянето на психичната енергия</Link>
              <Link to="/insights/tarot-without-fortune-telling">Таро без гадания: подход за размисъл</Link>
              <Link className="article-back" to="/blog">← Към блога</Link>
            </nav>
          </>
        ) : (
          <>
            <p>The Three of Swords is often read as a card of heartbreak, betrayal and emotional pain. The familiar image of a heart pierced by three swords almost inevitably leads us towards matters of the heart. But this interpretation can be limiting. We sometimes forget that, in Tarot, the suit of Swords primarily represents the mental realm: our thoughts, beliefs, perceptions, assumptions and the stories through which we make sense of ourselves and the world.</p>
            <p>Seen from this perspective, the Three of Swords is not simply about emotional suffering. It can represent a painful moment of recognition: when something we have avoided, denied or been unable to see suddenly becomes impossible to ignore.</p>

            <h2>From the Two to the Three: The Birth of a Third</h2>
            <p>A fascinating clue to the dynamics of the Three of Swords can be found in the Two of Swords, particularly in the Tarot de Marseille.</p>
            <CardFigure
              alt="The Two of Swords from the Squid Cake Marseille Tarot deck, with two curved swords framing a flower."
              caption="Two of Swords, Squid Cake Marseille Tarot deck."
              className="three-swords-float-card"
              src="/images/two-of-swords-marseille.jpg"
            />
            <p>In this card, the two swords are curved towards one another, almost creating a protected space. Between them, a flower blooms. I find this a beautiful image of tension held in balance: two opposing forces, perspectives or parts of ourselves contained within a delicate structure, allowing something new to take shape.</p>
            <p>This image brings to mind a central idea in Jungian psychology: the capacity to hold the tension between opposites without rushing to resolve it. Jung explored this through the <em><GlossaryTerm language="EN" term="transcendentFunction">transcendent function</GlossaryTerm></em> — the possibility that a new psychological position can emerge from the sustained encounter between opposing tendencies. The third is not simply a compromise between the two; it can represent a new perspective that neither side could have produced on its own.</p>
            <p>The Three of Swords seems to show what happens when this contained space can no longer hold the tension. The two swords are no longer enough. A third enters the picture, piercing through the structure that previously held everything in balance.</p>
            <p>The movement from two to three therefore suggests expansion, development and the emergence of something that cannot remain contained in its former form. What was incubating beneath the surface is suddenly revealed.</p>

            <h2>The Painful Realisation</h2>
            <div className="three-swords-card-stack three-swords-card-stack-float" aria-label="The Three of Swords in two tarot traditions">
              <CardFigure
                alt="The Three of Swords from the Squid Cake Marseille Tarot deck, with a central upright sword and botanical ornament."
                caption="Three of Swords, Squid Cake Marseille Tarot deck."
                src="/images/three-of-swords-marseille.jpg"
              />
              <CardFigure
                alt="The Rider–Waite–Smith Three of Swords: a red heart pierced by three swords beneath rain clouds."
                caption="Three of Swords, Rider–Waite–Smith tradition."
                src="/images/three-of-swords-rider-waite-smith.jpg"
              />
            </div>
            <p>The Three of Swords can mark the moment of a painful realisation — not necessarily the moment we first encounter a truth, but the moment we finally <em>know</em> it.</p>
            <p>There is a difference between knowing something intellectually and allowing ourselves to understand it fully. We may have noticed the signs, entertained the possibility or even admitted the truth to ourselves in passing. Yet something within us may not have been ready to accept its implications.</p>
            <p>Then, suddenly, we see it differently. The truth reaches us not only as an idea but with its full emotional and bodily impact. We cannot return to the comfortable uncertainty that existed before.</p>
            <p>This can be particularly painful when we have actively protected ourselves from what we might discover. We may have maintained an idealised image of another person, a relationship, a situation or even ourselves. Sometimes the ego is not yet sufficiently prepared to face reality as it is, rather than as we need or wish it to be. Denial, rationalisation and selective attention can help preserve a sense of stability, but they also keep us suspended in a version of reality that may no longer be sustainable.</p>
            <p>When that protective structure breaks, the experience can feel like a wound. What hurts may not be the truth alone, but the collapse of everything we had built around not seeing it.</p>

            <h2>Beyond the Pain: The Possibility of Growth</h2>
            <p>The Three of Swords does not promise that every painful realisation will immediately lead to growth. Recognition is only a beginning. We still have to make sense of what we have discovered, grieve what can no longer be, and decide how to move forward.</p>
            <p>But clarity has its own value. It releases us from the effort of maintaining an illusion. It allows us to reconsider our assumptions, acknowledge contradictions and develop a more honest relationship with ourselves and others.</p>
            <p className="three-swords-closing">Perhaps this is the deeper invitation of the card: to recognise that psychological growth does not always begin with a comforting insight. Sometimes it begins when a truth breaks through the very defences that once made it possible for us to function.</p>
            <p className="three-swords-closing">The Three of Swords asks us to consider what we might finally be ready to see — and what new understanding could emerge once we stop looking away.</p>

            <nav aria-label="Related reading" className="three-swords-related">
              <p className="three-swords-category">RELATED READING</p>
              <Link to="/insights/eight-of-cups-psychic-investment">The Eight of Cups: The Withdrawal of Psychic Investment</Link>
              <Link to="/insights/tarot-without-fortune-telling">Tarot Without Fortune-Telling: What Are We Actually Doing?</Link>
              <Link className="article-back" to="/blog">← Back to the blog</Link>
            </nav>
          </>
        )}
      </article>
      <BookingCTA />
    </>
  )
}

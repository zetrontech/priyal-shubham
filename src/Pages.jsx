import { EVENTS, VENUE } from './data.js'

// Devanagari fonts (loaded in the template's style block).
export const DV_HEAD = "'Tiro Devanagari Hindi', 'Noto Serif Devanagari', serif"
export const DV_BODY = "'Noto Serif Devanagari', 'Tiro Devanagari Hindi', serif"
const MAROON = '#7a2333'

// Pages of the Priyal & Shubham card. `ui` carries the template's helpers and tokens.
export default function Pages({ ui, revealed, onReveal }) {
  const {
    q: Page, J: Frame, B: Caps, X: Script, O: Ital, G: Rule, V: Pin, Q: GaneshGlint, U: FoilGlint, ae: VenueFx,
    as: Scratch, al: Countdown, ad: Rsvp, af: Wreath, ah: Swirl, H: Letters, p, g, w, $, col, j, c,
  } = ui

  // One Hindi line that rises in as a whole (keeps the conjuncts and matras intact).
  const Hi = ({ children, size = 3.4, delay = 0, color = col.y, head, weight, style }) => (
    <p
      className="aa-r"
      style={{
        ...$(delay),
        fontFamily: head ? DV_HEAD : DV_BODY,
        fontWeight: weight ?? (head ? 400 : 500),
        fontSize: w(head ? size : size * 1.16),
        color,
        margin: 0,
        lineHeight: 1.55,
        ...style,
      }}
    >
      {children}
    </p>
  )

  const Photo = ({ src, alt, width, ratio, delay = 0, float }) => (
    <div className={`aa-r ps-frame${float ? ' ps-float' : ''}`} style={{ ...$(delay), width: w(width), aspectRatio: ratio }}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  )

  const dayPages = EVENTS.map((day, di) => (
    <Page
      key={day.id}
      id={`aa-${day.id}`}
      art={p.floral}
      flip={di % 2 ? 'x' : undefined}
      label={`कार्यक्रम ${day.date}`}
    >
      <Frame top={13} bottom={11} wash>
        <Hi size={3.3} color={col.x} delay={0.1}>॥ मांगलिक कार्यक्रम ॥</Hi>
        <Rule w={16} delay={0.3} gap={2.2} />
        <Hi head size={4.4} color={col.y} delay={0.5}>{day.weekday}</Hi>
        <Hi head size={7.4} color={col.u} delay={0.7} style={{ lineHeight: 1.3 }}>{day.date}</Hi>
        <div style={{ height: w(3.4) }} />
        {day.items.map(([name, time, tag], i) => {
          const d = 1 + 0.35 * i
          const body = (
            <>
              <Hi head size={5} color={tag ? MAROON : col.u} delay={d} style={{ lineHeight: 1.35 }}>
                {tag ? '✦ ' : ''}{name}{tag ? ' ✦' : ''}
              </Hi>
              <Hi size={3.2} color={col.x} delay={d + 0.1} style={{ lineHeight: 1.5 }}>{time}</Hi>
              {tag && (
                <span className="aa-r ps-tag" style={$(d + 0.2)}>
                  विशेष आकर्षण · देखें ↓
                </span>
              )}
            </>
          )
          return (
            <div key={name} style={{ marginTop: i ? w(2.4) : 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {tag ? (
                <a href={`#aa-${tag}`} className="ps-hl">{body}</a>
              ) : (
                body
              )}
            </div>
          )
        })}
      </Frame>
    </Page>
  ))

  return (
    <>
      {/* 1 · Ganesh, mangalam, names */}
      <Page id="aa-reveal" art={p.ganesh} overlays={<GaneshGlint />} label="निमंत्रण" eager>
        <Frame top={17} bottom={9}>
          <Hi head size={3.7} color={col.x} delay={0.2}>॥ श्री गणेशाय नमः ॥</Hi>
          <Hi size={3.2} delay={0.5} style={{ marginTop: w(1.6) }}>मंगलम् भगवान वीरो, मंगलम् गौतम प्रभु ।</Hi>
          <Hi size={3.2} delay={0.8}>मंगलम् स्थुलि भद्राद्यो, जैन धर्मोस्तु मंगलम् ॥</Hi>
          <Rule w={18} delay={1.2} gap={3} />
          <Hi size={3.3} color={col.u} delay={1.5}>स्नेही स्वजन,</Hi>
          <Hi size={3.1} delay={1.8} style={{ marginTop: w(0.8) }}>रिश्तों के प्रकाश में एक नाम निखर आया,</Hi>
          <Hi size={3.1} delay={2.1}>ईश्वर की कृपा से चिरंजीवी उभर आया ।</Hi>
          <Hi size={3.1} delay={2.4}>संबंधों की अंगूठी में एक और हीरा जड़ रहे हैं…</Hi>
          <div style={{ height: w(3) }} />
          <Script size={14} delay={3} color={col.u}>Priyal</Script>
          <Script size={6.4} delay={3.5} style={{ margin: `${w(-1)} 0` }}>weds</Script>
          <Script size={14} delay={3.9} color={col.u}>Shubham</Script>
          <div style={{ height: w(2.6) }} />
          <Hi head size={5.2} color={col.x} delay={4.6}>॥ शुभ विवाह ॥</Hi>
        </Frame>
      </Page>

      {/* 2 · Couple photo */}
      <Page id="aa-couple" art={p.floral} label="Priyal & Shubham">
        <Frame top={9} bottom={7}>
          <Photo src={p.couple1} alt="Priyal and Shubham" width={60} ratio="1066 / 1600" delay={0.2} />
          <Script size={10} delay={1} style={{ marginTop: w(3) }}>Priyal & Shubham</Script>
          <Hi size={3.3} delay={1.5}>दो परिवार, एक बंधन, एक नई शुरुआत</Hi>
        </Frame>
      </Page>

      {/* 3 · Scratch the date */}
      <Page id="aa-date" art={p.foil} overlays={<FoilGlint />} label="विवाह तिथि" eager>
        <Frame top={20} bottom={16}>
          <Hi head size={4.4} color={col.x} delay={0.1}>॥ शुभ विवाह ॥</Hi>
          <Rule w={16} delay={0.4} gap={2.6} />
          <Scratch onReveal={onReveal} />
          <div style={{ minHeight: w(25), marginTop: w(3.4), display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {revealed ? (
              <>
                <Countdown />
                <div className="aa-fadein" style={{ ...$(0.5), marginTop: w(2.6) }}>
                  <c.AddToCalendar
                    event={g}
                    fileName="priyal-shubham-wedding"
                    accent={col.x}
                    color={col.x}
                    bg="rgba(250,244,235,.7)"
                    label="Add to calendar"
                    style={{ fontFamily: j, fontWeight: 600, fontSize: w(2.9), letterSpacing: '.2em' }}
                  />
                </div>
              </>
            ) : (
              <Ital size={4} delay={1.1}>Scratch the gold to reveal our day</Ital>
            )}
          </div>
        </Frame>
      </Page>

      {/* 4 · Bride and groom with their families */}
      <Page id="aa-family" art={p.floral} flip="x" label="वर वधू">
        <Frame top={12} bottom={9} w={90} wash>
          <Hi head size={3.6} color={col.y} delay={0.2}>सौ. कां.</Hi>
          <Hi head size={10} color={MAROON} delay={0.4} style={{ lineHeight: 1.3 }}>प्रियल</Hi>
          <Hi size={2.85} delay={0.8}>सुपौत्री : स्व. श्री मांगीलालजी – मानकुंवर भण्डारी</Hi>
          <Hi size={2.85} delay={1}>सुपुत्री : संजय – सौ. सुनिता (श्वेता) भण्डारी</Hi>
          <Hi head size={6} color={col.b} delay={1.4} style={{ margin: `${w(1.6)} 0`, lineHeight: 1.2 }}>संग</Hi>
          <Hi head size={3.6} color={col.y} delay={1.8}>चि.</Hi>
          <Hi head size={10} color={MAROON} delay={2} style={{ lineHeight: 1.3 }}>शुभम</Hi>
          <Hi size={2.85} delay={2.4}>सुपौत्र : स्व. श्री सुन्दरलालजी – सौ. राजकुमारी जैन</Hi>
          <Hi size={2.85} delay={2.6}>सुपुत्र : श्री प्रफुल्लजी – सौ. प्रिती जैन</Hi>
          <Rule w={14} delay={3} gap={3} />
          <Hi size={3} delay={3.2}>के शुभ परिणयोत्सव की स्वर्णिम मंगल बेला पर</Hi>
          <Hi size={3} delay={3.4}>आप सपरिवार की उपस्थिति एवं सानिध्य</Hi>
          <Hi size={3} delay={3.6}>हमारा आनंदवर्धन करेगी ।</Hi>
          <Hi size={3} delay={3.8}>नवयुगल को शुभाशीष प्रदान कर हमें अनुग्रहित करें ।</Hi>
        </Frame>
      </Page>

      {/* 5 · Functions, one page per day */}
      {dayPages}

      {/* 6 · Mundan highlight */}
      <Page id="aa-mundan" art={p.floral} flip="y" overlays={<Sparkles K={ui.K} />} label="मुण्डन संस्कार">
        <Frame top={7} bottom={6} w={92}>
          <Hi size={3} color={col.x} delay={0.1}>✦ विशेष आकर्षण ✦</Hi>
          <Hi head size={8.6} color={MAROON} delay={0.3} style={{ lineHeight: 1.3 }}>मुण्डन संस्कार</Hi>
          <Hi size={3.3} color={col.u} delay={0.6} style={{ marginBottom: w(2.6) }}>बुधवार, 30 दिसम्बर 2026 · प्रातः 11 बजे</Hi>
          <div style={{ position: 'relative' }}>
            <Photo src={p.mundan1} alt="मुण्डन संस्कार" width={54} ratio="3 / 4" delay={0.9} float />
            <div className="aa-r ps-inset" style={{ ...$(1.4), width: w(20) }}>
              <img src={p.mundan2} alt="" loading="lazy" decoding="async" />
            </div>
          </div>
          <div className="aa-r ps-note" style={{ ...$(1.8), marginTop: w(4) }}>
            <Hi size={2.8} color={col.x} delay={1.9}>– मीठी मनुहार –</Hi>
            <Hi size={3} color={col.u} delay={2}>ना मैं चलूँ, ना मैं बोलूँ, फिर भी न्योता देने आया हूँ</Hi>
            <Hi size={3} color={col.u} delay={2.1}>अपनी प्यारी भुआ की शादी में आप सबको</Hi>
            <Hi size={3} color={col.u} delay={2.2}>प्यार से बुलाने आया हूँ</Hi>
            <Hi head size={4} color={MAROON} delay={2.4} style={{ marginTop: w(0.6) }}>– हिताक्ष भण्डारी</Hi>
          </div>
        </Frame>
      </Page>

      {/* 7 · Venue */}
      <Page id="aa-venue" art={p.landscape} overlays={<VenueFx />} label="विवाह स्थल">
        <Frame top={9} bottom={44} wash>
          <Hi size={3.2} color={col.x} delay={0.1}>– विवाह स्थल –</Hi>
          <div className="aa-r" style={{ ...$(0.4), margin: `${w(1.4)} 0 ${w(0.6)}` }}>
            <div className="aa-bob"><Pin size={w(7)} /></div>
          </div>
          <Hi head size={8} color={col.u} delay={0.7} style={{ lineHeight: 1.3 }}>{VENUE.name}</Hi>
          <Hi size={4} color={col.x} delay={1}>{VENUE.place}</Hi>
          <a
            href={VENUE.map}
            target="_blank"
            rel="noopener noreferrer"
            className="aa-pill aa-r"
            style={{ ...$(1.4), marginTop: w(3.4) }}
          >
            <Pin size={w(3.6)} />
            View on map
          </a>
          <img
            className="aa-r ps-qr"
            style={{ ...$(1.8), width: w(17), marginTop: w(3) }}
            src={p.qr}
            alt="Scan for the venue location"
          />
          <p className="aa-r" style={{ ...$(1.9), fontFamily: j, fontSize: w(2.3), letterSpacing: '.3em', textTransform: 'uppercase', color: col.x, margin: `${w(0.8)} 0 0` }}>
            Scan for location
          </p>
        </Frame>
      </Page>

      {/* 8 · Ashirwad Samaroh */}
      <Page id="aa-ashirwad" art={p.floral} flip="xy" label="आशीर्वाद समारोह">
        <Frame top={8} bottom={8} wash>
          <Hi size={3.3} color={col.x} delay={0.1}>बुधवार, 30 दिसम्बर 2026</Hi>
          <Hi head size={7.2} color={MAROON} delay={0.3} style={{ lineHeight: 1.35 }}>आशीर्वाद समारोह</Hi>
          <Hi head size={5} color={col.u} delay={0.6}>एवं स्वरुचि भोज</Hi>
          <Hi size={3.4} color={col.x} delay={0.9}>सायं 5 बजे से · {VENUE.name}, माण्डव</Hi>
          <div style={{ height: w(3.6) }} />
          <Photo src={p.couple2} alt="Priyal and Shubham" width={52} ratio="960 / 1280" delay={1.2} />
          <Swirl delay={1.8} />
          <Script size={7.4} delay={2.3}>Bless the couple</Script>
        </Frame>
      </Page>

      {/* 9 · Extended family */}
      <Page id="aa-parivar" art={p.floral} label="परिवार">
        <Frame top={13} bottom={10} w={90} wash>
          {[
            ['ननिहाल पक्ष', ['स्व. श्री अनोखीलालजी, शांतीलालजी, भरतलालजी,', 'प्रकाशचन्द्रजी, पारसमलजी एवं समस्त', 'धुपिया परिवार (सुराना वाले), रतलाम']],
            ['समधि प्रवर', ['श्रीमान् प्रफुल्लकुमारजी, संतोषजी, सचिनजी, सुजलजी,', 'प्रिंसजी जैन परिवार, कालीदेवी (मुंदी – इन्दौर)']],
            ['विनीत', ['श्रीमती मानकुंवर – स्व. मांगीलालजी', 'एवं समस्त भण्डारी परिवार']],
            ['स्वागतातुर', ['सौ. सरोज – विजयकुमारजी कावड़ीया', 'सौ. अंतिमबाला (बंटी) – राजेशजी दसेड़ा']],
            ['प्रेषक', ['संजय मांगीलालजी भण्डारी', 'तिलक मार्ग, राजगढ़ (धार) म.प्र.']],
          ].map(([title, lines], i) => (
            <div key={title} style={{ marginTop: i ? w(3) : 0 }}>
              <Hi head size={4.2} color={MAROON} delay={0.2 + i * 0.6}>– {title} –</Hi>
              {lines.map((l, k) => (
                <Hi key={k} size={3} color={col.u} delay={0.4 + i * 0.6 + k * 0.1}>{l}</Hi>
              ))}
            </div>
          ))}
        </Frame>
      </Page>

      {/* 10 · RSVP */}
      <Page id="aa-rsvp" art={p.floral} flip="x" label="RSVP">
        <Frame top={19.5} bottom={12} wash start>
          <Caps size={3} track={0.5} delay={0.1}>Kindly</Caps>
          <Letters text="RSVP" size={12} weight={300} track={0.34} delay={0.3} step={0.1} />
          <Rule w={14} delay={0.9} gap={2.4} />
          <Hi size={3.6} color={col.u} delay={1.2}>आपकी उपस्थिति प्रार्थनीय है</Hi>
          <div style={{ height: w(4) }} />
          <Rsvp />
        </Frame>
      </Page>

      <c.ScrollIndicatorMarker />

      {/* 11 · Closing */}
      <Page id="aa-closing" art={p.floral} flip="y" label="With love">
        <Frame top={34} bottom={14}>
          <Wreath delay={0.2} />
          <Hi size={3.5} color={col.u} delay={1.3} style={{ marginTop: w(3.4) }}>आपके आशीर्वाद की प्रतीक्षा में</Hi>
          <Rule w={14} delay={1.9} gap={3} />
          <Script size={10} delay={2.2}>Priyal & Shubham</Script>
          <Caps size={2.6} track={0.46} color={col.x} delay={3} style={{ marginTop: w(1.2) }}>30 · 12 · 2026</Caps>
        </Frame>
      </Page>
    </>
  )
}

function Sparkles({ K }) {
  return [
    [12, 20, 0], [86, 16, 1.2], [8, 52, 2.1], [90, 48, 0.6], [16, 80, 1.6], [84, 82, 2.6], [50, 4, 1],
  ].map(([x, y, d], i) => <K key={i} x={x} y={y} delay={d} />)
}

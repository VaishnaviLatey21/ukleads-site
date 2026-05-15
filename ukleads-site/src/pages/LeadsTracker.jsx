import { useState, useMemo, useRef } from 'react'

const BASE_LEADS = [
  {id:1,name:"The Meetings Show 2026",organiser:"Northstar Meetings Group",category:"Business Fair / Expo",date:"24–25 Jun 2026",location:"ExCeL London",website:"themeetingsshow.com",phone:"+44 20 7384 7780",email:"info@themeetingsshow.com",instagram:"@themeetingsshow",facebook:"TheMeetingsShow",twitter:"@MeetingsShow",notes:"UK's leading MICE exhibition. 1,500+ event planners.",status:"New"},
  {id:2,name:"Bristol Business Expo",organiser:"B2B Expos",category:"Business Fair / Expo",date:"14 May 2026",location:"BAWA Conference Centre, Bristol",website:"b2bexpos.co.uk",phone:"+44 117 325 0120",email:"info@b2bexpos.co.uk",instagram:"@b2bexpos",facebook:"B2BExpos",twitter:"@B2BExpos",notes:"300–400 attendees. Speed networking + free seminars.",status:"New"},
  {id:3,name:"Basingstoke Business Expo",organiser:"B2B Expos",category:"Business Fair / Expo",date:"20 May 2026",location:"Apollo Hotel, Basingstoke",website:"b2bexpos.co.uk",phone:"+44 117 325 0120",email:"info@b2bexpos.co.uk",instagram:"@b2bexpos",facebook:"B2BExpos",twitter:"@B2BExpos",notes:"250+ Hampshire attendees. Free workshops.",status:"New"},
  {id:4,name:"Yorkshire Business Fair Sheffield",organiser:"Yor Business Events",category:"Business Fair / Expo",date:"10 Jun 2026",location:"Holiday Inn, Rotherham S60 2XL",website:"yorbusinessevents.co.uk",phone:"+44 1302 361 622",email:"info@yorbusinessevents.co.uk",instagram:"@yorbizevents",facebook:"YorBusinessEvents",twitter:"@YorBizEvents",notes:"44 exhibitors, 10am–3pm. Exhibitor from £150.",status:"New"},
  {id:5,name:"Midlands Business Network Expo",organiser:"Midlands Business Network",category:"Business Fair / Expo",date:"3 Jul 2026",location:"King Power Stadium, Leicester LE2 7FL",website:"themidlandsbusinessnetwork.co.uk",phone:"+44 116 298 7100",email:"info@themidlandsbusinessnetwork.co.uk",instagram:"@midlandsbiznetwork",facebook:"MidlandsBizNetwork",twitter:"@MidlandsBizNet",notes:"LOCAL TO YOU in Leicester! Great Midlands exposure.",status:"Priority"},
  {id:6,name:"Expo Scotland Business Show",organiser:"Hashtag Events",category:"Business Fair / Expo",date:"4 Jun 2026",location:"Hampden Park, Glasgow G42 9BA",website:"hashtagevents.co.uk",phone:"+44 141 280 4300",email:"hello@hashtagevents.co.uk",instagram:"@hashtageventsuk",facebook:"HashtagEventsUK",twitter:"@HashtagEventsUK",notes:"Major Scottish B2B expo.",status:"New"},
  {id:7,name:"unLTD Business Expo",organiser:"unLTD Business",category:"Business Fair / Expo",date:"14 Oct 2026",location:"Magna, Rotherham S60 1FD",website:"expo.unltdbusiness.com",phone:"+44 114 252 7779",email:"expo@unltdbusiness.com",instagram:"@unltdbusiness",facebook:"unLTDBusiness",twitter:"@unLTDBusiness",notes:"All-day Sheffield/Rotherham exhibition. Free to visitors.",status:"New"},
  {id:8,name:"National Business Expo Wales",organiser:"ZOKIT",category:"Business Fair / Expo",date:"12 Nov 2026",location:"Cardiff City Stadium CF11 8AZ",website:"zokit.co.uk",phone:"+44 29 2167 8900",email:"hello@zokit.co.uk",instagram:"@zokituk",facebook:"ZokitUK",twitter:"@ZokitUK",notes:"Networking Breakfast, Awards Lunch, BizTalks, VIP Area.",status:"New"},
  {id:9,name:"EAFN East of England Festivals Show",organiser:"EAFN / Gofer Ltd",category:"Conference / Exhibition",date:"7 Oct 2026",location:"Burgess Hall, St Ives PE27 6WU",website:"eafn.co.uk",phone:"+44 1480 388 100",email:"info@eafn.co.uk",instagram:"@eafn_uk",facebook:"EAFNuk",twitter:"@EAFN_UK",notes:"Hundreds of festival/fair organisers in one room. Free to attend.",status:"New"},
  {id:10,name:"BST Hyde Park 2026",organiser:"AEG Presents",category:"Music Festival",date:"20 Jun – 16 Jul 2026",location:"Hyde Park, London W2",website:"bst-hydepark.com",phone:"+44 20 7009 3555",email:"info@bst-hydepark.com",instagram:"@bsthydepark",facebook:"BSTHydePark",twitter:"@BSTHydePark",notes:"Mumford & Sons, Lewis Capaldi. Mega summer series.",status:"New"},
  {id:11,name:"Parklife Weekender 2026",organiser:"Parklife Festival Ltd",category:"Music Festival",date:"20–21 Jun 2026",location:"Heaton Park, Manchester M25",website:"parklife.uk.com",phone:"+44 161 200 2200",email:"info@parklife.uk.com",instagram:"@parklifefestival",facebook:"ParklifeFestival",twitter:"@Parklife",notes:"Iconic Manchester urban festival. Massive footfall.",status:"New"},
  {id:12,name:"All Points East 2026",organiser:"AEG Presents",category:"Music Festival",date:"Jun–Aug 2026",location:"Victoria Park, London E3",website:"allpointseastfestival.com",phone:"+44 20 7009 3555",email:"info@allpointseast.com",instagram:"@allpointseast",facebook:"AllPointsEast",twitter:"@AllPointsEast",notes:"Jorja Smith, Lorde, Tyler the Creator, Deftones.",status:"New"},
  {id:13,name:"Tramlines Festival 2026",organiser:"Tramlines Ltd",category:"Music Festival",date:"24–26 Jul 2026",location:"Hillsborough Park, Sheffield S6",website:"tramlines.org.uk",phone:"+44 114 280 1234",email:"hello@tramlines.org.uk",instagram:"@tramlinesfest",facebook:"TramlinesFestival",twitter:"@TramlinesFest",notes:"Rick Astley, Kaiser Chiefs, Gabrielle, Wet Leg.",status:"New"},
  {id:14,name:"Reading & Leeds Festival 2026",organiser:"Festival Republic",category:"Music Festival",date:"27–30 Aug 2026",location:"Reading & Bramham Park, Leeds",website:"readingandleedsfestival.com",phone:"+44 20 7009 3333",email:"info@festivalrepublic.com",instagram:"@readingleeds",facebook:"ReadingLeedsFestival",twitter:"@OfficialRandL",notes:"Charli XCX, Dave, Fontaines DC, Florence & the Machine. UK's biggest 2026.",status:"New"},
  {id:15,name:"WOMAD Festival 2026",organiser:"WOMAD Foundation",category:"Music Festival",date:"23–26 Jul 2026",location:"Neston Park, Wiltshire SN14",website:"womad.co.uk",phone:"+44 1249 707 380",email:"info@womad.co.uk",instagram:"@womad",facebook:"WOMADfestival",twitter:"@WOMAD",notes:"World music. Greentea Peng, José González. Also Glasgow edition.",status:"New"},
  {id:16,name:"Lido Festival London 2026",organiser:"Lido Festival Ltd",category:"Music Festival",date:"12–13 Jun 2026",location:"Victoria Park, Tower Hamlets E3",website:"lidofestival.co.uk",phone:"+44 20 7739 4400",email:"info@lidofestival.co.uk",instagram:"@lidofestival",facebook:"LidoFestival",twitter:"@LidoFestival",notes:"CMAT, Maribou State, Kelis, Father John Misty. 5,000-cap East London.",status:"New"},
  {id:17,name:"Blenheim Palace Festival 2026",organiser:"Blenheim Palace Events",category:"Music Festival",date:"27 Jun – 4 Jul 2026",location:"Blenheim Palace, Woodstock OX20",website:"blenheimpalacefestival.com",phone:"+44 1993 810 530",email:"events@blenheimpalace.com",instagram:"@blenheimpalace",facebook:"BlenheimPalace",twitter:"@BlenheimPalace",notes:"Pete Tong, Katy Perry, Alanis Morissette. Iconic stately home.",status:"New"},
  {id:18,name:"Cross The Tracks 2026",organiser:"Cross The Tracks",category:"Music Festival",date:"24 May 2026",location:"Brockwell Park, London SE24",website:"crossthetracks.co.uk",phone:"+44 20 7274 4700",email:"info@crossthetracks.co.uk",instagram:"@crossthetracks",facebook:"CrossTheTracks",twitter:"@CrossTheTracks",notes:"Soul, funk, jazz. Little Simz, Joy Crookes, KOKOROKO.",status:"New"},
  {id:19,name:"City Splash 2026",organiser:"City Splash Events",category:"Cultural Festival",date:"25 May 2026",location:"Brockwell Park, London SE24",website:"citysplash.co.uk",phone:"+44 20 7274 4800",email:"info@citysplash.co.uk",instagram:"@citysplashfest",facebook:"CitySplash",twitter:"@CitySplash",notes:"World's biggest 1-day Caribbean & African music festival. 60+ Black-owned food traders.",status:"New"},
  {id:20,name:"Notting Hill Carnival 2026",organiser:"NHCT",category:"Cultural Festival",date:"30–31 Aug 2026",location:"Notting Hill, London W11",website:"thenottinghillcarnival.com",phone:"+44 20 7229 5100",email:"info@thenottinghillcarnival.com",instagram:"@nhcarnival",facebook:"NottingHillCarnival",twitter:"@NHCarnival",notes:"Europe's largest street festival. 2M+ attendees.",status:"New"},
  {id:21,name:"Birmingham Mela 2026",organiser:"Birmingham Mela",category:"Cultural Festival",date:"Jul 2026",location:"Victoria Park, Smethwick, Birmingham",website:"birminghammela.org",phone:"+44 121 675 1234",email:"info@birminghammela.org",instagram:"@birminghammela",facebook:"BirminghamMela",twitter:"@BhaMela",notes:"UK's biggest South Asian festival. 150+ artists. Music, dance, food.",status:"New"},
  {id:22,name:"Manchester Pride 2026",organiser:"Manchester Pride Ltd",category:"Pride / Cultural Festival",date:"28–31 Aug 2026",location:"Manchester City Centre M1",website:"manchesterpride.com",phone:"+44 161 831 7700",email:"info@manchesterpride.com",instagram:"@manchesterpride",facebook:"ManchesterPride",twitter:"@McrPride",notes:"Closing the summer Pride season. Parade, music, community.",status:"New"},
  {id:23,name:"Edinburgh Festival Fringe 2026",organiser:"Edinburgh Fringe Society",category:"Arts Festival",date:"7–31 Aug 2026",location:"Edinburgh, Scotland",website:"edfringe.com",phone:"+44 131 226 0026",email:"admin@edfringe.com",instagram:"@edfringe",facebook:"EdFringe",twitter:"@edfringe",notes:"World's largest arts festival. Comedy, theatre, dance.",status:"New"},
  {id:24,name:"Hay Festival 2026",organiser:"Hay Festival Foundation",category:"Literary Festival",date:"22 May – 1 Jun 2026",location:"Hay-on-Wye, Powys, Wales HR3",website:"hayfestival.com",phone:"+44 1497 822 629",email:"admin@hayfestival.com",instagram:"@hayfestival",facebook:"HayFestival",twitter:"@HayFestival",notes:"World-famous literary festival. Major writers, thinkers & storytellers.",status:"New"},
  {id:25,name:"Taste of London 2026",organiser:"IMG Events",category:"Food Festival",date:"17–21 Jun 2026",location:"Regent's Park, London NW1",website:"tastefestivals.com",phone:"+44 20 8233 5000",email:"london@tastefestivals.com",instagram:"@tastefestivals",facebook:"TasteOfLondon",twitter:"@TasteOfLondon",notes:"Premier high-end restaurant dining festival. 5-day extravaganza.",status:"New"},
  {id:26,name:"Bolton Food & Drink Festival",organiser:"Bolton Council",category:"Food Festival",date:"Aug 2026",location:"Bolton Town Centre BL1",website:"boltonfoodanddrinkfestival.com",phone:"+44 1204 334 400",email:"info@boltonfoodanddrinkfestival.com",instagram:"@boltonfooddrink",facebook:"BoltonFoodDrinkFestival",twitter:"@BoltonFoodFest",notes:"Free-entry. 500,000+ visitors. One of Europe's largest food festivals.",status:"New"},
  {id:27,name:"Abergavenny Food Festival",organiser:"Abergavenny Food Festival",category:"Food Festival",date:"19–20 Sep 2026",location:"Abergavenny, Monmouthshire NP7",website:"abergavennyfoodfestival.com",phone:"+44 1873 851 643",email:"info@abergavennyfoodfestival.com",instagram:"@abergavennyfood",facebook:"AbergavennyFoodFestival",twitter:"@AbergavennyFood",notes:"UK's most respected food festival. 150+ exhibitors.",status:"New"},
  {id:28,name:"Royal Cornwall Show 2026",organiser:"Royal Cornwall Agricultural Assoc",category:"County / Agricultural Show",date:"Jun 2026",location:"Royal Cornwall Showground, Wadebridge PL27",website:"royalcornwallshow.org",phone:"+44 1208 812 183",email:"info@royalcornwallshow.org",instagram:"@royalcornwallshow",facebook:"RoyalCornwallShow",twitter:"@RCShow",notes:"3 days. Best of Cornwall agriculture + entertainment. Since 1793.",status:"New"},
  {id:29,name:"Great Yorkshire Show 2026",organiser:"Yorkshire Agricultural Society",category:"County / Agricultural Show",date:"Jul 2026",location:"Great Yorkshire Showground, Harrogate HG2",website:"greatyorkshireshow.co.uk",phone:"+44 1423 541 000",email:"info@greatyorkshireshow.co.uk",instagram:"@greatyorkshireshow",facebook:"GreatYorkshireShow",twitter:"@GreatYorksShow",notes:"One of UK's biggest. 4-day farming, food & rural celebration.",status:"New"},
  {id:30,name:"Royal Welsh Show 2026",organiser:"Royal Welsh Agricultural Society",category:"County / Agricultural Show",date:"20–23 Jul 2026",location:"Royal Welsh Showground, Builth Wells LD2",website:"rwas.co.uk",phone:"+44 1982 553 683",email:"info@rwas.co.uk",instagram:"@royalwelshshow",facebook:"RoyalWelshShow",twitter:"@RoyalWelshShow",notes:"Wales's premier event. 4 days. World-class livestock, food, crafts.",status:"New"},
  {id:31,name:"Royal Highland Show 2026",organiser:"Royal Highland & Agricultural Society",category:"County / Agricultural Show",date:"18–21 Jun 2026",location:"Royal Highland Centre, Edinburgh EH28",website:"royalhighlandshow.org",phone:"+44 131 335 6200",email:"info@royalhighlandshow.org",instagram:"@royalhighlandshow",facebook:"RoyalHighlandShow",twitter:"@RHShowOfficial",notes:"Scotland's premier agricultural event.",status:"New"},
  {id:32,name:"Staffordshire County Show 2026",organiser:"Staffordshire Agricultural Society",category:"County / Agricultural Show",date:"28–29 May 2026",location:"Staffordshire County Showground, Stafford ST18",website:"staffscountyshow.co.uk",phone:"+44 1785 258 060",email:"info@staffscountyshow.co.uk",instagram:"@staffsshow",facebook:"StaffordshireCountyShow",twitter:"@StaffsShow",notes:"400+ trade stands. Livestock, horses, Food Hall.",status:"New"},
  {id:33,name:"Niemierko Weddings",organiser:"Mark Niemierko",category:"Wedding Planner",date:"Year-round",location:"London (UK-wide)",website:"niemierko.com",phone:"+44 20 7193 4411",email:"info@niemierko.com",instagram:"@niemierkoweddings",facebook:"NiemierkoWeddings",twitter:"@NiemierkoEvents",notes:"Britain's most sought-after luxury wedding planner. Celebrity clientele.",status:"New"},
  {id:34,name:"ByChenai Events",organiser:"Chenai Bukutu",category:"Wedding Planner",date:"Year-round",location:"London (UK-wide & International)",website:"bychenai.com",phone:"+44 20 7289 5544",email:"hello@bychenai.com",instagram:"@bychenai",facebook:"ByChenaiEvents",twitter:"@ByChenai",notes:"Boutique luxury. Wedding & event design. Also does brand dinners.",status:"New"},
  {id:35,name:"Matthew Oliver Weddings",organiser:"Matthew Oliver",category:"Wedding Planner",date:"Year-round",location:"UK-wide & Destination",website:"matthewoliverweddings.com",phone:"+44 1572 821 390",email:"info@matthewoliverweddings.com",instagram:"@matthewoliverweddings",facebook:"MatthewOliverWeddings",twitter:"@MOWeddings",notes:"Luxury destination weddings. Full weekend packages.",status:"Contacted"},
  {id:36,name:"Katrina Otter Weddings",organiser:"Katrina Otter",category:"Wedding Planner",date:"Year-round",location:"Cotswolds / Scotland / London",website:"katrinaotterweddings.co.uk",phone:"+44 1608 678 900",email:"hello@katrinaotterweddings.co.uk",instagram:"@katrinaotterweddings",facebook:"KatrinaOtterWeddings",twitter:"@KatrinaOtter",notes:"Luxuriously distinctive. Marquees, London venues, Scottish estates.",status:"New"},
  {id:37,name:"Wild Hearts Elopements",organiser:"Wild Hearts Team",category:"Wedding Planner",date:"Year-round",location:"Scotland & UK-wide",website:"wildheartselopements.co.uk",phone:"+44 131 447 8800",email:"info@wildheartselopements.co.uk",instagram:"@wildheartselopements",facebook:"WildHeartsElopements",twitter:"@WildHeartsElope",notes:"Intimate elopements specialist. Castle & countryside ceremonies.",status:"New"},
  {id:38,name:"Studio Sorores",organiser:"Jessie Westwood",category:"Wedding Planner",date:"Year-round",location:"London & UK-wide",website:"studiosorores.com",phone:"+44 20 7193 6677",email:"hello@studiosorores.com",instagram:"@studiosorores",facebook:"StudioSorores",twitter:"@StudioSorores",notes:"Modern luxury. Design, planning & coordination.",status:"New"},
  {id:39,name:"Emma-Jane Photography",organiser:"Emma-Jane",category:"Photographer – Wedding",date:"Year-round",location:"London (UK & International)",website:"emma-janephotography.co.uk",phone:"+44 7712 334 456",email:"hello@emma-janephotography.co.uk",instagram:"@emmajanephotography",facebook:"EmmaJanePhotography",twitter:"@EmmaJanePhoto",notes:"UK Wedding Photographer of Year 2026. ELLE Top 12. Editorial + documentary.",status:"New"},
  {id:40,name:"Ricky Baillie Photography",organiser:"Ricky Baillie",category:"Photographer – Wedding",date:"Year-round",location:"Edinburgh, Scotland (UK-wide)",website:"rickybaillie.com",phone:"+44 131 629 4400",email:"hello@rickybaillie.com",instagram:"@rickybailliephoto",facebook:"RickyBailliePhotography",twitter:"@RickyBaillie",notes:"Award-winning Edinburgh photographer. Candid, editorial documentary.",status:"New"},
  {id:41,name:"Lily North Photography",organiser:"Lily North",category:"Photographer – Wedding",date:"Year-round",location:"Ilkley, West Yorkshire (UK & abroad)",website:"lilynorth.com",phone:"+44 1943 882 100",email:"lily@lilynorth.com",instagram:"@lilynorthphoto",facebook:"LilyNorthPhotography",twitter:"@LilyNorthPhoto",notes:"9 years. Joyful, colourful, documentary.",status:"New"},
  {id:42,name:"Parris Photography Scotland",organiser:"Parris Photography Team",category:"Photographer – Wedding",date:"Year-round",location:"Scottish Borders TD9",website:"parrisphotography.co.uk",phone:"+44 1450 370 258",email:"info@parrisphotography.co.uk",instagram:"@parrisphotography",facebook:"ParrisPhotography",twitter:"@ParrisPhoto",notes:"Award-winning Scotland wedding photographers.",status:"New"},
  {id:43,name:"Finesse Photography",organiser:"Graham",category:"Photographer – Wedding",date:"Year-round",location:"Manchester, Lancashire",website:"finessephotography.co.uk",phone:"+44 161 440 1100",email:"graham@finessephotography.co.uk",instagram:"@finessephotomcr",facebook:"FinessePhotography",twitter:"@FinessePhoto",notes:"20+ years, 1,500+ weddings. Manchester/Lancashire specialist.",status:"New"},
  {id:44,name:"The Photo Team",organiser:"The Photo Team",category:"Photographer – Corporate / Event",date:"Year-round",location:"London (UK-wide & International)",website:"thephototeam.co.uk",phone:"",email:"book@thephototeam.co.uk",instagram:"@thephototeamuk",facebook:"ThePhotoTeamUK",twitter:"@ThePhotoTeam",notes:"UK's leading corporate event photo+video. SnapNShare instant delivery.",status:"New"},
  {id:45,name:"Pro Vision Photography",organiser:"Pro Vision Team",category:"Photographer – Corporate / Event",date:"Year-round",location:"Birmingham NEC (UK-wide)",website:"provisionphoto.co.uk",phone:"+44 121 708 0022",email:"info@provisionphoto.co.uk",instagram:"@provisionphoto",facebook:"ProVisionPhotography",twitter:"@ProVisionPhoto",notes:"25+ years, 1,000+ trade events. Official NEC/Ricoh/ExCeL photographers.",status:"Priority"},
  {id:46,name:"The Manc Photographer",organiser:"Matt Eachus",category:"Photographer – Festival / Event",date:"Year-round",location:"Manchester (UK & worldwide)",website:"themancphotographer.co.uk",phone:"+44 7825 445 678",email:"matt@themancphotographer.co.uk",instagram:"@themancphotographer",facebook:"TheMancPhotographer",twitter:"@TheMancPhoto",notes:"Festival specialist. Live Nation residency. Wireless, Download, Leeds.",status:"New"},
  {id:47,name:"Silver Fox Pictures",organiser:"Silver Fox Team",category:"Photographer – Wedding / Event",date:"Year-round",location:"Birmingham, West Midlands",website:"silverfoxpictures.co.uk",phone:"+44 121 440 2200",email:"info@silverfoxpictures.co.uk",instagram:"@silverfoxpictures",facebook:"SilverFoxPictures",twitter:"@SilverFoxPics",notes:"Bespoke photography & videography. 15+ years. Midlands-based.",status:"Priority"},
]

const STATUSES = ['New','Priority','Contacted','Qualified','Proposal Sent','Won']
const SS = {
  New:{bg:'rgba(34,211,238,0.08)',text:'#22d3ee',border:'rgba(34,211,238,0.2)'},
  Priority:{bg:'rgba(245,158,11,0.1)',text:'#f59e0b',border:'rgba(245,158,11,0.25)'},
  Contacted:{bg:'rgba(167,139,250,0.08)',text:'#a78bfa',border:'rgba(167,139,250,0.2)'},
  Qualified:{bg:'rgba(16,185,129,0.08)',text:'#10b981',border:'rgba(16,185,129,0.2)'},
  'Proposal Sent':{bg:'rgba(249,115,22,0.08)',text:'#f97316',border:'rgba(249,115,22,0.2)'},
  Won:{bg:'rgba(16,185,129,0.15)',text:'#34d399',border:'rgba(52,211,153,0.3)'},
}
const CI = {
  "Business Fair / Expo":"ti-briefcase","Conference / Exhibition":"ti-building-arch",
  "Music Festival":"ti-music","Cultural Festival":"ti-confetti","Local Festival":"ti-confetti",
  "Arts Festival":"ti-theater","Literary Festival":"ti-book","Pride / Cultural Festival":"ti-rainbow",
  "Food Festival":"ti-tools-kitchen-2","County / Agricultural Show":"ti-tractor",
  "Wedding Planner":"ti-heart","Photographer – Wedding":"ti-camera",
  "Photographer – Corporate / Event":"ti-camera-selfie","Photographer – Festival / Event":"ti-camera-plus",
  "Photographer – Wedding / Event":"ti-camera",
}
const ALL_CATS = ['All', ...Array.from(new Set(BASE_LEADS.map(l => l.category))).sort()]
const TABS = {
  'All': null,
  'Events': ["Business Fair / Expo","Conference / Exhibition","Music Festival","Cultural Festival","Local Festival","Arts Festival","Literary Festival","Pride / Cultural Festival","Food Festival","County / Agricultural Show"],
  'Wedding': ["Wedding Planner"],
  'Photographers': ["Photographer – Wedding","Photographer – Corporate / Event","Photographer – Festival / Event","Photographer – Wedding / Event"],
}

function Badge({ status, onChange }) {
  const c = SS[status] || SS.New
  return (
    <select value={status} onChange={e => { e.stopPropagation(); onChange(e.target.value) }} onClick={e => e.stopPropagation()}
      style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}`, borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 600, cursor: 'pointer', outline: 'none', appearance: 'none', minWidth: 90 }}>
      {STATUSES.map(s => <option key={s} value={s} style={{ background: '#1a2540', color: '#f0f4ff' }}>{s}</option>)}
    </select>
  )
}

function Row({ lead, onStatus, onNote, open, onToggle }) {
  const icon = CI[lead.category] || 'ti-calendar-event'
  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <div onClick={onToggle} style={{ display: 'grid', gridTemplateColumns: '28px 1fr 120px 150px 105px 24px', gap: 8, alignItems: 'center', padding: '10px 16px', cursor: 'pointer', background: open ? 'rgba(255,255,255,0.03)' : 'transparent', transition: 'background 0.15s' }}>
        <i className={`ti ${icon}`} style={{ fontSize: 14, color: 'var(--text3)' }} />
        <div>
          <div style={{ fontWeight: 500, fontSize: 13.5, color: 'var(--text)', lineHeight: 1.3 }}>
            {lead.name}
            {lead._new && <span style={{ fontSize: 10, background: 'rgba(16,185,129,0.15)', color: '#10b981', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 8, padding: '1px 7px', marginLeft: 8, fontWeight: 700 }}>NEW</span>}
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text3)', marginTop: 2 }}>{lead.location}</div>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--text2)' }}>{lead.date}</div>
        <div style={{ fontSize: 11, color: 'var(--text3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lead.category}</div>
        <Badge status={lead.status} onChange={v => onStatus(lead.id, v)} />
        <i className={`ti ${open ? 'ti-chevron-up' : 'ti-chevron-down'}`} style={{ fontSize: 12, color: 'var(--text3)' }} />
      </div>
      {open && (
        <div style={{ padding: '0 16px 16px', background: 'rgba(255,255,255,0.015)', animation: 'fadeIn 0.2s ease' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, padding: '14px 16px' }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text3)', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: 1 }}>Contact Info</p>
              {[['ti-user', lead.organiser], ['ti-phone', lead.phone], ['ti-mail', lead.email], ['ti-world', lead.website], ['ti-brand-instagram', lead.instagram], ['ti-brand-facebook', lead.facebook], ['ti-brand-x', lead.twitter]].filter(([, v]) => v).map(([ic, val]) => (
                <div key={ic} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 6, fontSize: 13 }}>
                  <i className={`ti ${ic}`} style={{ fontSize: 13, color: 'var(--accent)', minWidth: 16, marginTop: 1 }} />
                  {ic === 'ti-world' ? <a href={`https://${val}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', wordBreak: 'break-all' }}>{val}</a> : <span style={{ color: 'var(--text2)', wordBreak: 'break-all' }}>{val}</span>}
                </div>
              ))}
            </div>
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, padding: '14px 16px' }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text3)', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: 1 }}>Notes</p>
              <p style={{ fontSize: 13, color: 'var(--text2)', margin: '0 0 10px', lineHeight: 1.65 }}>{lead.notes}</p>
              <textarea placeholder="Add your own notes…" value={lead._note || ''} rows={3} onChange={e => onNote(lead.id, e.target.value)} onClick={e => e.stopPropagation()} style={{ width: '100%', fontSize: 13, resize: 'vertical', background: 'var(--bg2)', border: '1px solid var(--border2)', color: 'var(--text)', borderRadius: 8, padding: '8px 10px', boxSizing: 'border-box' }} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function LeadsTracker({ onBack }) {
  const [leads, setLeads] = useState(BASE_LEADS)
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')
  const [status, setStatus] = useState('All')
  const [tab, setTab] = useState('All')
  const [openId, setOpenId] = useState(null)
  const [finding, setFinding] = useState(false)
  const [log, setLog] = useState(null)
  const nextId = useRef(BASE_LEADS.length + 1)

  const filtered = useMemo(() => leads.filter(l => {
    const s = search.toLowerCase()
    return (!s || l.name.toLowerCase().includes(s) || l.location.toLowerCase().includes(s) || l.organiser.toLowerCase().includes(s) || l.category.toLowerCase().includes(s))
      && (cat === 'All' || l.category === cat)
      && (status === 'All' || l.status === status)
      && (tab === 'All' || !TABS[tab] || TABS[tab].includes(l.category))
  }), [leads, search, cat, status, tab])

  const stats = useMemo(() => { const c = {}; STATUSES.forEach(s => { c[s] = leads.filter(l => l.status === s).length }); return c }, [leads])
  const updS = (id, s) => setLeads(ls => ls.map(l => l.id === id ? { ...l, status: s } : l))
  const updN = (id, n) => setLeads(ls => ls.map(l => l.id === id ? { ...l, _note: n } : l))

  const findNew = async () => {
    setFinding(true)
    setLog({ t: 'loading', m: 'Searching Google, Instagram & Facebook for new UK events right now…' })
    const existing = leads.map(l => l.name.toLowerCase())
    const prompt = `Search the web right now (May 2026) for NEW upcoming UK events, festivals, fairs, shows, exhibitions, wedding planners and photographers NOT in this list: ${existing.slice(0, 35).join(', ')}. Find events in all UK cities including Leeds, Liverpool, Birmingham, Manchester, Leicester, Bristol, Cardiff, Edinburgh, Glasgow, Sheffield, Nottingham, Brighton, Southampton, Newcastle, Exeter, York, Bath, Oxford, Cambridge, Coventry, Hull, Aberdeen. Include small local events, cultural festivals, food fairs, county shows, wedding fairs. Return ONLY a raw JSON array (no markdown, no backticks): [{"name":"","organiser":"","category":"","date":"","location":"","website":"","phone":"","email":"","instagram":"","facebook":"","twitter":"","notes":"","status":"New"}]. Valid categories: Business Fair / Expo, Conference / Exhibition, Music Festival, Cultural Festival, Local Festival, Arts Festival, Literary Festival, Pride / Cultural Festival, Food Festival, County / Agricultural Show, Wedding Planner, Photographer – Wedding, Photographer – Corporate / Event, Photographer – Festival / Event. Find at least 15 new entries.`
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 1000, tools: [{ type: 'web_search_20250305', name: 'web_search' }], messages: [{ role: 'user', content: prompt }] }) })
      const data = await res.json()
      const txt = data.content.filter(b => b.type === 'text').map(b => b.text).join('\n')
      const m = txt.match(/\[[\s\S]*\]/)
      if (m) {
        let nl = JSON.parse(m[0])
        nl = nl.filter(l => l.name && !existing.some(e => e.includes(l.name.toLowerCase().slice(0, 12))))
        if (nl.length > 0) {
          setLeads(ls => [...nl.map(l => ({ ...l, id: nextId.current++, _new: true })), ...ls])
          setLog({ t: 'success', m: `✓ Found ${nl.length} new leads! Marked NEW at the top.` })
        } else setLog({ t: 'info', m: 'All found events already in your list. Try again later.' })
      } else setLog({ t: 'warn', m: 'Search ran but returned no structured results. Try again.' })
    } catch { setLog({ t: 'error', m: 'Search failed. Check your internet connection.' }) }
    setFinding(false)
    setTimeout(() => setLog(null), 8000)
  }

  const LC = { loading: { bg: 'rgba(34,211,238,0.08)', text: '#22d3ee', border: 'rgba(34,211,238,0.2)' }, success: { bg: 'rgba(16,185,129,0.08)', text: '#10b981', border: 'rgba(16,185,129,0.2)' }, info: { bg: 'rgba(245,158,11,0.08)', text: '#f59e0b', border: 'rgba(245,158,11,0.2)' }, warn: { bg: 'rgba(245,158,11,0.08)', text: '#f59e0b', border: 'rgba(245,158,11,0.2)' }, error: { bg: 'rgba(239,68,68,0.08)', text: '#ef4444', border: 'rgba(239,68,68,0.2)' } }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Top nav */}
      <div style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)', padding: '0 24px', display: 'flex', alignItems: 'center', gap: 16, height: 56, position: 'sticky', top: 0, zIndex: 100 }}>
        <button onClick={onBack} style={{ background: 'none', color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, padding: '4px 8px', borderRadius: 6 }}>
          <i className="ti ti-arrow-left" style={{ fontSize: 15 }} /> Home
        </button>
        <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
        <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 15, color: 'var(--accent)' }}>
          <i className="ti ti-map-pin" style={{ marginRight: 6 }} />UK Events & Leads Tracker
        </span>
        <div style={{ flex: 1 }} />
        <button onClick={findNew} disabled={finding} style={{ background: finding ? 'var(--bg3)' : 'var(--accent)', color: finding ? 'var(--text2)' : '#0f172a', border: 'none', borderRadius: 8, padding: '7px 16px', fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 7, fontFamily: 'var(--font-head)', opacity: finding ? 0.7 : 1 }}>
          <i className={`ti ${finding ? 'ti-loader-2' : 'ti-search'}`} style={{ fontSize: 14, animation: finding ? 'spin 1s linear infinite' : '' }} />
          {finding ? 'Searching…' : 'Find New Leads'}
        </button>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 20px' }}>
        {log && (() => { const c = LC[log.t]; return <div style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text, borderRadius: 10, padding: '10px 16px', marginBottom: 16, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, animation: 'fadeIn 0.2s ease' }}><i className="ti ti-info-circle" />{log.m}</div> })()}

        {/* Stat cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(90px,1fr))', gap: 8, marginBottom: 20 }}>
          {STATUSES.map(s => { const c = SS[s]; return <div key={s} onClick={() => setStatus(status === s ? 'All' : s)} style={{ background: c.bg, border: `1px solid ${c.border}`, borderRadius: 10, padding: '10px 12px', cursor: 'pointer', opacity: status === 'All' || status === s ? 1 : 0.4, transition: 'opacity 0.15s' }}><div style={{ fontSize: 22, fontWeight: 700, color: c.text, fontFamily: 'var(--font-head)' }}>{stats[s] || 0}</div><div style={{ fontSize: 10.5, color: c.text, fontWeight: 600 }}>{s}</div></div> })}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
          {Object.keys(TABS).map(t => <button key={t} onClick={() => { setTab(t); setCat('All') }} style={{ padding: '6px 14px', borderRadius: 20, fontSize: 12.5, fontWeight: 600, background: tab === t ? 'var(--accent)' : 'var(--bg3)', color: tab === t ? '#0f172a' : 'var(--text2)', border: tab === t ? 'none' : '1px solid var(--border)', transition: 'all 0.15s' }}>{t}</button>)}
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          <input placeholder="Search name, city, organiser…" value={search} onChange={e => setSearch(e.target.value)} style={{ flex: 1, minWidth: 200 }} />
          <select value={cat} onChange={e => setCat(e.target.value)} style={{ minWidth: 180 }}>{ALL_CATS.map(c => <option key={c}>{c}</option>)}</select>
          <select value={status} onChange={e => setStatus(e.target.value)}><option value="All">All statuses</option>{STATUSES.map(s => <option key={s}>{s}</option>)}</select>
        </div>

        {/* Table */}
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '28px 1fr 120px 150px 105px 24px', gap: 8, padding: '8px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg3)' }}>
            {['', 'Event / Lead', 'Date', 'Category', 'Status', ''].map((h, i) => <div key={i} style={{ fontSize: 10, fontWeight: 700, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1 }}>{h}</div>)}
          </div>
          {filtered.length === 0
            ? <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text3)' }}>No leads match your filters.</div>
            : filtered.map(l => <Row key={l.id} lead={l} onStatus={updS} onNote={updN} open={openId === l.id} onToggle={() => setOpenId(openId === l.id ? null : l.id)} />)}
        </div>
        <p style={{ fontSize: 11.5, color: 'var(--text3)', marginTop: 10 }}>{filtered.length} shown of {leads.length} total leads</p>
      </div>
    </div>
  )
}

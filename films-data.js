/*
  Isang lugar lang para sa lahat ng films. Ginagamit ng films.html (grid) at film.html (detail page).

  slug  = pangalan ng file sa previews/ (walang .mp4). Halimbawa "Aria-Hunter"
          -> previews/Aria-Hunter.mp4 at previews/Aria-Hunter.jpg (para sa grid at poster)
  full  = ang FULL video sa videos_web/ na lalabas sa banner ng film.html
  n     = display name
  y     = taon
  yt    = YouTube video ID ng full film (unlisted). Kapag may yt, ito ang gagamitin sa banner at hindi na ang full.
  meta  = mga linya sa ilalim ng title (venue, credits, atbp). Kapag walang laman, taon lang ang lalabas.
          Maglagay ng "" para sa blangkong linya.
  desc  = description sa ilalim ng credits (optional). Kapag walang laman, hindi ito lalabas.
  imgs  = mga image sa ilalim ng banner. Ilagay ang files sa images/films/<slug>/
          Halimbawa: imgs:["01.jpg","02.jpg","03.jpg"] -> images/films/Aria-Hunter/01.jpg ...

  Ang pagkakasunod-sunod dito ang pagkakasunod-sunod sa grid at sa "Next film" link.

  NOTE: sample lang ang mga meta at desc sa ibaba. Palitan ng totoong detalye.
*/
var FILMS=[
 {slug:"Aria-Hunter",       full:"videos_web/Aria-Hunter.mp4",       n:"Aria & Hunter",       y:2026, yt:"",
  meta:["2026","Venue: Tagaytay","Videography: Ouro Studio"],
  desc:"A quiet garden ceremony, filmed in natural light with the people who matter most.",
  imgs:[]},

 {slug:"Mandee-LLoyd",      full:"videos_web/Mandee-LLoyd.mp4",      n:"Mandee & Lloyd",      y:2026, yt:"",
  meta:["2026","Venue: Batangas","Videography: Ouro Studio"],
  desc:"A beachside celebration with family, music, and a long golden hour.",
  imgs:[]},

 {slug:"G-B",               full:"videos_web/G-B.mp4",               n:"Gemma & Ben",         y:2026, yt:"",
  meta:["2026","Venue: Baguio","Videography: Ouro Studio"],
  desc:"A cool-weather wedding in the mountains, with a short ceremony and a long, warm reception.",
  imgs:[]},

 {slug:"Grace-Jackson",     full:"videos_web/Grace-Jackson.mp4",     n:"Grace & Jackson",     y:2026, yt:"",
  meta:["2026","Venue: Intramuros, Manila","Videography: Ouro Studio"],
  desc:"Vows in a historic church, followed by an evening of dinner and dancing.",
  imgs:[]},

 {slug:"Josh-Charmaine",    full:"videos_web/Josh-Charmainesmp4",    n:"Josh & Charmaine",    y:2026, yt:"",
  meta:["2026","Venue: Antipolo","Videography: Ouro Studio"],
  desc:"A hillside wedding with a view of the city lights and a very loud dance floor.",
  imgs:[]},

 {slug:"Kaye-Xavier",       full:"videos_web/Kaye-Xavier.mp4",       n:"Kaye & Xavier",       y:2026, yt:"",
  meta:["2026","Venue: Tagaytay","Videography: Ouro Studio","Music: String trio"],
  desc:"An intimate garden wedding scored live by a string trio, filmed over one slow afternoon.",
  imgs:[]},

 {slug:"Kim-Brad",          full:"videos_web/Kim-Brad.mp4",          n:"Kim & Brad",          y:2026, yt:"",
  meta:["2026","Venue: Subic Bay","Videography: Ouro Studio"],
  desc:"A seaside wedding with friends flying in from abroad, and speeches that ran long in the best way.",
  imgs:[]},

 {slug:"Melissa-Sylvester", full:"videos_web/Melissa-Sylvester.mp4", n:"Melissa & Sylvester", y:2026, yt:"",
  meta:["2026","Venue: Cebu","Videography: Ouro Studio"],
  desc:"A destination wedding on the island, shot over two days from getting ready to the last dance.",
  imgs:[]},

 {slug:"Rebekah-Henry",     full:"videos_web/Rebekah-Henry.mp4",     n:"Rebekah & Henry",     y:2026, yt:"",
  meta:["2026","Venue: Palawan","Videography: Ouro Studio"],
  desc:"A small beach ceremony with close family, and a reception under the stars.",
  imgs:[]},

 {slug:"Casella-Peter",     full:"videos_web/Casella-Peter.mp4",     n:"Casella & Peter",     y:2026, yt:"",
  meta:["2026","Venue: Manila","Videography: Ouro Studio"],
  desc:"A city wedding built around a long family dinner and a late-night send-off.",
  imgs:[]}
];
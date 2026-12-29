export const SITE = {
  name: "Bhavani Constructions",
  nameFull: "R. Bhavani Constructions",
  nameTa: "R. பவானி கன்ஸ்ட்ரக்ஷன்ஸ்",
  category: "Real Estate Builders & Construction Company",
  categoryTa: "கட்டுமானம் மற்றும் பொறியியல் நிறுவனம்",
  address: "1/449-6, Kurinji Nagar, Virapandianpatanam, Tamil Nadu 628216",
  addressShort: "Virapandianpatanam, Tamil Nadu 628216",
  addressTa: "1/449-6, குறிஞ்சி நகர், வீரபாண்டியபட்டணம், தமிழ்நாடு 628216",
  plusCode: "G477+8W Virapandianpatanam, Tamil Nadu",
  coordinates: {
    lat: 8.5133417,
    lng: 78.1148012,
  },
  phoneDisplay: "087600 06727",
  phoneHref: "tel:+918760006727",
  whatsappNumber: "918760006727",
  rating: 5.0,
  reviewCount: 36,
  hours: [
    { day: "Mon – Sat", dayTa: "திங்கள் – சனி", time: "10:00 AM – 8:30 PM" },
    { day: "Sunday", dayTa: "ஞாயிறு", time: "Closed", timeTa: "விடுமுறை" },
  ],
  mapsShortUrl: "https://maps.app.goo.gl/X4TuGGwHxzK5r5cF9",
  mapsPlaceUrl:
    "https://www.google.com/maps/place/Bhavani+Constructions/@8.5133417,78.1148012,17z/data=!3m1!4b1!4m6!3m5!1s0x3b0391501879c59b:0xcc19b96b67faee3c!8m2!3d8.5133417!4d78.1148012!16s%2Fg%2F11mxq43db_",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=8.5133417,78.1148012&z=16&output=embed",
  streetViewUrl:
    "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=8.5133322,78.1147377&heading=96.76&pitch=0",
  streetViewImage: "/location/street-view.jpg",
  ownerMessageEn:
    "Planning to build a strong, enduring home in Virapandianpatanam or around Tiruchendur? Bhavani Constructions delivers complete engineering-supervised construction services — from foundation to final finishing. With transparent planning, quality materials, and budgets tailored to your needs, we turn your dream home into reality.",
  ownerMessageTa:
    "வீரபாண்டியபட்டணம் மற்றும் திருச்செந்தூர் சுற்றுவட்டாரப் பகுதிகளில் தரமான மற்றும் நீடித்து நிற்கும் வீடு கட்டத் திட்டமிட்டுள்ளீர்களா? அஸ்திவாரம் முதல் இறுதிப் பூச்சு வரை பொறியாளர் மேற்பார்வையில் முழுமையான கட்டுமான சேவைகளை Bhavani Constructions வழங்குகிறது. உங்கள் பட்ஜெட் மற்றும் தேவைக்கு ஏற்ப துல்லியமான திட்டமிடல், தரமான மூலப்பொருட்கள் மற்றும் வெளிப்படையான செயல்முறைடன் உங்கள் கனவு இல்லத்தை உருவாக்குவோம்.",
  processSteps: [
    {
      num: "01",
      title: "Planning & Elevation",
      titleTa: "திட்டமிடல் & முகப்பு வடிவமைப்பு",
      desc: "Plot assessment, Vastu-aligned floor plans, transparent cost estimation, and 3D exterior elevations.",
      descTa: "மனை ஆய்வு, வாஸ்து அடிப்படையிலான வரைபடம், வெளிப்படையான மதிப்பீடு மற்றும் 3D முகப்பு வடிவமைப்பு.",
    },
    {
      num: "02",
      title: "Foundation & Plinth",
      titleTa: "அஸ்திவாரம் & அடித்தளப் பணி",
      desc: "Engineered soil footing, reinforced concrete columns, damp-proof plinth beams, and solid basement brickwork.",
      descTa: "உறுதியான கான்கிரீட் அஸ்திவாரம், கம்பி கட்டமைப்பு, மற்றும் தரமான அடித்தள செங்கல் கட்டுமானம்.",
    },
    {
      num: "03",
      title: "Structure & Roofing",
      titleTa: "கட்டுமானம் & கூரைப் பணி",
      desc: "Supervised masonry, centered shuttering, grade-verified steel and cement, and durable slab curing.",
      descTa: "பொறியாளர் மேற்பார்வையில் செங்கல் சுவர், உறுதியான சென்டரிங் மற்றும் தரமான கான்கிரீட் கூரைப் பணி.",
    },
    {
      num: "04",
      title: "Finishing & Handover",
      titleTa: "இறுதிப் பூச்சு & ஒப்படைப்பு",
      desc: "Plastering, flooring, false ceilings, electrical/plumbing integration, exterior paint, and timely key handover.",
      descTa: "பூச்சுப் பணி, டைல்ஸ் தரை, ஃபால்ஸ் சீலிங், வண்ணப் பூச்சு மற்றும் குறித்த நேரத்தில் இல்ல ஒப்படைப்பு.",
    },
  ],
};

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hello Bhavani Constructions, I would like to discuss a construction project.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}

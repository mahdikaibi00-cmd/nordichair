"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// 🚀 GLOBAL BESPOKE CONFIG
const CONFIG = {
  client_id: "Mats Stolt",
  doctor_name: "Mats Stolt",
  clinic_name: "Nordic Hair Clinic",
  brand_name: "Nordic Hair Clinic",
  delivery_email: "mkaibi@live.co.uk",
  booking_link: "https://nordichair.com"
};

// Worldwide Country Codes
const COUNTRIES = [
  { iso: "AF", code: "+93", flag: "🇦🇫" }, { iso: "AL", code: "+355", flag: "🇦🇱" }, { iso: "DZ", code: "+213", flag: "🇩🇿" },
  { iso: "AS", code: "+1", flag: "🇦🇸" }, { iso: "AD", code: "+376", flag: "🇦🇩" }, { iso: "AO", code: "+244", flag: "🇦🇴" },
  { iso: "AR", code: "+54", flag: "🇦🇷" }, { iso: "AM", code: "+374", flag: "🇦🇲" }, { iso: "AU", code: "+61", flag: "🇦🇺" },
  { iso: "AT", code: "+43", flag: "🇦🇹" }, { iso: "AZ", code: "+994", flag: "🇦🇿" }, { iso: "BS", code: "+1", flag: "🇧🇸" },
  { iso: "BH", code: "+973", flag: "🇧🇭" }, { iso: "BD", code: "+880", flag: "🇧🇩" }, { iso: "BE", code: "+32", flag: "🇧🇪" },
  { iso: "BR", code: "+55", flag: "🇧🇷" }, { iso: "CA", code: "+1", flag: "🇨🇦" }, { iso: "CH", code: "+41", flag: "🇨🇭" },
  { iso: "CN", code: "+86", flag: "🇨🇳" }, { iso: "CO", code: "+57", flag: "🇨🇴" }, { iso: "CZ", code: "+420", flag: "🇨🇿" },
  { iso: "DE", code: "+49", flag: "🇩🇪" }, { iso: "DK", code: "+45", flag: "🇩🇰" }, { iso: "EG", code: "+20", flag: "🇪🇬" },
  { iso: "ES", code: "+34", flag: "🇪🇸" }, { iso: "FI", code: "+358", flag: "🇫🇮" }, { iso: "FR", code: "+33", flag: "🇫🇷" },
  { iso: "GB", code: "+44", flag: "🇬🇧" }, { iso: "GR", code: "+30", flag: "🇬🇷" }, { iso: "HK", code: "+852", flag: "🇭🇰" },
  { iso: "ID", code: "+62", flag: "🇮🇩" }, { iso: "IE", code: "+353", flag: "🇮🇪" }, { iso: "IL", code: "+972", flag: "🇮🇱" },
  { iso: "IN", code: "+91", flag: "🇮🇳" }, { iso: "IT", code: "+39", flag: "🇮🇹" }, { iso: "JP", code: "+81", flag: "🇯🇵" },
  { iso: "KR", code: "+82", flag: "🇰🇷" }, { iso: "MX", code: "+52", flag: "🇲🇽" }, { iso: "MY", code: "+60", flag: "🇲🇾" },
  { iso: "NL", code: "+31", flag: "🇳🇱" }, { iso: "NO", code: "+47", flag: "🇳🇴" }, { iso: "NZ", code: "+64", flag: "🇳🇿" },
  { iso: "PH", code: "+63", flag: "🇵🇭" }, { iso: "PL", code: "+48", flag: "🇵🇱" }, { iso: "PT", code: "+351", flag: "🇵🇹" },
  { iso: "QA", code: "+974", flag: "🇶🇦" }, { iso: "RU", code: "+7", flag: "🇷🇺" }, { iso: "SA", code: "+966", flag: "🇸🇦" },
  { iso: "SE", code: "+46", flag: "🇸🇪" }, { iso: "SG", code: "+65", flag: "🇸🇬" }, { iso: "TH", code: "+66", flag: "🇹🇭" },
  { iso: "TR", code: "+90", flag: "🇹🇷" }, { iso: "UA", code: "+380", flag: "🇺🇦" }, { iso: "US", code: "+1", flag: "🇺🇸" },
  { iso: "VN", code: "+84", flag: "🇻🇳" }, { iso: "ZA", code: "+27", flag: "🇿🇦" }, { iso: "AE", code: "+971", flag: "🇦🇪" }
];

// 🔥 DYNAMIC TRANSLATION ENGINE
const TRANSLATIONS = {
  EN: {
    brand: "Nordic Hair Clinic",
    title: "Private Clinical Assessment.",
    subtitle: "Reviewed directly by our medical team.",
    disclaimer: "This is not a diagnosis. It helps us understand your case prior to consultation.",
    limited: "Consultation slots are strictly limited",
    begin: "Begin Assessment",
    back: "Back",
    step1_title: "Where would you like to book your appointment?",
    loc_sto: "Stockholm",
    loc_got: "Gothenburg",
    loc_mal: "Malmo",
    loc_vid: "Video Consultation",
    step2_title: "First, what should we call you?",
    name_placeholder: "Your first name",
    continue: "Continue",
    step3_title: "Which of these best describes your situation, {name}?",
    int_start: "I'm starting to lose my hair",
    int_worse: "It's been getting worse over time",
    int_think: "I've been thinking about a transplant for a while",
    int_repair: "I already had a transplant but I'm not happy",
    step4_1_title: "When did you first notice the change?",
    notice_rec: "Recently",
    notice_few: "A few months ago",
    notice_yr: "Over a year ago",
    step5_1_title: "What worries you most right now?",
    worry_worse: "It might get worse",
    worry_line: "My hairline is changing",
    worry_conf: "I feel less confident",
    step4_2_title: "Which area bothers you the most when you look in the mirror?",
    area_line: "Hairline",
    area_crown: "Crown",
    area_thin: "Overall thinning",
    step5_2_title: "How much is this affecting your confidence?",
    imp_slight: "Slightly",
    imp_mod: "Moderately",
    imp_lot: "A lot",
    step4_3_title: "How long have you been considering a transplant?",
    dur_few: "A few months",
    dur_yr: "Over a year",
    dur_ready: "I'm ready to do it soon",
    step5_3_title: "What's stopping you from moving forward?",
    stop_clinic: "Not sure about the right clinic",
    stop_info: "Need more information",
    stop_res: "Concerned about results",
    stop_comp: "Just comparing options",
    step4_4_title: "When was your previous procedure?",
    rep_less: "Less than 6 months ago",
    rep_6_12: "6-12 months ago",
    rep_yr: "Over a year ago",
    step5_4_title: "What are you unhappy with?",
    unh_den: "Low density",
    unh_line: "Hairline design",
    unh_nat: "Unnatural result",
    unh_scar: "Scarring",
    step6_title: "Have you tried anything to slow or treat the hair loss?",
    med_fin: "Finasteride",
    med_min: "Minoxidil",
    med_both: "Both",
    med_none: "Nothing yet",
    step7_title: "Which age range are you in?",
    age_25: "Under 25",
    age_25_35: "25-35",
    age_36_50: "36-50",
    age_50: "50+",
    step8_title: "What are you hoping to achieve?",
    exp_res: "Restore natural hairline",
    exp_den: "Increase density",
    exp_fix: "Fix previous work",
    exp_exp: "Just exploring options",
    step9_title: "If everything looks right, when would you want to move forward?",
    urg_res: "Just researching",
    urg_few: "Within a few months",
    urg_asap: "As soon as possible",
    step10_title: "How would you prefer to proceed after your review, {name}?",
    step10_sub: "Hair restoration is a significant medical decision. We ensure every patient receives an honest, comprehensive evaluation.",
    proc_doc: "I want a personalised consultation with the doctor",
    proc_info: "I just want general info for now",
    step11_title: "To give you accurate guidance, you can upload photos.",
    step11_sub: "Patients who upload photos get a more precise assessment.",
    upload_btn: "Add Clinical Photos (Optional)",
    uploading: "Processing...",
    photos_attached: "Photo(s) Attached",
    cont_photos: "Continue with {count} photo(s)",
    skip: "Skip for now",
    step12_title: "Where should we send your clinical assessment?",
    email_placeholder: "Your Email Address",
    step13_title: "Evaluating your clinical profile...",
    step13_sub: "Please wait while our system reviews your case.",
    step14_title: "What is the best number to reach you on?",
    step14_alert: "Initial review complete. Based on your answers, your case requires careful review by our medical team. Please provide your direct number so our clinic coordinator can arrange your consultation.",
    step14_sub: "Most patients in your situation choose to speak with the doctor within 24-48h. A team member will call briefly to confirm.",
    phone_placeholder: "Phone Number",
    submit: "Submit Clinical Assessment",
    securing: "Securing Case File...",
    step15_title: "Your case has been successfully submitted.",
    step15_sub: "Your file is secure. We are reviewing your details now.",
    step15_alert: "Please keep your phone nearby. The clinic coordinator will be in touch shortly.",
    reassure_conf: "Hair loss deeply affects confidence. This is exactly what we evaluate and solve daily.",
    reassure_prog: "In progressive cases, our approach depends heavily on donor area and long-term stability.",
    reassure_rep: "Revision cases require meticulous planning. This is something our surgical team evaluates carefully.",
    reassure_urg: "Every case is unique. Not all patients are suitable candidates, which is why this initial review is critical.",
    prog_1: "This helps us personalize your clinical assessment.",
    prog_2: "Almost done with your medical profile.",
    prog_3: "Final step to secure your medical review.",
    prog_def: "Takes less than 60 seconds",
    privacy: "Medical data is encrypted & private"
  },
  SV: {
    brand: "Nordic Hair Clinic",
    title: "Privat Klinisk Bedömning.",
    subtitle: "Granskas direkt av vårt medicinska team.",
    disclaimer: "Detta är inte en diagnos. Det hjälper oss att förstå ditt fall före konsultationen.",
    limited: "Konsultationstiderna är strikt begränsade",
    begin: "Börja Bedömning",
    back: "Tillbaka",
    step1_title: "Var vill du boka din tid?",
    loc_sto: "Stockholm",
    loc_got: "Göteborg",
    loc_mal: "Malmö",
    loc_vid: "Videokonsultation",
    step2_title: "Först, vad ska vi kalla dig?",
    name_placeholder: "Ditt förnamn",
    continue: "Fortsätt",
    step3_title: "Vilket av följande beskriver din situation bäst, {name}?",
    int_start: "Jag har börjat tappa håret",
    int_worse: "Det har blivit sämre över tid",
    int_think: "Jag har funderat på en transplantation ett tag",
    int_repair: "Jag har redan gjort en, men är inte nöjd",
    step4_1_title: "När märkte du först förändringen?",
    notice_rec: "Nyligen",
    notice_few: "För några månader sedan",
    notice_yr: "För över ett år sedan",
    step5_1_title: "Vad oroar dig mest just nu?",
    worry_worse: "Att det kan bli värre",
    worry_line: "Min hårlinje förändras",
    worry_conf: "Jag känner mig mindre självsäker",
    step4_2_title: "Vilket område stör dig mest när du ser dig i spegeln?",
    area_line: "Hårlinjen",
    area_crown: "Kronan",
    area_thin: "Övergripande uttunning",
    step5_2_title: "Hur mycket påverkar detta ditt självförtroende?",
    imp_slight: "Lite grann",
    imp_mod: "Måttligt",
    imp_lot: "Väldigt mycket",
    step4_3_title: "Hur länge har du övervägt en transplantation?",
    dur_few: "Några månader",
    dur_yr: "Över ett år",
    dur_ready: "Jag är redo att göra det snart",
    step5_3_title: "Vad hindrar dig från att gå vidare?",
    stop_clinic: "Osäker på vilken klinik som är rätt",
    stop_info: "Behöver mer information",
    stop_res: "Orolig över resultaten",
    stop_comp: "Jämför bara alternativ just nu",
    step4_4_title: "När gjordes ditt tidigare ingrepp?",
    rep_less: "Mindre än 6 månader sedan",
    rep_6_12: "6-12 månader sedan",
    rep_yr: "För över ett år sedan",
    step5_4_title: "Vad är du missnöjd med?",
    unh_den: "Låg densitet",
    unh_line: "Hårlinjens design",
    unh_nat: "O-naturligt resultat",
    unh_scar: "Ärrbildning",
    step6_title: "Har du provat något för att bromsa håravfallet?",
    med_fin: "Finasterid",
    med_min: "Minoxidil",
    med_both: "Båda",
    med_none: "Inget ännu",
    step7_title: "Vilket åldersspann befinner du dig i?",
    age_25: "Under 25",
    age_25_35: "25-35",
    age_36_50: "36-50",
    age_50: "50+",
    step8_title: "Vad hoppas du uppnå?",
    exp_res: "Återställa en naturlig hårlinje",
    exp_den: "Öka densiteten",
    exp_fix: "Åtgärda tidigare ingrepp",
    exp_exp: "Utforskar bara alternativen",
    step9_title: "Om allt känns rätt, när vill du gå vidare?",
    urg_res: "Undersöker bara",
    urg_few: "Inom några månader",
    urg_asap: "Så snart som möjligt",
    step10_title: "Hur vill du gå vidare efter din bedömning, {name}?",
    step10_sub: "Håråterställning är ett stort medicinskt beslut. Vi ser till att varje patient får en ärlig utvärdering.",
    proc_doc: "Jag vill ha en personlig konsultation med läkaren",
    proc_info: "Jag vill bara ha allmän info just nu",
    step11_title: "För att ge dig exakt vägledning kan du ladda upp foton.",
    step11_sub: "Patienter som laddar upp foton får en mer exakt bedömning.",
    upload_btn: "Lägg till kliniska foton (Valfritt)",
    uploading: "Bearbetar...",
    photos_attached: "Foto(n) bifogade",
    cont_photos: "Fortsätt med {count} foto(n)",
    skip: "Hoppa över för tillfället",
    step12_title: "Vart ska vi skicka din kliniska bedömning?",
    email_placeholder: "Din E-postadress",
    step13_title: "Utvärderar din kliniska profil...",
    step13_sub: "Vänta medan vårt system granskar ditt fall.",
    step14_title: "På vilket nummer når vi dig bäst?",
    step14_alert: "Initial granskning klar. Baserat på dina svar kräver ditt fall en noggrann granskning av vårt medicinska team. Ange ditt direktnummer så ordnar vi en konsultation.",
    step14_sub: "De flesta patienter i din situation väljer att prata med läkaren inom 24-48h.",
    phone_placeholder: "Telefonnummer",
    submit: "Skicka in Klinisk Bedömning",
    securing: "Säkrar din fil...",
    step15_title: "Ditt fall har skickats in framgångsrikt.",
    step15_sub: "Din fil är säkrad. Vi granskar dina uppgifter nu.",
    step15_alert: "Ha telefonen nära till hands. En samordnare kontaktar dig inom kort.",
    reassure_conf: "Håravfall påverkar självförtroendet djupt. Detta är precis vad vi löser dagligen.",
    reassure_prog: "Vid progressiva fall beror vårt tillvägagångssätt mycket på donatorområdet.",
    reassure_rep: "Revisionsfall kräver noggrann planering, något vårt team är experter på.",
    reassure_urg: "Varje fall är unikt. Inte alla patienter är lämpliga kandidater.",
    prog_1: "Detta hjälper oss att anpassa din bedömning.",
    prog_2: "Nästan klar med din medicinska profil.",
    prog_3: "Sista steget för att säkra din bedömning.",
    prog_def: "Tar mindre än 60 sekunder",
    privacy: "Medicinska data är krypterade & privata"
  },
  DA: {
    brand: "Nordic Hair Clinic",
    title: "Privat Klinisk Vurdering.",
    subtitle: "Gennemgås direkte af vores medicinske team.",
    disclaimer: "Dette er ikke en diagnose. Det hjælper os med at forstå din sag.",
    limited: "Konsultationstider er strengt begrænsede",
    begin: "Start Vurdering",
    back: "Tilbage",
    step1_title: "Hvor vil du bestille din tid?",
    loc_sto: "Stockholm",
    loc_got: "Gøteborg",
    loc_mal: "Malmø",
    loc_vid: "Videokonsultation",
    step2_title: "Først, hvad skal vi kalde dig?",
    name_placeholder: "Dit fornavn",
    continue: "Fortsæt",
    step3_title: "Hvad beskriver din situation bedst, {name}?",
    int_start: "Jeg begynder at tabe håret",
    int_worse: "Det er blevet værre over tid",
    int_think: "Jeg har tænkt på en transplantation et stykke tid",
    int_repair: "Jeg har allerede fået en, men er ikke tilfreds",
    step4_1_title: "Hvornår lagde du først mærke til ændringen?",
    notice_rec: "For nylig",
    notice_few: "For et par måneder siden",
    notice_yr: "For over et år siden",
    step5_1_title: "Hvad bekymrer dig mest lige nu?",
    worry_worse: "At det kan blive værre",
    worry_line: "Min hårgrænse ændrer sig",
    worry_conf: "Jeg føler mig mindre selvsikker",
    step4_2_title: "Hvilket område generer dig mest?",
    area_line: "Hårgrænsen",
    area_crown: "Kronen",
    area_thin: "Generel udtynding",
    step5_2_title: "Hvor meget påvirker dette din selvtillid?",
    imp_slight: "Lidt",
    imp_mod: "Moderat",
    imp_lot: "Meget",
    step4_3_title: "Hvor længe har du overvejet en transplantation?",
    dur_few: "Et par måneder",
    dur_yr: "Over et år",
    dur_ready: "Jeg er klar til at gøre det snart",
    step5_3_title: "Hvad forhindrer dig i at gå videre?",
    stop_clinic: "Usikker på den rette klinik",
    stop_info: "Har brug for mere information",
    stop_res: "Bekymret for resultaterne",
    stop_comp: "Sammenligner bare muligheder",
    step4_4_title: "Hvornår var din tidligere procedure?",
    rep_less: "Mindre end 6 måneder siden",
    rep_6_12: "6-12 måneder siden",
    rep_yr: "Over et år siden",
    step5_4_title: "Hvad er du utilfreds med?",
    unh_den: "Lav tæthed",
    unh_line: "Hårgrænsens design",
    unh_nat: "Unaturligt resultat",
    unh_scar: "Arvæv",
    step6_title: "Har du prøvet noget for at behandle hårtabet?",
    med_fin: "Finasterid",
    med_min: "Minoxidil",
    med_both: "Begge",
    med_none: "Intet endnu",
    step7_title: "Hvilken aldersgruppe er du i?",
    age_25: "Under 25",
    age_25_35: "25-35",
    age_36_50: "36-50",
    age_50: "50+",
    step8_title: "Hvad håber du at opnå?",
    exp_res: "Gendanne en naturlig hårgrænse",
    exp_den: "Øge tætheden",
    exp_fix: "Rette tidligere arbejde",
    exp_exp: "Undersøger bare mulighederne",
    step9_title: "Hvis alt ser rigtigt ud, hvornår vil du så gå videre?",
    urg_res: "Undersøger bare",
    urg_few: "Inden for et par måneder",
    urg_asap: "Så hurtigt som muligt",
    step10_title: "Hvordan foretrækker du at fortsætte efter din vurdering, {name}?",
    step10_sub: "Hårgendannelse er en stor beslutning. Vi sikrer en ærlig vurdering.",
    proc_doc: "Jeg ønsker en personlig konsultation med lægen",
    proc_info: "Jeg vil bare have generel info lige nu",
    step11_title: "For at give dig præcis vejledning kan du uploade billeder.",
    step11_sub: "Patienter, der uploader billeder, får en mere præcis vurdering.",
    upload_btn: "Tilføj kliniske billeder (Valgfrit)",
    uploading: "Behandler...",
    photos_attached: "Billede(r) vedhæftet",
    cont_photos: "Fortsæt med {count} billede(r)",
    skip: "Spring over for nu",
    step12_title: "Hvor skal vi sende din kliniske vurdering hen?",
    email_placeholder: "Din e-mailadresse",
    step13_title: "Evaluerer din kliniske profil...",
    step13_sub: "Vent venligst, mens vores system gennemgår din sag.",
    step14_title: "Hvilket nummer er bedst at fange dig på?",
    step14_alert: "Indledende gennemgang er færdig. Din sag kræver en omhyggelig vurdering af vores lægeteam.",
    step14_sub: "De fleste patienter vælger at tale med lægen inden for 24-48 timer.",
    phone_placeholder: "Telefonnummer",
    submit: "Indsend Klinisk Vurdering",
    securing: "Sikrer din fil...",
    step15_title: "Din sag er blevet indsendt.",
    step15_sub: "Din fil er sikker. Vi gennemgår dine detaljer nu.",
    step15_alert: "Hold din telefon i nærheden. Vi kontakter dig inden længe.",
    reassure_conf: "Hårtab påvirker selvtilliden dybt. Det er præcis det, vi løser dagligt.",
    reassure_prog: "Ved progressive tilfælde afhænger vores tilgang meget af donorområdet.",
    reassure_rep: "Revisionssager kræver nøje planlægning, som vi er eksperter i.",
    reassure_urg: "Hvert tilfælde er unikt. Ikke alle er egnede kandidater.",
    prog_1: "Dette hjælper os med at tilpasse din vurdering.",
    prog_2: "Næsten færdig med din medicinske profil.",
    prog_3: "Sidste trin for at sikre din gennemgang.",
    prog_def: "Tager under 60 sekunder",
    privacy: "Medicinske data er krypterede & private"
  },
  NO: {
    brand: "Nordic Hair Clinic",
    title: "Privat Klinisk Vurdering.",
    subtitle: "Gjennomgås direkte av vårt medisinske team.",
    disclaimer: "Dette er ikke en diagnose. Det hjelper oss å forstå din sak.",
    limited: "Konsultasjonstider er strengt begrenset",
    begin: "Start Vurdering",
    back: "Tilbake",
    step1_title: "Hvor vil du bestille timen din?",
    loc_sto: "Stockholm",
    loc_got: "Gøteborg",
    loc_mal: "Malmö",
    loc_vid: "Videokonsultasjon",
    step2_title: "Først, hva skal vi kalle deg?",
    name_placeholder: "Ditt fornavn",
    continue: "Fortsett",
    step3_title: "Hva beskriver din situasjon best, {name}?",
    int_start: "Jeg begynner å miste håret",
    int_worse: "Det har blitt verre over tid",
    int_think: "Jeg har tenkt på en transplantasjon en stund",
    int_repair: "Jeg har allerede tatt en, men er ikke fornøyd",
    step4_1_title: "Når merket du endringen først?",
    notice_rec: "Nylig",
    notice_few: "For noen måneder siden",
    notice_yr: "For over et år siden",
    step5_1_title: "Hva bekymrer deg mest akkurat nå?",
    worry_worse: "At det kan bli verre",
    worry_line: "Hårfestet mitt endrer seg",
    worry_conf: "Jeg føler meg mindre selvsikker",
    step4_2_title: "Hvilket område plager deg mest?",
    area_line: "Hårfestet",
    area_crown: "Kronen",
    area_thin: "Generell uttynning",
    step5_2_title: "Hvor mye påvirker dette selvtilliten din?",
    imp_slight: "Litt",
    imp_mod: "Moderert",
    imp_lot: "Veldig mye",
    step4_3_title: "Hvor lenge har du vurdert transplantasjon?",
    dur_few: "Noen måneder",
    dur_yr: "Over et år",
    dur_ready: "Jeg er klar til å gjøre det snart",
    step5_3_title: "Hva hindrer deg fra å gå videre?",
    stop_clinic: "Usikker på riktig klinikk",
    stop_info: "Trenger mer informasjon",
    stop_res: "Bekymret for resultatene",
    stop_comp: "Sammenligner bare alternativer",
    step4_4_title: "Når var din forrige prosedyre?",
    rep_less: "Mindre enn 6 måneder siden",
    rep_6_12: "6-12 måneder siden",
    rep_yr: "Over et år siden",
    step5_4_title: "Hva er du misfornøyd med?",
    unh_den: "Lav tetthet",
    unh_line: "Hårfestets design",
    unh_nat: "Unaturlig resultat",
    unh_scar: "Arr",
    step6_title: "Har du prøvd noe for å behandle hårtapet?",
    med_fin: "Finasterid",
    med_min: "Minoxidil",
    med_both: "Begge",
    med_none: "Ingenting ennå",
    step7_title: "Hvilken aldersgruppe er du i?",
    age_25: "Under 25",
    age_25_35: "25-35",
    age_36_50: "36-50",
    age_50: "50+",
    step8_title: "Hva håper du å oppnå?",
    exp_res: "Gjenopprette et naturlig hårfeste",
    exp_den: "Øke tettheten",
    exp_fix: "Fikse tidligere arbeid",
    exp_exp: "Utforsker bare mulighetene",
    step9_title: "Hvis alt føles riktig, når vil du gå videre?",
    urg_res: "Undersøker bare",
    urg_few: "Innen noen få måneder",
    urg_asap: "Så snart som mulig",
    step10_title: "Hvordan foretrekker du å fortsette etter vurderingen, {name}?",
    step10_sub: "Hårgjenoppretting er en stor beslutning. Vi sikrer en ærlig vurdering.",
    proc_doc: "Jeg vil ha en personlig konsultasjon med legen",
    proc_info: "Jeg vil bare ha generell info akkurat nå",
    step11_title: "For å gi deg nøyaktig veiledning kan du laste opp bilder.",
    step11_sub: "Pasienter som laster opp bilder får en mer nøyaktig vurdering.",
    upload_btn: "Legg til kliniske bilder (Valgfritt)",
    uploading: "Behandler...",
    photos_attached: "Bilde(r) lagt ved",
    cont_photos: "Fortsett med {count} bilde(r)",
    skip: "Hopp over foreløpig",
    step12_title: "Hvor skal vi sende din kliniske vurdering?",
    email_placeholder: "Din e-postadresse",
    step13_title: "Evaluerer din kliniske profil...",
    step13_sub: "Vennligst vent mens systemet vårt går gjennom saken din.",
    step14_title: "Hvilket nummer er det best å nå deg på?",
    step14_alert: "Innledende vurdering fullført. Basert på dine svar krever saken din nøye gjennomgang av vårt medisinske team.",
    step14_sub: "De fleste pasienter velger å snakke med legen innen 24-48 timer.",
    phone_placeholder: "Telefonnummer",
    submit: "Send Inn Klinisk Vurdering",
    securing: "Sikrer filen din...",
    step15_title: "Din sak har blitt sendt inn.",
    step15_sub: "Filen din er sikret. Vi gjennomgår detaljene dine nå.",
    step15_alert: "Hold telefonen i nærheten. Vi tar kontakt med deg om kort tid.",
    reassure_conf: "Hårtap påvirker selvtilliten. Dette er akkurat det vi løser daglig.",
    reassure_prog: "Ved progressive tilfeller er vi svært avhengige av donorområdet.",
    reassure_rep: "Revisjonstilfeller krever grundig planlegging, noe vi er eksperter på.",
    reassure_urg: "Hvert tilfelle er unikt. Ikke alle er egnede kandidater.",
    prog_1: "Dette hjelper oss å tilpasse vurderingen din.",
    prog_2: "Nesten ferdig med din medisinske profil.",
    prog_3: "Siste steg for å sikre vurderingen din.",
    prog_def: "Tar mindre enn 60 sekunder",
    privacy: "Medisinske data er kryptert & privat"
  }
};

export default function Consultation() {
  const [step, setStep] = useState(0); 
  const [isUploading, setIsUploading] = useState(false);
  const [clientSlug, setClientSlug] = useState(CONFIG.client_id); 
  
  // 🔥 FANCY LANGUAGE SWITCHER STATE
  const [activeLang, setActiveLang] = useState<"EN" | "SV" | "DA" | "NO">("EN");
  const LANGS = [
    { code: "EN", flag: "🇬🇧", name: "English" },
    { code: "SV", flag: "🇸🇪", name: "Svenska" },
    { code: "DA", flag: "🇩🇰", name: "Dansk" },
    { code: "NO", flag: "🇳🇴", name: "Norsk" }
  ] as const;

  const t = (key: string, variables: any = {}) => {
    let text = TRANSLATIONS[activeLang][key as keyof typeof TRANSLATIONS["EN"]] || key;
    Object.keys(variables).forEach(v => {
      text = text.replace(`{${v}}`, variables[v]);
    });
    return text;
  };

  // 🔥 100% ADBLOCK-PROOF CLOUDFLARE IP TRACE
  // Cloudflare powers half the internet. Adblockers cannot block their trace endpoint without breaking millions of sites.
  const [countryCode, setCountryCode] = useState("+44"); // Default fallback
  
  useEffect(() => {
    const fetchCloudflareIP = async () => {
      try {
        // Fetch trace data from Cloudflare CDN
        const res = await fetch("https://cloudflare.com/cdn-cgi/trace", { cache: "no-store" });
        const text = await res.text();
        
        // Parse the trace text (format is key=value per line)
        const lines = text.split('\n');
        const locLine = lines.find(line => line.startsWith('loc='));
        
        if (locLine) {
          const isoCode = locLine.split('=')[1].toUpperCase();
          const matchedCountry = COUNTRIES.find(c => c.iso === isoCode);
          if (matchedCountry) {
            setCountryCode(matchedCountry.code);
          }
        }
      } catch (err) {
        console.error("Cloudflare trace failed, falling back to timezone routing.", err);
        // Absolute fallback based on Timezone API (No external request needed)
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        if (tz.includes("Algiers")) setCountryCode("+213");
        else if (tz.includes("Stockholm")) setCountryCode("+46");
        else if (tz.includes("Oslo")) setCountryCode("+47");
        else if (tz.includes("Copenhagen")) setCountryCode("+45");
        else if (tz.includes("London")) setCountryCode("+44");
        else if (tz.includes("America")) setCountryCode("+1");
      }
    };
    
    fetchCloudflareIP();
  }, []);

  // Core Engine Refs
  const webhookFired = useRef(false);
  const partialFired = useRef(false);
  const clickLock = useRef(false);
  const stepStartTime = useRef(Date.now());
  const totalInteractionTime = useRef(0);
  const [userVelocity, setUserVelocity] = useState("UNKNOWN");
  
  const [formData, setFormData] = useState({
    location: "",
    firstName: "",
    intent_type: "", 
    early_notice: "",
    early_worry: "",
    prog_area: [] as string[],
    prog_impact: "",
    high_duration: "",
    high_blocker: "",
    repair_when: "",
    repair_unhappy: [] as string[],
    medication_status: "", 
    age_range: "", 
    expectation: "",
    urgency: "",
    commitment: "",
    photos: [] as string[], 
    email: "", 
    phone: "", 
  });

  const isRepair = formData.intent_type === "I already had a transplant but I'm not happy";

  useEffect(() => {
    if (typeof window !== "undefined") {
      const slug = window.location.pathname.split("/")[1];
      if (slug && slug !== "") setClientSlug(slug);
    }
  }, []);

  const evaluateLead = () => {
    const isUnder25 = formData.age_range === "Under 25";
    const noMeds = formData.medication_status === "Nothing yet" || formData.medication_status === "";
    const justResearching = formData.urgency === "Just researching" || formData.commitment === "I just want general info for now";
    const hasPhotos = formData.photos.length > 0;
    const isASAP = formData.urgency === "As soon as possible";

    if (isASAP && hasPhotos && !isUnder25) return { type: "AUTO_HOT", score: 10, intent: "HIGH_BUYER" };
    if (isRepair && !justResearching) return { type: "PRIORITY_REPAIR", score: 9, intent: "HIGH_BUYER" };
    if (isUnder25 && noMeds && justResearching) return { type: "LOW_INTENT", score: 1, intent: "EDUCATION_ONLY" };

    let score = 5;
    if (formData.age_range === "25-35" || formData.age_range === "36-50") score += 2;
    if (hasPhotos) score += 2;
    if (userVelocity === "FAST_AND_DECISIVE") score += 1;
    if (formData.prog_impact === "A lot" || formData.early_worry === "I feel less confident") score += 2;

    score = Math.min(score, 10);
    let type = score >= 8 ? "HOT" : score >= 5 ? "WARM" : "COLD";
    return { type, score, intent: type === "HOT" ? "HIGH_BUYER" : "MEDIUM" };
  };

  const fireWebhook = async (status: "PARTIAL" | "COMPLETE") => {
    if (status === "COMPLETE" && webhookFired.current) return;
    if (status === "PARTIAL" && partialFired.current) return;
    
    if (status === "COMPLETE") webhookFired.current = true;
    if (status === "PARTIAL") partialFired.current = true;

    if (status === "COMPLETE") {
      const leadHash = `lead_${formData.email}_COMPLETE`;
      if (localStorage.getItem(leadHash)) return; 
      localStorage.setItem(leadHash, "true");
    }

    const { score, type, intent } = evaluateLead();

    const payload = {
      lead_status: status,
      client_id: clientSlug,
      doctor_name: CONFIG.doctor_name,
      clinic_name: CONFIG.clinic_name, 
      brand_name: CONFIG.brand_name,   
      delivery_email: CONFIG.delivery_email,
      booking_link: CONFIG.booking_link,
      user_velocity: userVelocity,
      lead_classification: type,
      lead_score: score,
      buyer_intent: intent,
      language_selected: activeLang,
      location: formData.location || "N/A",
      first_name: formData.firstName,
      intent_type: formData.intent_type || "N/A",
      early_notice: formData.early_notice || "N/A",
      early_worry: formData.early_worry || "N/A",
      prog_impact: formData.prog_impact || "N/A",
      high_duration: formData.high_duration || "N/A",
      high_blocker: formData.high_blocker || "N/A",
      repair_when: formData.repair_when || "N/A",
      prog_area: formData.prog_area.length > 0 ? formData.prog_area.join(", ") : "",
      repair_unhappy: formData.repair_unhappy.length > 0 ? formData.repair_unhappy.join(", ") : "N/A",
      medication_status: formData.medication_status === "Both" ? "Finasteride & Minoxidil" : (formData.medication_status || "N/A"),
      age_range: formData.age_range || "N/A",
      expectation: formData.expectation || "N/A",
      urgency: formData.urgency || "N/A",
      commitment: formData.commitment || "N/A",
      photos: formData.photos, 
      email: formData.email,
      phone: status === "COMPLETE" ? `${countryCode} ${formData.phone}` : "Not provided yet",
      timestamp: new Date().toISOString(),
      localHour: new Date().getHours() 
    };

    const webhookUrl = '/api/submit-lead';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeout);
    } catch (error) {
      clearTimeout(timeout);
      if (status === "COMPLETE") {
        localStorage.setItem(`failed_lead_${Date.now()}`, JSON.stringify(payload));
      }
    }
  };

  const handleNext = () => {
    if (clickLock.current) return;
    clickLock.current = true;
    setTimeout(() => { clickLock.current = false; }, 600);

    const timeSpent = Date.now() - stepStartTime.current;
    totalInteractionTime.current += timeSpent;
    stepStartTime.current = Date.now();
    
    if (step > 4) {
      const avgTime = totalInteractionTime.current / step;
      setUserVelocity(avgTime < 4500 ? "FAST_AND_DECISIVE" : "SLOW_AND_HESITANT");
    }

    if (step === 11) fireWebhook("PARTIAL");

    if (step === 11) {
      setStep(12);
      return;
    }

    if (step === 12) {
      setStep(13);
      setTimeout(() => setStep(14), 1800); 
      return;
    }

    if (isRepair && step === 7) {
      setStep(9); 
    } else if (formData.urgency === "As soon as possible" && step === 9) {
      setStep(11); 
    } else {
      setStep((prev) => Math.min(prev + 1, 15));
    }
  };

  const handlePrev = () => {
    if (step === 14) setStep(12); 
    else if (step === 13) setStep(11); 
    else if (formData.urgency === "As soon as possible" && step === 11) setStep(9);
    else if (isRepair && step === 9) setStep(7);
    else setStep((prev) => Math.max(prev - 1, 1));
  };
  
  const updateForm = (key: string, value: any) => {
    setFormData({ ...formData, [key]: value });
  };

  const toggleArrayItem = (key: keyof typeof formData, item: string) => {
    setFormData((prev) => {
      const currentArray = prev[key] as string[];
      const exists = currentArray.includes(item);
      return { 
        ...prev, 
        [key]: exists ? currentArray.filter((a) => a !== item) : [...currentArray, item] 
      };
    });
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    updateForm("firstName", val.charAt(0).toUpperCase() + val.slice(1));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setIsUploading(true);
    const files = Array.from(e.target.files).slice(0, 3); 
    
    const uploadToCloud = async (file: File): Promise<string> => {
      const data = new FormData();
      data.append("file", file);
      data.append("upload_preset", "vireva_intake"); 
      
      try {
        const res = await fetch("https://api.cloudinary.com/v1_1/dqkfn28zf/image/upload", {
          method: "POST",
          body: data,
        });
        
        const cloudData = await res.json();
        return cloudData.secure_url; 
        
      } catch (error) {
        console.error("Cloudinary upload failed:", error);
        return ""; 
      }
    };

    const uploadedUrls = await Promise.all(files.map(f => uploadToCloud(f)));
    
    setFormData(prev => ({ ...prev, photos: [...prev.photos, ...uploadedUrls].slice(0, 3) }));
    setIsUploading(false);
  };

  const getReassuranceText = () => {
    if (formData.early_worry === "I feel less confident" && step === 6) return t("reassure_conf");
    if (formData.prog_impact === "A lot" && step === 6) return t("reassure_prog");
    if (isRepair && step === 5) return t("reassure_rep");
    if (formData.urgency === "As soon as possible" && step === 10) return t("reassure_urg");
    return null;
  };

  const getProgressText = () => {
    if (step === 4) return t("prog_1");
    if (step === 8) return t("prog_2");
    if (step === 11) return t("prog_3");
    return t("prog_def");
  };

  const fadeVariants: any = {
    hidden: { opacity: 0, y: 15, filter: "blur(4px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", stiffness: 300, damping: 30 } },
    exit: { opacity: 0, y: -15, filter: "blur(4px)", transition: { duration: 0.2 } }
  };

  const welcomeVariants: any = {
    hidden: { opacity: 0, scale: 0.95, filter: "blur(10px)" },
    visible: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, scale: 0.95, filter: "blur(10px)", transition: { duration: 0.4 } }
  };

  const Option = ({ label, value, k }: { label: string, value: string, k: keyof typeof formData }) => (
    <motion.button
      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
      onClick={() => { updateForm(k, value); setTimeout(handleNext, 300); }}
      className={`w-full text-left p-5 rounded-2xl border backdrop-blur-md transition-all duration-300 font-medium tracking-tight ${
        formData[k] === value ? "border-zinc-900 bg-zinc-900/95 text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)]" : "border-white/40 text-zinc-700 bg-white/30 hover:bg-white/60 hover:border-white/80 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
      }`}
    >
      {label}
    </motion.button>
  );

  const MultiOption = ({ label, value, k }: { label: string, value: string, k: keyof typeof formData }) => {
    const currentArray = formData[k] as string[];
    const isSelected = currentArray.includes(value);
    return (
      <motion.button
        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
        onClick={() => toggleArrayItem(k, value)}
        className={`w-full text-left p-5 rounded-2xl border backdrop-blur-md transition-all duration-300 font-medium tracking-tight flex justify-between items-center ${
          isSelected ? "border-zinc-900 bg-zinc-900/95 text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)]" : "border-white/40 text-zinc-700 bg-white/30 hover:bg-white/60 hover:border-white/80 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
        }`}
      >
        {label}
        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${isSelected ? "border-zinc-700 bg-zinc-800" : "border-zinc-300 bg-white/50"}`}>
          {isSelected && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
        </div>
      </motion.button>
    );
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 selection:bg-zinc-200">
      
      {/* 🚀 SIMULATED NORDIC HAIR CLINIC BACKGROUND / NAVBAR */}
      <div className="w-full bg-white shadow-sm border-b border-zinc-200 sticky top-0 z-50 h-20 flex items-center justify-between px-8 lg:px-16">
        <div className="flex items-center gap-8">
          <button className="lg:hidden text-zinc-600">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <div className="hidden lg:flex items-center gap-6 text-[13px] font-semibold text-zinc-700 tracking-wide">
            <span className="cursor-pointer hover:text-blue-700 transition-colors">Hair Transplant ▼</span>
            <span className="cursor-pointer hover:text-blue-700 transition-colors">PRP treatment ▼</span>
            <span className="cursor-pointer hover:text-blue-700 transition-colors">Hair loss ▼</span>
            <span className="cursor-pointer hover:text-blue-700 transition-colors">Results</span>
            <span className="cursor-pointer hover:text-blue-700 transition-colors">Prices ▼</span>
          </div>
        </div>

        {/* LOGO SOURCED DIRECTLY FROM THE SITE ASSET */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <img src="https://cdn.prod.website-files.com/691ae092a849496b7c607334/691ae092a849496b7c607368_nordichairclinic-logo-primary-blue.svg" alt="Nordic Hair Clinic" className="h-10" />
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden lg:block text-[13px] font-semibold text-zinc-600 hover:text-zinc-900 cursor-pointer">Contact</span>
          <div className="hidden lg:flex items-center gap-2 text-[13px] font-semibold text-zinc-600 hover:text-zinc-900 cursor-pointer">
             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg> Finasteride
          </div>
          <button className="bg-[#1a365d] text-white px-5 py-2.5 rounded-full text-[13px] font-semibold tracking-wide shadow-md hover:bg-blue-900 transition-colors">
            Book an appointment
          </button>
        </div>
      </div>

      {/* 🚀 MAIN WIDGET WRAPPER (Gradient background matches the site) */}
      <div className="relative min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-4 lg:p-8 overflow-hidden" 
           style={{ background: "linear-gradient(180deg, #f0f4f8 0%, #e2e8f0 100%)" }}>
        
        {/* 🇬🇧 FLUID APPLE-STYLE LANGUAGE SWITCHER */}
        <div className="absolute top-6 right-6 z-50 flex gap-2 bg-white/60 backdrop-blur-2xl border border-white p-2 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.06)]">
          {LANGS.map(l => (
            <button
              key={l.code}
              onClick={() => setActiveLang(l.code)}
              title={l.name}
              className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all duration-300 ${activeLang === l.code ? 'bg-white shadow-md border border-zinc-100 scale-110 grayscale-0' : 'hover:bg-white/50 opacity-60 hover:opacity-100 grayscale hover:grayscale-0'}`}
            >
              {l.flag}
            </button>
          ))}
        </div>

        {/* Subtle Liquid Glass Background Effects for the Widget */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-[100px] opacity-80 pointer-events-none mix-blend-overlay" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-slate-200/40 rounded-full blur-[120px] opacity-60 pointer-events-none mix-blend-multiply" />

        <div className="w-full max-w-xl relative z-10 my-10">
          
          {getReassuranceText() && step > 1 && step < 12 && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="absolute -top-24 left-0 w-full flex justify-center z-20">
              <div className="bg-emerald-50/90 backdrop-blur-xl border border-emerald-200 text-emerald-800 text-xs font-semibold px-4 py-2 rounded-full shadow-sm text-center">
                {getReassuranceText()}
              </div>
            </motion.div>
          )}

          {step > 0 && step < 14 && step !== 12 && (
            <div className="absolute -top-12 left-0 w-full flex flex-col items-center gap-3">
              <div className="w-48 h-1.5 bg-white border border-white rounded-full overflow-hidden shadow-sm">
                <motion.div className="h-full bg-[#1a365d]" animate={{ width: `${(step / 13) * 100}%` }} transition={{ duration: 0.5, ease: "easeInOut" }} />
              </div>
              <span className="text-[11px] uppercase tracking-widest text-zinc-500 font-bold">{getProgressText()}</span>
            </div>
          )}

          {/* Elite Apple-Style Liquid Container */}
          <div className="bg-white/60 backdrop-blur-3xl border border-white shadow-[0_20px_80px_-16px_rgba(0,0,0,0.1)] rounded-[2.5rem] overflow-hidden min-h-[520px] flex flex-col relative ring-1 ring-black/5">
            
            {step > 1 && step < 14 && step !== 12 && (
              <button onClick={handlePrev} className="absolute top-8 left-8 text-sm font-semibold text-zinc-400 hover:text-[#1a365d] z-20 flex items-center gap-1 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg> {t("back")}
              </button>
            )}

            <AnimatePresence mode="wait">

              {/* 🔥 ELITE WELCOME SCREEN RE-DESIGN */}
              {step === 0 && (
                <motion.div key="s0" variants={welcomeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-8 sm:p-12 flex flex-col items-center justify-center text-center">
                  
                  <div className="w-20 h-20 bg-white backdrop-blur-2xl rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-zinc-100 flex items-center justify-center mb-8">
                     <img src="https://cdn.prod.website-files.com/691ae092a849496b7c607334/691ae092a849496b7c60736c_logomark-bla.svg" alt="Logo" className="h-10 w-10 opacity-90" />
                  </div>

                  <span className="text-[10px] font-bold tracking-[0.3em] text-[#1a365d] uppercase mb-4">{t("brand")}</span>
                  
                  <h1 className="text-4xl sm:text-5xl tracking-tight font-bold mb-8 text-[#1a365d] leading-[1.1]">
                    {t("title").split('.')[0]}<span className="text-blue-500">.</span>
                  </h1>
                  
                  <div className="bg-white/50 backdrop-blur-xl border border-white p-6 rounded-[2rem] shadow-sm mb-10 max-w-[340px] w-full">
                    <p className="text-zinc-700 text-sm font-semibold mb-3">{t("subtitle")}</p>
                    <p className="text-zinc-500 text-xs">{t("disclaimer")}</p>
                    <div className="h-px w-full bg-zinc-200/50 my-4"></div>
                    <p className="text-xs font-bold tracking-wide text-rose-500 uppercase">{t("limited")}</p>
                  </div>

                  <button onClick={handleNext} className="bg-[#1a365d] text-white rounded-full px-12 py-4 text-[15px] font-bold shadow-lg w-full max-w-[340px] hover:scale-[1.02] hover:bg-blue-900 transition-all">
                    {t("begin")}
                  </button>
                </motion.div>
              )}

              {/* 🔥 STEP 1: CHOOSE LOCATION */}
              {step === 1 && (
                <motion.div key="s1_loc" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                  <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step1_title")}</h2>
                  <div className="space-y-4">
                    <Option label={t("loc_sto")} value="Stockholm" k="location" />
                    <Option label={t("loc_got")} value="Gothenburg" k="location" />
                    <Option label={t("loc_mal")} value="Malmo" k="location" />
                    <Option label={t("loc_vid")} value="Video Consultation" k="location" />
                  </div>
                </motion.div>
              )}

              {/* STEP 2: NAME */}
              {step === 2 && (
                <motion.div key="s2" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 flex flex-col justify-center">
                  <h2 className="text-3xl tracking-tight font-bold mb-10 text-[#1a365d]">{t("step2_title")}</h2>
                  <input 
                    type="text" 
                    placeholder={t("name_placeholder")} 
                    value={formData.firstName} 
                    onChange={handleNameChange} 
                    onKeyDown={(e) => { if (e.key === 'Enter' && formData.firstName) handleNext(); }}
                    autoFocus 
                    className="w-full bg-transparent border-b-2 border-zinc-300 py-4 text-2xl outline-none focus:border-[#1a365d] transition-colors placeholder:text-zinc-400 font-semibold text-zinc-900" 
                  />
                  <div className="mt-14 flex justify-end">
                    <button onClick={handleNext} disabled={!formData.firstName} className="bg-[#1a365d] text-white rounded-full px-10 py-4 text-[15px] font-bold shadow-lg disabled:opacity-40 disabled:shadow-none transition-all hover:scale-[1.02]">{t("continue")}</button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="s3" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                  <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step3_title", { name: formData.firstName })}</h2>
                  <div className="space-y-4">
                    <Option label={t("int_start")} value="I'm starting to lose my hair" k="intent_type" />
                    <Option label={t("int_worse")} value="It's been getting worse over time" k="intent_type" />
                    <Option label={t("int_think")} value="I've been thinking about a transplant for a while" k="intent_type" />
                    <Option label={t("int_repair")} value="I already had a transplant but I'm not happy" k="intent_type" />
                  </div>
                </motion.div>
              )}

              {/* --- BRANCH 1: EARLY STAGE --- */}
              {formData.intent_type === "I'm starting to lose my hair" && (
                <>
                  {step === 4 && (
                    <motion.div key="b1_s4" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                      <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step4_1_title")}</h2>
                      <div className="space-y-4">
                        <Option label={t("notice_rec")} value="Recently" k="early_notice" />
                        <Option label={t("notice_few")} value="A few months ago" k="early_notice" />
                        <Option label={t("notice_yr")} value="Over a year ago" k="early_notice" />
                      </div>
                    </motion.div>
                  )}
                  {step === 5 && (
                    <motion.div key="b1_s5" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                      <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step5_1_title")}</h2>
                      <div className="space-y-4">
                        <Option label={t("worry_worse")} value="It might get worse" k="early_worry" />
                        <Option label={t("worry_line")} value="My hairline is changing" k="early_worry" />
                        <Option label={t("worry_conf")} value="I feel less confident" k="early_worry" />
                      </div>
                    </motion.div>
                  )}
                </>
              )}

              {/* --- BRANCH 2: PROGRESSIVE LOSS --- */}
              {formData.intent_type === "It's been getting worse over time" && (
                <>
                  {step === 4 && (
                    <motion.div key="b2_s4" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                      <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step4_2_title")}</h2>
                      <div className="space-y-4">
                        <MultiOption label={t("area_line")} value="Hairline" k="prog_area" />
                        <MultiOption label={t("area_crown")} value="Crown" k="prog_area" />
                        <MultiOption label={t("area_thin")} value="Overall thinning" k="prog_area" />
                        <button onClick={handleNext} disabled={formData.prog_area.length === 0} className="w-full bg-[#1a365d] text-white py-4 rounded-full mt-6 text-[15px] font-bold shadow-lg disabled:opacity-40 transition-all hover:scale-[1.02]">{t("continue")}</button>
                      </div>
                    </motion.div>
                  )}
                  {step === 5 && (
                    <motion.div key="b2_s5" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                      <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step5_2_title")}</h2>
                      <div className="space-y-4">
                        <Option label={t("imp_slight")} value="Slightly" k="prog_impact" />
                        <Option label={t("imp_mod")} value="Moderately" k="prog_impact" />
                        <Option label={t("imp_lot")} value="A lot" k="prog_impact" />
                      </div>
                    </motion.div>
                  )}
                </>
              )}

              {/* --- BRANCH 3: HIGH INTENT --- */}
              {formData.intent_type === "I've been thinking about a transplant for a while" && (
                <>
                  {step === 4 && (
                    <motion.div key="b3_s4" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                      <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step4_3_title")}</h2>
                      <div className="space-y-4">
                        <Option label={t("dur_few")} value="A few months" k="high_duration" />
                        <Option label={t("dur_yr")} value="Over a year" k="high_duration" />
                        <Option label={t("dur_ready")} value="I'm ready to do it soon" k="high_duration" />
                      </div>
                    </motion.div>
                  )}
                  {step === 5 && (
                    <motion.div key="b3_s5" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                      <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step5_3_title")}</h2>
                      <div className="space-y-4">
                        <Option label={t("stop_clinic")} value="Not sure about the right clinic" k="high_blocker" />
                        <Option label={t("stop_info")} value="Need more information" k="high_blocker" />
                        <Option label={t("stop_res")} value="Concerned about results" k="high_blocker" />
                        <Option label={t("stop_comp")} value="Just comparing options" k="high_blocker" />
                      </div>
                    </motion.div>
                  )}
                </>
              )}

              {/* --- BRANCH 4: REPAIR --- */}
              {formData.intent_type === "I already had a transplant but I'm not happy" && (
                <>
                  {step === 4 && (
                    <motion.div key="b4_s4" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                      <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step4_4_title")}</h2>
                      <div className="space-y-4">
                        <Option label={t("rep_less")} value="Less than 6 months ago" k="repair_when" />
                        <Option label={t("rep_6_12")} value="6-12 months ago" k="repair_when" />
                        <Option label={t("rep_yr")} value="Over a year ago" k="repair_when" />
                      </div>
                    </motion.div>
                  )}
                  {step === 5 && (
                    <motion.div key="b4_s5" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                      <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step5_4_title")}</h2>
                      <div className="space-y-4">
                        <MultiOption label={t("unh_den")} value="Low density" k="repair_unhappy" />
                        <MultiOption label={t("unh_line")} value="Hairline design" k="repair_unhappy" />
                        <MultiOption label={t("unh_nat")} value="Unnatural result" k="repair_unhappy" />
                        <MultiOption label={t("unh_scar")} value="Scarring" k="repair_unhappy" />
                        <button onClick={handleNext} disabled={formData.repair_unhappy.length === 0} className="w-full bg-[#1a365d] text-white py-4 rounded-full mt-6 text-[15px] font-bold shadow-lg disabled:opacity-40 transition-all hover:scale-[1.02]">{t("continue")}</button>
                      </div>
                    </motion.div>
                  )}
                </>
              )}

              {/* --- UNIVERSAL MERGE --- */}
              {step === 6 && (
                <motion.div key="u_s6" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                  <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step6_title")}</h2>
                  <div className="space-y-4">
                    <Option label={t("med_fin")} value="Finasteride" k="medication_status" />
                    <Option label={t("med_min")} value="Minoxidil" k="medication_status" />
                    <Option label={t("med_both")} value="Both" k="medication_status" />
                    <Option label={t("med_none")} value="Nothing yet" k="medication_status" />
                  </div>
                </motion.div>
              )}

              {step === 7 && (
                <motion.div key="u_s7" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                  <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step7_title")}</h2>
                  <div className="space-y-4">
                    <Option label={t("age_25")} value="Under 25" k="age_range" />
                    <Option label={t("age_25_35")} value="25-35" k="age_range" />
                    <Option label={t("age_36_50")} value="36-50" k="age_range" />
                    <Option label={t("age_50")} value="50+" k="age_range" />
                  </div>
                </motion.div>
              )}

              {step === 8 && (
                <motion.div key="u_s8" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                  <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step8_title")}</h2>
                  <div className="space-y-4">
                    <Option label={t("exp_res")} value="Restore natural hairline" k="expectation" />
                    <Option label={t("exp_den")} value="Increase density" k="expectation" />
                    <Option label={t("exp_fix")} value="Fix previous work" k="expectation" />
                    <Option label={t("exp_exp")} value="Just exploring options" k="expectation" />
                  </div>
                </motion.div>
              )}

              {step === 9 && (
                <motion.div key="u_s9" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                  <h2 className="text-3xl tracking-tight font-bold mb-8 text-[#1a365d]">{t("step9_title")}</h2>
                  <div className="space-y-4">
                    <Option label={t("urg_res")} value="Just researching" k="urgency" />
                    <Option label={t("urg_few")} value="Within a few months" k="urgency" />
                    <Option label={t("urg_asap")} value="As soon as possible" k="urgency" />
                  </div>
                </motion.div>
              )}

              {step === 10 && (
                <motion.div key="u_s10" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                  <h2 className="text-3xl tracking-tight font-bold mb-3 text-[#1a365d]">{t("step10_title", { name: formData.firstName })}</h2>
                  <p className="text-zinc-500 mb-8 text-[15px] font-medium leading-relaxed">{t("step10_sub")}</p>
                  <div className="space-y-4">
                    <Option label={t("proc_doc")} value="I want a personalised consultation with the doctor" k="commitment" />
                    <Option label={t("proc_info")} value="I just want general info for now" k="commitment" />
                  </div>
                </motion.div>
              )}

              {step === 11 && (
                <motion.div key="u_s11" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col items-center justify-center text-center">
                  <h2 className="text-3xl tracking-tight font-bold mb-3 text-[#1a365d]">{t("step11_title")}</h2>
                  <p className="text-[#1a365d] mb-10 text-[14px] font-bold bg-blue-50/50 py-2 px-4 rounded-full border border-blue-100 shadow-sm">{t("step11_sub")}</p>
                  
                  <div className="relative w-full mb-4 group">
                    <input type="file" accept="image/*" multiple onChange={handleFileUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                    <button className="w-full bg-white backdrop-blur-xl border border-zinc-200 text-zinc-900 rounded-full py-4 text-[15px] font-bold shadow-sm group-hover:border-zinc-300 flex justify-center items-center gap-2 transition-all">
                      {isUploading ? <span className="animate-pulse">{t("uploading")}</span> : 
                        <><svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg> {formData.photos.length > 0 ? `${formData.photos.length} ${t("photos_attached")}` : t("upload_btn")}</>
                      }
                    </button>
                  </div>
                  
                  {formData.photos.length > 0 && (
                    <button onClick={handleNext} className="w-full bg-[#1a365d] text-white py-4 rounded-full font-bold mb-4 shadow-lg hover:scale-[1.02] transition-all">{t("cont_photos", { count: formData.photos.length })}</button>
                  )}
                  <button onClick={handleNext} className="text-zinc-500 font-semibold hover:text-[#1a365d] transition-colors mt-4">{t("skip")}</button>
                </motion.div>
              )}

              {step === 12 && (
                <motion.div key="u_s12" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                  <h2 className="text-3xl tracking-tight font-bold mb-10 text-[#1a365d]">{t("step12_title")}</h2>
                  <input 
                    type="email" 
                    placeholder={t("email_placeholder")} 
                    value={formData.email} 
                    onChange={(e) => updateForm("email", e.target.value)} 
                    onKeyDown={(e) => { if (e.key === 'Enter' && /^\S+@\S+\.\S+$/.test(formData.email)) handleNext(); }}
                    className="w-full bg-transparent border-b-2 border-zinc-300 py-4 text-2xl outline-none focus:border-[#1a365d] transition-all font-semibold placeholder:text-zinc-300 text-[#1a365d]" 
                  />
                  <div className="mt-14 flex justify-end">
                    <button onClick={handleNext} disabled={!/^\S+@\S+\.\S+$/.test(formData.email)} className="bg-[#1a365d] text-white px-10 py-4 rounded-full font-bold shadow-lg disabled:opacity-40 disabled:shadow-none transition-all hover:scale-[1.02]">{t("continue")}</button>
                  </div>
                </motion.div>
              )}

              {/* 🔥 TENSION SCREEN (STEP 13) */}
              {step === 13 && (
                <motion.div key="u_s13" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 border-4 border-zinc-200 border-t-[#1a365d] rounded-full animate-spin mb-6" />
                  <h2 className="text-2xl font-bold mb-4 text-[#1a365d]">{t("step13_title")}</h2>
                  <p className="text-zinc-500 font-medium">{t("step13_sub")}</p>
                </motion.div>
              )}

              {/* 🔥 PRE-CLOSE & PHONE (STEP 14) */}
              {step === 14 && (
                <motion.div key="u_s14" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-16 flex flex-col justify-center">
                  
                  <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl mb-8 shadow-sm">
                    <p className="text-[13px] text-emerald-900 font-semibold leading-relaxed flex items-start gap-3">
                      <svg className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      <span>{t("step14_alert")}</span>
                    </p>
                  </div>

                  <h2 className="text-3xl tracking-tight font-bold mb-4 text-[#1a365d]">{t("step14_title")}</h2>
                  <p className="text-zinc-500 text-[14px] font-medium mb-8">{t("step14_sub")}</p>
                  
                  <div className="flex items-center w-full bg-white border-2 border-zinc-200 rounded-2xl focus-within:border-[#1a365d] transition-all shadow-sm overflow-hidden">
                    <div className="flex items-center pl-4 pr-3 bg-zinc-50 border-r border-zinc-200 h-full shrink-0">
                      <select 
                        value={countryCode} 
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="bg-transparent outline-none text-[17px] font-bold text-zinc-800 cursor-pointer appearance-none py-5 pr-1"
                      >
                        {COUNTRIES.map(c => (
                          <option key={c.iso} value={c.code}>{c.flag} {c.code}</option>
                        ))}
                      </select>
                      <svg className="w-4 h-4 text-zinc-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                    </div>
                    <input 
                      type="tel" 
                      placeholder={t("phone_placeholder")} 
                      value={formData.phone} 
                      onChange={(e) => {
                        let val = e.target.value.replace(/\D/g, '');
                        if (val.startsWith('0')) val = val.substring(1);
                        updateForm("phone", val);
                      }} 
                      onKeyDown={(e) => { if (e.key === 'Enter' && formData.phone.length >= 8 && !webhookFired.current) { fireWebhook("COMPLETE"); setStep(15); } }}
                      className="flex-1 bg-transparent py-5 px-5 text-xl outline-none placeholder:text-zinc-300 font-bold text-[#1a365d] min-w-0 tracking-wide" 
                    />
                  </div>
                  <button 
                    onClick={() => { fireWebhook("COMPLETE"); setStep(15); }} 
                    disabled={formData.phone.length < 8 || webhookFired.current} 
                    className="mt-8 w-full bg-[#1a365d] text-white py-4 text-[15px] rounded-full font-bold shadow-xl disabled:opacity-40 transition-all hover:scale-[1.02] hover:bg-blue-900"
                  >
                    {webhookFired.current ? t("securing") : t("submit")}
                  </button>
                </motion.div>
              )}

              {/* FINAL SUCCESS SCREEN */}
              {step === 15 && (
                <motion.div key="u_s15" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 flex flex-col items-center justify-center text-center">
                  <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", damping: 15 }} className="w-24 h-24 bg-emerald-500 text-white rounded-full flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </motion.div>
                  <h2 className="text-3xl font-bold mb-4 text-[#1a365d]">{t("step15_title")}</h2>
                  <p className="text-zinc-500 font-medium text-base mx-auto mb-8 leading-relaxed max-w-sm">{t("step15_sub")}</p>
                  <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl w-full shadow-sm">
                    <p className="text-emerald-900 font-bold text-sm">{t("step15_alert")}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        <div className="absolute bottom-6 w-full flex justify-center items-center gap-2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest pointer-events-none drop-shadow-sm">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
          {t("privacy")}
        </div>
      </div>
    </div>
  );
}
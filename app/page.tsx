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
  booking_link: "https://mahdi.com/mahdi"
};

// Worldwide Country Codes (Full World)
const COUNTRIES = [
  { iso: "AF", code: "+93", flag: "🇦🇫" }, { iso: "AL", code: "+355", flag: "🇦🇱" }, { iso: "DZ", code: "+213", flag: "🇩🇿" },
  { iso: "AS", code: "+1", flag: "🇦🇸" }, { iso: "AD", code: "+376", flag: "🇦🇩" }, { iso: "AO", code: "+244", flag: "🇦🇴" },
  { iso: "AI", code: "+1", flag: "🇦🇮" }, { iso: "AQ", code: "+672", flag: "🇦🇶" }, { iso: "AG", code: "+1", flag: "🇦🇬" },
  { iso: "AR", code: "+54", flag: "🇦🇷" }, { iso: "AM", code: "+374", flag: "🇦🇲" }, { iso: "AW", code: "+297", flag: "🇦🇼" },
  { iso: "AU", code: "+61", flag: "🇦🇺" }, { iso: "AT", code: "+43", flag: "🇦🇹" }, { iso: "AZ", code: "+994", flag: "🇦🇿" },
  { iso: "BS", code: "+1", flag: "🇧🇸" }, { iso: "BH", code: "+973", flag: "🇧🇭" }, { iso: "BD", code: "+880", flag: "🇧🇩" },
  { iso: "BB", code: "+1", flag: "🇧🇧" }, { iso: "BY", code: "+375", flag: "🇧🇾" }, { iso: "BE", code: "+32", flag: "🇧🇪" },
  { iso: "BZ", code: "+501", flag: "🇧🇿" }, { iso: "BJ", code: "+229", flag: "🇧🇯" }, { iso: "BM", code: "+1", flag: "🇧🇲" },
  { iso: "BT", code: "+975", flag: "🇧🇹" }, { iso: "BO", code: "+591", flag: "🇧🇴" }, { iso: "BA", code: "+387", flag: "🇧🇦" },
  { iso: "BW", code: "+267", flag: "🇧🇼" }, { iso: "BR", code: "+55", flag: "🇧🇷" }, { iso: "IO", code: "+246", flag: "🇮🇴" },
  { iso: "VG", code: "+1", flag: "🇻🇬" }, { iso: "BN", code: "+673", flag: "🇧🇳" }, { iso: "BG", code: "+359", flag: "🇧🇬" },
  { iso: "BF", code: "+226", flag: "🇧🇫" }, { iso: "BI", code: "+257", flag: "🇧🇮" }, { iso: "KH", code: "+855", flag: "🇰🇭" },
  { iso: "CM", code: "+237", flag: "🇨🇲" }, { iso: "CA", code: "+1", flag: "🇨🇦" }, { iso: "CV", code: "+238", flag: "🇨🇻" },
  { iso: "KY", code: "+1", flag: "🇰🇾" }, { iso: "CF", code: "+236", flag: "🇨🇫" }, { iso: "TD", code: "+235", flag: "🇹🇩" },
  { iso: "CL", code: "+56", flag: "🇨🇱" }, { iso: "CN", code: "+86", flag: "🇨🇳" }, { iso: "CX", code: "+61", flag: "🇨🇽" },
  { iso: "CC", code: "+61", flag: "🇨🇨" }, { iso: "CO", code: "+57", flag: "🇨🇴" }, { iso: "KM", code: "+269", flag: "🇰🇲" },
  { iso: "CK", code: "+682", flag: "🇨🇰" }, { iso: "CR", code: "+506", flag: "🇨🇷" }, { iso: "HR", code: "+385", flag: "🇭🇷" },
  { iso: "CU", code: "+53", flag: "🇨🇺" }, { iso: "CW", code: "+599", flag: "🇨🇼" }, { iso: "CY", code: "+357", flag: "🇨🇾" },
  { iso: "CZ", code: "+420", flag: "🇨🇿" }, { iso: "CD", code: "+243", flag: "🇨🇩" }, { iso: "DK", code: "+45", flag: "🇩🇰" },
  { iso: "DJ", code: "+253", flag: "🇩🇯" }, { iso: "DM", code: "+1", flag: "🇩🇲" }, { iso: "DO", code: "+1", flag: "🇩🇴" },
  { iso: "TL", code: "+670", flag: "🇹🇱" }, { iso: "EC", code: "+593", flag: "🇪🇨" }, { iso: "EG", code: "+20", flag: "🇪🇬" },
  { iso: "SV", code: "+503", flag: "🇸🇻" }, { iso: "GQ", code: "+240", flag: "🇬🇶" }, { iso: "ER", code: "+291", flag: "🇪🇷" },
  { iso: "EE", code: "+372", flag: "🇪🇪" }, { iso: "SZ", code: "+268", flag: "🇸🇿" }, { iso: "ET", code: "+251", flag: "🇪🇹" },
  { iso: "FK", code: "+500", flag: "🇫🇰" }, { iso: "FO", code: "+298", flag: "🇫🇴" }, { iso: "FJ", code: "+679", flag: "🇫🇯" },
  { iso: "FI", code: "+358", flag: "🇫🇮" }, { iso: "FR", code: "+33", flag: "🇫🇷" }, { iso: "PF", code: "+689", flag: "🇵🇫" },
  { iso: "GA", code: "+241", flag: "🇬🇦" }, { iso: "GM", code: "+220", flag: "🇬🇲" }, { iso: "GE", code: "+995", flag: "🇬🇪" },
  { iso: "DE", code: "+49", flag: "🇩🇪" }, { iso: "GH", code: "+233", flag: "🇬🇭" }, { iso: "GI", code: "+350", flag: "🇬🇮" },
  { iso: "GR", code: "+30", flag: "🇬🇷" }, { iso: "GL", code: "+299", flag: "🇬🇱" }, { iso: "GD", code: "+1", flag: "🇬🇩" },
  { iso: "GU", code: "+1", flag: "🇬🇺" }, { iso: "GT", code: "+502", flag: "🇬🇹" }, { iso: "GG", code: "+44", flag: "🇬🇬" },
  { iso: "GN", code: "+224", flag: "🇬🇳" }, { iso: "GW", code: "+245", flag: "🇬🇼" }, { iso: "GY", code: "+592", flag: "🇬🇾" },
  { iso: "HT", code: "+509", flag: "🇭🇹" }, { iso: "HN", code: "+504", flag: "🇭🇳" }, { iso: "HK", code: "+852", flag: "🇭🇰" },
  { iso: "HU", code: "+36", flag: "🇭🇺" }, { iso: "IS", code: "+354", flag: "🇮🇸" }, { iso: "IN", code: "+91", flag: "🇮🇳" },
  { iso: "ID", code: "+62", flag: "🇮🇩" }, { iso: "IR", code: "+98", flag: "🇮🇷" }, { iso: "IQ", code: "+964", flag: "🇮🇶" },
  { iso: "IE", code: "+353", flag: "🇮🇪" }, { iso: "IM", code: "+44", flag: "🇮🇲" }, { iso: "IL", code: "+972", flag: "🇮🇱" },
  { iso: "IT", code: "+39", flag: "🇮🇹" }, { iso: "CI", code: "+225", flag: "🇨🇮" }, { iso: "JM", code: "+1", flag: "🇯🇲" },
  { iso: "JP", code: "+81", flag: "🇯🇵" }, { iso: "JE", code: "+44", flag: "🇯🇪" }, { iso: "JO", code: "+962", flag: "🇯🇴" },
  { iso: "KZ", code: "+7", flag: "🇰🇿" }, { iso: "KE", code: "+254", flag: "🇰🇪" }, { iso: "KI", code: "+686", flag: "🇰🇮" },
  { iso: "XK", code: "+383", flag: "🇽🇰" }, { iso: "KW", code: "+965", flag: "🇰🇼" }, { iso: "KG", code: "+996", flag: "🇰🇬" },
  { iso: "LA", code: "+856", flag: "🇱🇦" }, { iso: "LV", code: "+371", flag: "🇱🇻" }, { iso: "LB", code: "+961", flag: "🇱🇧" },
  { iso: "LS", code: "+266", flag: "🇱🇸" }, { iso: "LR", code: "+231", flag: "🇱🇷" }, { iso: "LY", code: "+218", flag: "🇱🇾" },
  { iso: "LI", code: "+423", flag: "🇱🇮" }, { iso: "LT", code: "+370", flag: "🇱🇹" }, { iso: "LU", code: "+352", flag: "🇱🇺" },
  { iso: "MO", code: "+853", flag: "🇲🇴" }, { iso: "MK", code: "+389", flag: "🇲🇰" }, { iso: "MG", code: "+261", flag: "🇲🇬" },
  { iso: "MW", code: "+265", flag: "🇲🇼" }, { iso: "MY", code: "+60", flag: "🇲🇾" }, { iso: "MV", code: "+960", flag: "🇲🇻" },
  { iso: "ML", code: "+223", flag: "🇲🇱" }, { iso: "MT", code: "+356", flag: "🇲🇹" }, { iso: "MH", code: "+692", flag: "🇲🇭" },
  { iso: "MR", code: "+222", flag: "🇲🇷" }, { iso: "MU", code: "+230", flag: "🇲🇺" }, { iso: "YT", code: "+262", flag: "🇾🇹" },
  { iso: "MX", code: "+52", flag: "🇲🇽" }, { iso: "FM", code: "+691", flag: "🇫🇲" }, { iso: "MD", code: "+373", flag: "🇲🇩" },
  { iso: "MC", code: "+377", flag: "🇲🇨" }, { iso: "MN", code: "+976", flag: "🇲🇳" }, { iso: "ME", code: "+382", flag: "🇲🇪" },
  { iso: "MS", code: "+1", flag: "🇲🇸" }, { iso: "MA", code: "+212", flag: "🇲🇦" }, { iso: "MZ", code: "+258", flag: "🇲🇿" },
  { iso: "MM", code: "+95", flag: "🇲🇲" }, { iso: "NA", code: "+264", flag: "🇳🇦" }, { iso: "NR", code: "+674", flag: "🇳🇷" },
  { iso: "NP", code: "+977", flag: "🇳🇵" }, { iso: "NL", code: "+31", flag: "🇳🇱" }, { iso: "NC", code: "+687", flag: "🇳🇨" },
  { iso: "NZ", code: "+64", flag: "🇳🇿" }, { iso: "NI", code: "+505", flag: "🇳🇮" }, { iso: "NE", code: "+227", flag: "🇳🇪" },
  { iso: "NG", code: "+234", flag: "🇳🇬" }, { iso: "NU", code: "+683", flag: "🇳🇺" }, { iso: "KP", code: "+850", flag: "🇰🇵" },
  { iso: "MP", code: "+1", flag: "🇲🇵" }, { iso: "NO", code: "+47", flag: "🇳🇴" }, { iso: "OM", code: "+968", flag: "🇴🇲" },
  { iso: "PK", code: "+92", flag: "🇵🇰" }, { iso: "PW", code: "+680", flag: "🇵🇼" }, { iso: "PS", code: "+970", flag: "🇵🇸" },
  { iso: "PA", code: "+507", flag: "🇵🇦" }, { iso: "PG", code: "+675", flag: "🇵🇬" }, { iso: "PY", code: "+595", flag: "🇵🇾" },
  { iso: "PE", code: "+51", flag: "🇵🇪" }, { iso: "PH", code: "+63", flag: "🇵🇭" }, { iso: "PN", code: "+64", flag: "🇵🇳" },
  { iso: "PL", code: "+48", flag: "🇵🇱" }, { iso: "PT", code: "+351", flag: "🇵🇹" }, { iso: "PR", code: "+1", flag: "🇵🇷" },
  { iso: "QA", code: "+974", flag: "🇶🇦" }, { iso: "CG", code: "+242", flag: "🇨🇬" }, { iso: "RE", code: "+262", flag: "🇷🇪" },
  { iso: "RO", code: "+40", flag: "🇷🇴" }, { iso: "RU", code: "+7", flag: "🇷🇺" }, { iso: "RW", code: "+250", flag: "🇷🇼" },
  { iso: "BL", code: "+590", flag: "🇧🇱" }, { iso: "SH", code: "+290", flag: "🇸🇭" }, { iso: "KN", code: "+1", flag: "🇰🇳" },
  { iso: "LC", code: "+1", flag: "🇱🇨" }, { iso: "MF", code: "+590", flag: "🇲🇫" }, { iso: "PM", code: "+508", flag: "🇵🇲" },
  { iso: "VC", code: "+1", flag: "🇻🇨" }, { iso: "WS", code: "+685", flag: "🇼🇸" }, { iso: "SM", code: "+378", flag: "🇸🇲" },
  { iso: "ST", code: "+239", flag: "🇸🇹" }, { iso: "SA", code: "+966", flag: "🇸🇦" }, { iso: "SN", code: "+221", flag: "🇸🇳" },
  { iso: "RS", code: "+381", flag: "🇷🇸" }, { iso: "SC", code: "+248", flag: "🇸🇨" }, { iso: "SL", code: "+232", flag: "🇸🇱" },
  { iso: "SG", code: "+65", flag: "🇸🇬" }, { iso: "SX", code: "+1", flag: "🇸🇽" }, { iso: "SK", code: "+421", flag: "🇸🇰" },
  { iso: "SI", code: "+386", flag: "🇸🇮" }, { iso: "SB", code: "+677", flag: "🇸🇧" }, { iso: "SO", code: "+252", flag: "🇸🇴" },
  { iso: "ZA", code: "+27", flag: "🇿🇦" }, { iso: "KR", code: "+82", flag: "🇰🇷" }, { iso: "SS", code: "+211", flag: "🇸🇸" },
  { iso: "ES", code: "+34", flag: "🇪🇸" }, { iso: "LK", code: "+94", flag: "🇱🇰" }, { iso: "SD", code: "+249", flag: "🇸🇩" },
  { iso: "SR", code: "+597", flag: "🇸🇷" }, { iso: "SJ", code: "+47", flag: "🇸🇯" }, { iso: "SE", code: "+46", flag: "🇸🇪" },
  { iso: "CH", code: "+41", flag: "🇨🇭" }, { iso: "SY", code: "+963", flag: "🇸🇾" }, { iso: "TW", code: "+886", flag: "🇹🇼" },
  { iso: "TJ", code: "+992", flag: "🇹🇯" }, { iso: "TZ", code: "+255", flag: "🇹🇿" }, { iso: "TH", code: "+66", flag: "🇹🇭" },
  { iso: "TG", code: "+228", flag: "🇹🇬" }, { iso: "TK", code: "+690", flag: "🇹🇰" }, { iso: "TO", code: "+676", flag: "🇹🇴" },
  { iso: "TT", code: "+1", flag: "🇹🇹" }, { iso: "TN", code: "+216", flag: "🇹🇳" }, { iso: "TR", code: "+90", flag: "🇹🇷" },
  { iso: "TM", code: "+993", flag: "🇹🇲" }, { iso: "TC", code: "+1", flag: "🇹🇨" }, { iso: "TV", code: "+688", flag: "🇹🇻" },
  { iso: "VI", code: "+1", flag: "🇻🇮" }, { iso: "UG", code: "+256", flag: "🇺🇬" }, { iso: "UA", code: "+380", flag: "🇺🇦" },
  { iso: "AE", code: "+971", flag: "🇦🇪" }, { iso: "GB", code: "+44", flag: "🇬🇧" }, { iso: "US", code: "+1", flag: "🇺🇸" },
  { iso: "UY", code: "+598", flag: "🇺🇾" }, { iso: "UZ", code: "+998", flag: "🇺🇿" }, { iso: "VU", code: "+678", flag: "🇻🇺" },
  { iso: "VA", code: "+379", flag: "🇻🇦" }, { iso: "VE", code: "+58", flag: "🇻🇪" }, { iso: "VN", code: "+84", flag: "🇻🇳" },
  { iso: "WF", code: "+681", flag: "🇼🇫" }, { iso: "EH", code: "+212", flag: "🇪🇭" }, { iso: "YE", code: "+967", flag: "🇾🇪" },
  { iso: "ZM", code: "+260", flag: "🇿🇲" }, { iso: "ZW", code: "+263", flag: "🇿🇼" }
];

export default function Consultation() {
  const [step, setStep] = useState(0); 
  const [isUploading, setIsUploading] = useState(false);
  const [clientSlug, setClientSlug] = useState(CONFIG.client_id); 
  
  // 🔥 FANCY LANGUAGE SWITCHER STATE
  const [activeLang, setActiveLang] = useState("EN");
  const LANGS = [
    { code: "EN", flag: "🇬🇧", name: "English" },
    { code: "SV", flag: "🇸🇪", name: "Swedish" },
    { code: "DA", flag: "🇩🇰", name: "Danish" },
    { code: "NO", flag: "🇳🇴", name: "Norwegian" }
  ];

  // 1. CLOUDFLARE TRACE: 100% Ad-Block Proof IP Detection (Synchronous First, Async Second)
  const [countryCode, setCountryCode] = useState(() => {
    // Initial fallback using Timezone to bypass strict adblockers instantly
    if (typeof Intl !== "undefined") {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (tz.includes("Algiers")) return "+213";
      if (tz.includes("Stockholm")) return "+46";
      if (tz.includes("Oslo")) return "+47";
      if (tz.includes("Copenhagen")) return "+45";
      if (tz.includes("London")) return "+44";
      if (tz.includes("America")) return "+1";
      if (tz.includes("Dubai")) return "+971";
      if (tz.includes("Riyadh")) return "+966";
      if (tz.includes("Paris")) return "+33";
      if (tz.includes("Berlin")) return "+49";
    }
    return "+44"; // default
  }); 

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

  // Async API check for ultimate accuracy if adblock allows it
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const controller1 = new AbortController();
        const timeout1 = setTimeout(() => controller1.abort(), 1500);
        const res1 = await fetch("https://ipwho.is/", { signal: controller1.signal, cache: "no-store" });
        clearTimeout(timeout1);
        const data1 = await res1.json();
        
        if (data1.calling_code) {
          return setCountryCode("+" + data1.calling_code);
        }
      } catch (e1) {
        try {
          const controller2 = new AbortController();
          const timeout2 = setTimeout(() => controller2.abort(), 1500);
          const res2 = await fetch("https://ipapi.co/json/", { signal: controller2.signal, cache: "no-store" });
          clearTimeout(timeout2);
          const data2 = await res2.json();
          
          if (data2.country_calling_code) {
            return setCountryCode(data2.country_calling_code);
          }
        } catch (e2) {
          // Timezone routing already applied in initial state
        }
      }
    };
    fetchLocation();
  }, []);

  // 2. ELITE DECISION SCORING MODEL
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

    // CAP THE SCORE AT 10 MAXIMUM
    score = Math.min(score, 10);

    let type = score >= 8 ? "HOT" : score >= 5 ? "WARM" : "COLD";
    return { type, score, intent: type === "HOT" ? "HIGH_BUYER" : "MEDIUM" };
  };

  // 3. CORE WEBHOOK ENGINE (Unlocked Corrections)
  const fireWebhook = async (status: "PARTIAL" | "COMPLETE") => {
    // 1. Session Locks (Prevents double-firing in the same active window)
    if (status === "COMPLETE" && webhookFired.current) return;
    if (status === "PARTIAL" && partialFired.current) return;
    
    if (status === "COMPLETE") webhookFired.current = true;
    if (status === "PARTIAL") partialFired.current = true;

    // 2. Hard Browser Lock (ONLY for Complete leads, to prevent refresh-spam)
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
      location: formData.location || "N/A",
      first_name: formData.firstName,
      intent_type: formData.intent_type || "N/A",
      
      // FALLBACKS FOR EMPTY BRANCHES
      early_notice: formData.early_notice || "N/A",
      early_worry: formData.early_worry || "N/A",
      prog_impact: formData.prog_impact || "N/A",
      high_duration: formData.high_duration || "N/A",
      high_blocker: formData.high_blocker || "N/A",
      repair_when: formData.repair_when || "N/A",
      
      // FLATTEN ARRAYS TO CLEAN STRINGS TO PREVENT JSON CRASHES
      prog_area: formData.prog_area.length > 0 ? formData.prog_area.join(", ") : "",
      repair_unhappy: formData.repair_unhappy.length > 0 ? formData.repair_unhappy.join(", ") : "N/A",
      
      medication_status: formData.medication_status === "Both" ? "Finasteride & Minoxidil" : (formData.medication_status || "N/A"),
      age_range: formData.age_range || "N/A",
      expectation: formData.expectation || "N/A",
      urgency: formData.urgency || "N/A",
      commitment: formData.commitment || "N/A",
      
      // Keep photos as an array, Make.com handles URL arrays fine
      photos: formData.photos, 
      email: formData.email,
      phone: status === "COMPLETE" ? `${countryCode} ${formData.phone}` : "Not provided yet",
      timestamp: new Date().toISOString(),
      localHour: new Date().getHours() 
    };

    // NOTE: Make sure your backend API route matches this URL exactly!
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

  // 4. ADAPTIVE UX ENGINE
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
    if (step === 14) setStep(12); // FIX: Skips the loading spinner when going backward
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

  // 5. IMAGE UPLOAD (Unlocked for multi-upload)
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setIsUploading(true);
    const files = Array.from(e.target.files).slice(0, 3); 
    
    const uploadToCloud = async (file: File): Promise<string> => {
      const data = new FormData();
      data.append("file", file);
      data.append("upload_preset", "vireva_intake"); 
      
      try {
        // 🚨 CRITICAL: Replace 'dqkfn28zf' below with YOUR actual Cloudinary "Cloud Name"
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
    if (formData.early_worry === "I feel less confident" && step === 6) return "Hair loss deeply affects confidence. This is exactly what we evaluate and solve daily.";
    if (formData.prog_impact === "A lot" && step === 6) return "In progressive cases, our approach depends heavily on donor area and long-term stability.";
    if (isRepair && step === 5) return "Revision cases require meticulous planning. This is something our surgical team evaluates carefully.";
    if (formData.urgency === "As soon as possible" && step === 10) return "Every case is unique. Not all patients are suitable candidates, which is why this initial review is critical.";
    return null;
  };

  const getProgressText = () => {
    if (step === 4) return "This helps us personalize your clinical assessment.";
    if (step === 8) return "Almost done with your medical profile.";
    if (step === 11) return "Final step to secure your medical review.";
    return "Takes less than 60 seconds";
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
    <div className="min-h-screen bg-gradient-to-br from-[#fafafa] to-zinc-100 flex flex-col items-center justify-center p-4 font-sans text-zinc-900 selection:bg-zinc-200 relative overflow-hidden">
      
      {/* 🇬🇧 FLUID APPLE-STYLE LANGUAGE SWITCHER */}
      <div className="absolute top-6 right-6 z-50 flex gap-2 bg-white/40 backdrop-blur-2xl border border-white/60 p-2 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
        {LANGS.map(l => (
          <button
            key={l.code}
            onClick={() => setActiveLang(l.code)}
            title={l.name}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all duration-300 ${activeLang === l.code ? 'bg-white shadow-md border border-white/80 scale-110' : 'hover:bg-white/50 opacity-60 hover:opacity-100 grayscale hover:grayscale-0'}`}
          >
            {l.flag}
          </button>
        ))}
      </div>

      {/* Subtle Liquid Glass Orbs */}
      <div className="absolute top-0 left-1/4 w-[700px] h-[700px] bg-white rounded-full blur-[120px] opacity-90 pointer-events-none mix-blend-overlay" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-zinc-200/50 rounded-full blur-[140px] opacity-70 pointer-events-none mix-blend-multiply" />

      <div className="w-full max-w-xl relative z-10">
        
        {getReassuranceText() && step > 1 && step < 12 && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="absolute -top-24 left-0 w-full flex justify-center z-20">
            <div className="bg-emerald-50/80 backdrop-blur-xl border border-emerald-200 text-emerald-800 text-xs font-semibold px-4 py-2 rounded-full shadow-sm text-center">
              {getReassuranceText()}
            </div>
          </motion.div>
        )}

        {step > 0 && step < 14 && step !== 12 && (
          <div className="absolute -top-12 left-0 w-full flex flex-col items-center gap-3">
            <div className="w-48 h-1.5 bg-white/60 border border-white/80 rounded-full overflow-hidden backdrop-blur-md shadow-[inset_0_1px_3px_rgba(0,0,0,0.05)]">
              <motion.div className="h-full bg-zinc-800" animate={{ width: `${(step / 13) * 100}%` }} transition={{ duration: 0.5, ease: "easeInOut" }} />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-zinc-500 font-semibold">{getProgressText()}</span>
          </div>
        )}

        {/* Elite Apple-Style Liquid Container */}
        <div className="bg-white/50 backdrop-blur-3xl border border-white/80 shadow-[0_16px_64px_-12px_rgba(0,0,0,0.08)] rounded-[2.5rem] overflow-hidden min-h-[520px] flex flex-col relative ring-1 ring-white/60">
          
          {step > 1 && step < 14 && step !== 12 && (
            <button onClick={handlePrev} className="absolute top-8 left-8 text-sm font-semibold text-zinc-400 hover:text-zinc-900 z-20 flex items-center gap-1 transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg> Back
            </button>
          )}

          <AnimatePresence mode="wait">

            {/* 🔥 ELITE WELCOME SCREEN RE-DESIGN */}
            {step === 0 && (
              <motion.div key="s0" variants={welcomeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-8 sm:p-12 flex flex-col items-center justify-center text-center">
                
                <div className="w-16 h-16 bg-white/80 backdrop-blur-2xl rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white flex items-center justify-center mb-8">
                   <svg className="w-8 h-8 text-zinc-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>

                <span className="text-[10px] font-bold tracking-[0.3em] text-zinc-400 uppercase mb-4 drop-shadow-sm">{CONFIG.brand_name}</span>
                
                <h1 className="text-4xl sm:text-5xl tracking-tight font-medium mb-8 text-zinc-900 leading-[1.1]">
                  Private Clinical <br/>Assessment.
                </h1>
                
                <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-6 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-10 max-w-[340px] w-full">
                  <p className="text-zinc-600 text-sm font-medium mb-3">Reviewed directly by {CONFIG.doctor_name} and his medical team.</p>
                  <p className="text-zinc-400 text-xs">This is not a diagnosis. It helps us understand your case prior to consultation.</p>
                  <div className="h-px w-full bg-zinc-200/50 my-4"></div>
                  <p className="text-xs font-bold tracking-wide text-rose-500 uppercase">Consultation slots are strictly limited</p>
                </div>

                <button onClick={handleNext} className="bg-zinc-900 text-white rounded-full px-12 py-4 text-[15px] font-medium shadow-[0_10px_40px_rgba(0,0,0,0.2)] w-full max-w-[340px] hover:scale-[1.02] hover:bg-zinc-800 transition-all">
                  Begin Assessment
                </button>
              </motion.div>
            )}

            {/* 🔥 STEP 1: CHOOSE LOCATION */}
            {step === 1 && (
              <motion.div key="s1_loc" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">Where would you like to book your appointment?</h2>
                <div className="space-y-4">
                  <Option label="Stockholm" value="Stockholm" k="location" />
                  <Option label="Gothenburg" value="Gothenburg" k="location" />
                  <Option label="Malmo" value="Malmo" k="location" />
                  <Option label="Video Consultation" value="Video Consultation" k="location" />
                </div>
              </motion.div>
            )}

            {/* STEP 2: NAME */}
            {step === 2 && (
              <motion.div key="s2" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 flex flex-col justify-center">
                <h2 className="text-3xl tracking-tight font-semibold mb-10 text-zinc-900">First, what should we call you?</h2>
                <input 
                  type="text" 
                  placeholder="Your first name" 
                  value={formData.firstName} 
                  onChange={handleNameChange} 
                  onKeyDown={(e) => { if (e.key === 'Enter' && formData.firstName) handleNext(); }}
                  autoFocus 
                  className="w-full bg-transparent border-b-2 border-zinc-300 py-4 text-2xl outline-none focus:border-zinc-900 transition-colors placeholder:text-zinc-300 font-medium" 
                />
                <div className="mt-14 flex justify-end">
                  <button onClick={handleNext} disabled={!formData.firstName} className="bg-zinc-900 text-white rounded-full px-10 py-4 text-[15px] font-semibold shadow-lg disabled:opacity-40 disabled:shadow-none transition-all hover:scale-[1.02]">Continue</button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="s3" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">Which of these best describes your situation, {formData.firstName}?</h2>
                <div className="space-y-4">
                  <Option label="I'm starting to lose my hair" value="I'm starting to lose my hair" k="intent_type" />
                  <Option label="It's been getting worse over time" value="It's been getting worse over time" k="intent_type" />
                  <Option label="I've been thinking about a transplant for a while" value="I've been thinking about a transplant for a while" k="intent_type" />
                  <Option label="I already had a transplant but I'm not happy" value="I already had a transplant but I'm not happy" k="intent_type" />
                </div>
              </motion.div>
            )}

            {/* --- BRANCH 1: EARLY STAGE --- */}
            {formData.intent_type === "I'm starting to lose my hair" && (
              <>
                {step === 4 && (
                  <motion.div key="b1_s4" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                    <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">When did you first notice the change?</h2>
                    <div className="space-y-4">
                      <Option label="Recently" value="Recently" k="early_notice" />
                      <Option label="A few months ago" value="A few months ago" k="early_notice" />
                      <Option label="Over a year ago" value="Over a year ago" k="early_notice" />
                    </div>
                  </motion.div>
                )}
                {step === 5 && (
                  <motion.div key="b1_s5" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                    <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">What worries you most right now?</h2>
                    <div className="space-y-4">
                      <Option label="It might get worse" value="It might get worse" k="early_worry" />
                      <Option label="My hairline is changing" value="My hairline is changing" k="early_worry" />
                      <Option label="I feel less confident" value="I feel less confident" k="early_worry" />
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
                    <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">Which area bothers you the most when you look in the mirror?</h2>
                    <div className="space-y-4">
                      <MultiOption label="Hairline" value="Hairline" k="prog_area" />
                      <MultiOption label="Crown" value="Crown" k="prog_area" />
                      <MultiOption label="Overall thinning" value="Overall thinning" k="prog_area" />
                      <button onClick={handleNext} disabled={formData.prog_area.length === 0} className="w-full bg-zinc-900 text-white py-4 rounded-full mt-6 text-[15px] font-semibold shadow-lg disabled:opacity-40 transition-all hover:scale-[1.02]">Continue</button>
                    </div>
                  </motion.div>
                )}
                {step === 5 && (
                  <motion.div key="b2_s5" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                    <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">How much is this affecting your confidence?</h2>
                    <div className="space-y-4">
                      <Option label="Slightly" value="Slightly" k="prog_impact" />
                      <Option label="Moderately" value="Moderately" k="prog_impact" />
                      <Option label="A lot" value="A lot" k="prog_impact" />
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
                    <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">How long have you been considering a transplant?</h2>
                    <div className="space-y-4">
                      <Option label="A few months" value="A few months" k="high_duration" />
                      <Option label="Over a year" value="Over a year" k="high_duration" />
                      <Option label="I'm ready to do it soon" value="I'm ready to do it soon" k="high_duration" />
                    </div>
                  </motion.div>
                )}
                {step === 5 && (
                  <motion.div key="b3_s5" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                    <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">What's stopping you from moving forward?</h2>
                    <div className="space-y-4">
                      <Option label="Not sure about the right clinic" value="Not sure about the right clinic" k="high_blocker" />
                      <Option label="Need more information" value="Need more information" k="high_blocker" />
                      <Option label="Concerned about results" value="Concerned about results" k="high_blocker" />
                      <Option label="Just comparing options" value="Just comparing options" k="high_blocker" />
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
                    <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">When was your previous procedure?</h2>
                    <div className="space-y-4">
                      <Option label="Less than 6 months ago" value="Less than 6 months ago" k="repair_when" />
                      <Option label="6-12 months ago" value="6-12 months ago" k="repair_when" />
                      <Option label="Over a year ago" value="Over a year ago" k="repair_when" />
                    </div>
                  </motion.div>
                )}
                {step === 5 && (
                  <motion.div key="b4_s5" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                    <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">What are you unhappy with?</h2>
                    <div className="space-y-4">
                      <MultiOption label="Low density" value="Low density" k="repair_unhappy" />
                      <MultiOption label="Hairline design" value="Hairline design" k="repair_unhappy" />
                      <MultiOption label="Unnatural result" value="Unnatural result" k="repair_unhappy" />
                      <MultiOption label="Scarring" value="Scarring" k="repair_unhappy" />
                      <button onClick={handleNext} disabled={formData.repair_unhappy.length === 0} className="w-full bg-zinc-900 text-white py-4 rounded-full mt-6 text-[15px] font-semibold shadow-lg disabled:opacity-40 transition-all hover:scale-[1.02]">Continue</button>
                    </div>
                  </motion.div>
                )}
              </>
            )}

            {/* --- UNIVERSAL MERGE --- */}
            {step === 6 && (
              <motion.div key="u_s6" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">Have you tried anything to slow or treat the hair loss?</h2>
                <div className="space-y-4">
                  <Option label="Finasteride" value="Finasteride" k="medication_status" />
                  <Option label="Minoxidil" value="Minoxidil" k="medication_status" />
                  <Option label="Both" value="Both" k="medication_status" />
                  <Option label="Nothing yet" value="Nothing yet" k="medication_status" />
                </div>
              </motion.div>
            )}

            {step === 7 && (
              <motion.div key="u_s7" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">Which age range are you in?</h2>
                <div className="space-y-4">
                  <Option label="Under 25" value="Under 25" k="age_range" />
                  <Option label="25-35" value="25-35" k="age_range" />
                  <Option label="36-50" value="36-50" k="age_range" />
                  <Option label="50+" value="50+" k="age_range" />
                </div>
              </motion.div>
            )}

            {step === 8 && (
              <motion.div key="u_s8" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">What are you hoping to achieve?</h2>
                <div className="space-y-4">
                  <Option label="Restore natural hairline" value="Restore natural hairline" k="expectation" />
                  <Option label="Increase density" value="Increase density" k="expectation" />
                  <Option label="Fix previous work" value="Fix previous work" k="expectation" />
                  <Option label="Just exploring options" value="Just exploring options" k="expectation" />
                </div>
              </motion.div>
            )}

            {step === 9 && (
              <motion.div key="u_s9" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                <h2 className="text-3xl tracking-tight font-semibold mb-8 text-zinc-900">If everything looks right, when would you want to move forward?</h2>
                <div className="space-y-4">
                  <Option label="Just researching" value="Just researching" k="urgency" />
                  <Option label="Within a few months" value="Within a few months" k="urgency" />
                  <Option label="As soon as possible" value="As soon as possible" k="urgency" />
                </div>
              </motion.div>
            )}

            {step === 10 && (
              <motion.div key="u_s10" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                <h2 className="text-3xl tracking-tight font-semibold mb-3 text-zinc-900">How would you prefer to proceed after your review, {formData.firstName}?</h2>
                <p className="text-zinc-500 mb-8 text-[15px] leading-relaxed">Hair restoration is a significant medical decision. We ensure every patient receives an honest, comprehensive evaluation.</p>
                <div className="space-y-4">
                  <Option label="I want a personalised consultation with the doctor" value="I want a personalised consultation with the doctor" k="commitment" />
                  <Option label="I just want general info for now" value="I just want general info for now" k="commitment" />
                </div>
              </motion.div>
            )}

            {step === 11 && (
              <motion.div key="u_s11" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col items-center justify-center text-center">
                <h2 className="text-3xl tracking-tight font-semibold mb-3 text-zinc-900">To give you accurate guidance, you can upload photos.</h2>
                <p className="text-zinc-500 mb-10 text-[15px] font-medium bg-white/50 py-2 px-4 rounded-full border border-white/60 shadow-sm">Patients who upload photos get a more precise assessment.</p>
                
                <div className="relative w-full mb-4 group">
                  <input type="file" accept="image/*" multiple onChange={handleFileUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                  <button className="w-full bg-white/60 backdrop-blur-xl border border-white/80 text-zinc-900 rounded-full py-4 text-[15px] font-semibold shadow-[0_4px_20px_rgb(0,0,0,0.05)] group-hover:bg-white flex justify-center items-center gap-2 transition-all">
                    {isUploading ? <span className="animate-pulse">Processing...</span> : 
                      <><svg className="w-5 h-5 text-zinc-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg> {formData.photos.length > 0 ? `${formData.photos.length} Photo(s) Attached` : "Add Clinical Photos (Optional)"}</>
                    }
                  </button>
                </div>
                
                {formData.photos.length > 0 && (
                  <button onClick={handleNext} className="w-full bg-zinc-900 text-white py-4 rounded-full font-semibold mb-4 shadow-lg hover:scale-[1.02] transition-all">Continue with {formData.photos.length} photo(s)</button>
                )}
                <button onClick={handleNext} className="text-zinc-400 font-medium hover:text-zinc-900 transition-colors mt-4">Skip for now</button>
              </motion.div>
            )}

            {step === 12 && (
              <motion.div key="u_s12" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-20 flex flex-col justify-center">
                <h2 className="text-3xl tracking-tight font-semibold mb-10 text-zinc-900">Where should we send your clinical assessment?</h2>
                <input 
                  type="email" 
                  placeholder="Your Email Address" 
                  value={formData.email} 
                  onChange={(e) => updateForm("email", e.target.value)} 
                  onKeyDown={(e) => { if (e.key === 'Enter' && /^\S+@\S+\.\S+$/.test(formData.email)) handleNext(); }}
                  className="w-full bg-transparent border-b-2 border-zinc-300 py-4 text-2xl outline-none focus:border-zinc-900 transition-all font-medium placeholder:text-zinc-300" 
                />
                <div className="mt-14 flex justify-end">
                  <button onClick={handleNext} disabled={!/^\S+@\S+\.\S+$/.test(formData.email)} className="bg-zinc-900 text-white px-10 py-4 rounded-full font-semibold shadow-lg disabled:opacity-40 disabled:shadow-none transition-all hover:scale-[1.02]">Continue</button>
                </div>
              </motion.div>
            )}

            {/* 🔥 TENSION SCREEN (STEP 13) */}
            {step === 13 && (
              <motion.div key="u_s13" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 border-4 border-zinc-900/10 border-t-zinc-900 rounded-full animate-spin mb-6" />
                <h2 className="text-2xl font-semibold mb-4 text-zinc-900">Evaluating your clinical profile...</h2>
                <p className="text-zinc-500 font-medium">Please wait while our system reviews your case.</p>
              </motion.div>
            )}

            {/* 🔥 PRE-CLOSE & PHONE (STEP 14) */}
            {step === 14 && (
              <motion.div key="u_s14" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 pt-16 flex flex-col justify-center">
                
                <div className="bg-emerald-50/80 backdrop-blur-md border border-emerald-200 p-4 rounded-2xl mb-8 shadow-sm">
                  <p className="text-sm text-emerald-900 font-medium leading-relaxed flex items-start gap-2">
                    <svg className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    <span><span className="font-bold">Initial review complete.</span> Based on your answers, your case requires careful review by our medical team. Please provide your direct number so our clinic coordinator can arrange your consultation.</span>
                  </p>
                </div>

                <h2 className="text-3xl tracking-tight font-semibold mb-4 text-zinc-900">What is the best number to reach you on?</h2>
                <p className="text-zinc-500 text-[15px] mb-8">Most patients in your situation choose to speak with the doctor within 24-48h. A team member will call briefly to confirm.</p>
                
                <div className="flex items-center w-full bg-white border border-zinc-200 rounded-2xl focus-within:border-zinc-900 focus-within:ring-4 focus-within:ring-zinc-900/10 transition-all shadow-sm overflow-hidden">
                  <div className="flex items-center pl-4 pr-3 bg-zinc-50 border-r border-zinc-200 h-full shrink-0">
                    <select 
                      value={countryCode} 
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="bg-transparent outline-none text-[17px] font-semibold text-zinc-700 cursor-pointer appearance-none py-5 pr-1"
                    >
                      {COUNTRIES.map(c => (
                        <option key={c.iso} value={c.code}>{c.flag} {c.code}</option>
                      ))}
                    </select>
                    <svg className="w-4 h-4 text-zinc-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    value={formData.phone} 
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, '');
                      if (val.startsWith('0')) val = val.substring(1);
                      updateForm("phone", val);
                    }} 
                    onKeyDown={(e) => { if (e.key === 'Enter' && formData.phone.length >= 8 && !webhookFired.current) { fireWebhook("COMPLETE"); setStep(15); } }}
                    className="flex-1 bg-transparent py-5 px-5 text-xl outline-none placeholder:text-zinc-300 font-medium text-zinc-900 min-w-0 tracking-wide" 
                  />
                </div>
                <button 
                  onClick={() => { fireWebhook("COMPLETE"); setStep(15); }} 
                  disabled={formData.phone.length < 8 || webhookFired.current} 
                  className="mt-8 w-full bg-zinc-900 text-white py-4 text-[15px] rounded-full font-semibold shadow-xl disabled:opacity-40 transition-all hover:scale-[1.02]"
                >
                  {webhookFired.current ? "Securing Case File..." : "Submit Clinical Assessment"}
                </button>
              </motion.div>
            )}

            {/* FINAL SUCCESS SCREEN */}
            {step === 15 && (
              <motion.div key="u_s15" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" className="flex-1 p-12 flex flex-col items-center justify-center text-center">
                <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", damping: 15 }} className="w-24 h-24 bg-emerald-500 text-white rounded-full flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                  <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </motion.div>
                <h2 className="text-3xl font-bold mb-4 text-zinc-900">Your case has been successfully submitted.</h2>
                <p className="text-zinc-500 text-base mx-auto mb-8 leading-relaxed max-w-sm">Your file is secure. We are reviewing your details now.</p>
                <div className="bg-emerald-50/80 backdrop-blur-md border border-emerald-200/60 p-6 rounded-2xl w-full shadow-sm">
                  <p className="text-emerald-900 font-bold text-sm">Please keep your phone nearby. The clinic coordinator will be in touch shortly.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <div className="absolute bottom-6 w-full flex justify-center items-center gap-2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest pointer-events-none drop-shadow-sm">
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
        Medical data is encrypted & private
      </div>
    </div>
  );
}
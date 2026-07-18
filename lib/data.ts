import { Activity, Baby, Bone, CircleDot, Crown, HeartPulse, ScanLine, ShieldPlus, Smile, Sparkles, Stethoscope, Syringe, WandSparkles, Waves, Zap, type LucideIcon } from "lucide-react";

export type Service={title:string;description:string;icon:LucideIcon};
export const services:Service[]=[
 {title:"Dental Checkup & Consultation",description:"A thorough oral assessment and a clear, personalized treatment plan.",icon:Stethoscope},
 {title:"Scaling & Polishing",description:"Gentle plaque and tartar removal for healthier gums and a fresher smile.",icon:Sparkles},
 {title:"Fillings",description:"Natural-looking, durable restorations that protect damaged teeth.",icon:CircleDot},
 {title:"Root Canal Treatment (RCT)",description:"Comfort-focused treatment to save infected teeth and relieve pain.",icon:Activity},
 {title:"Tooth Extraction",description:"Safe, careful removal with complete aftercare guidance.",icon:Syringe},
 {title:"Teeth Whitening",description:"Professional brightening for a noticeably fresher, confident smile.",icon:WandSparkles},
 {title:"Dental Implants",description:"Long-lasting, natural-feeling replacements for missing teeth.",icon:Bone},
 {title:"Braces & Aligners",description:"Modern orthodontic options for a straighter, healthier smile.",icon:Smile},
 {title:"Crowns & Bridges",description:"Custom restorations that rebuild strength, function and appearance.",icon:Crown},
 {title:"Veneers & Laminates",description:"Refined cosmetic solutions for shape, shade and smile symmetry.",icon:Waves},
 {title:"Dentures",description:"Comfortable full and partial dentures tailored for a secure fit.",icon:Smile},
 {title:"Pediatric Dentistry",description:"Friendly, reassuring dental care designed especially for children.",icon:Baby},
 {title:"Gum Treatment (Periodontics)",description:"Targeted care to control gum disease and protect supporting tissues.",icon:HeartPulse},
 {title:"Dental X-Ray",description:"Precise digital imaging to support accurate, efficient diagnosis.",icon:ScanLine},
 {title:"Emergency Dental Care",description:"Prompt attention for severe pain, swelling, trauma or broken teeth.",icon:Zap},
 {title:"Cosmetic Dentistry",description:"Thoughtful smile enhancements planned around your natural features.",icon:ShieldPlus},
];
export const gallery=[
 {src:"https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85",alt:"Modern dental treatment chair in a bright clinic"},
 {src:"https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85",alt:"Dentist providing attentive patient care"},
 {src:"https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85",alt:"Professional dental equipment prepared for treatment"},
 {src:"https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85",alt:"Comfortable dental clinic interior"},
 {src:"https://images.unsplash.com/photo-1606265752439-1f18756aa376?auto=format&fit=crop&w=1200&q=85",alt:"Dental professional reviewing a patient smile"},
 {src:"https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1200&q=85",alt:"Clean modern dental workspace"},
];
export const whatsapp="https://wa.me/923305389792";
export const defaultMessage="Hi, I'd like to book an appointment at Chinar Dental Care.";

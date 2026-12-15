import {
  ArrowRight, Calendar, CalendarCheck, Check, CheckCircle2, ChevronDown, Clock, Droplets, FileText, Handshake, Heart, Home,
  Mail, MapPin, Phone, ScanSearch, ShieldCheck, Sparkles, Truck, Zap, Eye, ClipboardCheck, Star, Users, Lock, HeartHandshake, Route, Camera, Building2,
  type LucideProps,
} from "lucide-react";

const map = {
  arrow: ArrowRight, calendar: Calendar, calendarcheck: CalendarCheck, check: Check, checkcircle: CheckCircle2, chevron: ChevronDown,
  clock: Clock, droplets: Droplets, file: FileText, handshake: Handshake, heart: Heart, home: Home, mail: Mail, pin: MapPin,
  phone: Phone, search: ScanSearch, shield: ShieldCheck, sparkles: Sparkles, truck: Truck, zap: Zap, eye: Eye, clipboard: ClipboardCheck,
  star: Star, users: Users, lock: Lock, heartshake: HeartHandshake, route: Route, camera: Camera, building: Building2,
} as const;
export type IconName = keyof typeof map;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = map[name];
  return <C aria-hidden="true" {...props} />;
}

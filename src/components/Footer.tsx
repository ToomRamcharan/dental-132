"use client"
import { MapPin, Phone, Mail, Heart, ArrowUp } from "lucide-react"

export default function Footer({ config }: { config: any }) {
  return (
    <footer className="bg-gray-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2"><h3 className="text-xl font-bold font-heading mb-3 text-secondary">{config.clinicName}</h3><p className="text-gray-400 text-sm leading-relaxed">Advanced dental care in {config.city}. Modern technology meets compassionate treatment for your perfect smile.</p></div>
          <div><h4 className="font-semibold mb-3 text-gray-300">Links</h4><div className="space-y-2 text-sm text-gray-500">{["Home","About","Services","Doctors","Contact"].map(l => <a key={l} href={`#${l.toLowerCase()}`} className="block hover:text-secondary transition-colors">{l}</a>)}</div></div>
          <div><h4 className="font-semibold mb-3 text-gray-300">Contact</h4><div className="space-y-2 text-sm text-gray-500"><p><Phone className="w-3 h-3 inline mr-1" /> +914041422650</p><p><Mail className="w-3 h-3 inline mr-1" /> info@platinadentalramanthapur.com</p><p><MapPin className="w-3 h-3 inline mr-1" /> {config.city}</p></div></div>
        </div>
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-600">
          <p>&copy; 2024 {config.clinicName}</p>
          <a href="#home" className="flex items-center gap-1 hover:text-secondary transition-colors mt-2 sm:mt-0"><ArrowUp className="w-3 h-3" /> Back to top</a>
        </div>
      </div>
    </footer>
  )
}

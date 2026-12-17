import { useState } from 'react';
import { MessageCircle, X, Search, Send, MapPin, Sparkles, Building2 } from 'lucide-react';
import type { Sede } from '../data/sedesData';
import { COMPANY_DATA, type AreaContacto } from '../data/companyData';
import { useSedes } from '../utils/sedesApi';
import { useAreasEspeciales } from '../utils/areasApi';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSede?: Sede | null;
}

export function WhatsAppModal({ isOpen, onClose, initialSede }: WhatsAppModalProps) {
  const { sedes } = useSedes();
  const { areas: areasEspeciales } = useAreasEspeciales();
  const [activeTab, setActiveTab] = useState<'sedes' | 'areas'>('sedes');
  const [selectedSede, setSelectedSede] = useState<Sede | null>(initialSede || null);
  const [selectedArea, setSelectedArea] = useState<AreaContacto | null>(null);
  const [customMessage, setCustomMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredSedes = sedes.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAreas = areasEspeciales.filter((a) => {
    const q = searchTerm.toLowerCase();
    return (
      a.nombre.toLowerCase().includes(q) ||
      a.descripcion.toLowerCase().includes(q) ||
      a.palabrasClave.some((k) => k.includes(q))
    );
  });

  const activeSede = selectedSede || initialSede;

  const handleSend = (phone: string, targetName?: string, isArea = false) => {
    const text = customMessage.trim()
      ? customMessage.trim()
      : targetName
      ? isArea
        ? `¡Hola ${targetName}! Me gustaría comunicarme con ustedes para realizar una consulta.`
        : `¡Hola Supermercado Betel ${targetName}! Me gustaría hacer un pedido o solicitar información.`
      : COMPANY_DATA.whatsappMessage;

    const digits = phone.replace(/\D/g, '');
    const fullPhone = digits.startsWith('57') && digits.length >= 12 ? digits : `57${digits}`;
    const url = `https://wa.me/${fullPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-emerald-600 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">Chat de WhatsApp Betel</h3>
              <p className="text-xs text-emerald-100">Atención rápida para pedidos y consultas</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-4">
          
          {/* General Line Quick CTA */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Línea Central
              </div>
              <div className="text-sm font-bold text-slate-800">Atención General Betel</div>
              <div className="text-xs text-slate-500">Tel: {COMPANY_DATA.generalPhone}</div>
              <div className="mt-1 text-[11px] text-slate-500">Pedidos y consultas generales</div>
            </div>
            <button
              onClick={() => handleSend(COMPANY_DATA.generalPhone)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
            >
              Chatear
            </button>
          </div>
          {/* Selector de modo: Sedes o Áreas Especiales */}
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setActiveTab('sedes');
                setSearchTerm('');
              }}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'sedes'
                  ? 'bg-white text-emerald-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" /> Sedes
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('areas');
                setSearchTerm('');
              }}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'areas'
                  ? 'bg-white text-emerald-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" /> Áreas especiales
            </button>
          </div>

          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider pt-1">
            {activeTab === 'sedes'
              ? 'O selecciona tu sede más cercana:'
              : 'Comunícate con un área en especial por WhatsApp:'}
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={
                activeTab === 'sedes'
                  ? 'Buscar sede (ej. Prados, Boconó, Patios...)'
                  : 'Buscar área (ej. Tesorería, RRHH, Compras, Sistemas...)'
              }
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Sedes or Areas List */}
          {activeTab === 'sedes' ? (
            <div className="max-h-52 overflow-y-auto space-y-2 pr-1">
              {filteredSedes.map((sede) => (
                <button
                  key={sede.id}
                  onClick={() => setSelectedSede(sede)}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between text-xs cursor-pointer ${
                    activeSede?.id === sede.id
                      ? 'border-emerald-500 bg-emerald-50/70 text-slate-900 font-bold'
                      : 'border-slate-100 bg-slate-50/50 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <div>
                    <div className="font-bold flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{sede.name}</span>
                      <span className="text-[10px] text-slate-400">({sede.city})</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{sede.address}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-semibold text-emerald-700">{sede.phone}</span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="max-h-52 overflow-y-auto space-y-2 pr-1">
              {filteredAreas.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setSelectedArea(area)}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-2 text-xs cursor-pointer ${
                    selectedArea?.id === area.id
                      ? 'border-emerald-500 bg-emerald-50/70 text-slate-900 font-bold'
                      : 'border-slate-100 bg-slate-50/50 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-bold flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span className="truncate">{area.nombre}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{area.descripcion}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-semibold text-emerald-700">{area.telefonoMostrar}</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Message Input */}
          <div className="pt-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Mensaje personalizado (opcional):
            </label>
            <textarea
              rows={2}
              placeholder={
                activeSede
                  ? `Hola Betel ${activeSede.name}, quisiera pedir a domicilio...`
                  : 'Escribe tu consulta aquí...'
              }
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white resize-none"
            />
          </div>

        </div>

        {/* Footer / Send */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="text-[11px] text-slate-500">
            {activeTab === 'areas' && selectedArea ? (
              <span>Área elegida: <strong className="text-slate-800">{selectedArea.nombre}</strong></span>
            ) : activeTab === 'sedes' && activeSede ? (
              <span>Sede elegida: <strong className="text-slate-800">{activeSede.name}</strong></span>
            ) : (
              <span>Línea Central Betel</span>
            )}
          </div>
          <button
            onClick={() =>
              activeTab === 'areas' && selectedArea
                ? handleSend(selectedArea.telefono, selectedArea.nombre, true)
                : activeTab === 'sedes' && activeSede
                ? handleSend(activeSede.phone, activeSede.name, false)
                : handleSend(COMPANY_DATA.generalPhone)
            }
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
          >
            <span>Iniciar Chat</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}

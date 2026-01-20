
import React from 'react';
import { Contact } from '../types';
import { PhoneIcon, WhatsAppIcon, MailIcon, EditIcon } from './Icons';

interface ContactCardProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
}

const ContactCard: React.FC<ContactCardProps> = ({ contact, onEdit }) => {
  const hasPhone = !!contact.phone;
  const hasEmail = !!contact.email;
  const hasWhatsApp = !!contact.whatsapp || hasPhone;

  const handleCall = () => hasPhone && window.open(`tel:${contact.phone}`, '_self');
  const handleWhatsApp = () => {
    const wa = contact.whatsapp || contact.phone.replace('+', '');
    if (wa) window.open(`https://wa.me/${wa}`, '_blank');
  };
  const handleEmail = () => hasEmail && window.open(`mailto:${contact.email}`, '_self');

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all duration-200 group relative">
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1 pr-8">
            <h3 className="font-bold text-slate-800 text-lg group-hover:text-blue-600 transition-colors truncate">
              {contact.name || contact.position}
            </h3>
            {contact.name && (
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest truncate">
                {contact.position}
              </p>
            )}
            {contact.subTeam && (
              <span className="inline-block mt-1 px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-black rounded uppercase">
                {contact.subTeam}
              </span>
            )}
          </div>
          
          <button 
            onClick={() => onEdit(contact)}
            className="absolute top-4 right-4 p-2 text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            title="Edit Contact"
          >
            <EditIcon />
          </button>
        </div>
        
        <p className="text-[10px] font-semibold text-slate-400 mb-4">{contact.department}</p>

        <div className="grid grid-cols-3 gap-2 mt-auto">
          <ActionButton 
            onClick={handleCall} 
            disabled={!hasPhone} 
            icon={<PhoneIcon />} 
            label="CALL" 
            activeColor="hover:bg-green-50 hover:text-green-600 hover:border-green-100"
          />
          <ActionButton 
            onClick={handleWhatsApp} 
            disabled={!hasWhatsApp} 
            icon={<WhatsAppIcon />} 
            label="CHAT" 
            activeColor="hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-100"
          />
          <ActionButton 
            onClick={handleEmail} 
            disabled={!hasEmail} 
            icon={<MailIcon />} 
            label="EMAIL" 
            activeColor="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100"
          />
        </div>
      </div>
    </div>
  );
};

const ActionButton = ({ onClick, disabled, icon, label, activeColor }: any) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    className={`flex flex-col items-center justify-center py-2.5 rounded-lg transition-all border border-transparent ${
      disabled 
        ? 'bg-slate-50 text-slate-200 cursor-not-allowed' 
        : `bg-slate-50 text-slate-500 ${activeColor}`
    }`}
    title={label}
  >
    {icon}
    <span className="text-[9px] mt-1 font-black">{label}</span>
  </button>
);

export default ContactCard;


import React, { useState, useMemo, useEffect } from 'react';
import { CORPORATE_DATA } from './constants';
import { Contact, Department } from './types';
import ContactCard from './components/ContactCard';
import { SearchIcon, SparklesIcon, PlusIcon } from './components/Icons';
import { findContactWithGemini } from './services/geminiService';
import ContactFormModal from './components/AddContactModal';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<string>('all');
  const [geminiSuggestion, setGeminiSuggestion] = useState<string | null>(null);
  const [isGeminiLoading, setIsGeminiLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  
  // Master state for all contacts (base + custom)
  const [contacts, setContacts] = useState<Contact[]>(() => {
    const saved = localStorage.getItem('bt_full_contacts');
    if (saved) return JSON.parse(saved);
    // Initial load: take everything from constants
    return CORPORATE_DATA.flatMap(dept => dept.contacts);
  });

  // Persist master list
  useEffect(() => {
    localStorage.setItem('bt_full_contacts', JSON.stringify(contacts));
  }, [contacts]);

  const filteredContacts = useMemo(() => {
    let results = contacts;

    if (activeTab !== 'all') {
      results = results.filter(c => c.department.toLowerCase() === activeTab.toLowerCase());
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(c => 
        (c.name?.toLowerCase().includes(q)) || 
        (c.position.toLowerCase().includes(q)) ||
        (c.subTeam?.toLowerCase().includes(q)) ||
        (c.department.toLowerCase().includes(q))
      );
    }

    return results;
  }, [searchQuery, activeTab, contacts]);

  const handleGeminiSearch = async () => {
    if (!searchQuery.trim() || searchQuery.length < 3) return;
    
    setIsGeminiLoading(true);
    const result = await findContactWithGemini(searchQuery, contacts);
    setGeminiSuggestion(result);
    setIsGeminiLoading(false);
  };

  const handleUpsertContact = (contact: Contact) => {
    const exists = contacts.find(c => c.id === contact.id);
    if (exists) {
      setContacts(prev => prev.map(c => c.id === contact.id ? contact : c));
    } else {
      setContacts(prev => [contact, ...prev]);
    }
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingContact(null);
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setIsModalOpen(true);
  };

  useEffect(() => {
    if (!searchQuery) {
      setGeminiSuggestion(null);
    }
  }, [searchQuery]);

  return (
    <div className="min-h-screen pb-24">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2b88d9] rounded-lg flex items-center justify-center p-1 shadow-sm overflow-hidden border border-blue-200">
                 <svg viewBox="0 0 100 120" className="w-full h-full text-white fill-current">
                   <rect x="25" y="15" width="50" height="50" fill="white" />
                   <path d="M50 20 L50 60 L45 55 M50 60 L55 55" stroke="#2b88d9" strokeWidth="4" fill="none" />
                   <text x="50" y="85" textAnchor="middle" className="text-[18px] font-black" fill="white">BASIC</text>
                   <text x="50" y="105" textAnchor="middle" className="text-[10px] italic" fill="white">Since-1997</text>
                 </svg>
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-900 tracking-tight leading-tight">
                  Basic <span className="text-blue-600">Thread</span>
                </h1>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Employee Directory</p>
              </div>
            </div>
            
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg hover:bg-blue-700 transition-all active:scale-95"
            >
              <PlusIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Add Personnel</span>
            </button>
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
              <SearchIcon />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-24 py-3 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-slate-800 placeholder:text-slate-400 font-medium"
              placeholder="Search by name, position or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGeminiSearch()}
            />
            <button 
              onClick={handleGeminiSearch}
              className="absolute right-2 top-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 flex items-center hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm"
              disabled={isGeminiLoading}
            >
              <SparklesIcon className="w-3.5 h-3.5 mr-1 text-blue-500" />
              {isGeminiLoading ? '...' : 'AI'}
            </button>
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="overflow-x-auto no-scrollbar border-t border-slate-100 bg-white/80 backdrop-blur">
          <div className="max-w-5xl mx-auto px-4 flex space-x-2 py-2">
            <TabButton active={activeTab === 'all'} onClick={() => setActiveTab('all')} label="All" />
            {CORPORATE_DATA.map(dept => (
              <TabButton 
                key={dept.id} 
                active={activeTab === dept.name.toLowerCase()} 
                onClick={() => setActiveTab(dept.name.toLowerCase())} 
                label={dept.name} 
              />
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        {/* Gemini Insight Area */}
        {geminiSuggestion && (
          <div className="mb-8 p-4 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl text-white shadow-xl animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex items-center mb-2">
              <SparklesIcon className="w-5 h-5 mr-2" />
              <span className="font-bold text-sm tracking-widest uppercase opacity-80">Assistant Suggestion</span>
            </div>
            <p className="text-lg font-medium leading-relaxed">{geminiSuggestion}</p>
          </div>
        )}

        {filteredContacts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredContacts.map(contact => (
              <ContactCard 
                key={contact.id} 
                contact={contact} 
                onEdit={handleEdit}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <SearchIcon className="w-16 h-16 mb-4 opacity-10" />
            <p className="text-xl font-medium">No results matching "{searchQuery}"</p>
            <p className="text-sm">Try broader keywords or clear the search.</p>
          </div>
        )}
      </main>

      {/* Bottom Floating Stats */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 px-6 py-2 bg-slate-900 text-white rounded-full shadow-2xl flex items-center space-x-4 border border-slate-800 z-50">
        <div className="flex items-center">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mr-2" />
          <span className="text-[10px] font-bold uppercase tracking-widest">{filteredContacts.length} Personnel Found</span>
        </div>
      </div>

      {/* Contact Form Modal */}
      {isModalOpen && (
        <ContactFormModal 
          onClose={closeModal} 
          onSubmit={handleUpsertContact} 
          initialData={editingContact}
        />
      )}
    </div>
  );
};

interface TabButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 ${
      active 
        ? 'bg-blue-600 text-white shadow-md' 
        : 'text-slate-500 hover:bg-slate-100'
    }`}
  >
    {label}
  </button>
);

export default App;

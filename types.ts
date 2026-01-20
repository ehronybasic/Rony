
export interface Contact {
  id: string;
  name?: string;
  position: string;
  phone: string;
  whatsapp: string;
  email: string;
  department: string;
  subTeam?: string;
}

export interface Department {
  id: string;
  name: string;
  icon: string;
  contacts: Contact[];
}

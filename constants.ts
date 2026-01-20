
import { Department } from './types';

// Utility to generate unique IDs
const uid = () => Math.random().toString(36).substring(2, 9);

export const CORPORATE_DATA: Department[] = [
  {
    id: "mgmt",
    name: "Management",
    icon: "Briefcase",
    contacts: [
      { id: uid(), position: "MD", name: "", phone: "", whatsapp: "", email: "", department: "Management" },
      { id: uid(), position: "Chairman", name: "", phone: "", whatsapp: "", email: "", department: "Management" },
      { id: uid(), position: "Director", name: "", phone: "", whatsapp: "", email: "", department: "Management" },
      { id: uid(), position: "Director Admin", name: "", phone: "", whatsapp: "", email: "", department: "Management" },
      { id: uid(), position: "Executive Director", name: "", phone: "", whatsapp: "", email: "", department: "Management" },
    ]
  },
  {
    id: "trims",
    name: "Trims",
    icon: "Scissors",
    contacts: [
      { id: uid(), position: "AGM", name: "", phone: "", whatsapp: "", email: "", department: "Trims" },
      { id: uid(), position: "Customer Care Executive", name: "", phone: "", whatsapp: "", email: "", department: "Trims" },
      { id: uid(), position: "NPD Executive", name: "", phone: "", whatsapp: "", email: "", department: "Trims" },
      { id: uid(), position: "Crochet in-charge", name: "", phone: "", whatsapp: "", email: "", department: "Trims" },
      { id: uid(), position: "Needle Loom in-charge", name: "", phone: "", whatsapp: "", email: "", department: "Trims" },
      { id: uid(), position: "Jacquard in-charge", name: "", phone: "", whatsapp: "", email: "", department: "Trims" },
      { id: uid(), position: "Drawstring in-charge", name: "", phone: "", whatsapp: "", email: "", department: "Trims" },
      { id: uid(), position: "Finishing in-charge", name: "", phone: "", whatsapp: "", email: "", department: "Trims" },
      { id: uid(), position: "QC in-charge", name: "", phone: "", whatsapp: "", email: "", department: "Trims" },
      { id: uid(), position: "Continuous Dyeing Manager", name: "", phone: "", whatsapp: "", email: "", department: "Trims" },
    ]
  },
  {
    id: "sewing",
    name: "Sewing Thread",
    icon: "Trello",
    contacts: [
      { id: uid(), position: "Head of Dyeing", name: "", phone: "", whatsapp: "", email: "", department: "Sewing Thread" },
      { id: uid(), position: "Assistant Manager", name: "", phone: "", whatsapp: "", email: "", department: "Sewing Thread" },
      { id: uid(), position: "Planning Manager", name: "", phone: "", whatsapp: "", email: "", department: "Sewing Thread" },
      { id: uid(), position: "Planning Executive", name: "", phone: "", whatsapp: "", email: "", department: "Sewing Thread" },
      { id: uid(), position: "Customer Care Manager", name: "", phone: "", whatsapp: "", email: "", department: "Sewing Thread" },
      { id: uid(), position: "Shift Incharge-A", name: "", phone: "", whatsapp: "", email: "", department: "Sewing Thread" },
      { id: uid(), position: "Shift Incharge-B", name: "", phone: "", whatsapp: "", email: "", department: "Sewing Thread" },
      { id: uid(), position: "QC Incharge", name: "", phone: "", whatsapp: "", email: "", department: "Sewing Thread" },
      { id: uid(), position: "Sewing thread Incharge", name: "", phone: "", whatsapp: "", email: "", department: "Sewing Thread" },
      { id: uid(), position: "Hard winding Incharge", name: "", phone: "", whatsapp: "", email: "", department: "Sewing Thread" },
      { id: uid(), position: "Nylon conning Incharge", name: "", phone: "", whatsapp: "", email: "", department: "Sewing Thread" },
    ]
  },
  {
    id: "hr_admin",
    name: "HR and Admin",
    icon: "Users",
    contacts: [
      { id: uid(), position: "Manager", name: "", phone: "", whatsapp: "", email: "", department: "HR and Admin" },
      { id: uid(), position: "Accounts Executive", name: "", phone: "", whatsapp: "", email: "", department: "HR and Admin" },
      { id: uid(), position: "Security Incharge", name: "", phone: "", whatsapp: "", email: "", department: "HR and Admin" },
      { id: uid(), position: "Medical Assistant", name: "", phone: "", whatsapp: "", email: "", department: "HR and Admin" },
      { id: uid(), position: "Store Incharge", name: "", phone: "", whatsapp: "", email: "", department: "HR and Admin" },
    ]
  },
  {
    id: "supply_chain",
    name: "Supply Chain",
    icon: "Truck",
    contacts: [
      { id: uid(), position: "DGM, Supply chain", name: "", phone: "", whatsapp: "", email: "", department: "Supply Chain" },
      { id: uid(), position: "Delivery Incharge", name: "", phone: "", whatsapp: "", email: "", department: "Supply Chain" },
      { id: uid(), position: "Delivery Supervisor-1", name: "", phone: "", whatsapp: "", email: "", department: "Supply Chain" },
      { id: uid(), position: "Delivery Supervisor-2", name: "", phone: "", whatsapp: "", email: "", department: "Supply Chain" },
      { id: uid(), position: "Driver-1", name: "", phone: "", whatsapp: "", email: "", department: "Supply Chain" },
      { id: uid(), position: "Driver-2", name: "", phone: "", whatsapp: "", email: "", department: "Supply Chain" },
      { id: uid(), position: "Driver-3", name: "", phone: "", whatsapp: "", email: "", department: "Supply Chain" },
      { id: uid(), position: "Driver-4", name: "", phone: "", whatsapp: "", email: "", department: "Supply Chain" },
      { id: uid(), position: "Driver-5", name: "", phone: "", whatsapp: "", email: "", department: "Supply Chain" },
      { id: uid(), position: "Driver-6", name: "", phone: "", whatsapp: "", email: "", department: "Supply Chain" },
    ]
  },
  {
    id: "marketing",
    name: "Marketing",
    icon: "Target",
    contacts: [
      { id: uid(), subTeam: "Team-A", position: "Marketing Representative", name: "", phone: "", whatsapp: "", email: "", department: "Marketing" },
      { id: uid(), subTeam: "Team-A", position: "Marketing Representative", name: "", phone: "", whatsapp: "", email: "", department: "Marketing" },
      { id: uid(), subTeam: "Team-B", position: "Marketing Representative", name: "", phone: "", whatsapp: "", email: "", department: "Marketing" },
      { id: uid(), subTeam: "Team-B", position: "Marketing Representative", name: "", phone: "", whatsapp: "", email: "", department: "Marketing" },
      { id: uid(), subTeam: "Team-C", position: "Marketing Representative", name: "", phone: "", whatsapp: "", email: "", department: "Marketing" },
      { id: uid(), subTeam: "Team-C", position: "Marketing Representative", name: "", phone: "", whatsapp: "", email: "", department: "Marketing" },
      { id: uid(), subTeam: "Team-C", position: "Marketing Representative", name: "", phone: "", whatsapp: "", email: "", department: "Marketing" },
      { id: uid(), subTeam: "Team-D", position: "Marketing Representative", name: "", phone: "", whatsapp: "", email: "", department: "Marketing" },
      { id: uid(), subTeam: "Team-D", position: "Marketing Representative", name: "", phone: "", whatsapp: "", email: "", department: "Marketing" },
      { id: uid(), subTeam: "Team-E", position: "Marketing Representative", name: "", phone: "", whatsapp: "", email: "", department: "Marketing" },
      { id: uid(), subTeam: "Team-E", position: "Marketing Representative", name: "", phone: "", whatsapp: "", email: "", department: "Marketing" },
      { id: uid(), subTeam: "Team-E", position: "Marketing Representative", name: "", phone: "", whatsapp: "", email: "", department: "Marketing" },
    ]
  }
];

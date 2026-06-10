const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002/api';

function buildQuery(params?: Record<string, string | undefined>): string {
  if (!params) return '';
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) qs.set(key, value);
  }
  const str = qs.toString();
  return str ? `?${str}` : '';
}

class ApiClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
    if (typeof window !== 'undefined') {
      if (token) localStorage.setItem('token', token);
      else localStorage.removeItem('token');
    }
  }

  getToken() {
    if (!this.token && typeof window !== 'undefined') {
      this.token = localStorage.getItem('token');
    }
    return this.token;
  }

  private async request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`${API_URL}${path}`, { ...options, headers });
    if (!res.ok) {
      const error = await res.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(error.message || `HTTP ${res.status}`);
    }
    return res.json();
  }

  get<T>(path: string) {
    return this.request<T>(path);
  }

  post<T>(path: string, data?: unknown) {
    return this.request<T>(path, { method: 'POST', body: JSON.stringify(data) });
  }

  patch<T>(path: string, data?: unknown) {
    return this.request<T>(path, { method: 'PATCH', body: JSON.stringify(data) });
  }

  delete<T>(path: string) {
    return this.request<T>(path, { method: 'DELETE' });
  }

  login(email: string, password: string) {
    return this.post<{ user: User; token: string }>('/auth/login', { email, password });
  }

  register(data: { name: string; email: string; password: string; companyName: string }) {
    return this.post<{ user: User; token: string }>('/auth/register', data);
  }

  getMe() {
    return this.get<User>('/auth/me');
  }

  getDashboardStats() {
    return this.get<DashboardStats>('/dashboard/stats');
  }

  getLeads(params?: { status?: string; search?: string }) {
    return this.get<Lead[]>(`/leads${buildQuery(params)}`);
  }

  getLead(id: string) {
    return this.get<Lead>(`/leads/${id}`);
  }

  createLead(data: Partial<Lead>) {
    return this.post<Lead>('/leads', data);
  }

  updateLead(id: string, data: Partial<Lead>) {
    return this.patch<Lead>(`/leads/${id}`, data);
  }

  getCustomers(search?: string) {
    return this.get<Customer[]>(`/customers${buildQuery({ search })}`);
  }

  getCustomer(id: string) {
    return this.get<Customer>(`/customers/${id}`);
  }

  getPipeline() {
    return this.get<PipelineStage[]>('/opportunities/pipeline');
  }

  updateOpportunityStage(id: string, stage: string) {
    return this.patch(`/opportunities/${id}/stage`, { stage });
  }

  getEstimates() {
    return this.get<Estimate[]>('/estimates');
  }

  getJobs(status?: string) {
    return this.get<Job[]>(`/jobs${buildQuery({ status })}`);
  }

  getJob(id: string) {
    return this.get<Job>(`/jobs/${id}`);
  }

  getInvoices(status?: string) {
    return this.get<Invoice[]>(`/invoices${buildQuery({ status })}`);
  }

  getSchedule(start?: string, end?: string) {
    return this.get<ScheduleEvent[]>(`/schedule${buildQuery({ start, end })}`);
  }

  getProducts() {
    return this.get<Product[]>('/products');
  }
}

export const api = new ApiClient();

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  companyId: string;
  company?: { id: string; name: string };
}

export interface DashboardStats {
  leads: number;
  customers: number;
  activeJobs: number;
  openOpportunities: number;
  pipelineValue: number;
  unpaidInvoices: { count: number; total: number };
  winRate: number;
  recentLeads: Lead[];
  recentActivities: Activity[];
}

export interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  companyName?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  source: string;
  status: string;
  notes?: string;
  score?: number;
  owner?: { id: string; name: string };
  createdAt: string;
  activities?: Activity[];
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  companyName?: string;
  email?: string;
  phone?: string;
  address?: string;
  _count?: { jobs: number; invoices: number; opportunities: number };
}

export interface Opportunity {
  id: string;
  title: string;
  stage: string;
  value: number;
  winProbability: number;
  customer: { id: string; firstName: string; lastName: string; companyName?: string };
}

export interface PipelineStage {
  stage: string;
  opportunities: Opportunity[];
  totalValue: number;
}

export interface Estimate {
  id: string;
  title: string;
  status: string;
  totalAmount: number;
  opportunity?: { customer: { firstName: string; lastName: string } };
  lineItems?: { description: string; quantity: number; unitPrice: number; total: number }[];
}

export interface Job {
  id: string;
  jobNumber: string;
  title: string;
  status: string;
  address?: string;
  scope?: string;
  scheduledStart?: string;
  scheduledEnd?: string;
  customer: { id: string; firstName: string; lastName: string; companyName?: string };
  projectManager?: { id: string; name: string };
  crewAssignments?: { user: { id: string; name: string }; role?: string }[];
  workOrders?: WorkOrder[];
}

export interface WorkOrder {
  id: string;
  title: string;
  description?: string;
  status: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  status: string;
  totalAmount: number;
  dueDate?: string;
  customer: { id: string; firstName: string; lastName: string; companyName?: string };
  job?: { id: string; jobNumber: string; title: string };
}

export interface ScheduleEvent {
  id: string;
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  color?: string;
  job?: { id: string; jobNumber: string; title: string; customer?: { firstName: string; lastName: string } };
}

export interface Product {
  id: string;
  name: string;
  unitPrice: number;
  unit: string;
  category?: string;
}

export interface Activity {
  id: string;
  type: string;
  title: string;
  content?: string;
  createdAt: string;
  user?: { name: string };
}

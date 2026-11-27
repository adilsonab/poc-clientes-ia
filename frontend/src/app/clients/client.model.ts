export interface Client {
  id: string;
  name: string;
  email: string | null;
}

export interface CreateClientRequest {
  name: string;
  email: string | null;
}

export type Client = {
    id: string;
    nome: string;
    telefone: string;
    instagram: string;
    endereco: string;
    observacoes: string;
    createdAt: string;
    updatedAt: string;
};

export type ClientFormData = {
    nome: string;
    telefone: string;
    instagram: string;
    endereco: string;
    observacoes: string;
};
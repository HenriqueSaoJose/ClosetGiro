import { Platform } from "react-native";
import { Client, ClientFormData } from "../types/client";

const STORAGE_KEY = "closetgiro:clients";

type ClientRepository = {
    list: () => Promise<Client[]>;
    search: (query: string) => Promise<Client[]>;
    create: (data: ClientFormData) => Promise<Client>;
    update: (id: string, data: ClientFormData) => Promise<Client>;
    remove: (id: string) => Promise<void>;
};

let memoryStorage: Client[] = [];

function sortClients(clients: Client[]) {
    return [...clients].sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));
}

function normalizeText(value: string) {
    return value.trim().toLocaleLowerCase();
}

function filterClients(clients: Client[], query: string) {
    const normalizedQuery = normalizeText(query);

    if (!normalizedQuery) {
        return sortClients(clients);
    }

    return sortClients(
        clients.filter((client) => {
            const searchBase = [client.nome, client.telefone, client.instagram, client.endereco]
                .join(" ")
                .toLocaleLowerCase();

            return searchBase.includes(normalizedQuery);
        })
    );
}

function canUseLocalStorage() {
    return Platform.OS === "web" && typeof globalThis.localStorage !== "undefined";
}

function readStorage(): Client[] {
    if (canUseLocalStorage()) {
        const rawValue = globalThis.localStorage.getItem(STORAGE_KEY);

        if (!rawValue) {
            return [];
        }

        try {
            const parsedValue = JSON.parse(rawValue) as Client[];
            return Array.isArray(parsedValue) ? sortClients(parsedValue) : [];
        } catch {
            return [];
        }
    }

    return sortClients(memoryStorage);
}

function writeStorage(clients: Client[]) {
    const sortedClients = sortClients(clients);

    if (canUseLocalStorage()) {
        globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(sortedClients));
        return;
    }

    memoryStorage = sortedClients;
}

function buildClient(data: ClientFormData): Client {
    const now = new Date().toISOString();

    return {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        nome: data.nome.trim(),
        telefone: data.telefone.trim(),
        instagram: data.instagram.trim(),
        endereco: data.endereco.trim(),
        observacoes: data.observacoes.trim(),
        createdAt: now,
        updatedAt: now,
    };
}

export const clientRepository: ClientRepository = {
    async list() {
        return readStorage();
    },

    async search(query) {
        return filterClients(readStorage(), query);
    },

    async create(data) {
        const clients = readStorage();
        const newClient = buildClient(data);

        writeStorage([...clients, newClient]);
        return newClient;
    },

    async update(id, data) {
        const clients = readStorage();
        const now = new Date().toISOString();
        let updatedClient: Client | null = null;

        const nextClients = clients.map((client) => {
            if (client.id !== id) {
                return client;
            }

            updatedClient = {
                ...client,
                nome: data.nome.trim(),
                telefone: data.telefone.trim(),
                instagram: data.instagram.trim(),
                endereco: data.endereco.trim(),
                observacoes: data.observacoes.trim(),
                updatedAt: now,
            };

            return updatedClient;
        });

        if (!updatedClient) {
            throw new Error("Cliente nao encontrado");
        }

        writeStorage(nextClients);
        return updatedClient;
    },

    async remove(id) {
        const clients = readStorage();
        const nextClients = clients.filter((client) => client.id !== id);
        writeStorage(nextClients);
    },
};
// src/services/document.services.ts

import { api } from "./api";

export interface DocumentAgent {
  id: number;

  agent: number;
  type_document: number;

  numero_document?: string;
  date_document?: string;
  date_expiration?: string;

  description?: string;

  fichier: string;

  nom_fichier: string;
  extension: string;
  taille: number;
  mime_type: string;
  hash_document: string;
}

export interface CreateDocumentPayload {
  agent: number;

  type_document: number;

  numero_document?: string;
  date_document?: string;
  date_expiration?: string;

  description?: string;

  fichier: File;
}

export interface DocumentAdministratif {
  id: number;

  evenement: number;
  type_document: number;
  structure_emettrice: number;

  numero_document?: string;
  date_document: string;

  signataire?: string;
  description?: string;

  fichier: string;

  nom_fichier: string;
  extension: string;
  taille: number;
  mime_type: string;
  hash_document: string;
}

export interface CreateDocumentAdministratifPayload {
  evenement: number;

  type_document: number;

  structure_emettrice: number;

  numero_document?: string;

  date_document: string;

  signataire?: string;

  description?: string;

  fichiers: File[];
}

export const DocumentService = {
  async create(
    payload: CreateDocumentPayload
  ): Promise<DocumentAgent> {

    const formData = new FormData();

    formData.append(
      "agent",
      String(payload.agent)
    );

    formData.append(
      "type_document",
      String(payload.type_document)
    );

    if (payload.numero_document) {
      formData.append(
        "numero_document",
        payload.numero_document
      );
    }

    if (payload.date_document) {
      formData.append(
        "date_document",
        payload.date_document
      );
    }

    if (payload.date_expiration) {
      formData.append(
        "date_expiration",
        payload.date_expiration
      );
    }

    if (payload.description) {
      formData.append(
        "description",
        payload.description
      );
    }

    formData.append(
      "fichier",
      payload.fichier
    );

    const { data } = await api.post(
      "/rh/documents/agents/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return data;
  },

  async createAdministratifs(
  payload: CreateDocumentAdministratifPayload
): Promise<DocumentAdministratif[]> {

  const documents = await Promise.all(

    payload.fichiers.map(async (fichier) => {

      const formData = new FormData();

      formData.append(
        "evenement",
        String(payload.evenement)
      );

      formData.append(
        "type_document",
        String(payload.type_document)
      );

      formData.append(
        "structure_emettrice",
        String(payload.structure_emettrice)
      );

      if (payload.numero_document) {
        formData.append(
          "numero_document",
          payload.numero_document
        );
      }

      formData.append(
        "date_document",
        payload.date_document
      );

      if (payload.signataire) {
        formData.append(
          "signataire",
          payload.signataire
        );
      }

      if (payload.description) {
        formData.append(
          "description",
          payload.description
        );
      }

      formData.append(
        "fichier",
        fichier
      );

      const { data } = await api.post(
        "/rh/documents/administratifs/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return data;

    })

  );

  return documents;
},

  async getDocuments(
    search?: string,
    page = 1
  ) {
    const { data } = await api.get(
      "/rh/documents/administratifs/",
      {
        params: {
          search,
          page,
        },
      }
    );

    return data;
  }
};
import { z } from "zod";

import "../events"; // Bootstrap : enregistre tous les événements

import { eventRegistry } from "../registry/event.registry";

export class EventEngine {
  private readonly fallbackSchema = z.object({});

  getDefinition(code?: string) {
    if (!code) {
      return undefined;
    }

    return eventRegistry.get(code);
  }

  has(code?: string) {
    return !!code && eventRegistry.has(code);
  }

  getRenderer(code?: string) {
    return this.getDefinition(code)?.renderer;
  }

  getSchema(code?: string) {
    return this.getDefinition(code)?.schema ?? this.fallbackSchema;
  }

  getEndpoint(code?: string) {
    return this.getDefinition(code)?.endpoint;
  }

  buildPayload<T = unknown>(code: string, values: T) {
    const definition = this.getDefinition(code);

    if (!definition) {
      throw new Error(`Type d'événement inconnu : ${code}`);
    }

    return definition.buildPayload(values);
  }

  getAll() {
    return eventRegistry.getAll();
  }
}

export const eventEngine = new EventEngine();
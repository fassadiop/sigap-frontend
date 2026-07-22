import { EventDefinition } from "../types/event-definition";

class EventRegistry {
  private readonly events = new Map<string, EventDefinition>();

  register(definition: EventDefinition): void {
    if (this.events.has(definition.code)) {
      throw new Error(
        `L'événement '${definition.code}' est déjà enregistré.`
      );
    }

    this.events.set(definition.code, definition);
  }

  get(code: string): EventDefinition {
    const definition = this.events.get(code);

    if (!definition) {
      throw new Error(`Événement '${code}' introuvable.`);
    }

    return definition;
  }

  has(code: string): boolean {
    return this.events.has(code);
  }

  getAll(): EventDefinition[] {
    return Array.from(this.events.values());
  }
}

export const eventRegistry = new EventRegistry();
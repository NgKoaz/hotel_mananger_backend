export const ServiceRegistry = new Map<string, { cls: any; singleton: boolean }>();

export function SingletonService(): ClassDecorator {
    return (target: any) => {
        ServiceRegistry.set(target.name, { cls: target, singleton: true });
    };
}

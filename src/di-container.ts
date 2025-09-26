import "reflect-metadata";
import { ServiceRegistry } from "./decorators/service.decorator";

const singletonMap = new Map<any, any>();

export function getService<T>(cls: new (...args: any[]) => T): T {
  const reg = ServiceRegistry.get(cls.name);
  if (!reg) throw new Error(`Service ${cls.name} not registered`);

  if (reg.singleton && singletonMap.has(cls)) return singletonMap.get(cls);

  const paramTypes: any[] = Reflect.getMetadata("design:paramtypes", cls) || [];
  const dependencies = paramTypes.map(dep => getService(dep));

  const instance = new cls(...dependencies);

  if (reg.singleton) singletonMap.set(cls, instance);

  return instance;
}

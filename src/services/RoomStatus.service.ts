// services/roomStatus.service.ts
import { AppDataSource } from "../data-source";
import { RoomStatus } from "../entities/RoomStatus";
import { SingletonService } from "../decorators/service.decorator";

@SingletonService()
export class RoomStatusService {
  // GET ALL
  async getAllStatuses(): Promise<RoomStatus[]> {
    const repo = AppDataSource.getRepository(RoomStatus);
    return repo.find({ order: { id: "ASC" } });
  }

  // GET SINGLE
  async getStatus(id: number): Promise<RoomStatus> {
    const repo = AppDataSource.getRepository(RoomStatus);
    const status = await repo.findOne({ where: { id } });
    if (!status) throw new Error("RoomStatus not found");
    return status;
  }
}

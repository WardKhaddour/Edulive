import { Injectable } from '@nestjs/common'
import { Socket } from 'socket.io'
import { socketEvents } from '../constants/socket-events'

const MILLISECOND = 1000

@Injectable()
export class HeartbeatService {
  private readonly HEARTBEAT_INTERVAL = 30 * MILLISECOND
  private heartbeatTimers: Map<string, NodeJS.Timeout> = new Map()

  startHeartbeat(socket: Socket, onTimeout: () => void) {
    const timer = setTimeout(() => {
      socket.emit(socketEvents.HEARTBEAT)

      const disconnectTimer = setTimeout(onTimeout, this.HEARTBEAT_INTERVAL)
      this.heartbeatTimers.set(socket.id, disconnectTimer)
    }, this.HEARTBEAT_INTERVAL)

    this.heartbeatTimers.set(socket.id, timer)
  }

  stopHeartbeat(socket: Socket) {
    const timer = this.heartbeatTimers.get(socket.id)
    if (timer) {
      clearTimeout(timer)
      this.heartbeatTimers.delete(socket.id)
    }
  }

  handleHeartbeatAck(socket: Socket) {
    const timer = this.heartbeatTimers.get(socket.id)
    if (timer) {
      clearTimeout(timer)
      this.startHeartbeat(socket, () => socket.disconnect(true))
    }
  }
}

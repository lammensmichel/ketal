import { Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';
import { Observable } from 'rxjs';
import { Game } from 'src/app/_shared/_models/game.model';

@Injectable({
  providedIn: 'root',
})
export class WebsocketService {
  constructor(private socket: Socket) {}
  

  getGame(): Observable<Game> {
    return this.socket.fromEvent('game');
  }
  createGame(game: Game) {
    this.socket.emit('create-game', game);
  }

  updateGame(game: Game){
    this.socket.emit('update-game', game);
  }

  joinGame(game: Game) {
    this.socket.emit('join-game', game);
  }

  deleteGame(game: Game) {
    this.socket.emit('delete-game', game);
  }
}

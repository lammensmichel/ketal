import { Injectable } from '@angular/core';
import { CardType } from 'src/app/_shared/_models/card-type.model';
import { Game } from 'src/app/_shared/_models/game.model';
import { PlayerModel } from 'src/app/_shared/_models/player.model';
import * as uuid from 'uuid';
import { LocalService } from "../local/local.service";
import { WebsocketService } from '../websocket/websocket.service';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  public game: Game | undefined;

  constructor(public localSrv: LocalService,public websocketService: WebsocketService) {
     if(!this.game){
      this.InitGame();
     }
  }

  
  InitGame(){
    const storeGame = JSON.parse(this.localSrv.getData('game') as string);
    this.websocketService.getGame().subscribe((game: Game)=>{
      console.log('ici la game',game);
      this.game = game;
    })
    if(storeGame){
      this.game = storeGame;
    }else{
      this.game = {
        players: [],
        maxTurnCount: 0,
        turn: 1,
        phase: 1,
        drinkingCards: [],
        givingCards: [],
        activePlayer: undefined,
        id: uuid.v4(),
        cardDeck : []
      } as Game;
      this.refreshSession();
      this.websocketService.createGame(this.game);
    }

  }


  setCardChoice(choice: string, value: string, activePlayerId: string) {
    const currentPlayer = this.game?.players.find((player: PlayerModel) => player.id === activePlayerId)

    if (currentPlayer && this.game) {
      currentPlayer.choice[choice] = value;
      this.game.activePlayer = currentPlayer;
    }

  }

  refreshSession() {
    this.localSrv.saveData('game', JSON.stringify(this.game));
    if(this.game){
      this.websocketService.updateGame(this.game);
    }
  }

  addDrinkingCard(card: CardType) {
    this.game?.drinkingCards?.push(card);
  }

  addGivingCard(card: CardType) {
    this.game?.givingCards?.push(card);
  }

  addCardToPlayer(card: CardType, playerId: string) {
    const currentPlayer = this.game?.players.find((player: PlayerModel) => player.id === playerId)
    if (currentPlayer) currentPlayer.cards.push(card);
    if (this.game && this.game.activePlayer) this.game.activePlayer = currentPlayer;
  }

  addTurn() {
    if(this.game)
    this.game.turn++;
  }

  resetGame() {
    this.game = {
      players: this.game?.players.map(player => ({ ...player, cards: [],choice: {} })),
      maxTurnCount: 0,
      turn: 1,
      phase: 1,
      drinkingCards: [],
      givingCards: [],
      activePlayer: undefined,
      id: uuid.v4(),
      cardDeck : []
    } as Game;
    this.refreshSession();
    console.log(this.game);
  }
}

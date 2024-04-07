import { Injectable } from "@angular/core";
import { GameService } from 'src/app/services/game/game.service';
import { v4 as uuidv4 } from 'uuid';
import { LocalService } from "../../services/local/local.service";
import { CardType } from '../_models/card-type.model';
import { PlayerChoice, PlayerModel } from '../_models/player.model';

function getRandomRgbColor() {
  const num = Math.round(0xffffff * Math.random());
  return ('000000' + num.toString(16)).slice(-6);
}

@Injectable()
export class PlayerHelperService {


  constructor(public localService: LocalService, public gameSrv: GameService) {
  }

  public addPlayer(player: string): void {
    const playerModel = new PlayerModel;
    playerModel.name = player;
    playerModel.id = uuidv4();
    playerModel.cards = new Array<CardType>;
    playerModel.choice = {
      color: '',
      plus_or_minus: '',
      in_out: '',
      suit: ''
    } as PlayerChoice;

    const rgbColor = getRandomRgbColor();
    // generate a random avatar id from 1 to 45
    const avatarId = Math.floor(Math.random() * 45) + 1;
    playerModel.avatarSrc = `https://placeskull.com/32/32/${rgbColor}/${avatarId}`;
    this.gameSrv.game?.players.push(playerModel);
    this.gameSrv.refreshSession();
    
  }


  public deletePlayer(player: PlayerModel) {
    if(this.gameSrv.game?.players ){
      this.gameSrv.game.players = this.gameSrv.game?.players.filter(
        (playerSelected) => playerSelected.id !== player.id
      );
      this.gameSrv.refreshSession();
      }
  }


  public getPlayerNumber(): number {
    if(this.gameSrv.game?.players){
      return this.gameSrv.game?.players.length;
    }else{
      return 0 ;
    }
    
  }

  public isMaxPlayerNumberNotReached(): boolean {
    return this.getPlayerNumber() < 23;
  }

}

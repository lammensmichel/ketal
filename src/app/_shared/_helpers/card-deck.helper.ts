
import { Injectable } from "@angular/core";
import { GameService } from "src/app/services/game/game.service";
import { LocalService } from "../../services/local/local.service";
import { CardType } from "../_models/card-type.model";
import { CardValueEnum } from "../_models/enums/card_value.enum";
import { SuitsEnum } from "../_models/enums/suits.enum";
import { PlayerHelperService } from "./player.helper";

@Injectable({
  providedIn: 'root',
})

export class CardDeckHelperService {

  public possibleSuits: string[] = Object.values(SuitsEnum);
  public possibleValues: string[] = Object.values(CardValueEnum);

  


  constructor(
    public localSrv: LocalService,
    public  playerSrv: PlayerHelperService,
    public gameSrv: GameService
  ) {
  }


  public constructOneDeck(deck: Array<CardType>){
    for (let i = 0; i < this.possibleSuits.length; i++) {
      for (let x = 0; x < this.possibleValues.length; x++) {
        let card: CardType = {
          suit: this.possibleSuits[i],
          icon: `&${this.possibleSuits[i]};`,
          swallow: 0,
          selected: false,
          value: '',
          img:`assets/images/cards/svg/${this.possibleValues[x]}_${this.possibleSuits[i]}.svg`,
        };
        card.value = this.possibleValues[x];
        deck.push(card);
      }
    }
  }

  public constructDeck(): Array<CardType> {
    this.resetCards();
    let deck = new Array<CardType>();
    this.constructOneDeck(deck);
    if (this.gameSrv.game?.players && this.gameSrv.game.players.length > 10) {
      this.constructOneDeck(deck);
      }
    if(this.gameSrv.game?.cardDeck ){
      this.gameSrv.game.cardDeck = deck;
      this.gameSrv.refreshSession();
    }
    return deck;
  }

  public getRandomCard(): CardType {
    const deck = this.gameSrv.game?.cardDeck;

    if (!deck) {
      throw new Error('Card deck is not initialized');
    }
    const card = deck[Math.floor(Math.random() * deck.length)];

    const toDelete = deck.indexOf(card, 0);

    if (toDelete > -1) {
      deck.splice(toDelete, 1);
    }
    if(this.gameSrv.game){
      this.gameSrv.game.cardDeck = deck;
      this.gameSrv.refreshSession();
    }

    return card;
  }

  public resetCards(): void {
    if(this.gameSrv.game){
      this.gameSrv.game.cardDeck = [];
      this.gameSrv.refreshSession();
    }
  }
}

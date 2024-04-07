import { CardType } from "./card-type.model";
import { PlayerModel } from "./player.model";

export interface Game {
    players: PlayerModel[] ;
    turn: number;
    maxTurnCount: number;
    phase: number;
    drinkingCards: CardType[];
    givingCards: CardType[];
    activePlayer: PlayerModel | undefined;
    id: string;
    cardDeck :Array<CardType>;
    
}

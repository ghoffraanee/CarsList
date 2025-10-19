export class Categorie{
    codec: number;
    nomCat: string;
    description: string;
    constructor(codec: number = 0, nomCat: string = '', description: string = '') {
        this.codec = codec;
        this.nomCat = nomCat;
        this.description = description;
      }
}
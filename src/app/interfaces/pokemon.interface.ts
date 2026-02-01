export interface Pokemon {
  types: {
    type: { name: string };
  } [] ;
  
  sprites: {  
    other:{
      home:{
        front_default: string;
      }
    }
  };
}

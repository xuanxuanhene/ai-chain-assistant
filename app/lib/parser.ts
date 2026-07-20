export function parseCommand(command:string){

  const regex =
    /send\s+(\d+(\.\d+)?)\s+ETH\s+to\s+(0x[a-fA-F0-9]{40})/i;


  const match =
    command.match(regex);


  if(!match){
    return null;
  }


  return {

    action:"transfer",

    token:"ETH",

    amount:match[1],

    to:match[3]

  };

}
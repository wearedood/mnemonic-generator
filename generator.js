async function generateMnemonic() {
  console.log("\n🔐 Génération d'une phrase secrète (Testnet)...");
  const response = await fetch('https://raw.githubusercontent.com/bitcoin/bips/master/bip-0039/english.txt');
  const text = await response.text();
  const words = text.split('\n').filter(w => w.trim().length > 0);
  
  let mnemonic = [];
  for(let i = 0; i < 12; i++) {
    const randomIndex = Math.floor(Math.random() * words.length);
    mnemonic.push(words[randomIndex]);
  }
  
  console.log(`✅ Voici vos 12 mots (ATTENTION: TESTNET UNIQUEMENT) :\n`);
  console.log(mnemonic.join(' '));
  console.log("\n");
}

generateMnemonic();
